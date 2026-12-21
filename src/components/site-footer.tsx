import Link from "next/link";
import { PhoneLink } from "@/components/phone-link";
import { serviceAreas, site } from "@/lib/site";

export function SiteFooter({
  phoneDisplay,
  phoneTel,
}: {
  phoneDisplay: string;
  phoneTel: string;
}) {
  const featured = serviceAreas.slice(0, 8);

  return (
    <footer className="mt-auto border-t border-[oklch(0.88_0.02_235)] bg-[oklch(0.97_0.01_235)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-xl font-semibold text-[oklch(0.25_0.04_235)]">
            {site.name}
          </p>
          <p className="mt-1 text-sm font-medium text-[oklch(0.4_0.05_230)]">
            North Shore Jetting · {site.domain}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[oklch(0.42_0.03_235)]">
            Free onsite consultations within {site.radiusMiles} miles of ZIP{" "}
            {site.serviceZip}. {site.trustLine}
          </p>
          <address className="mt-4 not-italic text-sm leading-relaxed text-[oklch(0.42_0.03_235)]">
            {site.streetAddress}
            <br />
            {site.addressLocality}, {site.addressRegion} {site.postalCode}
            <br />
            <PhoneLink
              display={phoneDisplay}
              tel={phoneTel}
              source="footer"
              className="font-medium text-[oklch(0.35_0.08_230)] underline-offset-4 hover:underline"
            />
            <br />
            <a
              href={`mailto:${site.email}`}
              className="underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </address>
          <p className="mt-4 text-sm text-[oklch(0.42_0.03_235)]">
            Full plumbing services:{" "}
            <a
              href="https://www.dpsplumber.com"
              className="font-medium text-[oklch(0.35_0.08_230)] underline-offset-4 hover:underline"
              rel="noopener noreferrer"
            >
              dpsplumber.com
            </a>
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.45_0.04_235)]">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/services/hydro-jetting" className="hover:underline">
                Hydro Jetting
              </Link>
            </li>
            <li>
              <Link href="/services/residential" className="hover:underline">
                Residential
              </Link>
            </li>
            <li>
              <Link href="/services/commercial" className="hover:underline">
                Commercial
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Free consultation
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:underline">
                Resources & Guides
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.45_0.04_235)]">
            Nearby towns
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
            {featured.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="hover:underline"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/service-areas"
            className="mt-3 inline-block text-sm font-medium text-[oklch(0.35_0.08_230)] hover:underline"
          >
            View all service areas
          </Link>
        </div>
      </div>
      <div className="border-t border-[oklch(0.88_0.02_235)] px-4 py-4 text-center text-xs text-[oklch(0.5_0.02_235)]">
        © 2026 {site.name}. Serving {site.primaryCity}, {site.primaryState} and
        surrounding communities · {site.domain}
      </div>
    </footer>
  );
}
