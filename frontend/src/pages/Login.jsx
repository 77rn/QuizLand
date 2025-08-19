import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../store/auth.jsx'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [err,setErr] = useState('')

  async function onSubmit(e){
    e.preventDefault()
    try{ await login(email,password); nav('/') }catch(e){ setErr(e.message) }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <input className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input type="password" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Login</button>
          {err && <p className="text-sm text-red-600">{err}</p>}
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">No account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link></p>
      </div>
    </div>
  )
}
