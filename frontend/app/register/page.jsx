'use client'
import { api } from '../../lib/api'
import { useState } from 'react'

export default function Register() {
  const [email, setEmail] = useState('user@example.com')
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('StrongPass!2025')
  const [error, setError] = useState('')
  const [ok, setOk] = useState(false)

  async function onSubmit(e){
    e.preventDefault()
    try{
      await api('/api/auth/register', { method:'POST', body: { email, full_name: fullName, password }})
      setOk(true)
    }catch(err){ setError(err.message) }
  }

  return (
    <main className="card">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      {ok ? <p>Registration successful. <a className="underline" href="/login">Log in</a>.</p> : (
        <form onSubmit={onSubmit} className="space-y-3">
          {error && <p className="text-red-600">{error}</p>}
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
          <input className="input" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Full name" />
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
          <button className="btn-primary" type="submit">Create account</button>
        </form>
      )}
    </main>
  )
}
