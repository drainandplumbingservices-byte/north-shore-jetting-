import { NextResponse } from "next/server";
import { getInsightsCookieValue } from "@/lib/insights-auth";
import { rejectCrossSiteMutation } from "@/lib/request-guard";

export async function POST(request: Request) {
  const blocked = rejectCrossSiteMutation(request);
  if (blocked) return blocked;

  const adminPassword = process.env.ADMIN_PASSWORD?.trim() ?? "";
  const cookieValue = getInsightsCookieValue();
  if (!adminPassword || !cookieValue) {
    return NextResponse.json(
      {
        error:
          "Insights login is not configured yet. Add the ADMIN_PASSWORD app secret.",
      },
      { status: 503 },
    );
  }

  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (body.password !== adminPassword) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("dps_insights", cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}
