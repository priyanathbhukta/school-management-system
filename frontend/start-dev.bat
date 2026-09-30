@echo off
echo ==========================================
echo   School Management System - Frontend
echo   Starting Development Server...
echo ==========================================
echo.

cd /d %~dp0

echo Checking if node_modules exists...
if not exist "node_modules\" (
    echo.
    echo ERROR: Dependencies not installed!
    echo Please run install.bat first.
    echo.
    pause
    exit /b 1
)

echo.
echo Starting Vite dev server...
echo Frontend will be available at: http://localhost:5173
echo Backend should be running at: http://localhost:9090
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev
