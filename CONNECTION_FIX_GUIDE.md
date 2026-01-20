# CONNECTION ERROR - COMPLETE SOLUTION GUIDE

## Error Message
```
❌ Error Loading Projects
Cannot connect to server. Make sure backend is running on port 5000
```

---

## QUICK FIX (Do This First!)

### Step 1: Start MongoDB
```
1. Press Windows + R
2. Type: cmd
3. Type: mongod
4. Leave this window open
```

### Step 2: Run Startup Script
```
Simply double-click: STARTUP.bat
```

**Done!** The app should now work.

---

## What Was Fixed

### 1. ✅ Backend Improvements
- Added health check endpoint at `/api/health`
- Better error handling and logging
- Improved startup messages

### 2. ✅ Frontend Improvements  
- Better error messages when backend is unreachable
- Improved timeout handling
- Better network error detection

### 3. ✅ Helper Scripts
- `STARTUP.bat` - One-click startup
- `DIAGNOSE.bat` - Checks all dependencies and ports
- `FIX_CONNECTION_ERROR.md` - Troubleshooting guide

---

## If STARTUP.bat Still Fails

### Run Diagnosis
```
Double-click: DIAGNOSE.bat
```

This will tell you exactly what's wrong.

---

## Manual Startup (If Scripts Don't Work)

### Window 1 - MongoDB
```
mongod
```
Wait for: "waiting for connections on port 27017"

### Window 2 - Backend
```
cd backend
npm start
```
Should see:
- ✅ Server running on port 5000
- ✅ MongoDB Connected ✅

### Window 3 - Frontend  
```
cd frontend
npm start
```
Browser opens at http://localhost:3001

---

## Verify It's Working

### Test 1: Check Backend Health
```
Open browser: http://localhost:5000/api/health
Should see: {"status":"OK","message":"Backend server is running"}
```

### Test 2: Check API Connection
```
Open browser: http://localhost:3001
Should load without "Cannot connect to server" error
```

---

## Common Issues & Fixes

### Issue 1: MongoDB Error
**Error:** `MongoNetworkError` in backend console

**Fix:**
```
1. Start MongoDB: mongod
2. Restart backend
```

### Issue 2: Port 5000 Already in Use
**Error:** `EADDRINUSE: address already in use :::5000`

**Fix:**
```
1. Close other apps using port 5000
2. Or: taskkill /F /IM node.exe (kills all Node processes)
3. Restart backend
```

### Issue 3: Port 3001 Already in Use
**Error:** `EADDRINUSE: address already in use :::3001`

**Fix:**
```
Same as above for port 3001
```

### Issue 4: Dependencies Missing
**Error:** `Cannot find module` in console

**Fix:**
```
Backend:
  cd backend
  npm install

Frontend:
  cd frontend
  npm install
```

### Issue 5: .env Files Missing
**Error:** Various connection errors

**Fix:**
Files should exist:
- `backend/.env`
- `frontend/.env`

(They are already created and configured)

---

## File Changes Made

### 1. `backend/server.js`
- Added health check endpoint
- Better error handling
- Improved logging

### 2. `frontend/src/services/projectService.js`
- Better network error messages
- Improved timeout handling
- Better error detection

### 3. New Files Created
- `STARTUP.bat` - Automatic startup
- `DIAGNOSE.bat` - Diagnostic tool
- `FIX_CONNECTION_ERROR.md` - This guide

---

## Technology Stack

| Component | Port | Status |
|-----------|------|--------|
| MongoDB | 27017 | Must be running |
| Backend (Node/Express) | 5000 | Controlled by STARTUP.bat |
| Frontend (React) | 3001 | Controlled by STARTUP.bat |

---

## Project Structure

```
project evaluater/
├── backend/
│   ├── server.js (✅ Updated)
│   ├── .env (✅ Already configured)
│   ├── package.json
│   └── controllers/
│       └── projectController.js
├── frontend/
│   ├── src/
│   │   └── services/
│   │       └── projectService.js (✅ Updated)
│   ├── .env (✅ Already configured)
│   └── package.json
├── STARTUP.bat (✅ New)
├── DIAGNOSE.bat (✅ New)
└── FIX_CONNECTION_ERROR.md (✅ New)
```

---

## Getting Help

### Check These First:
1. ✅ MongoDB running? → `mongod`
2. ✅ Ports available? → Run `DIAGNOSE.bat`
3. ✅ Dependencies installed? → `npm install` in each folder
4. ✅ Backend console for errors → Look for red error messages

### Debug Logs:
- Backend logs appear in Backend window
- Frontend logs appear in browser console (F12)
- MongoDB logs appear in MongoDB window

---

## Success Indicators

You'll know it's working when:
1. ✅ Backend window shows: "Server running on port 5000"
2. ✅ Backend window shows: "MongoDB Connected ✅"
3. ✅ Frontend opens in browser at http://localhost:3001
4. ✅ No error messages in browser console
5. ✅ Projects load without "Cannot connect to server" error

---

## What to Do Next

1. **First Time Only:**
   - Run `STARTUP.bat`
   - Wait 30 seconds for everything to start
   - Browser should open to http://localhost:3001

2. **Every Time You Close:**
   - Just run `STARTUP.bat` again
   - Or manually start:
     - MongoDB in one window: `mongod`
     - Backend in another: `cd backend && npm start`
     - Frontend in another: `cd frontend && npm start`

3. **If Something Breaks:**
   - Run `DIAGNOSE.bat` to find the problem
   - Check error messages in the windows
   - Restart the service that's failing

---

**That's it! You should be all set now.** 🎉
