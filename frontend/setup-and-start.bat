@echo off
echo ==========================================
echo   School Management System
echo   Complete Setup and Start
echo ==========================================
echo.

cd /d %~dp0

echo Step 1: Installing dependencies...
echo.
call npm install

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ==========================================
echo   Installation Complete!
echo ==========================================
echo.
echo Step 2: Starting development server...
echo.
echo Frontend will be available at: http://localhost:5173
echo Backend should be running at: http://localhost:9090
echo.
echo IMPORTANT: Make sure your backend is running on port 9090!
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev
