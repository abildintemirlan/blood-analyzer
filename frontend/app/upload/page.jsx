'use client'
import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { getToken } from '../../lib/auth'

export default function UploadPage(){
  const [file, setFile] = useState(null)
  const [uploads, setUploads] = useState([])
  const [analyses, setAnalyses] = useState([])
  const token = getToken()

  async function refresh(){
    try{ setAnalyses(await api('/api/analyses/mine', { token })) }catch{}
  }
  useEffect(()=>{ refresh() },[])

  async function onUpload(e){
    e.preventDefault()
    const fd = new FormData()
    fd.append('file', file)
    const res = await api('/api/uploads/pdf', { method:'POST', token, formData: fd })
    setUploads([res, ...uploads])
  }

  async function analyze(upload){
    const a = await api(`/api/analyses/run/${upload.id}`, { method:'POST', token })
    setAnalyses([a, ...analyses])
  }

  return (
    <main className="space-y-6">
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Upload PDF</h2>
        <form onSubmit={onUpload} className="space-y-3">
          <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files[0])} />
          <button className="btn-primary" type="submit">Upload</button>
        </form>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">My Analyses</h3>
        <ul className="list-disc pl-5 space-y-2">
          {analyses.map(a=> (
            <li key={a.id}>
              <a className="underline" href={`/analysis/${a.id}`}>Analysis #{a.id}</a> — {a.summary}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
