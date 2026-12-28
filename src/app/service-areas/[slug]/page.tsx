import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { media } from "@/lib/media";
import { serviceJsonLd } from "@/lib/seo";
import {
  getServiceArea,
  getWebsitePhone,
  serviceAreas,
  site,
} from "@/lib/site";

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) return {};
  const title = `Hydro Jetting & Drain Cleaning in ${area.name}, IL`;
  const description = `Professional hydro jetting in ${area.name}, Illinois by ${site.name}. ${area.blurb} Call ${site.phoneDisplay}.`;
  return {
    title,
    description,
    alternates: { canonical: `/service-areas/${area.slug}` },
    openGraph: {
      title,
      description,
      url: `/service-areas/${area.slug}`,
      images: [{ url: media.manholeJetting.src, alt: media.manholeJetting.alt }],
    },
  };
}

export default async function ServiceAreaPage({
  params,
}: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) notFound();
  const phone = getWebsitePhone();

  const localFaqs = [
    {
      question: `Do you provide hydro jetting in ${area.name}, IL?`,
      answer: `Yes. ${site.name} provides residential and commercial hydro jetting in ${area.name}, ${area.county}, as part of our North Shore service area centered on Northbrook and Wheeling.`,
    },
    {
      question: `How do I schedule drain jetting in ${area.name}?`,
      answer: `Call ${site.phoneDisplay} or use the contact form on ${site.domain}. Tell us whether the property is residential or commercial and which fixtures are slow or backing up.`,
    },
    {
      question: `Is this the same company as dpsplumber.com?`,
      answer: `Yes. ${site.domain} focuses on hydro jetting. Full plumbing services are at dpsplumber.com—same Drain & Plumbing Services team.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: `Hydro Jetting in ${area.name}`,
          description: `Residential and commercial hydro jetting in ${area.name}, Illinois.`,
          path: `/service-areas/${area.slug}`,
          serviceType: "Hydro jetting",
          areaName: area.name,
          imagePath: media.crewJetting.src,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: area.name, path: `/service-areas/${area.slug}` },
        ]}
      />
      <article>
        <header className="border-b border-[oklch(0.88_0.02_230)] bg-[oklch(0.96_0.015_220)] px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[oklch(0.45_0.05_230)]">
              {area.county} · Hydro jetting
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              Hydro jetting in {area.name}, IL
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[oklch(0.4_0.03_235)]">
              {area.blurb}
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-base leading-relaxed text-[oklch(0.35_0.03_235)] sm:px-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <Image
              src={media.crewJetting.src}
              alt={media.crewJetting.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
          <p>
            {site.name} serves {area.name} with residential and commercial hydro
            jetting from our North Shore base ({site.streetAddress},{" "}
            {site.addressLocality}, {site.addressRegion} {site.postalCode}).
            Whether you manage a kitchen line, a multi-unit stack, or a
            single-family main sewer, we bring high-pressure cleaning sized to
            the job.
          </p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Why {area.name} property owners call for jetting
          </h2>
          <ul className="list-disc space-y-3 pl-5">
            {area.localNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Request service in {area.name}
          </h2>
          <p>To help us plan your visit, provide your ZIP code, the affected fixtures, and prior drain-cleaning or camera findings. If multiple fixtures back up together or wastewater is rising from the lowest drain, stop using the affected fixtures and call us for guidance. We will discuss access, pipe condition, the appropriate cleaning method and pricing before you approve the work.</p>
          <p><Link href="/contact" className="underline">Request a free onsite consultation</Link> for planned work within the service area. Call for emergency availability; fees may apply after hours or on weekends.</p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Services in {area.name}
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <Link href="/services/hydro-jetting" className="underline">
                Hydro jetting
              </Link>
            </li>
            <li>
              <Link href="/services/residential" className="underline">
                Residential drain jetting
              </Link>
            </li>
            <li>
              <Link href="/services/commercial" className="underline">
                Commercial drain jetting
              </Link>
            </li>
          </ul>
          <p>
            Looking for another nearby town?{" "}
            <Link href="/service-areas" className="underline">
              View all service areas
            </Link>
            . For general plumbing beyond jetting, visit{" "}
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
      </article>
      <FaqSection
        items={localFaqs}
        title={`Hydro jetting FAQs for ${area.name}`}
      />
      <CtaBand
        phoneDisplay={phone.display}
        phoneTel={phone.tel}
        headline={`Need hydro jetting in ${area.name}?`}
      />
    </>
  );
}
