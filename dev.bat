@echo off
cd /d "%~dp0"
echo Stopping any existing Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul
echo Starting Next.js...
node node_modules\next\dist\bin\next dev
pause
