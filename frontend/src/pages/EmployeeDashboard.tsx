import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Course = {
  id: number
  title: string
  description: string
}

type Test = {
  id: number
  title: string
  course: number
  question_count: number
  difficulty: string
  is_published: boolean
}

type Meeting = {
  id: number
  scheduled_at: string
  topic: string
  status: string
}

type DashboardData = {
  user: {
    id: number
    full_name: string
    email: string
    department: string | null
    position: string | null
  }
  courses: Course[]
  tests: Test[]
  upcoming_meetings: Meeting[]
  stats: {
    total_courses: number
    total_tests: number
    upcoming_meetings_count: number
  }
}

export default function EmployeeDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get<DashboardData>('/api/employees/me/dashboard')
        setData(res.data)
      } catch (e) {
        setError('Не удалось загрузить дашборд сотрудника')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">Моё обучение</h1>
        <p className="text-sm text-slate-400">
          Продолжайте обучение, просматривайте назначенные курсы и тесты.
        </p>
      </header>

      {loading && <p className="text-sm text-slate-300">Загрузка...</p>}
      {error && <p className="text-sm text-rose-300">{error}</p>}

      {!loading && !error && data && (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">
                Курсы
              </div>
              <div className="text-2xl font-semibold text-white">
                {data.stats.total_courses}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">
                Тесты
              </div>
              <div className="text-2xl font-semibold text-white">
                {data.stats.total_tests}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">
                Ближайшие встречи
              </div>
              <div className="text-2xl font-semibold text-white">
                {data.stats.upcoming_meetings_count}
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-white mb-2">
                Назначенные курсы
              </h2>
              {data.courses.length === 0 && (
                <p className="text-sm text-slate-400">Курсы пока не назначены.</p>
              )}
              <ul className="space-y-2 text-sm text-slate-200">
                {data.courses.map((course) => (
                  <li
                    key={course.id}
                    className="flex items-start justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2"
                  >
                    <div>
                      <div className="font-medium">{course.title}</div>
                      {course.description && (
                        <p className="text-xs text-slate-400 line-clamp-2">
                          {course.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-white mb-2">
                Ближайшие встречи
              </h2>
              {data.upcoming_meetings.length === 0 && (
                <p className="text-sm text-slate-400">Запланированных встреч нет.</p>
              )}
              <ul className="space-y-2 text-sm text-slate-200">
                {data.upcoming_meetings.map((meeting) => (
                  <li
                    key={meeting.id}
                    className="flex items-start justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2"
                  >
                    <div>
                      <div className="font-medium">{meeting.topic}</div>
                      <p className="text-xs text-slate-400">
                        {new Date(meeting.scheduled_at).toLocaleString()}
                      </p>
                    </div>
                    <span className="text-[11px] uppercase tracking-wide text-slate-400">
                      {meeting.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
