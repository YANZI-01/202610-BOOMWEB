param(
    [int]$DbPort = 3306,
    [string]$DbUser = 'root',
    [switch]$EmptyDbPassword
)

$ErrorActionPreference = 'Stop'
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$WpLocal = Join-Path $ProjectRoot 'wordpress-local'
$WpRoot = Join-Path $WpLocal 'wordpress'
$DbName = 'boom_wp_trial_transfer'

function Find-Executable([string]$Name, [string[]]$Candidates) {
    $command = Get-Command $Name -ErrorAction SilentlyContinue
    if ($command) { return $command.Source }
    foreach ($candidate in $Candidates) {
        $files = Get-ChildItem -Path $candidate -File -ErrorAction SilentlyContinue | Sort-Object FullName -Descending
        if ($files) { return $files[0].FullName }
    }
    throw "找不到 $Name。请先安装所需软件并重新打开 PowerShell。"
}

function Quote-Php([string]$Value) {
    return "'" + $Value.Replace('\', '\\').Replace("'", "\'") + "'"
}

function New-RandomHex([int]$ByteCount) {
    $bytes = New-Object byte[] $ByteCount
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    return [BitConverter]::ToString($bytes).Replace('-', '')
}

function Write-Utf8([string]$Path, [string]$Content) {
    [IO.File]::WriteAllText($Path, $Content, (New-Object Text.UTF8Encoding($false)))
}

$npm = Find-Executable 'npm.cmd' @('C:\Program Files\nodejs\npm.cmd')
$php = Find-Executable 'php.exe' @("$env:LOCALAPPDATA\Microsoft\WinGet\Packages\PHP.PHP.8.4_*\php.exe", 'C:\php\php.exe')
$maria = Find-Executable 'mariadb.exe' @('C:\Program Files\MariaDB *\bin\mariadb.exe')
$phpDir = Split-Path -Parent $php
$phpIni = Join-Path $WpLocal 'php-transfer.ini'
$iniContent = @"
extension_dir = "$($phpDir.Replace('\', '/'))/ext"
extension=curl
extension=fileinfo
extension=gd
extension=intl
extension=mbstring
extension=mysqli
extension=openssl
extension=zip
date.timezone=Asia/Shanghai
memory_limit=256M
upload_max_filesize=32M
post_max_size=32M
"@
Write-Utf8 $phpIni $iniContent

if ($EmptyDbPassword) {
    $env:MYSQL_PWD = ''
} else {
    $secure = Read-Host '请输入 MariaDB root 密码（如无密码，直接回车）' -AsSecureString
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try { $env:MYSQL_PWD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

try {
    $args = @('--skip-ssl', '--host=127.0.0.1', "--port=$DbPort", "--user=$DbUser", '--batch', '--skip-column-names')
    $existing = & $maria @args --execute="SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME='$DbName';" 2>&1
    if ($LASTEXITCODE -ne 0) { throw '无法连接 MariaDB。请确认服务已启动、端口和密码正确。' }
    if ($existing -match [regex]::Escape($DbName)) { throw "数据库 $DbName 已存在。为避免覆盖，已停止。" }
    & $maria @args --execute="CREATE DATABASE $DbName CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
    if ($LASTEXITCODE -ne 0) { throw '创建数据库失败。' }
    $sqlPath = (Join-Path $PSScriptRoot 'boom_wp_trial.sql').Replace('\', '/')
    & $maria @args "--database=$DbName" --execute="source $sqlPath"
    if ($LASTEXITCODE -ne 0) { throw '导入数据库失败。' }

    Expand-Archive -LiteralPath (Join-Path $WpLocal 'wordpress-7.1.4.zip') -DestinationPath $WpLocal -Force
    $salts = 1..8 | ForEach-Object { New-RandomHex 32 }
    $names = @('AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT')
    $config = @(
        '<?php',
        "if (!defined('ABSPATH')) define('ABSPATH', __DIR__ . '/');",
        "define('DB_NAME', '$DbName');",
        "define('DB_USER', $(Quote-Php $DbUser));",
        "define('DB_PASSWORD', $(Quote-Php $env:MYSQL_PWD));",
        "define('DB_HOST', '127.0.0.1:$DbPort');",
        "define('DB_CHARSET', 'utf8mb4');",
        "define('DB_COLLATE', '');",
        "`$table_prefix = 'boom_';",
        "define('WP_HOME', 'http://127.0.0.1:8088');",
        "define('WP_SITEURL', 'http://127.0.0.1:8088');",
        "define('WP_DEBUG', false);"
    )
    for ($i=0; $i -lt $names.Count; $i++) { $config += "define('$($names[$i])', '$($salts[$i])');" }
    $config += "require_once ABSPATH . 'wp-settings.php';"
    Write-Utf8 (Join-Path $WpRoot 'wp-config.php') ($config -join [Environment]::NewLine)

    Push-Location $ProjectRoot
    try {
        & $npm ci
        if ($LASTEXITCODE -ne 0) { throw 'npm 依赖安装失败。' }
        & $npm run build
        if ($LASTEXITCODE -ne 0) { throw '网站构建失败。' }
    } finally { Pop-Location }
    $themeTarget = Join-Path $WpRoot 'wp-content\themes\boom-trial'
    New-Item -ItemType Directory -Force -Path $themeTarget | Out-Null
    Copy-Item -Path (Join-Path $ProjectRoot 'wordpress-theme\boom-trial\*') -Destination $themeTarget -Recurse -Force
    Copy-Item -Path (Join-Path $ProjectRoot 'dist') -Destination (Join-Path $themeTarget 'assets') -Recurse -Force
    Copy-Item -Path (Join-Path $ProjectRoot 'public\*') -Destination $WpRoot -Recurse -Force

    $password = New-RandomHex 18
    $env:BOOM_NEW_ADMIN_PASSWORD = $password
    try {
        & $php -c $phpIni (Join-Path $PSScriptRoot 'reset-admin-password.php')
        if ($LASTEXITCODE -ne 0) { throw '管理员密码重置失败。' }
    } finally { Remove-Item Env:\BOOM_NEW_ADMIN_PASSWORD -ErrorAction SilentlyContinue }
    Write-Utf8 (Join-Path $WpLocal 'admin-credentials.txt') (@("URL: http://127.0.0.1:8088/wp-admin/", 'Username: boom_trial_admin', "Password: $password") -join [Environment]::NewLine)
    Write-Host '恢复完成。后台密码已保存在 wordpress-local/admin-credentials.txt。'
    Write-Host '启动网站：'
    Write-Host "& '$php' -c '$phpIni' -S 127.0.0.1:8088 -t '$WpRoot' '$(Join-Path $WpLocal 'router.php')'"
} finally {
    Remove-Item Env:\MYSQL_PWD -ErrorAction SilentlyContinue
}
