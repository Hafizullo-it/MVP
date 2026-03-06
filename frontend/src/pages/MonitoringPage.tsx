import { useEffect, useState } from 'react'
import axios from 'axios'

type MonitoringRow = {
  employee: {
    id: number
    full_name: string
    email: string
    department: string | null
    position: string | null
  }
  course: {
    id: number
    title: string
  }
  progress_percent: string | number
  status: string
  risk_level: 'green' | 'yellow' | 'red' | 'gray'
  last_activity_at: string | null
  average_test_score: number | null
  last_test_score: number | null
}

function RiskBadge({ level }: { level: MonitoringRow['risk_level'] }) {
  const base = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium'
  const colorMap: Record<MonitoringRow['risk_level'], string> = {
    green: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40',
    yellow: 'bg-amber-500/15 text-amber-300 border border-amber-500/40',
    red: 'bg-rose-500/15 text-rose-300 border border-rose-500/40',
    gray: 'bg-slate-500/15 text-slate-300 border border-slate-500/40',
  }

  return <span className={`${base} ${colorMap[level]}`}>{level}</span>
}

export default function MonitoringPage() {
  const [rows, setRows] = useState<MonitoringRow[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await axios.get<MonitoringRow[]>(
          // при необходимости поменяй на env-переменную
          'http://localhost:8000/monitoring/employees',
          {
            withCredentials: true,
          },
        )
        setRows(res.data)
      } catch (e) {
        setError('Failed to load monitoring data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">Monitoring</h1>
        <p className="text-sm text-slate-400">
          Track employee progress, risk levels and test results.
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        {loading && <p className="text-sm text-slate-300">Loading...</p>}
        {error && <p className="text-sm text-rose-300">{error}</p>}

        {!loading && !error && (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-slate-400">
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Course</th>
                  <th className="px-3 py-2">Progress</th>
                  <th className="px-3 py-2">Test score</th>
                  <th className="px-3 py-2">Risk level</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={`${row.employee.id}-${row.course.id}`}
                    className="bg-slate-900/60 hover:bg-slate-800/80 transition-colors"
                  >
                    <td className="px-3 py-2 whitespace-nowrap">
                      <div className="font-medium text-slate-100">
                        {row.employee.full_name}
                      </div>
                      <div className="text-xs text-slate-400">{row.employee.email}</div>
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-slate-200">
                      {row.course.title}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-slate-200">
                      {Number(row.progress_percent).toFixed(0)}%
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-slate-200">
                      {row.average_test_score !== null
                        ? `${row.average_test_score.toFixed(1)}%`
                        : '—'}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <RiskBadge level={row.risk_level} />
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-3 py-6 text-center text-sm text-slate-400"
                    >
                      No monitoring data yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
