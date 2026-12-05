$ErrorActionPreference = 'Stop'
$dbExe = Join-Path $PSScriptRoot 'runtime\mariadb-11.4.14-winx64\bin\mariadbd.exe'
$phpExe = Join-Path $PSScriptRoot 'runtime\php\php.exe'

function Start-LocalListener($exe, $arguments, $port, $logName) {
    $listener = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue
    if ($listener) {
        $process = Get-Process -Id $listener[0].OwningProcess
        if ($process.Path -ne $exe -or $listener[0].LocalAddress -ne '127.0.0.1') {
            throw "Port $port is in use by another process."
        }
        return
    }
    $process = Start-Process -FilePath $exe -ArgumentList $arguments -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru -RedirectStandardError "$PSScriptRoot\$logName.log"
    for ($i = 0; $i -lt 100; $i++) {
        if ($process.HasExited) { throw "$logName exited. Check $logName.log in wordpress-local." }
        $client = New-Object Net.Sockets.TcpClient
        try {
            $client.Connect('127.0.0.1', $port)
            return
        } catch [Net.Sockets.SocketException] {
            Start-Sleep -Milliseconds 200
        } finally { $client.Dispose() }
    }
    throw "Timed out waiting for port $port."
}

Start-LocalListener $dbExe '--defaults-file=db/my.ini --bind-address=127.0.0.1 --port=3307 --console' 3307 'mariadb-local'
Start-LocalListener $phpExe '-c php-local.ini -S 127.0.0.1:8088 -t wordpress router.php' 8088 'php-local'
Write-Host 'BOOM WordPress is running at http://127.0.0.1:8088/'
