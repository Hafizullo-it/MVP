export default function NotificationPanel() {
  return (
    <div className="space-y-4">
      <QuickActions />
      <RiskDepartments />
      <FinancialAnalytics />
      <Notifications />
    </div>
  )
}

function Card({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40">
      <h2 className="mb-3 text-sm font-semibold text-white">{title}</h2>
      {children}
    </div>
  )
}

function QuickActions() {
  const actions = [
    'Assign course',
    'Check certification',
    'Create report',
    'Add employee',
  ]
  return (
    <Card title="Quick actions">
      <div className="grid gap-2">
        {actions.map((a) => (
          <button
            key={a}
            type="button"
            className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-200 hover:border-primary-500/70 hover:bg-slate-900/80"
          >
            <span>{a}</span>
            <span className="text-primary-300">↗</span>
          </button>
        ))}
      </div>
    </Card>
  )
}

function RiskDepartments() {
  const depts = [
    { name: 'Операции', level: 'High' },
    { name: 'Склад', level: 'Medium' },
    { name: 'Продажи', level: 'Low' },
  ]
  return (
    <Card title="Risk departments">
      <div className="space-y-2 text-xs text-slate-200">
        {depts.map((d) => (
          <div key={d.name} className="flex items-center justify-between gap-2">
            <span>{d.name}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                d.level === 'High'
                  ? 'bg-rose-500/15 text-rose-300 border border-rose-500/40'
                  : d.level === 'Medium'
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                    : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              {d.level}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function FinancialAnalytics() {
  return (
    <Card title="Financial analytics">
      <div className="space-y-2 text-xs text-slate-200">
        <div className="flex items-center justify-between">
          <span>Training budget (YTD)</span>
          <span className="font-semibold text-emerald-300">$284k</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Cost per incident</span>
          <span className="text-slate-300">$7.4k</span>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
          <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-emerald-400 to-primary-500" />
        </div>
        <p className="mt-1 text-[11px] text-slate-400">
          Estimated savings from avoided incidents +21% vs last year.
        </p>
      </div>
    </Card>
  )
}

function Notifications() {
  const items = [
    '3 employees missed safety training deadline.',
    'Quarterly compliance report draft is ready.',
    'New AI-generated onboarding test available for review.',
  ]
  return (
    <Card title="Notifications">
      <ul className="space-y-2 text-xs text-slate-200">
        {items.map((n) => (
          <li
            key={n}
            className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2"
          >
            {n}
          </li>
        ))}
      </ul>
    </Card>
  )
}
