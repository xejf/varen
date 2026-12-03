import { NextResponse } from "next/server";
import { getCommerce } from "@/lib/commerce";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { order?: string; email?: string } | null;
  const order = body?.order?.trim().slice(0, 32);
  const email = body?.email?.trim().slice(0, 254);
  if (!order || !email) return NextResponse.json({ status: "error", message: "Missing fields" }, { status: 400 });
  const result = await getCommerce().trackOrder(order, email);
  return NextResponse.json(result, { status: result.status === "not_configured" ? 503 : 200 });
}
