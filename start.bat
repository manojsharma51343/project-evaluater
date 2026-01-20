@echo off
chcp 65001 >nul
cls

echo ========================================
echo   PROJECT EVALUATOR - COMPLETE STARTUP
echo ========================================
echo.
echo Starting Backend & Frontend...
echo.

REM Check MongoDB
echo Checking MongoDB status...
tasklist | find /i "mongod" >nul
if errorlevel 1 (
    echo ⚠️  MongoDB is not running. Please start MongoDB first!
    echo.
    echo To start MongoDB:
    echo   1. Open Command Prompt as Administrator
    echo   2. Run: mongod
    echo.
    pause
    exit /b 1
) else (
    echo ✅ MongoDB is running
)

REM Check and install backend dependencies
echo.
echo Checking backend dependencies...
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install --legacy-peer-deps
    cd ..
    echo ✅ Backend dependencies installed
) else (
    echo ✅ Backend dependencies ready
)

REM Check and install frontend dependencies
echo.
echo Checking frontend dependencies...
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install --legacy-peer-deps
    cd ..
    echo ✅ Frontend dependencies installed
) else (
    echo ✅ Frontend dependencies ready
)

echo.
echo ========================================
echo ✅ ALL CHECKS PASSED
echo ========================================
echo.
echo Starting services in 3 seconds...
echo.
echo 🔵 Backend will start on PORT 5000
echo 🔵 Frontend will start on PORT 3001
echo.
echo Keep this window open while working!
echo.
timeout /t 3 /nobreak

REM Start backend in new window
echo.
echo Starting BACKEND...
start "Project Evaluator - BACKEND (PORT 5000)" cmd /k "cd backend && npm start"

REM Wait for backend to initialize
timeout /t 5 /nobreak

REM Start frontend in new window
echo Starting FRONTEND...
start "Project Evaluator - FRONTEND (PORT 3001)" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo ✅ Services are starting...
echo ========================================
echo.
echo Frontend will open at: http://localhost:3001
echo Backend API at: http://localhost:5000
echo.
echo Wait 30-60 seconds for services to fully load.
echo.
timeout /t 5

exit
