import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client.js'
import Timer from '../components/Timer.jsx'
import QuestionCard from '../components/QuestionCard.jsx'

export default function Exam(){
  const [loading,setLoading]=useState(true)
  const [attemptId,setAttemptId]=useState(null)
  const [questions,setQuestions]=useState([])
  const [current,setCurrent]=useState(0)
  const [answers,setAnswers]=useState({})
  const [durationSeconds,setDurationSeconds]=useState(600)
  const nav = useNavigate()

  useEffect(()=>{(async()=>{
    try{
      const d = await api('/api/exam/start', { method:'POST' })
      setAttemptId(d.attemptId)
      setQuestions(d.questions)
      setDurationSeconds(d.durationSeconds)
      setLoading(false)
    }catch(e){ alert(e.message) }
  })()},[])

  function onSelect(i){ const q=questions[current]; setAnswers(p=>({...p,[q._id]:i})) }

  async function submit(){
    const payload={ answers:Object.entries(answers).map(([qid,idx])=>({question:qid,selectedIndex:idx})) }
    try{
      const r = await api('/api/exam/submit', { method:'POST', body:payload })
      nav(`/result/${r.attemptId}`)
    }catch(e){ alert(e.message) }
  }

  if(loading) return <p className="p-6">Loading...</p>
  const q = questions[current]; const selected = answers[q?._id]

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Exam</h2>
          <Timer seconds={durationSeconds} onExpire={submit} />
        </div>

        {q && <QuestionCard q={q} idx={current} selected={selected} onSelect={onSelect} />}

        <div className="flex justify-between mt-6">
          <button onClick={()=>setCurrent(c=>Math.max(0,c-1))} disabled={current===0} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50">Previous</button>
          <div className="text-gray-600">Question {current+1} / {questions.length}</div>
          <button onClick={()=>setCurrent(c=>Math.min(questions.length-1,c+1))} disabled={current===questions.length-1} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">Next</button>
        </div>

        <div className="text-center mt-6">
          <button onClick={submit} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Submit Exam</button>
        </div>
      </div>
    </div>
  )
}
