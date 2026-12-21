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
  const pagePath = String(body.pagePath || "/").slice(0, 500);

  if (!name || !phone || !message) {
    return NextResponse.json(
      { error: "Name, phone, and message are required." },
      { status: 400 },
    );
  }

  await sql(
    `insert into contact_leads
      (name, phone, email, property_type, message, page_path)
     values ($1, $2, $3, $4, $5, $6)`,
    [
      name,
      phone,
      email || null,
      propertyType || null,
      message,
      pagePath,
    ],
  );

  return NextResponse.json({ ok: true });
}
