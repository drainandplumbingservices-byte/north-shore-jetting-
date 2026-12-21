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

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Request a free onsite consultation
        </h1>
        <p className="mt-5 text-lg text-[oklch(0.4_0.03_235)]">
          {site.consultationLine} {site.trustLine} For active backups, call
          first.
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
            {phone.isTrackingNumber ? (
              <p className="mt-1 text-xs text-[oklch(0.5_0.02_235)]">
                Website tracking number — forwards to the business line.
              </p>
            ) : (
              <p className="mt-1 text-xs text-[oklch(0.5_0.02_235)]">
                Tip: add a dedicated website tracking number so answered calls
                from this site are separate from other ads.
              </p>
            )}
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
        <ContactForm pagePath="/contact" />
      </div>
    </div>
  );
}
