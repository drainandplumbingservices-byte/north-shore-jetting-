import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { media } from "@/lib/media";
import { serviceJsonLd } from "@/lib/seo";
import { getWebsitePhone } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commercial Hydro Jetting Northbrook IL",
  description:
    "Commercial hydro jetting for restaurants, offices, and facilities near Northbrook, IL. Preventive and emergency high-pressure drain cleaning. Call (847) 409-1362.",
  alternates: { canonical: "/services/commercial" },
  openGraph: {
    title: "Commercial Hydro Jetting Northbrook IL",
    description:
      "Keep restaurants, offices, and facilities running with scheduled and emergency drain jetting.",
    images: [{ url: media.commercialPillar.src, alt: media.commercialPillar.alt }],
  },
};

export default function CommercialPage() {
  const phone = getWebsitePhone();

  const faqs = [
    {
      question: "Can you jet restaurant grease lines after hours?",
      answer:
        "Yes. We coordinate early-morning or after-hours windows so kitchen and dining service stay uninterrupted whenever possible.",
    },
    {
      question: "Do you set up preventive commercial jetting schedules?",
      answer:
        "Yes. High-volume kitchens and multi-restroom facilities often need recurring jetting. We set an interval based on FOG load and past backup history.",
    },
    {
      question: "What commercial properties do you serve near Northbrook?",
      answer:
        "Restaurants, retail, offices, multi-unit buildings, and light industrial sites across Northbrook and nearby North Shore / northwest suburbs.",
    },
  ];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Commercial Hydro Jetting",
          description:
            "High-pressure drain and grease-line jetting for commercial properties on the North Shore.",
          path: "/services/commercial",
          serviceType: "Commercial hydro jetting",
          imagePath: media.commercialPillar.src,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Commercial Hydro Jetting", path: "/services/commercial" },
        ]}
      />
      <article>
        <header className="border-b border-[oklch(0.88_0.02_230)] bg-[oklch(0.96_0.015_220)] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[oklch(0.45_0.05_230)]">
              Commercial
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              Commercial hydro jetting that protects uptime
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[oklch(0.4_0.03_235)]">
              Grease lines, restroom stacks, and facility mains, cleaned on your
              schedule so service interruptions stay rare.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-base leading-relaxed text-[oklch(0.35_0.03_235)] sm:px-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <Image
              src={media.commercialPillar.src}
              alt={media.commercialPillar.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
          <p>
            Restaurants, retail centers, offices, and light industrial sites
            around Northbrook generate drain loads that overwhelm light-duty
            cleaning. Hydro jetting removes FOG residue and scale that cause
            slow floor drains and emergency closures.
          </p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            What we support
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Kitchen and grease-line maintenance programs</li>
            <li>Restroom and locker-room stack cleaning</li>
            <li>After-hours or early-morning service windows</li>
            <li>Coordination with facility managers and GCs</li>
          </ul>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Plan preventive cleaning around your business
          </h2>
          <p>Tell us which fixtures are affected, when the line was last cleaned, whether you have a grease interceptor, and when the kitchen or affected restrooms can be unavailable. We can discuss cleanout location, pipe condition, a suitable cleaning method and a maintenance interval based on actual buildup and prior backup history.</p>
          <p>For associations and facility managers, identify a site contact who can provide access and approve the work. Request any insurance or documentation requirements when scheduling. For emergency or after-hours service, call for availability and applicable fees before booking.</p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            When jetting is not enough
          </h2>
          <p>Jetting can remove grease and other residue in suitable drain lines. It does not repair collapsed pipe, offsets, leaks, or the entry point where roots grow into a sewer. If a blockage recurs rapidly, a camera inspection may help determine the next step. Grease interceptor pumping and drain jetting are different services; tell us which issue needs attention.</p>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <Image
              src={media.camera.src}
              alt={media.camera.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          <p>
            See warning signs in our guide:{" "}
            <Link
              href="/blog/signs-you-need-commercial-drain-cleaning"
              className="underline"
            >
              5 signs your commercial building needs hydro jetting
            </Link>
            .
          </p>
        </div>
      </article>
      <FaqSection items={faqs} title="Commercial hydro jetting FAQs" />
      <CtaBand
        phoneDisplay={phone.display}
        phoneTel={phone.tel}
        headline="Schedule commercial jetting"
        copy="Tell us the site type, drain symptoms, and preferred service window."
      />
    </>
  );
}
