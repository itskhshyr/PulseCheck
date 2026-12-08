import { z } from "zod";

export const auditRequestSchema = z.object({
  url: z.string().url("آدرس معتبر نیست"),
  strategy: z.enum(["mobile", "desktop"]).default("mobile"),
});

export type AuditRequest = z.infer<typeof auditRequestSchema>;

export type AuditReport = {
  url: string;
  strategy: "mobile" | "desktop";
  scores: {
    performance: number;
    accessibility: number;
    seo: number;
    bestPractices: number;
  };
  vitals: {
    lcp: { display: string; ms: number };
    cls: { display: string; value: number };
    tbt: { display: string; ms: number };
  };
  opportunities: { id: string; title: string; savings?: string }[];
  fetchedAt: string;
};