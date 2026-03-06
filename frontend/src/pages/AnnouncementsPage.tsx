export default function AnnouncementsPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-white">Announcements</h1>
        <p className="text-sm text-slate-400">
          Company-wide and targeted announcements for departments, roles and users.
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <p className="text-sm text-slate-300">
          This page will consume the `/announcements` API and show upcoming and past
          messages.
        </p>
      </div>
    </section>
  )
}
