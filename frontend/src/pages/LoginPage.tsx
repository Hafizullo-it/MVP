import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post<{ access: string; refresh: string }>('/api/auth/login/', {
        email,
        password,
      })
      localStorage.setItem('access_token', res.data.access)
      localStorage.setItem('refresh_token', res.data.refresh)
      navigate('/')
    } catch (err: unknown) {
      const messageFromServer =
        err &&
        typeof err === 'object' &&
        'response' in err &&
        (err as { response?: { data?: unknown } }).response?.data
          ? (err as { response: { data: unknown } }).response.data
          : null

      const serverText =
        typeof messageFromServer === 'string'
          ? messageFromServer
          : messageFromServer && typeof messageFromServer === 'object'
            ? (messageFromServer as { detail?: string; non_field_errors?: string[] }).detail ??
              (messageFromServer as { non_field_errors?: string[] }).non_field_errors?.[0]
            : null

      setError(
        serverText ? String(serverText) : 'Ошибка входа. Проверьте email и пароль.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/50">
        <h1 className="text-2xl font-semibold text-white mb-2">Вход</h1>
        <p className="text-sm text-slate-400 mb-6">
          Используйте корпоративную почту для доступа к AI LMS.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-lg bg-rose-500/15 border border-rose-500/40 px-3 py-2 text-sm text-rose-300">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              placeholder="you@company.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary-600 hover:bg-primary-700 disabled:opacity-60 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors"
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
      </div>
    </div>
  )
}
