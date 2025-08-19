# QuizLand Exam App 🎯

An online examination platform built with **MERN stack** (MongoDB, Express.js, React, Node.js) and JWT authentication.  

Users can:  
- Register/Login securely  
- Attempt an exam with random questions from database  
- View score and review correct vs wrong answers  
- Timer-controlled exam session (default: 10 minutes)  

---

## 🚀 Tech Stack
- **Frontend:** React + TailwindCSS  
- **Backend:** Node.js + Express.js + MongoDB  
- **Auth:** JWT (stored in HttpOnly cookie)  

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/leadmasters-exam-full.git
cd leadmasters-exam-full
```

### Backend Setup
```bash
cd backend
npm install
```

#### create .env inside backend folder
```bash
PORT=4000
FRONTEND_ORIGIN=http://localhost:5173
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
COOKIE_NAME=lm_jwt
COOKIE_SECURE=false
MONGO_URI=mongodb://localhost:27017/leadmasters_exam
EXAM_DURATION_MINUTES=10
QUESTION_COUNT=10
```

#### seed sample questions
```bash
npm run seed
```

#### run backend
```bash
npm run dev
```

### Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

