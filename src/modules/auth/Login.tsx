import React, { useState } from 'react'
import Button from '@components/Button'
import Input from '@components/Input'
import { login } from '@services/auth.service'

export default function Login() {
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('admin')
  const [err, setErr] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ok = login(email, password)
    if (ok) location.href = '/'
    else setErr('Invalid credentials')
  }

  return (
    <div className="container" style={{maxWidth: 420}}>
      <div className="card">
        <h2>Welcome back</h2>
        <p className="muted">Sign in to your Billing ERP</p>
        <form onSubmit={onSubmit}>
          <div className="row">
            <Input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            <Input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            {err && <div style={{color:'salmon'}}>{err}</div>}
            <Button variant="primary" type="submit">Login</Button>
          </div>
        </form>
      </div>
    </div>
  )
}