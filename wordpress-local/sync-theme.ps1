$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$site = Join-Path $PSScriptRoot 'wordpress'
$theme = Join-Path $site 'wp-content\themes\boom-trial'
$build = Join-Path $project 'dist'
if (!(Test-Path -LiteralPath (Join-Path $build '.vite\manifest.json'))) {
    throw 'Missing Vite build manifest.'
}
$assets = Join-Path $theme 'assets'
New-Item -ItemType Directory -Force -Path $assets | Out-Null
Copy-Item -Path "$project\public\*" -Destination $site -Recurse -Force
Copy-Item -Path "$project\wordpress-theme\boom-trial\*" -Destination $theme -Recurse -Force
Copy-Item -LiteralPath "$build\assets" -Destination $assets -Recurse -Force
Copy-Item -LiteralPath "$build\.vite" -Destination $assets -Recurse -Force
