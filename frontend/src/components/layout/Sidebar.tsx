import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/executive', label: 'Главная' },
  { to: '/employees', label: 'Сотрудники' },
  { to: '/courses', label: 'Обучение' },
  { to: '/access', label: 'Допуски' },
  { to: '/safety', label: 'Safety' },
  { to: '/incidents', label: 'Инциденты' },
  { to: '/reports', label: 'Отчеты' },
  { to: '/settings', label: 'Настройки' },
]

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-slate-800">
        <div className="h-8 w-8 rounded-xl bg-primary-500 flex items-center justify-center text-xs font-bold">
          AI
        </div>
        <div>
          <div className="text-sm font-semibold tracking-wide">AI LMS Platform</div>
          <div className="text-xs text-slate-400">Executive control center</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-4 border-t border-slate-800 text-xs text-slate-500">
        Вошёл как <span className="font-medium text-slate-200">Executive</span>
      </div>
    </aside>
  )
}
