const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'

export async function api(path, { method = 'GET', token, body, formData } = {}) {
  const headers = {}
  if (!formData) headers['Content-Type'] = 'application/json'
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: formData ? formData : body ? JSON.stringify(body) : undefined,
    cache: 'no-store'
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `HTTP ${res.status}`)
  }
  const ct = res.headers.get('content-type') || ''
  return ct.includes('application/json') ? res.json() : res.text()
}
