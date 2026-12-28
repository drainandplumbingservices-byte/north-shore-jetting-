import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { getWebsitePhone, serviceAreas, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `Hydro jetting service areas for ${site.name}: Northbrook, IL and nearby towns within about ${site.radiusMiles} miles.`,
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  const phone = getWebsitePhone();

  return (
    <>
      <header className="border-b border-[oklch(0.88_0.02_230)] bg-[oklch(0.96_0.015_220)] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Service areas
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[oklch(0.4_0.03_235)]">
            Based in Wheeling and serving Northbrook and the near North Shore and
            northwest suburbs—roughly a {site.radiusMiles}-mile working radius.
            If your town is adjacent and not listed, call; we often can help.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <li
              key={area.slug}
              className="border-t border-[oklch(0.85_0.03_230)] pt-5"
            >
              <h2 className="font-heading text-xl font-semibold">
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="hover:underline"
                >
                  {area.name}
                </Link>
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[oklch(0.5_0.03_235)]">
                {area.county}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[oklch(0.42_0.03_235)]">
                {area.blurb}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand phoneDisplay={phone.display} phoneTel={phone.tel} />
    </>
  );
}
