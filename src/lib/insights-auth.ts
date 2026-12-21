import { createHash } from "node:crypto";
import { cookies } from "next/headers";

function insightsToken(password: string) {
  return createHash("sha256")
    .update(`dps-insights:${password}`)
    .digest("hex");
}

export function getInsightsCookieValue() {
  const adminPassword = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (!adminPassword) return null;
  return insightsToken(adminPassword);
}

export async function isInsightsAuthed() {
  const expected = getInsightsCookieValue();
  if (!expected) return false;
  const jar = await cookies();
  return jar.get("dps_insights")?.value === expected;
}
