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

export function AuditForm() {
  const [url, setUrl] = useState("");
  const [strategy, setStrategy] = useState<"mobile" | "desktop">("mobile");
  const mutation = useMutation({ mutationFn: requestAudit });

  return (
    <div className="mx-auto max-w-2xl space-y-8 p-6">
      <div className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="flex-1 rounded border px-3 py-2"
        />
        <select
          value={strategy}
          onChange={(e) => setStrategy(e.target.value as "mobile" | "desktop")}
          className="rounded border px-2"
        >
          <option value="mobile">Mobile</option>
          <option value="desktop">Desktop</option>
        </select>
        <button
          onClick={() => mutation.mutate({ url, strategy })}
          disabled={mutation.isPending || !url}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {mutation.isPending ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {mutation.isPending && <p className="text-gray-500">این بررسی ممکن است تا ۳۰ ثانیه طول بکشد...</p>}
      {mutation.isError && <p className="text-red-600">بررسی ناموفق بود. آدرس را چک کنید.</p>}

      {mutation.data && (
        <section className="space-y-6">
          <h2 className="text-xl font-semibold">{mutation.data.url}</h2>
          <div className="flex justify-between">
            <ScoreCard label="Performance" score={mutation.data.scores.performance} />
            <ScoreCard label="Accessibility" score={mutation.data.scores.accessibility} />
            <ScoreCard label="SEO" score={mutation.data.scores.seo} />
            <ScoreCard label="Best Practices" score={mutation.data.scores.bestPractices} />
          </div>
          <ul className="space-y-1 text-sm">
            <li>LCP: {mutation.data.vitals.lcp.display}</li>
            <li>CLS: {mutation.data.vitals.cls.display}</li>
            <li>TBT: {mutation.data.vitals.tbt.display}</li>
          </ul>
          <ul className="list-disc pl-5 text-sm">
            {mutation.data.opportunities.map((o) => (
              <li key={o.id}>{o.title} {o.savings && `(${o.savings})`}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}