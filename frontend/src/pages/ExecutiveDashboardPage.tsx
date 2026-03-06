import KpiCard from '../ui/KpiCard'
import ChartCard from '../ui/ChartCard'
import EmployeeTable from '../ui/EmployeeTable'
import NotificationPanel from '../ui/NotificationPanel'
import Topbar from '../ui/Topbar'

export default function ExecutiveDashboardPage() {
  return (
    <div className="space-y-6">
      <Topbar title="Executive Dashboard" />

      {/* Top KPI cards */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total employees"
          value="426"
          trend="+12 this month"
          trendType="up"
        />
        <KpiCard
          title="Trained employees"
          value="78%"
          trend="+6% vs last month"
          trendType="up"
        />
        <KpiCard
          title="Without certification"
          value="54"
          trend="-9 this week"
          trendType="down"
        />
        <KpiCard
          title="Incidents (30d)"
          value="3"
          trend="-2 vs prev. period"
          trendType="neutral"
        />
      </section>

      {/* Middle charts */}
      <section className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="Incident Dynamics" variant="line" className="lg:col-span-2" />
        <ChartCard title="Training Status" variant="donut" />
      </section>

      {/* Bottom section */}
      <section className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <EmployeeTable />
        <NotificationPanel />
      </section>
    </div>
  )
}
