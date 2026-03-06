type Props = {
  title: string
  value: string
  trend: string
  trendType?: 'up' | 'down' | 'neutral'
}

export default function KpiCard({ title, value, trend, trendType = 'neutral' }: Props) {
  const trendColor =
    trendType === 'up'
      ? 'text-emerald-300'
      : trendType === 'down'
        ? 'text-rose-300'
        : 'text-slate-300'

  const iconBg =
    trendType === 'up'
      ? 'bg-emerald-500/15 text-emerald-300'
      : trendType === 'down'
        ? 'bg-rose-500/15 text-rose-300'
        : 'bg-slate-500/15 text-slate-300'

  const iconSymbol = trendType === 'up' ? '↑' : trendType === 'down' ? '↓' : '↔'

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {title}
          </div>
          <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
          <div className={`mt-1 text-xs ${trendColor}`}>{trend}</div>
        </div>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold ${iconBg}`}
        >
          {iconSymbol}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-800/40 to-transparent" />
    </div>
  )
}
