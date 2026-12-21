import type { Metadata } from "next";
import { Suspense } from "react";
import { InsightsLogin } from "@/components/insights-login";
import { isInsightsAuthed } from "@/lib/insights-auth";
import { sql } from "@/lib/db";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Call tracking insights",
  robots: { index: false, follow: false },
};

type ClickRow = {
  id: string;
  created_at: string;
  page_path: string;
  phone_displayed: string;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

type LeadRow = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  property_type: string | null;
  message: string;
  page_path: string | null;
};

export default function InsightsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h1 className="font-heading text-3xl font-semibold">
            Website insights
          </h1>
          <p className="mt-3 text-sm text-[oklch(0.42_0.03_235)]">Loading…</p>
        </div>
      }
    >
      <InsightsContent />
    </Suspense>
  );
}

async function InsightsContent() {
  const authed = await isInsightsAuthed();
  const passwordConfigured = Boolean(process.env.ADMIN_PASSWORD?.trim());

  if (!authed) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-3xl font-semibold">Website insights</h1>
        <p className="mt-3 max-w-xl text-sm text-[oklch(0.42_0.03_235)]">
          Private dashboard for phone-click tracking and contact form leads from
          the {site.name} website. Not indexed by search engines.
        </p>
        {!passwordConfigured ? (
          <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            Set the <code className="font-mono">ADMIN_PASSWORD</code> app secret
            (any password you choose), then refresh this page to sign in.
          </p>
        ) : (
          <div className="mt-10">
            <InsightsLogin />
          </div>
        )}
      </div>
    );
  }

  const [clicks, leads, clickCount] = await Promise.all([
    sql<ClickRow>(
      `select id, created_at::text, page_path, phone_displayed, referrer,
              utm_source, utm_medium, utm_campaign
       from call_clicks
       order by created_at desc
       limit 100`,
    ),
    sql<LeadRow>(
      `select id, created_at::text, name, phone, email, property_type, message, page_path
       from contact_leads
       order by created_at desc
       limit 50`,
    ),
    sql<{ count: string }>(`select count(*)::text as count from call_clicks`),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-heading text-3xl font-semibold">Call & lead insights</h1>
      <p className="mt-2 text-sm text-[oklch(0.42_0.03_235)]">
        {clickCount[0]?.count ?? "0"} phone clicks recorded from this website.
        Clicks measure intent when someone taps Call; for answered-call
        attribution, point a dedicated tracking number at your shared line.
      </p>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-semibold">Recent phone clicks</h2>
        {clicks.length === 0 ? (
          <p className="mt-4 text-sm text-[oklch(0.45_0.02_235)]">
            No clicks yet. Tap Call on the site to verify tracking.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b text-xs uppercase tracking-wide text-[oklch(0.45_0.02_235)]">
                <tr>
                  <th className="py-2 pr-3 font-medium">When</th>
                  <th className="py-2 pr-3 font-medium">Page</th>
                  <th className="py-2 pr-3 font-medium">Number shown</th>
                  <th className="py-2 pr-3 font-medium">UTM</th>
                </tr>
              </thead>
              <tbody>
                {clicks.map((row) => (
                  <tr key={row.id} className="border-b border-[oklch(0.9_0.01_235)]">
                    <td className="py-2 pr-3 whitespace-nowrap">
                      {new Date(row.created_at).toLocaleString()}
                    </td>
                    <td className="py-2 pr-3">{row.page_path}</td>
                    <td className="py-2 pr-3">{row.phone_displayed}</td>
                    <td className="py-2 pr-3 text-[oklch(0.45_0.02_235)]">
                      {[row.utm_source, row.utm_medium, row.utm_campaign]
                        .filter(Boolean)
                        .join(" / ") || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="font-heading text-xl font-semibold">Contact form leads</h2>
        {leads.length === 0 ? (
          <p className="mt-4 text-sm text-[oklch(0.45_0.02_235)]">
            No form submissions yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {leads.map((lead) => (
              <li
                key={lead.id}
                className="border-b border-[oklch(0.9_0.01_235)] pb-4"
              >
                <p className="font-medium">
                  {lead.name} · {lead.phone}
                  {lead.email ? ` · ${lead.email}` : ""}
                </p>
                <p className="text-xs text-[oklch(0.5_0.02_235)]">
                  {new Date(lead.created_at).toLocaleString()}
                  {lead.property_type ? ` · ${lead.property_type}` : ""}
                  {lead.page_path ? ` · ${lead.page_path}` : ""}
                </p>
                <p className="mt-2 text-sm whitespace-pre-wrap">{lead.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
