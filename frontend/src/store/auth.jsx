import React, { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api/client.js'

const Ctx = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)

  async function login(email, password){
    const u = await api('/api/auth/login', { method:'POST', body:{ email, password } })
    setUser(u)
  }
  async function register(name, email, password){
    const u = await api('/api/auth/register', { method:'POST', body:{ name, email, password } })
    setUser(u)
  }
  async function logout(){
    await api('/api/auth/logout', { method:'POST' })
    setUser(null)
  }

  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>
}

export function useAuth(){ return useContext(Ctx) }
