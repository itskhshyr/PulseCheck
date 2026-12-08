import type { AuditReport, AuditRequest } from "./schemas";

const ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

export async function runAudit({ url, strategy }: AuditRequest): Promise<AuditReport> {
  const params = new URLSearchParams({ url, strategy, key: process.env.GOOGLE_PSI_API_KEY! });
  for (const c of ["performance", "accessibility", "seo", "best-practices"]) {
    params.append("category", c);
  }

  const res = await fetch(`${ENDPOINT}?${params}`, {
    next: { revalidate: 60 * 60 }, // کش یک‌ساعته
  });

  if (!res.ok) throw new Error(`PSI error ${res.status}`);
  const data = await res.json();

  const lh = data.lighthouseResult;
  const score = (key: string) => Math.round((lh.categories[key]?.score ?? 0) * 100);

  return {
    url,
    strategy,
    scores: {
      performance: score("performance"),
      accessibility: score("accessibility"),
      seo: score("seo"),
      bestPractices: score("best-practices"),
    },
    vitals: {
      lcp: {
        display: lh.audits["largest-contentful-paint"].displayValue,
        ms: Math.round(lh.audits["largest-contentful-paint"].numericValue),
      },
      cls: {
        display: lh.audits["cumulative-layout-shift"].displayValue,
        value: lh.audits["cumulative-layout-shift"].numericValue,
      },
      tbt: {
        display: lh.audits["total-blocking-time"].displayValue,
        ms: Math.round(lh.audits["total-blocking-time"].numericValue),
      },
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    opportunities: Object.values<any>(lh.audits)
      .filter((a) => a.details?.type === "opportunity" && a.score !== null && a.score < 0.9)
      .slice(0, 5)
      .map((a) => ({ id: a.id, title: a.title, savings: a.displayValue })),
    fetchedAt: new Date().toISOString(),
  };
}