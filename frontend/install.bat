@echo off
echo ==========================================
echo   School Management System - Frontend
echo   Installing Dependencies...
echo ==========================================
echo.

cd /d %~dp0

echo Installing npm packages...
call npm install

echo.
echo ==========================================
echo   Installation Complete!
echo ==========================================
echo.
echo Press any key to exit...
pause >nul
