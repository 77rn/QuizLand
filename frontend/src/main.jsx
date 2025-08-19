import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Exam from './pages/Exam.jsx'
import Result from './pages/Result.jsx'
import { AuthProvider, useAuth } from './store/auth.jsx'

function PrivateRoute({ children }){
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/exam" element={<PrivateRoute><Exam /></PrivateRoute>} />
          <Route path="/result/:attemptId" element={<PrivateRoute><Result /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
