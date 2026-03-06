import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'

type TestCardData = {
  id: number
  title: string
  course: number
  question_count: number
  difficulty: string
  is_published: boolean
}

export default function TestsPage() {
  const [tests, setTests] = useState<TestCardData[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState('')
  const [courseId, setCourseId] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fetchTests = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get<TestCardData[]>('/api/tests')
        setTests(res.data)
      } catch (e) {
        setError('Failed to load tests')
      } finally {
        setLoading(false)
      }
    }

    fetchTests()
  }, [])

  const handleGenerateFromDocument = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !title || !courseId) return
    setUploading(true)
    setError(null)
    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('course_id', courseId)
      formData.append('document', file)

      await api.post('/api/tests/generate-from-document', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      // После генерации просто перезагрузим список тестов
      const res = await api.get<TestCardData[]>('/api/tests')
      setTests(res.data)
      setFile(null)
      setTitle('')
      setCourseId('')
    } catch (e) {
      setError('Не удалось сгенерировать тест из документа')
    } finally {
      setUploading(false)
    }
  }

  const handleOpenDetails = (id: number) => {
    navigate(`/tests/${id}`)
  }

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Tests</h1>
          <p className="text-sm text-slate-400">
            Review available assessments and AI-generated tests.
          </p>
        </div>
        <form
          onSubmit={handleGenerateFromDocument}
          className="flex flex-col md:flex-row items-stretch md:items-center gap-2"
        >
          <input
            type="text"
            placeholder="Test title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-40 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            required
          />
          <input
            type="number"
            placeholder="Course ID"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-28 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            required
          />
          <input
            type="file"
            accept=".pdf,.docx"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-44 text-xs text-slate-300 file:mr-2 file:rounded-md file:border-0 file:bg-slate-800 file:px-2 file:py-1.5 file:text-xs file:text-slate-100"
            required
          />
          <button
            type="submit"
            disabled={uploading}
            className="rounded-lg bg-primary-600 hover:bg-primary-700 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white shadow-sm"
          >
            {uploading ? 'Generating...' : 'New AI test'}
          </button>
        </form>
      </header>

      {loading && (
        <p className="text-sm text-slate-300">
          Loading tests...
        </p>
      )}
      {error && (
        <p className="text-sm text-rose-300">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="grid gap-4 md:grid-cols-3">
          {tests.map((test) => (
            <button
              key={test.id}
              type="button"
              onClick={() => handleOpenDetails(test.id)}
              className="group flex flex-col items-stretch rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary-500/70 hover:shadow-lg"
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-50 line-clamp-2">
                    {test.title}
                  </h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      test.is_published
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {test.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Course ID: {test.course} · {test.question_count} questions
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Difficulty: {test.difficulty || 'n/a'}</span>
                <span className="flex items-center gap-1 text-primary-300 group-hover:text-primary-200">
                  Open details
                  <span aria-hidden>↗</span>
                </span>
              </div>
            </button>
          ))}

          {tests.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-6 text-sm text-slate-400">
              No tests yet. Use &quot;New AI test&quot; or backend tooling to create tests.
            </div>
          )}
        </div>
      )}
    </section>
  )
}
