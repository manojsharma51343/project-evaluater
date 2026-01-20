# FIX FOR "Cannot connect to server" ERROR

## Problem
Frontend shows: **"❌ Error Loading Projects - Cannot connect to server. Make sure backend is running on port 5000"**

## Root Causes & Solutions

### 1. **MongoDB Not Running** ⚠️ (Most Common)
**Check:**
```
Windows + R → tasklist | find "mongod"
```

**Fix:**
```
1. Open Command Prompt as Administrator
2. Run: mongod
3. Wait for "waiting for connections on port 27017"
```

---

### 2. **Backend Crashed or Not Starting**
**Check:** Look at the Backend command window for errors

**Common Issues:**
- ❌ MongoDB connection failed
- ❌ Port 5000 already in use
- ❌ Missing dependencies

**Fix:**
```
1. Close the Backend window
2. Open backend folder: cd backend
3. Run: npm start
4. Look for error messages
```

---

### 3. **Port 5000 Already in Use**
**Check if port 5000 is in use:**
```
Windows + R → netstat -ano | find ":5000"
```

**Kill the process:**
```
taskkill /PID <process_id> /F
```

---

### 4. **Frontend .env Misconfigured**
**File:** `frontend/.env`

**Should contain:**
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
```

---

### 5. **Backend .env Missing or Wrong**
**File:** `backend/.env`

**Must have:**
```
MONGO_URI=mongodb://127.0.0.1:27017/project_evaluater
PORT=5000
JWT_SECRET=project_evaluater_secret_key_2026
SESSION_SECRET=your_session_secret_key_here
FRONTEND_URL=http://localhost:3001
```

---

## Step-by-Step Fix

### Step 1: Start MongoDB
```
1. Open Command Prompt (Admin)
2. Type: mongod
3. Leave it running
```

### Step 2: Start Backend
```
1. Open new Command Prompt
2. cd backend
3. npm start
4. Should see: "Server running on port 5000"
5. Should see: "MongoDB Connected ✅"
```

### Step 3: Start Frontend
```
1. Open another Command Prompt
2. cd frontend
3. npm start
4. Browser should open at http://localhost:3001
```

### Step 4: Test Connection
Open browser and visit:
- Backend health: http://localhost:5000/api/health
- Should see: `{"status":"OK","message":"Backend server is running"}`

---

## Quick Startup Command (Windows)

Simply run:
```
STARTUP.bat
```

This will:
1. ✅ Check MongoDB
2. ✅ Install dependencies
3. ✅ Start Backend + Frontend automatically

---

## If Still Not Working

**Check Backend Console for:**
```
❌ "MongoNetworkError" - MongoDB not running
❌ "EADDRINUSE" - Port 5000 in use
❌ Any other error message
```

**Share the error message for more specific help!**

---

## Important Files
- Backend config: `backend/.env`
- Frontend config: `frontend/.env`
- Backend startup: `backend/server.js`
- API service: `frontend/src/services/projectService.js`
