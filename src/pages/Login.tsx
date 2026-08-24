import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

export default function Login() {
  const { session, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!loading && session) return <Navigate to="/" replace />

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setSubmitting(false)
    if (error) setError('אימייל או סיסמה שגויים')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-900 to-navy-700 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-800 text-xl text-gold-500">
            ◭
          </span>
          <div>
            <h1 className="text-lg font-bold text-navy-900">אבני דרך בנייה</h1>
            <p className="text-sm text-gray-500">מערכת ניהול לקוחות ופרויקטים</p>
          </div>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
            דוא״ל
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-normal outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20"
              placeholder="name@example.com"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
            סיסמה
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-normal outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-sm text-tag-red-fg">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-lg bg-gold-500 py-2 text-sm font-bold text-navy-900 transition hover:bg-gold-600 disabled:opacity-60"
          >
            {submitting ? 'מתחבר...' : 'התחברות'}
          </button>
        </form>
      </div>
    </div>
  )
}
