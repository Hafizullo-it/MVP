import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

type QuestionOption = {
  id: number
  text: string
  is_correct?: boolean
}

type Question = {
  id: number
  text: string
  explanation: string
  order: number
  options: QuestionOption[]
}

type TestDetail = {
  id: number
  title: string
  course: number
  question_count: number
  difficulty: string
  is_published: boolean
  questions: Question[]
}

export default function TestDetailPage() {
  const { id } = useParams()
  const [test, setTest] = useState<TestDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [editMode, setEditMode] = useState(true) // HR editing by default

  useEffect(() => {
    if (!id) return
    const fetchTest = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await axios.get<TestDetail>(`http://localhost:8000/tests/${id}`, {
          withCredentials: true,
        })
        setTest(res.data)
      } catch (e) {
        setError('Failed to load test details')
      } finally {
        setLoading(false)
      }
    }

    fetchTest()
  }, [id])

  if (loading) {
    return <p className="text-sm text-slate-300">Loading...</p>
  }

  if (error) {
    return <p className="text-sm text-rose-300">{error}</p>
  }

  if (!test) {
    return null
  }

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">{test.title}</h1>
          <p className="text-sm text-slate-400">
            {test.question_count} questions · Difficulty: {test.difficulty || 'n/a'} ·{' '}
            {test.is_published ? 'Published' : 'Draft (not published)'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <input
              type="checkbox"
              checked={editMode}
              onChange={(e) => setEditMode(e.target.checked)}
              className="h-3 w-3 rounded border-slate-600 bg-slate-900"
            />
            Edit questions (HR)
          </label>
          <button
            type="button"
            className="rounded-lg bg-primary-600 hover:bg-primary-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
          >
            Publish
          </button>
        </div>
      </header>

      <div className="space-y-3">
        {test.questions?.map((q) => (
          <div
            key={q.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2"
          >
            <div className="flex items-start justify-between gap-4">
              {editMode ? (
                <textarea
                  defaultValue={q.text}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              ) : (
                <p className="text-sm font-medium text-slate-100">
                  {q.order}. {q.text}
                </p>
              )}
            </div>

            <div className="grid gap-2 md:grid-cols-2">
              {q.options.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-200"
                >
                  <input
                    type="checkbox"
                    defaultChecked={opt.is_correct}
                    disabled={!editMode}
                    className="mt-1 h-3 w-3 rounded border-slate-600 bg-slate-900"
                  />
                  <span>{opt.text}</span>
                </label>
              ))}
            </div>

            {editMode && (
              <textarea
                defaultValue={q.explanation}
                placeholder="Explanation (optional)"
                className="mt-2 w-full rounded-lg border border-dashed border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              />
            )}
          </div>
        ))}
      </div>

      {editMode && (
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800/80"
          >
            Discard changes
          </button>
          <button
            type="button"
            className="rounded-lg bg-primary-600 hover:bg-primary-700 px-4 py-2 text-xs font-semibold text-white shadow-sm"
          >
            Save changes
          </button>
        </div>
      )}
    </section>
  )
}
