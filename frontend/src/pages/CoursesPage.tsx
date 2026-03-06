export default function CoursesPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">Courses</h1>
        <p className="text-sm text-slate-400">
          Browse and manage AI-powered learning paths.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-white mb-1">Onboarding basics</h2>
          <p className="text-xs text-slate-400">All employees · 6 lessons</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-white mb-1">Sales fundamentals</h2>
          <p className="text-xs text-slate-400">Sales department · 8 lessons</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-white mb-1">Leadership track</h2>
          <p className="text-xs text-slate-400">Managers · 10 lessons</p>
        </div>
      </div>
    </section>
  )
}
