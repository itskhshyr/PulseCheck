"use client";

import { useState } from "react";
import { Bell, Plus } from "lucide-react";
import { AuditForm } from "@/components/AuditForm";
import type { AuditReport } from "@/lib/schemas";

const metrics = [
  { key: "performance", label: "Performance", color: "#10b981" },
  { key: "accessibility", label: "Accessibility", color: "#3b82f6" },
  { key: "seo", label: "SEO", color: "#8b5cf6" },
  { key: "bestPractices", label: "Best Practices", color: "#f59e0b" },
] as const;

function MetricCard({ label, score, color }: { label: string; score?: number; color: string }) {
  const degrees = score === undefined ? 0 : score * 3.6;
  return (
    <article className="flex min-h-36 flex-col items-center justify-center rounded-2xl border border-white bg-white/85 p-4 shadow-[0_8px_30px_-24px_rgba(49,46,129,0.35)]">
      <div className="grid h-[68px] w-[68px] place-items-center rounded-full p-[4px]" style={{ background: score === undefined ? "#e8eaf4" : `conic-gradient(${color} ${degrees}deg, #e8eaf4 ${degrees}deg)` }}>
        <div className="grid h-full w-full place-items-center rounded-full bg-white text-xl font-bold text-slate-900">{score ?? "—"}</div>
      </div>
      <h2 className="mt-2 text-center text-xs font-semibold text-slate-700 sm:text-sm">{label}</h2>
      <p className="mt-1 text-[11px] text-slate-400">{score === undefined ? "Run an audit" : "Lighthouse score"}</p>
    </article>
  );
}

export default function DashboardPage() {
  const [report, setReport] = useState<AuditReport | null>(null);
  const [showAudit, setShowAudit] = useState(false);

  return (
    <main className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-8">
      <header className="mb-6 flex items-center justify-between gap-4 border-b border-indigo-100 pb-5">
        <div>
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Hi, Khashayar! 👋</h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">Here&apos;s an overview of your website audits.</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <button type="button" aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 hover:bg-white"><Bell size={19} /></button>
          <span className="hidden h-9 w-9 place-items-center rounded-full bg-indigo-200 text-sm font-bold text-indigo-800 sm:grid">K</span>
          <button type="button" onClick={() => setShowAudit(!showAudit)} className="flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 sm:px-4 sm:text-sm"><Plus size={16} />New Audit</button>
        </div>
      </header>

      {showAudit && <section className="mb-6 rounded-2xl border border-indigo-100 bg-white p-4 sm:p-6"><h2 className="mb-4 font-semibold">Run a Lighthouse audit</h2><AuditForm onReport={(newReport) => { setReport(newReport); setShowAudit(false); }} /></section>}

      <section aria-label="Lighthouse scores" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {metrics.map((metric) => <MetricCard key={metric.key} label={metric.label} score={report?.scores[metric.key]} color={metric.color} />)}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.7fr_1fr]">
        <div className="rounded-2xl border border-white bg-white/85 p-4 shadow-[0_8px_30px_-24px_rgba(49,46,129,0.35)] sm:p-5">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Recent Audits</h2><a href="/history" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View all →</a></div>
          {report ? (
            <div className="flex items-center gap-3 border-t border-slate-100 py-4">
              <div className="grid h-10 w-14 shrink-0 place-items-center rounded-lg bg-indigo-50 text-[10px] font-bold text-indigo-500">WEB</div>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{new URL(report.url).hostname}</p><p className="mt-1 text-xs text-slate-500">Just now · {report.strategy}</p></div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-emerald-400 text-xs font-bold">{report.scores.performance}</span>
            </div>
          ) : (
            <div className="flex min-h-36 flex-col items-center justify-center border-t border-slate-100 px-4 text-center"><p className="text-sm font-medium text-slate-700">No audits yet</p><p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">Run your first audit to see website scores, Core Web Vitals, and improvement opportunities here.</p><button type="button" onClick={() => setShowAudit(true)} className="mt-3 text-xs font-semibold text-indigo-600">Start your first audit →</button></div>
          )}
          {report && <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600"><span>LCP <b className="block text-slate-900">{report.vitals.lcp.display}</b></span><span>CLS <b className="block text-slate-900">{report.vitals.cls.display}</b></span><span>TBT <b className="block text-slate-900">{report.vitals.tbt.display}</b></span></div>}
        </div>

        <aside className="flex min-h-56 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-200 via-indigo-200 to-violet-300 p-6 text-center shadow-[0_12px_35px_-25px_rgba(79,70,229,0.5)]">
          <span className="text-4xl" aria-hidden="true">🚀</span><h2 className="mt-3 font-bold">Upgrade to Pro</h2><p className="mt-2 max-w-xs text-xs leading-5 text-indigo-950/70">Get deeper insights, historical comparisons and more.</p><button type="button" className="mt-4 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-indigo-700 shadow-sm">View Plans →</button>
        </aside>
      </section>

      {report?.opportunities.length ? <section className="mt-5 rounded-2xl border border-white bg-white/85 p-5"><h2 className="font-bold">Improvement opportunities</h2><ul className="mt-3 list-inside list-disc space-y-2 text-sm text-slate-600">{report.opportunities.slice(0, 4).map((item) => <li key={item.id}>{item.title}{item.savings ? ` · ${item.savings}` : ""}</li>)}</ul></section> : null}
    </main>
  );
}
