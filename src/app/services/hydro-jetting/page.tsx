import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { media } from "@/lib/media";
import { serviceJsonLd } from "@/lib/seo";
import { getWebsitePhone, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sewer & Drain Hydro Jetting Services",
  description:
    "Professional hydro jetting for residential and commercial drains in Northbrook and nearby Illinois communities. Clear grease, scale, and soft roots with high-pressure water. Call (847) 409-1362.",
  alternates: { canonical: "/services/hydro-jetting" },
  openGraph: {
    title: "Sewer & Drain Hydro Jetting Services",
    description:
      "High-pressure drain cleaning for homes and businesses on the North Shore.",
    images: [{ url: media.crewJetting.src, alt: media.crewJetting.alt }],
  },
};

export default function HydroJettingPage() {
  const phone = getWebsitePhone();

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Hydro Jetting",
          description:
            "High-pressure water jetting to clean residential and commercial drain and sewer lines in Northbrook, IL and nearby towns.",
          path: "/services/hydro-jetting",
          serviceType: "Hydro jetting / high-pressure drain cleaning",
          imagePath: media.crewJetting.src,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Hydro Jetting", path: "/services/hydro-jetting" },
        ]}
      />
      <article>
        <header className="relative min-h-[42vh] overflow-hidden bg-[oklch(0.2_0.04_235)] text-white">
          <Image
            src={media.crewJetting.src}
            alt={media.crewJetting.alt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.04_235_/0.92)] via-[oklch(0.18_0.04_235_/0.55)] to-[oklch(0.2_0.04_235_/0.3)]"
          />
          <div className="relative mx-auto flex min-h-[42vh] max-w-3xl flex-col justify-end px-4 pb-12 pt-24 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200/90">
              How hydro jetting works
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              High-pressure sewer and drain hydro jetting
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-sky-50/90">
              High-pressure water cleaning that restores pipe capacity—ideal when
              snaking alone keeps failing on grease, soap scum, or scale.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-base leading-relaxed text-[oklch(0.35_0.03_235)] sm:px-6">
          <div className="mb-8 overflow-hidden rounded-lg bg-[oklch(0.18_0.04_235)]">
            <video
              className="aspect-video w-full"
              controls
              playsInline
              preload="none"
              poster={media.crewJetting.src}
              aria-label={media.jettingExplainer.title}
            >
              <source src={media.jettingExplainer.src} type="video/mp4" />
            </video>
            <p className="px-4 py-3 text-sm text-sky-100/85">
              {media.jettingExplainer.description}
            </p>
          </div>
          <p>
            {site.name} provides hydro jetting for homes and businesses across
            Northbrook and neighboring towns. We size pressure and nozzle choice
            to the line—kitchen laterals, restroom stacks, exterior drains, and
            main sewer lines—so you get a thorough clean without guesswork.
          </p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            When hydro jetting is the right call
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Recurring backups after multiple cable cleanings</li>
            <li>Grease buildup in restaurant and commercial kitchen lines</li>
            <li>Slow drains across several fixtures on one stack</li>
            <li>Preventive maintenance before peak season or inspections</li>
          </ul>
          <div className="relative my-8 aspect-[16/10] overflow-hidden rounded-lg">
            <Image
              src={media.manholeJetting.src}
              alt={media.manholeJetting.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            What to expect from your visit
          </h2>
          <p>We assess the affected fixtures and available cleanout, consider the condition and size of the pipe, and discuss the proposed work before beginning. Jetting cleans residue from sound pipes; a collapsed, broken or severely offset line may require a different repair. When roots or recurring backups are suspected, camera inspection can help locate the underlying problem.</p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            How much does hydro jetting cost?
          </h2>
          <p>Pricing depends on the size and length of the line, access to the cleanout, severity of the blockage, and whether a camera inspection or additional work is needed. We offer free onsite consultations in our service area for planned work. Call first for urgent, after-hours or weekend jobs; emergency fees may apply. Ask for the complete price before approving service.</p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Residential and commercial
          </h2>
          <p>
            Homeowners often need jetting on main sewer laterals and kitchen
            lines. Property managers and operators use us for scheduled
            commercial jetting that protects lunch rushes and tenant comfort.
            See{" "}
            <Link href="/services/residential" className="underline">
              residential hydro jetting
            </Link>{" "}
            and{" "}
            <Link href="/services/commercial" className="underline">
              commercial hydro jetting
            </Link>{" "}
            for details.
          </p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Local coverage
          </h2>
          <p>
            We focus on Northbrook and roughly a {site.radiusMiles}-mile radius—{" "}
            <Link href="/service-areas" className="underline">
              browse every town we serve
            </Link>
            . General plumbing lives on{" "}
            <a
              href="https://www.dpsplumber.com"
              className="underline"
              rel="noopener noreferrer"
            >
              dpsplumber.com
            </a>
            ; this site—{site.domain}—is dedicated to jetting.
          </p>
        </div>
      </article>
      <FaqSection title="Hydro jetting FAQs" />
      <CtaBand
        phoneDisplay={phone.display}
        phoneTel={phone.tel}
        headline="Ready to jet a stubborn line?"
        copy="Call for availability or send the property details through our contact form."
      />
    </>
  );
}
