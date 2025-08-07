'use client'
import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { getToken, clearToken } from '../../lib/auth'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function Dashboard(){
  const [stats, setStats] = useState({ total_users: 0, total_uploads: 0, total_analyses: 0 })
  const [me, setMe] = useState(null)

  useEffect(()=>{
    (async ()=>{
      try {
        const token = getToken()
        const m = await api('/api/users/me', { token })
        setMe(m)
      } catch {}
      try { setStats(await api('/api/stats/summary')) } catch {}
    })()
  },[])

  const data = [
    { name: 'Users', value: stats.total_users },
    { name: 'Uploads', value: stats.total_uploads },
    { name: 'Analyses', value: stats.total_analyses },
  ]

  return (
    <main className="space-y-4">
      <div className="card">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <div className="space-x-2">
            {me ? <span className="text-sm">Signed in as {me.email}</span> : <a className="underline" href="/login">Sign in</a>}
            {me && <button className="btn" onClick={()=>{clearToken(); location.href='/'}}>Sign out</button>}
          </div>
        </div>
        <div className="h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="value" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">Quick links</h3>
        <div className="space-x-4">
          <a className="underline" href="/upload">Upload PDF</a>
          <a className="underline" href="/settings">Edit Profile</a>
          <a className="underline" href="/admin">Admin Panel</a>
        </div>
      </div>
    </main>
  )
}
