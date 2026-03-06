export default function EmployeeDashboard() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">My learning</h1>
        <p className="text-sm text-slate-400">
          Continue where you left off and discover new learning paths.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-white mb-2">Next lesson</h2>
          <p className="text-sm text-slate-300">Introduction to AI safety</p>
          <p className="text-xs text-slate-500 mt-1">Due today</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-white mb-2">Upcoming meeting</h2>
          <p className="text-sm text-slate-300">1:1 with mentor</p>
          <p className="text-xs text-slate-500 mt-1">Tomorrow · 15:00</p>
        </div>
      </div>
    </section>
  )
}
