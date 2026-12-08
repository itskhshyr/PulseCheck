"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { AuditReport } from "@/lib/schemas";
import { ScoreCard } from "./ScoreCard";

async function requestAudit(input: { url: string; strategy: "mobile" | "desktop" }) {
  const res = await fetch("/api/audit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Audit failed");
  return (await res.json()) as AuditReport;
}

export function AuditForm({ onReport }: { onReport?: (report: AuditReport) => void }) {
  const [url, setUrl] = useState("");
  const [strategy, setStrategy] = useState<"mobile" | "desktop">("mobile");
  const mutation = useMutation({ mutationFn: requestAudit, onSuccess: onReport });

  return (
    <div className="w-full max-w-xl space-y-6">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (url.trim()) mutation.mutate({ url: url.trim(), strategy });
        }}
      >
        <label className="sr-only" htmlFor="audit-url">Website URL</label>
        <input
          id="audit-url"
          type="url"
          required
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Enter your website URL..."
          className="h-14 min-w-0 flex-1 rounded-2xl border border-indigo-100 bg-white/90 px-5 text-sm text-slate-900 shadow-[0_8px_24px_-18px_rgba(49,46,129,0.4)] outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
        />
        <select
          aria-label="Audit device"
          value={strategy}
          onChange={(event) => setStrategy(event.target.value as "mobile" | "desktop")}
          className="h-12 rounded-xl border border-indigo-100 bg-white px-3 text-sm text-slate-700 sm:hidden"
        >
          <option value="mobile">Mobile audit</option>
          <option value="desktop">Desktop audit</option>
        </select>
        <button
          type="submit"
          disabled={mutation.isPending || !url.trim()}
          className="h-14 shrink-0 rounded-2xl bg-indigo-600 px-6 font-semibold text-white shadow-lg shadow-indigo-300/50 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? "Analyzing..." : <>Run Audit <span aria-hidden="true">→</span></>}
        </button>
      </form>

      {mutation.isPending && <p role="status" className="text-sm text-slate-500">Your audit is running. This may take up to 30 seconds...</p>}
      {mutation.isError && <p role="alert" className="text-sm text-red-600">The audit failed. Please check the website URL and try again.</p>}

      {mutation.data && (
        <section className="space-y-5 rounded-2xl border border-indigo-100 bg-white/90 p-5 shadow-sm">
          <h2 className="break-all text-lg font-semibold">{mutation.data.url}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <ScoreCard label="Performance" score={mutation.data.scores.performance} />
            <ScoreCard label="Accessibility" score={mutation.data.scores.accessibility} />
            <ScoreCard label="SEO" score={mutation.data.scores.seo} />
            <ScoreCard label="Best Practices" score={mutation.data.scores.bestPractices} />
          </div>
          <ul className="grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
            <li>LCP: {mutation.data.vitals.lcp.display}</li>
            <li>CLS: {mutation.data.vitals.cls.display}</li>
            <li>TBT: {mutation.data.vitals.tbt.display}</li>
          </ul>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
            {mutation.data.opportunities.map((opportunity) => (
              <li key={opportunity.id}>{opportunity.title} {opportunity.savings && `(${opportunity.savings})`}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
