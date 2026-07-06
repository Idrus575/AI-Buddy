export default function DashboardPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Dashboard</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">Progress overview</h1>
      <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
        This area will host user progress, stats, daily streaks, and learning insights.
      </p>
    </section>
  );
}
