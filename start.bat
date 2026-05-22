@echo off
cd /d "%~dp0"
start "" cmd /k "pnpm dev"
timeout /t 3 /nobreak >nul
start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" http://localhost:5173
