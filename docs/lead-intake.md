# Lead intake operations

North Shore Jetting should never acknowledge a form submission unless it is stored.
When a hosted deployment has neither a persistent database nor an explicitly enabled
hosted form provider, the contact page links to Drain & Plumbing Services' main
online booking page and phone. The contact API returns HTTP 503 on storage failure.

## Hosted form mode
On a Netlify deployment set `NEXT_PUBLIC_LEAD_PROVIDER=netlify` when the site is
configured to detect forms. The client submits URL-encoded data to the static
`/lead-form.html` form definition. All field names must remain synchronized with
the React contact component. Turn on form detection before deploying and configure
the business inbox as an email notification recipient. Verify one clearly labeled
synthetic test submission appears under Forms before relying on this route.
Do not include payment data in test or customer submissions.

Phone clicks are not answered calls and should not be counted as booked jobs.
If the PostgreSQL connection is not configured, click storage is unavailable;
a direct click-to-call link continues to work.

## Cutover
Keep the existing domain live until the replacement has passed a preview build,
sitemap/canonical checks, contact form capture, and a customer-facing mobile
navigation check. Preserve the current DNS records until the replacement
configuration is verified, do not switch email or unrelated DNS records, and
retain a rollback route. Check the hosting plan usage and avoid paid add-ons
unless separately approved.
