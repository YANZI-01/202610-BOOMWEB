@echo off
setlocal
pushd "%~dp0"
call npm.cmd run build
if errorlevel 1 goto failed
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0wordpress-local\sync-theme.ps1"
if errorlevel 1 goto failed
echo WordPress theme updated. Refresh the page to see your changes.
popd
exit /b 0
:failed
echo Build or sync failed. Check the output above.
pause
popd
exit /b 1
