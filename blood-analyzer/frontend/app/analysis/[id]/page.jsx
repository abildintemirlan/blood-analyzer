'use client'
import { useEffect, useState } from 'react'
import { api } from '../../../lib/api'
import { getToken } from '../../../lib/auth'
import { useParams } from 'next/navigation'

export default function AnalysisDetail(){
  const params = useParams()
  const id = params.id
  const [analysis, setAnalysis] = useState(null)

  useEffect(()=>{
    (async ()=>{
      try{
        const mine = await api('/api/analyses/mine', { token: getToken() })
        const a = mine.find(x=> String(x.id) === String(id))
        setAnalysis(a || null)
      }catch{}
    })()
  },[id])

  if(!analysis) return <main className="card">Loading...</main>

  return (
    <main className="card">
      <h2 className="text-xl font-semibold mb-2">Analysis #{analysis.id}</h2>
      <p className="mb-2">{analysis.summary}</p>
      <pre className="bg-gray-100 p-3 rounded-xl overflow-auto text-sm">{JSON.stringify(analysis.findings, null, 2)}</pre>
    </main>
  )
}
