import { NextResponse } from "next/server";
import { auditRequestSchema } from "@/lib/schemas";
import { runAudit } from "@/lib/psi";

export async function POST(req: Request) {
  const parsed = auditRequestSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const report = await runAudit(parsed.data);
    return NextResponse.json(report);
  } catch {
    return NextResponse.json({ error: "Audit failed" }, { status: 502 });
  }
}