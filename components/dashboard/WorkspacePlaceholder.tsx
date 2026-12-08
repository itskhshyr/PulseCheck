export function WorkspacePlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <main className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-8">
      <header className="border-b border-indigo-100 pb-5"><h1 className="text-2xl font-bold">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></header>
      <section className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-white bg-white/85 p-6 text-center shadow-sm">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600">✦</span>
        <h2 className="mt-4 font-semibold text-slate-800">Your {title.toLowerCase()} will appear here</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">This section is ready for the next step. Run an audit from the dashboard to start building your website insights.</p>
        <a href="/dashboard" className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">Go to Dashboard</a>
      </section>
    </main>
  );
}
