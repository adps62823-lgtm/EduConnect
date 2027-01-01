import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { KeyRound, LockKeyhole, Mail } from 'lucide-react'
import { authAPI } from '@/api'
import { Button, Input } from '@/components/ui'

export default function RecoverPassword() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ identifier: '', recovery_code: '', new_password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault(); setError(''); setMessage(''); setLoading(true)
    try {
      const result = await authAPI.recoverPassword(form)
      setMessage(result.message || 'Password updated. You can sign in now.')
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      setError(err.response?.data?.detail || 'The recovery details are not valid.')
    } finally { setLoading(false) }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><KeyRound size={22} /></div>
        <h1>Reset your password</h1>
        <p className="auth-subtitle">Use the backup code you saved in Settings.</p>
        <form onSubmit={submit} className="auth-form">
          <Input prefix={<Mail size={15} />} placeholder="Email or username" autoComplete="username" value={form.identifier} onChange={(e) => setForm({ ...form, identifier: e.target.value })} />
          <Input prefix={<KeyRound size={15} />} placeholder="EDU-XXXXXX-XXXXXX-XXXXXX" value={form.recovery_code} onChange={(e) => setForm({ ...form, recovery_code: e.target.value })} />
          <Input type="password" prefix={<LockKeyhole size={15} />} placeholder="New password" autoComplete="new-password" value={form.new_password} onChange={(e) => setForm({ ...form, new_password: e.target.value })} />
          {error && <div className="auth-error">{error}</div>}
          {message && <div className="auth-success">{message}</div>}
          <Button type="submit" disabled={loading}>{loading ? 'Updating…' : 'Update password'}</Button>
        </form>
        <p className="auth-switch"><Link to="/login">Back to sign in</Link></p>
      </div>
    </div>
  )
}
