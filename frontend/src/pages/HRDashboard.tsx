export default function HRDashboard() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">HR Dashboard</h1>
        <p className="text-sm text-slate-400">
          High-level overview of employee engagement, courses and test performance.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">
            Active employees
          </div>
          <div className="text-2xl font-semibold text-white">128</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">
            Courses in progress
          </div>
          <div className="text-2xl font-semibold text-white">34</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">
            High risk employees
          </div>
          <div className="text-2xl font-semibold text-amber-400">7</div>
        </div>
      </div>
    </section>
  )
}
