const mockRows = [
  {
    name: 'Анна Сергеева',
    department: 'Продажи',
    role: 'Account Executive',
    status: 'In progress',
    deadline: '2026-03-30',
  },
  {
    name: 'Дмитрий Орлов',
    department: 'Операции',
    role: 'Shift Lead',
    status: 'Completed',
    deadline: '2026-03-10',
  },
  {
    name: 'Мария Иванова',
    department: 'HR',
    role: 'HR Manager',
    status: 'Not started',
    deadline: '2026-04-05',
  },
]

export default function EmployeeTable() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-white">Employees</h2>
        <span className="text-[10px] uppercase tracking-wide text-slate-500">
          Training deadlines
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-xs border-separate border-spacing-y-1">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
              <th className="px-3 py-1.5">Employee</th>
              <th className="px-3 py-1.5">Department</th>
              <th className="px-3 py-1.5">Role</th>
              <th className="px-3 py-1.5">Training status</th>
              <th className="px-3 py-1.5">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {mockRows.map((row) => (
              <tr
                key={row.name}
                className="bg-slate-900/70 hover:bg-slate-800/80 transition-colors"
              >
                <td className="px-3 py-2 whitespace-nowrap text-slate-100">
                  {row.name}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-slate-200">
                  {row.department}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-slate-200">
                  {row.role}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <StatusPill status={row.status} />
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-slate-200">
                  {row.deadline}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    'In progress': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    'Not started': 'bg-slate-500/15 text-slate-300 border-slate-500/40',
  }

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
        map[status] ?? map['Not started']
      }`}
    >
      {status}
    </span>
  )
}
