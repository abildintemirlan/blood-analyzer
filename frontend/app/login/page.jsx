'use client'
import { setToken } from '../../lib/auth'
import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('AdminStrong!2025')
  const [error, setError] = useState('')

  async function onSubmit(e){
    e.preventDefault()
    try{
      const form = new URLSearchParams()
      form.append('username', email)
      form.append('password', password)
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString()
      })
      const data = await res.json()
      if(!res.ok) throw new Error(data.detail || 'Login failed')
      setToken(data.access_token)
      window.location.href = '/dashboard'
    }catch(err){
      setError(err.message)
    }
  }

  return (
    <main className="card">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button className="btn-primary" type="submit">Sign in</button>
      </form>
    </main>
  )
}
