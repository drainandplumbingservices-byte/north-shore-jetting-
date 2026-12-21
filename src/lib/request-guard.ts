import { NextResponse } from "next/server";

/** Block cross-site state-changing requests when Sec-Fetch-Site is present. */
export function rejectCrossSiteMutation(request: Request): NextResponse | null {
  const site = request.headers.get("sec-fetch-site");
  if (site !== null && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}
