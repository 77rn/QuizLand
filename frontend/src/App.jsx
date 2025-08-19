import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from './store/auth.jsx'

export default function App(){
  const { user, logout } = useAuth()
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg p-8 bg-white rounded-2xl shadow-xl text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">LeadMasters Exam</h1>
        <p className="text-gray-600 mb-6">Sharpen your skills with timed MCQs</p>
        {user ? (
          <>
            <p className="text-lg mb-6">Welcome, <b>{user.name}</b></p>
            <div className="flex items-center justify-center gap-3">
              <Link to="/exam" className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Start Exam</Link>
              <button onClick={logout} className="px-5 py-2.5 bg-gray-200 rounded-lg hover:bg-gray-300">Logout</button>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center gap-3">
            <Link to="/login" className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Login</Link>
            <Link to="/register" className="px-5 py-2.5 bg-gray-200 rounded-lg hover:bg-gray-300">Register</Link>
          </div>
        )}
      </div>
    </div>
  )
}
