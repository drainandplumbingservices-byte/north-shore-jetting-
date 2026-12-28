import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { rejectCrossSiteMutation } from "@/lib/request-guard";

export async function POST(request: Request) {
  const blocked = rejectCrossSiteMutation(request);
  if (blocked) return blocked;

  let body: {
    name?: string;
    phone?: string;
    email?: string;
    propertyType?: string;
    zip?: string;
    urgency?: string;
    attribution?: {landingPath?: string; utmSource?: string; utmMedium?: string; utmCampaign?: string};
    message?: string;
    company?: string;
    pagePath?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot filled = bot
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const phone = String(body.phone || "").trim().slice(0, 40);
  const email = String(body.email || "").trim().slice(0, 160);
  const propertyType = String(body.propertyType || "").trim().slice(0, 40);
  const message = String(body.message || "").trim().slice(0, 4000);
  const zip = /^\d{5}$/.test(String(body.zip || "")) ? String(body.zip) : "";
  const urgency = ["planned", "soon", "urgent"].includes(String(body.urgency)) ? String(body.urgency) : "";
  const tags = new URLSearchParams();
  for (const [tag, value] of [
    ["utm_source", body.attribution?.utmSource],
    ["utm_medium", body.attribution?.utmMedium],
    ["utm_campaign", body.attribution?.utmCampaign],
    ["landing", body.attribution?.landingPath],
  ] as const) {
    if (typeof value === "string" && value) tags.set(tag, value.slice(0, 120));
  }
  const path = String(body.pagePath || "/").split("?")[0].slice(0, 200);
  const pagePath = (path + (tags.size ? "?" + tags.toString() : "")).slice(0, 500);
  const leadMessage = [zip && `Service ZIP: ${zip}`, urgency && `Urgency: ${urgency}`, message].filter(Boolean).join("\n");

  if (!name || !phone || !message) {
    return NextResponse.json(
      { error: "Name, phone, and message are required." },
      { status: 400 },
    );
  }

  try {
    await sql(
    `insert into contact_leads
      (name, phone, email, property_type, message, page_path)
     values ($1, $2, $3, $4, $5, $6)`,
    [
      name,
      phone,
      email || null,
      propertyType || null,
      leadMessage,
      pagePath,
    ],
    );
  } catch {
    // Never tell a customer an inquiry was received if storage failed.
    return NextResponse.json(
      { error: "Your request could not be saved. Please call (847) 409-1362 or use our main plumbing service booking page." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
