# 🚀 Quick Start Guide - Project Evaluator

## Prerequisites
- Node.js v18+
- MongoDB (running on localhost:27017)
- Modern web browser

## Installation & Running

### 1. **Backend Setup**
```bash
cd backend
npm install
node server.js
```
Backend will start on `http://localhost:5000`

### 2. **Frontend Setup** (in new terminal)
```bash
cd frontend
npm install
npm start
```
Frontend will open at `http://localhost:3000`

## Features

### 📝 **Signup/Signin**
- Create account with email and password
- Secure login with JWT tokens
- Password reset functionality

### 🎯 **Project Evaluation**
1. Click **"🚀 Evaluate Project"** button
2. Fill in:
   - Project Title
   - Technology Stack (multi-select)
   - Problem Statement
   - Additional Notes (mention: tests, docs, error handling, logging, etc.)
   - Optional: ZIP file upload
3. Submit for evaluation

### 📊 **View Results**
Results include:
- **Overall Score**: 0-100%
- **Project Level**: Beginner/Intermediate/Advanced/Professional
- **Breakdown**: Tech, Complexity, Problem, Code Quality, Architecture
- **Strengths**: What you did well
- **Weaknesses**: Areas to improve
- **Suggestions**: Specific actions to improve
- **15 Questions**: For comprehensive evaluation
- **Internet Check**: Plagiarism detection

## Evaluation Scoring

### How It Works

Each project is evaluated across 5 dimensions:

| Dimension | Points | What It Measures |
|-----------|--------|-----------------|
| Tech Stack | 0-25 | Technologies used (frameworks, tools, databases) |
| Complexity | 0-15 | How many different technologies combined |
| Problem | 0-20 | How well problem is defined (clarity) |
| Code Quality | 0-20 | Tests, docs, error handling, logging |
| Architecture | 0-20 | Scalability, security, monitoring patterns |

### Levels

- **Beginner** (0-44%): Basic projects, single tech, CRUD operations
- **Intermediate** (45-64%): Multiple techs, some advanced features
- **Advanced** (65-84%): Microservices, scaling, comprehensive testing
- **Professional** (85-100%): Enterprise patterns, AI/ML, advanced monitoring

### Tips to Improve Score

**🔧 For Tech Stack:**
- Use multiple complementary technologies
- Include frontend + backend + database
- Consider Docker for containerization

**🔨 For Complexity:**
- Add more technologies (aim for 5-7)
- Implement advanced patterns
- Use message queues, caching layers

**📝 For Problem Definition:**
- Write detailed problem statements
- Explain what problem is being solved
- Be specific about use cases

**💻 For Code Quality:**
- Write unit tests (Jest, pytest, mocha)
- Document code and API (README, Swagger)
- Implement error handling and logging
- Validate all user inputs

**🏗️ For Architecture:**
- Design for scalability (horizontal scaling)
- Implement security (JWT, OAuth2)
- Add monitoring and logging (Prometheus, ELK)
- Plan high availability (load balancing, redundancy)

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/signin` - Login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Projects
- `POST /api/projects/evaluate` - Evaluate new project
- `GET /api/projects/:id/evaluation` - Get evaluation results
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Example Evaluations

### ❌ Weak (15% Score)
```
Title: Calculator
Tech: JavaScript
Problem: Basic calculator
Notes: None
```
**Issues**: Single tech, no advanced features, minimal documentation

### ✅ Good (65% Score)
```
Title: User Management System
Tech: React, Node.js, MongoDB, Express, Docker
Problem: Create scalable user authentication and management system with role-based access control
Notes: Includes unit tests with Jest, comprehensive documentation, error handling, and logging
```
**Strengths**: Multiple techs, clear problem, documented, tested

### ⭐ Excellent (90% Score)
```
Title: Real-time Analytics Platform
Tech: React, Next.js, Node.js, MongoDB, PostgreSQL, Redis, Docker, Kubernetes, GraphQL
Problem: Process millions of events in real-time with predictive analytics and real-time dashboards
Notes: Complete test suite, extensive API documentation, Sentry error tracking, ELK logging, Redis caching, Kubernetes deployment, OAuth2 security, load balancing, health checks, monitoring with Prometheus
```
**Strengths**: Enterprise architecture, comprehensive testing, production-ready

## Troubleshooting

### Backend won't start
```bash
# Kill existing Node processes
taskkill /f /im node.exe

# Check if MongoDB is running
# Should be on localhost:27017
```

### Frontend shows blank page
```bash
# Clear cache and restart
rm -rf node_modules
npm install
npm start
```

### JWT errors on signin
- Check `.env` file has proper formatting
- `PORT=5000` and `JWT_SECRET=...` should be on separate lines

### Database not connecting
- Ensure MongoDB is running
- Check MONGO_URI in `.env`: `mongodb://127.0.0.1:27017/project_evaluater`

## Contact & Support

For issues or questions about the evaluation system, refer to:
- `EVALUATION_IMPROVEMENTS.md` - Detailed scoring information
- Database logs - Check `backend/server.js` console output
- Browser console - Check `frontend` console for client-side errors

---

**Happy Evaluating! 🎉**
