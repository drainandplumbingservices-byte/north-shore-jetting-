import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { media } from "@/lib/media";
import { getWebsitePhone, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name}—hydro jetting and drain cleaning focused on Northbrook, Illinois and nearby communities. Same company as dpsplumber.com.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const phone = getWebsitePhone();

  return (
    <>
      <article>
        <header className="border-b border-[oklch(0.88_0.02_230)] bg-[oklch(0.96_0.015_220)] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              About {site.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[oklch(0.4_0.03_235)]">
              A Northbrook-area plumbing contractor focused on hydro jetting for
              residential and commercial drains—same team behind{" "}
              <a
                href="https://www.dpsplumber.com"
                className="underline"
                rel="noopener noreferrer"
              >
                dpsplumber.com
              </a>
              .
            </p>
          </div>
        </header>
        <div className="mx-auto grid max-w-3xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[220px_1fr] md:items-start">
          <div className="relative mx-auto aspect-square w-52 md:w-full">
            <Image
              src={media.team.src}
              alt={media.team.alt}
              fill
              className="object-contain"
              sizes="220px"
              priority
            />
          </div>
          <div className="space-y-6 text-base leading-relaxed text-[oklch(0.35_0.03_235)]">
            <p>
              We built {site.domain} around the service people search for when
              drains fail: hydro jetting that actually cleans the pipe. Our work
              covers homes, restaurants, offices, and facilities within about{" "}
              {site.radiusMiles} miles of Northbrook.
            </p>
            <p>
              Photos and branding on this site are from Drain & Plumbing
              Services—the same crews, vans, and equipment customers already
              know from our full plumbing brand.
            </p>
            <p>
              Contact us at{" "}
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>{" "}
              or call the number on this site. Website calls are tracked
              separately from other marketing channels when a dedicated tracking
              number is configured.
            </p>
            <div className="relative mt-2 h-16 w-48">
              <Image
                src={media.logoBadge.src}
                alt={media.logoBadge.alt}
                fill
                className="object-contain object-left"
                sizes="192px"
              />
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
              <Image
                src={media.heroJetting.src}
                alt={media.heroJetting.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
              <Image
                src={media.fleetVan.src}
                alt={media.fleetVan.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
          </div>
        </div>
      </article>
      <CtaBand phoneDisplay={phone.display} phoneTel={phone.tel} />
    </>
  );
}
