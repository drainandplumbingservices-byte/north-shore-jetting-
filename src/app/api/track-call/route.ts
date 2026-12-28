import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { rejectCrossSiteMutation } from "@/lib/request-guard";

export async function POST(request: Request) {
  const blocked = rejectCrossSiteMutation(request);
  if (blocked) return blocked;

  let body: {
    pagePath?: string;
    phoneDisplayed?: string;
    referrer?: string;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const pagePath = String(body.pagePath || "/").slice(0, 500);
  const phoneDisplayed = String(body.phoneDisplayed || "").slice(0, 40);
  if (!phoneDisplayed) {
    return NextResponse.json({ error: "Missing phone" }, { status: 400 });
  }

  try {
    await sql(
    `insert into call_clicks
      (page_path, phone_displayed, referrer, user_agent, utm_source, utm_medium, utm_campaign)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [
      pagePath,
      phoneDisplayed,
      String(body.referrer || "").slice(0, 1000) || null,
      request.headers.get("user-agent")?.slice(0, 500) || null,
      body.utmSource ? String(body.utmSource).slice(0, 120) : null,
      body.utmMedium ? String(body.utmMedium).slice(0, 120) : null,
      body.utmCampaign ? String(body.utmCampaign).slice(0, 120) : null,
    ],
    );
  } catch {
    return NextResponse.json({ error: "Call-click tracking is unavailable." }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
