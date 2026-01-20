@echo off
chcp 65001 >nul
cls

echo.
echo ========================================
echo   PROJECT EVALUATOR - STARTUP
echo ========================================
echo.

REM Check if MongoDB is running
echo Checking MongoDB status...
tasklist | find /i "mongod" >nul
if errorlevel 1 (
    echo.
    echo ❌ MongoDB is NOT running!
    echo.
    echo SOLUTION: Start MongoDB first
    echo 1. Open Command Prompt as Administrator
    echo 2. Run: mongod
    echo.
    echo Then run this script again.
    echo.
    pause
    exit /b 1
) else (
    echo ✅ MongoDB is running
    echo.
)

REM Install dependencies if needed
echo Checking dependencies...
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

echo.
echo ========================================
echo ✅ Starting Services
echo ========================================
echo.

REM Start Backend
echo Starting BACKEND on port 5000...
start "Backend - PORT 5000" cmd /k "title Backend Server & cd backend && npm start"
timeout /t 4 /nobreak

REM Start Frontend  
echo Starting FRONTEND on port 3001...
start "Frontend - PORT 3001" cmd /k "title Frontend Server & cd frontend && npm start"

echo.
echo ========================================
echo.
echo Services are starting. Please wait...
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3001
echo.
echo If you see "Cannot connect to server" error:
echo - Wait 10-15 seconds for backend to fully initialize
echo - Check that MongoDB is running
echo - Check the Backend window for any error messages
echo.
echo ========================================
echo.

timeout /t 10
