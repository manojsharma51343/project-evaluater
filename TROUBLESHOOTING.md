# Project Evaluator - Troubleshooting Guide

## ✅ If "Something went wrong" appears:

### 1. **Check Browser Console**
   - Press `F12` or `Ctrl+Shift+I`
   - Go to "Console" tab
   - Look for the actual error message
   - Share the error message to debug

### 2. **Make sure Backend is Running**
   ```bash
   cd backend
   npm start
   ```
   - Should see: "Server running on port 5000"
   - Should see: "MongoDB Connected ✅"

### 3. **Clear Browser Cache**
   - Press `Ctrl+Shift+Delete`
   - Select "Cookies and cached images"
   - Click "Clear data"

### 4. **Hard Refresh Page**
   - Press `Ctrl+F5` (or `Cmd+Shift+R` on Mac)
   - This clears cache and reloads

### 5. **Check if MongoDB is Connected**
   - Make sure `.env` file exists in backend folder
   - Should have `MONGO_URI=your_mongodb_connection_string`

---

## 🚀 How to Start the App

### Option 1: Using start.bat (Windows)
```
Double-click start.bat in the root folder
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd frontend
npm start
```

### Option 3: Concurrent (from root)
```bash
npm start
```

---

## 🔍 Common Errors & Solutions

### Error: "Cannot connect to server"
- ✅ Backend is not running on port 5000
- ✅ Check `frontend/.env` file has correct URL

### Error: "User not found"
- ✅ Email doesn't exist - create a new account
- ✅ Check MongoDB connection

### Error: "Invalid credentials"
- ✅ Wrong password - try "Forgot Password"
- ✅ Check caps lock is off

### Page is blank after login
- ✅ Projects API is not responding
- ✅ Hard refresh: Ctrl+F5
- ✅ Check backend is running

---

## 📊 App URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Projects:** http://localhost:5000/api/projects
- **Auth:** http://localhost:5000/api/auth

---

## 💾 Project Structure

```
project-evaluater/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Project.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── projectController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── projectRoutes.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── SignUp.js
│   │   │   ├── SignIn.js
│   │   │   ├── ForgotPassword.js
│   │   │   ├── ResetPassword.js
│   │   │   └── Dashboard.js
│   │   ├── components/
│   │   │   ├── ProjectForm.js
│   │   │   ├── ProjectList.js
│   │   │   ├── ProjectCard.js
│   │   │   └── ErrorBoundary.js
│   │   ├── services/
│   │   │   └── projectService.js
│   │   └── App.js
│   └── .env
└── start.bat
```

---

## 🆘 Still Getting Errors?

1. **Check Browser Console (F12)**
   - Copy the exact error message
   
2. **Check Backend Console**
   - Look for database errors
   - Look for API errors
   
3. **Restart Everything**
   - Close both terminals
   - `npm start` again
   
4. **Clear npm cache**
   ```bash
   npm cache clean --force
   cd frontend && npm install && cd ..
   cd backend && npm install && cd ..
   ```

---

Made with ❤️ - Good luck! 🚀
