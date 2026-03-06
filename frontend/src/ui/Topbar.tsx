type Props = {
  title: string
}

export default function Topbar({ title }: Props) {
  return (
    <header className="flex flex-col gap-3 border-b border-slate-800 pb-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="text-sm text-slate-400">
          High-level analytics across workforce, training and safety.
        </p>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <button
          type="button"
          className="rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-slate-200 hover:bg-slate-900"
        >
          Export
        </button>
        <button
          type="button"
          className="rounded-lg bg-primary-600 hover:bg-primary-700 px-3 py-1.5 font-semibold text-white shadow-sm"
        >
          New report
        </button>
      </div>
    </header>
  )
}
