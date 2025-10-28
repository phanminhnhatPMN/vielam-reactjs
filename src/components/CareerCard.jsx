import React from 'react'

export default function CareerCard({career}){
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
      <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-700">{career.category}</span>
      <h3 className="text-xl font-semibold mt-3">{career.title}</h3>
      <p className="text-gray-600 mt-2">{career.description}</p>
      <p className="text-green-600 font-semibold mt-3">{career.salaryText}</p>
      <p className="text-sm text-gray-700 mt-2">{career.degree}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {career.skills.map((s,i)=>(<span key={i} className="text-sm bg-gray-100 px-3 py-1 rounded-full">{s}</span>))}
      </div>
      <button className="mt-4 w-full bg-gray-50 text-gray-700 border rounded-lg py-2 hover:bg-gray-100">
        Xem chi tiết
      </button>
    </div>
  )
}
