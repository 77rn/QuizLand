import React from 'react'

export default function QuestionCard({ q, idx, selected, onSelect }){
  return (
    <div className="p-5 border rounded-xl bg-white">
      <h3 className="text-lg font-semibold mb-3">Q{idx+1}. {q.text}</h3>
      <div className="grid gap-2">
        {q.options.map((opt, i)=>(
          <button key={i}
            onClick={()=>onSelect(i)}
            className={`text-left px-4 py-2 rounded-lg border transition ${
              selected===i ? 'bg-blue-50 border-blue-500' : 'bg-gray-50 hover:bg-gray-100 border-gray-300'
            }`}
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  )
}
