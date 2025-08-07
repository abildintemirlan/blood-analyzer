'use client'
import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { getToken } from '../../lib/auth'

export default function Settings(){
  const [me, setMe] = useState(null)
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const token = getToken()

  useEffect(()=>{
    (async ()=>{
      try { const u = await api('/api/users/me', { token }); setMe(u); setFullName(u.full_name || '') } catch {}
    })()
  },[])

  async function onSave(e){
    e.preventDefault()
    await api('/api/users/me', { method:'PUT', token, body: { full_name: fullName || null, password: password || null }})
    alert('Saved')
  }

  if(!me) return <main className="card">Please log in.</main>

  return (
    <main className="card">
      <h2 className="text-xl font-semibold mb-4">Personal Info</h2>
      <form onSubmit={onSave} className="space-y-3">
        <div>
          <label className="block text-sm">Email</label>
          <input className="input" value={me.email} disabled />
        </div>
        <div>
          <label className="block text-sm">Full name</label>
          <input className="input" value={fullName} onChange={e=>setFullName(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">New password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn-primary" type="submit">Save changes</button>
      </form>
    </main>
  )
}
