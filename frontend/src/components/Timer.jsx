import React, { useEffect, useState } from 'react'

export default function Timer({ seconds, onExpire }){
  const [remaining, setRemaining] = useState(seconds)
  useEffect(()=>{ setRemaining(seconds) },[seconds])
  useEffect(()=>{
    const id = setInterval(()=>{
      setRemaining(r=>{
        if(r<=1){ clearInterval(id); onExpire?.(); return 0 }
        return r-1
      })
    },1000)
    return ()=>clearInterval(id)
  },[onExpire])
  const mm = String(Math.floor(remaining/60)).padStart(2,'0')
  const ss = String(remaining%60).padStart(2,'0')
  return <span className="px-3 py-1 bg-gray-900 text-white rounded-lg font-semibold">⏱ {mm}:{ss}</span>
}
