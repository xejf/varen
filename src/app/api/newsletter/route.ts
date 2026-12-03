import { NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/integrations/newsletter";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { email?: string; locale?: string } | null;
  const email = body?.email?.trim().toLowerCase() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }
  const result = await subscribeNewsletter(email, body?.locale === "ar" ? "ar" : "en");
  const code = result === "success" ? 200 : result === "not_configured" ? 503 : 502;
  return NextResponse.json({ status: result }, { status: code });
}
