import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client.js'

export default function Result(){
  const { attemptId } = useParams()
  const [data,setData]=useState(null)
  const [err,setErr]=useState('')

  useEffect(()=>{(async()=>{
    try{ const r = await api('/api/exam/result/'+attemptId); setData(r) }catch(e){ setErr(e.message) }
  })()},[attemptId])

  if(err) return <p className="p-6 text-red-600">{err}</p>
  if(!data) return <p className="p-6">Loading...</p>

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-2">Exam Result</h2>
        <p className="text-center text-lg font-semibold mb-6">Score: {data.score} / {data.total}</p>

        <div className="space-y-4">
          {data.details?.map((d, i)=>(
            <div key={i} className="p-4 border rounded-xl">
              <p className="font-medium mb-2">Q{i+1}. {d.question}</p>
              <ul className="space-y-2">
                {d.options.map((opt, idx)=>{
                  const isCorrect = idx===d.correctAnswer
                  const isUser = idx===d.userAnswer
                  return (
                    <li key={idx} className={`px-3 py-2 rounded-lg ${isCorrect ? 'bg-green-100 text-green-700' : isUser ? 'bg-red-100 text-red-700' : 'bg-gray-50'}`}>
                      {opt.text} {isCorrect ? '✅' : isUser ? '❌' : ''}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Go Home</Link>
        </div>
      </div>
    </div>
  )
}
