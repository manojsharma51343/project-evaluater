@echo off
chcp 65001 >nul
cls

echo.
echo ========================================
echo   DIAGNOSTIC REPORT
echo ========================================
echo.

REM Check MongoDB
echo 1. Checking MongoDB...
tasklist | find /i "mongod" >nul
if errorlevel 1 (
    echo   ❌ MongoDB is NOT running
) else (
    echo   ✅ MongoDB is running
)

REM Check if port 5000 is in use
echo.
echo 2. Checking if port 5000 is available...
netstat -ano | find ":5000" >nul
if errorlevel 1 (
    echo   ✅ Port 5000 is free
) else (
    echo   ❌ Port 5000 is already in use
    echo   Run: netstat -ano | find ":5000"
)

REM Check if port 3001 is in use
echo.
echo 3. Checking if port 3001 is available...
netstat -ano | find ":3001" >nul
if errorlevel 1 (
    echo   ✅ Port 3001 is free
) else (
    echo   ❌ Port 3001 is already in use
)

REM Check backend dependencies
echo.
echo 4. Checking backend dependencies...
if exist "backend\node_modules" (
    echo   ✅ backend\node_modules exists
) else (
    echo   ❌ backend\node_modules NOT found - run: cd backend && npm install
)

REM Check frontend dependencies
echo.
echo 5. Checking frontend dependencies...
if exist "frontend\node_modules" (
    echo   ✅ frontend\node_modules exists
) else (
    echo   ❌ frontend\node_modules NOT found - run: cd frontend && npm install
)

REM Check .env files
echo.
echo 6. Checking .env files...
if exist "backend\.env" (
    echo   ✅ backend\.env exists
) else (
    echo   ❌ backend\.env NOT found
)

if exist "frontend\.env" (
    echo   ✅ frontend\.env exists
) else (
    echo   ❌ frontend\.env NOT found
)

echo.
echo ========================================
echo.
echo NEXT STEPS:
echo.
echo If MongoDB is not running:
echo   1. Open Command Prompt (Admin)
echo   2. Run: mongod
echo.
echo If dependencies are missing:
echo   cd backend && npm install
echo   cd frontend && npm install
echo.
echo To start the application:
echo   Run: STARTUP.bat
echo.
echo ========================================
echo.

pause
