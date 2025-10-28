import React from 'react'

export default function CareerFilter({query,onQuery,categories,category,onCategory,sort,onSort}){
  return (
    <div className="flex flex-wrap gap-3 justify-between items-center p-4 bg-white shadow-sm rounded-xl mb-6">
      <div className="flex gap-3 items-center">
        <input type="text" value={query} onChange={e=>onQuery(e.target.value)}
          placeholder="Tìm kiếm nghề nghiệp..." className="border rounded-lg px-4 py-2 w-64"/>
        <select value={category} onChange={e=>onCategory(e.target.value)} className="border rounded-lg px-3 py-2">
          {categories.map((c,i)=>(<option key={i} value={c}>{c}</option>))}
        </select>
      </div>
      <div className="flex gap-3 items-center">
        <label className="text-sm text-gray-600">Sắp xếp theo lương:</label>
        <select value={sort} onChange={e=>onSort(e.target.value)} className="border rounded-lg px-3 py-2">
          <option value="none">Mặc định</option>
          <option value="asc">Lương thấp → cao</option>
          <option value="desc">Lương cao → thấp</option>
        </select>
      </div>
    </div>
  )
}
