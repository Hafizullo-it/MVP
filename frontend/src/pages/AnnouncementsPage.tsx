import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Announcement = {
  id: number
  title: string
  message: string
  audience_type: 'all' | 'department' | 'role' | 'user'
  target_department?: string | null
  target_role?: string | null
  target_user?: number | null
  created_by: number | null
  scheduled_at: string | null
  created_at: string
}

export default function AnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [audience, setAudience] = useState<Announcement['audience_type']>('all')
  const [targetDepartment, setTargetDepartment] = useState('')
  const [targetRole, setTargetRole] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get<Announcement[]>('/api/announcements')
        setItems(res.data)
      } catch (e) {
        setError('Не удалось загрузить объявления')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload: Partial<Announcement> = {
        title,
        message,
        audience_type: audience,
        target_department: audience === 'department' ? targetDepartment : undefined,
        target_role: audience === 'role' ? targetRole : undefined,
      }
      const res = await api.post<Announcement>('/api/announcements', payload)
      setItems((prev) => [res.data, ...prev])
      setTitle('')
      setMessage('')
      setAudience('all')
      setTargetDepartment('')
      setTargetRole('')
    } catch (e) {
      setError('Не удалось создать объявление (нужна роль администратора)')
    }
  }

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">Announcements</h1>
        <p className="text-sm text-slate-400">
          Company-wide and targeted announcements for departments, roles and users.
        </p>
      </header>

      <form
        onSubmit={handleCreate}
        className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-white">Create announcement</h2>
          <span className="text-[11px] uppercase tracking-wide text-slate-500">
            Admin only
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
          <div className="space-y-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              required
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              rows={3}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-400">
              Audience
            </label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value as Announcement['audience_type'])}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            >
              <option value="all">All users</option>
              <option value="department">Department</option>
              <option value="role">Role</option>
            </select>
            {audience === 'department' && (
              <input
                value={targetDepartment}
                onChange={(e) => setTargetDepartment(e.target.value)}
                placeholder="Department name"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                required
              />
            )}
            {audience === 'role' && (
              <input
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="Role (admin, mentor, employee, executive)"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                required
              />
            )}
            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-primary-600 hover:bg-primary-700 px-4 py-2 text-xs font-semibold text-white shadow-sm"
            >
              Publish
            </button>
          </div>
        </div>
      </form>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
        {loading && <p className="text-sm text-slate-300">Loading...</p>}
        {error && <p className="text-sm text-rose-300">{error}</p>}

        {!loading && !error && items.length === 0 && (
          <p className="text-sm text-slate-400">No announcements yet.</p>
        )}

        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-200"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-slate-50">{item.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {new Date(item.created_at).toLocaleString()}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-wide text-slate-500">
                  {item.audience_type}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-200 whitespace-pre-wrap">
                {item.message}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
