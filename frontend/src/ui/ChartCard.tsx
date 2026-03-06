type Props = {
  title: string
  variant: 'line' | 'donut'
  className?: string
}

export default function ChartCard({ title, variant, className }: Props) {
  return (
    <div
      className={`rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40 ${className ?? ''}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <span className="text-[10px] uppercase tracking-wide text-slate-500">
          Last 90 days
        </span>
      </div>

      {variant === 'line' ? (
        <div className="h-40 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 p-3">
          <div className="h-full rounded-lg border border-slate-800/80 bg-slate-950/60 relative overflow-hidden">
            <div className="absolute inset-0 opacity-40">
              <div className="absolute inset-x-0 bottom-4 h-16 bg-gradient-to-tr from-rose-500/40 via-amber-400/40 to-emerald-400/40 blur-xl" />
            </div>
            <div className="absolute inset-3 border border-dashed border-slate-700/70 rounded-lg" />
          </div>
        </div>
      ) : (
        <div className="flex h-40 items-center gap-4">
          <div className="relative h-28 w-28">
            <div className="absolute inset-0 rounded-full bg-slate-900 border border-slate-700" />
            <div className="absolute inset-2 rounded-full border-[10px] border-emerald-400/80 border-r-slate-800 border-b-amber-400/80 border-l-rose-400/80" />
            <div className="absolute inset-6 rounded-full bg-slate-900/80 flex items-center justify-center text-xs text-slate-200">
              78% trained
            </div>
          </div>
          <div className="flex-1 space-y-2 text-xs text-slate-300">
            <LegendItem color="bg-emerald-400" label="Completed" value="312" />
            <LegendItem color="bg-amber-400" label="In progress" value="78" />
            <LegendItem color="bg-rose-400" label="Not started" value="36" />
          </div>
        </div>
      )}
    </div>
  )
}

function LegendItem({
  color,
  label,
  value,
}: {
  color: string
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${color}`} />
        <span>{label}</span>
      </div>
      <span className="text-slate-400">{value}</span>
    </div>
  )
}
