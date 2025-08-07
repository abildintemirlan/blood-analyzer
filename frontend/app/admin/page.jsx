'use client'
import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { getToken } from '../../lib/auth'

export default function Admin(){
  const [users, setUsers] = useState([])
  const [analyses, setAnalyses] = useState([])
  const token = getToken()

  useEffect(()=>{
    (async ()=>{
      try { setUsers(await api('/api/admin/users', { token })) } catch {}
      try { setAnalyses(await api('/api/admin/analyses', { token })) } catch {}
    })()
  },[])

  return (
    <main className="space-y-6">
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Users</h2>
        <table className="w-full text-sm">
          <thead><tr><th className="text-left">ID</th><th className="text-left">Email</th><th>Role</th></tr></thead>
          <tbody>
            {users.map(u=> (
              <tr key={u.id}><td>{u.id}</td><td>{u.email}</td><td className="text-center">{u.role}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Analyses</h2>
        <ul className="list-disc pl-5 space-y-1">
          {analyses.map(a=> (
            <li key={a.id}>#{a.id} — user {a.owner_id} — {a.summary}</li>
          ))}
        </ul>
      </div>
    </main>
  )
}
