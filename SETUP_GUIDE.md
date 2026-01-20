# Project Evaluator - Complete Setup Guide

## ✅ QUICK START (Recommended)

Simply double-click `start.bat` from the project root folder. This will:
1. Check MongoDB is running
2. Install dependencies if needed
3. Start Backend (Port 5000)
4. Start Frontend (Port 3001)

**That's it!** The app will open automatically.

---

## 📋 Requirements Before Starting

### 1. **MongoDB Must Be Running**
Before running the app, you must start MongoDB:

**Option A: Using MongoDB (Recommended)**
```bash
mongod
```
This starts MongoDB on `127.0.0.1:27017`

**Option B: Using MongoDB Atlas (Cloud)**
Change `MONGO_URI` in `backend/.env` to your cloud connection string

### 2. **Node.js Installed**
Make sure Node.js v16+ is installed:
```bash
node --version
npm --version
```

---

## 🚀 First Time Setup (If start.bat fails)

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install --legacy-peer-deps
cd ..
```

### Step 2: Install Frontend Dependencies
```bash
cd frontend
npm install --legacy-peer-deps
cd ..
```

### Step 3: Verify .env Files

**backend/.env** - Should contain:
```
MONGO_URI=mongodb://127.0.0.1:27017/project_evaluater
PORT=5000
JWT_SECRET=project_evaluater_secret_key_2026
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET_HERE
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
SESSION_SECRET=your_session_secret_key_here
FRONTEND_URL=http://localhost:3001
```

**frontend/.env** - Should contain:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
```

---

## 📖 Manual Start (If using start.bat doesn't work)

### Terminal 1 - Start MongoDB
```bash
mongod
```
(Keep this running)

### Terminal 2 - Start Backend
```bash
cd backend
npm start
```
You should see: `Server running on port 5000` ✅

### Terminal 3 - Start Frontend
```bash
cd frontend
npm start
```
The app will open at `http://localhost:3001` ✅

---

## 🔧 Environment Variables Explanation

### Backend (.env)
- `MONGO_URI` - MongoDB connection string
- `PORT` - Backend server port (5000)
- `JWT_SECRET` - Secret key for JWT tokens (don't share!)
- `GOOGLE_CLIENT_ID/SECRET` - For Google OAuth (optional, can be ignored)
- `SESSION_SECRET` - Session management secret
- `FRONTEND_URL` - Frontend app URL for CORS

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_GOOGLE_CLIENT_ID` - For Google login button (optional)

---

## 🌐 Features Configured

✅ **Authentication**
- Email/Password login & signup
- JWT tokens (7-day expiry)
- Forgot/Reset password
- Google OAuth ready (configure Google credentials to enable)

✅ **Projects Management**
- Create, read, update, delete projects
- Project evaluation with detailed scores
- React Query caching for performance

✅ **Dashboard**
- Project statistics
- Project listing with filters
- Real-time project cards
- Analytics view
- Settings page
- My Projects page
- Generate Questions feature

✅ **UI/UX**
- Dark/Light mode toggle (fully functional)
- Responsive design (mobile, tablet, desktop)
- Sidebar navigation (6 menu items)
- Professional styling with Tailwind CSS
- 3D animations on auth pages

✅ **Dark Mode**
- Click 🌙/☀️ in Dashboard header to toggle
- Persists across browser sessions
- Works on all pages

---

## 🐛 Troubleshooting

### "MongoDB Connection Failed"
**Solution:** Start MongoDB first
```bash
mongod
```

### "Port 5000 or 3001 already in use"
**Solution:** Kill the existing process
```bash
# Windows PowerShell (as Administrator)
taskkill /F /IM node.exe

# Or change ports in:
# Backend: backend/.env (PORT=5000)
# Frontend: Set environment variable before npm start
```

### "npm ERR! code ERESOLVE"
**Solution:** Already handled with `--legacy-peer-deps` flag

### Theme toggle not working
**Solution:** Already fixed in latest version. Restart the app:
```bash
# Kill the process
taskkill /F /IM node.exe

# Start again
# Double-click start.bat
```

### "Cannot find module"
**Solution:** Reinstall dependencies
```bash
cd backend && npm install --legacy-peer-deps && cd ..
cd frontend && npm install --legacy-peer-deps && cd ..
```

---

## 📝 Project Structure

```
project_evaluater/
├── backend/
│   ├── config/
│   │   └── googleAuth.js (Google OAuth config)
│   ├── controllers/ (API logic)
│   ├── models/ (Database schemas)
│   ├── routes/ (API endpoints)
│   ├── utils/ (Evaluation service)
│   ├── server.js (Main server file)
│   └── .env (Configuration)
├── frontend/
│   ├── src/
│   │   ├── components/ (React components)
│   │   ├── pages/ (Page components)
│   │   ├── hooks/ (Custom React hooks)
│   │   ├── context/ (Theme context)
│   │   ├── services/ (API services)
│   │   └── App.js (Main app file)
│   └── .env (Configuration)
└── start.bat (One-click startup)
```

---

## 🔑 Default Credentials (For Testing)

You can create a test account by:
1. Going to http://localhost:3001/signup
2. Enter any email and password
3. Create account
4. Login with those credentials

---

## 📞 Support

If you face any issues:
1. Check if MongoDB is running
2. Check if ports 5000 and 3001 are available
3. Delete `node_modules` folders and reinstall
4. Check console logs for specific error messages

---

## ✨ Last Updated
January 20, 2026

All features tested and working! 🎉
