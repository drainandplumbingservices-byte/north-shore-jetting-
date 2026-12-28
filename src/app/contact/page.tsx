import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { PhoneLink } from "@/components/phone-link";
import { media } from "@/lib/media";
import { getWebsitePhone, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a free onsite hydro jetting consultation within 15 miles of Northbrook IL 60062. Competitive pricing. Licensed, bonded, and insured. Call ${site.phoneDisplay}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const phone = getWebsitePhone();
  const platformHosted = process.env.VERCEL === "1" || process.env.NETLIFY === "true" || Boolean(process.env.CURSOR_APP_ID);
  const hasNetlifyForms = process.env.NEXT_PUBLIC_LEAD_PROVIDER === "netlify";
  const canAcceptForm = !platformHosted || Boolean(process.env.DATABASE_URL?.trim()) || hasNetlifyForms;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Request a free onsite consultation
        </h1>
        <p className="mt-5 text-lg text-[oklch(0.4_0.03_235)]">
          {site.consultationLine} {site.trustLine} For active backups, call first. After-hours and weekend emergency fees may apply; ask about the price before booking.
        </p>
        <div className="relative mt-8 h-28 w-44">
          <Image
            src={media.logoCrest.src}
            alt={media.logoCrest.alt}
            fill
            className="object-contain object-left"
            sizes="176px"
          />
        </div>
        <dl className="mt-8 space-y-6 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
              Phone
            </dt>
            <dd className="mt-1 text-lg font-medium">
              <PhoneLink
                display={phone.display}
                tel={phone.tel}
                source="contact-page"
                className="text-[oklch(0.35_0.08_230)] hover:underline"
              />
            </dd>

          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
              Email
            </dt>
            <dd className="mt-1">
              <a
                href={`mailto:${site.email}`}
                className="hover:underline"
              >
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
              Service focus
            </dt>
            <dd className="mt-1 text-[oklch(0.4_0.03_235)]">
              Hydro jetting · Residential & commercial · Within{" "}
              {site.radiusMiles} miles of ZIP {site.serviceZip} (Northbrook)
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
              Credentials
            </dt>
            <dd className="mt-1 text-[oklch(0.4_0.03_235)]">
              {site.trustLine}
            </dd>
          </div>
        </dl>
      </div>
      <div className="relative rounded-xl border border-[oklch(0.88_0.02_230)] bg-white p-6 sm:p-8">
        {canAcceptForm ? <ContactForm pagePath="/contact" /> : (
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-semibold">Request service directly with DPS</h2>
            <p>Our online consultation requests are currently handled through our main Drain &amp; Plumbing Services booking page. You can also call our office for assistance.</p>
            <a className="inline-flex rounded-lg bg-[oklch(0.35_0.08_230)] px-5 py-3 font-semibold text-white hover:underline" href="https://www.dpsplumber.com/schedule-service?utm_source=northshorejetting&utm_medium=referral&utm_campaign=booking">Request service on the DPS website</a>
            <p><PhoneLink display={phone.display} tel={phone.tel} source="contact-fallback" className="font-semibold underline">Call {phone.display}</PhoneLink></p>
            <p className="text-sm">Tell the office you found us through North Shore Jetting.</p>
          </div>
        )}
      </div>
    </div>
  );
}
