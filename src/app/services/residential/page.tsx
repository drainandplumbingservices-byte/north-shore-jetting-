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
  title: "Residential Hydro Jetting Northbrook IL",
  description:
    "Residential hydro jetting for Northbrook-area homes—kitchen drains, bathrooms, and main sewer laterals cleaned with high-pressure water. Call (847) 409-1362.",
  alternates: { canonical: "/services/residential" },
  openGraph: {
    title: "Residential Hydro Jetting Northbrook IL",
    description:
      "Restore kitchen, bathroom, and main sewer lines with professional hydro jetting on the North Shore.",
    images: [{ url: media.drainClog.src, alt: media.drainClog.alt }],
  },
};

export default function ResidentialPage() {
  const phone = getWebsitePhone();

  const faqs = [
    {
      question: "When does a home need hydro jetting instead of snaking?",
      answer:
        "If the same drain has been snaked more than once in a season, or several fixtures slow at once, residue is likely coating the pipe. Hydro jetting cleans that film from the walls so flow lasts longer.",
    },
    {
      question: "Will hydro jetting damage my residential pipes?",
      answer:
        "We match pressure and nozzle choice to the line. Structurally sound laterals are good candidates. Fragile, collapsed, or severely offset pipes need a different approach—we assess before jetting at full force.",
    },
    {
      question: "Do you serve Northbrook homeowners?",
      answer: `Yes. ${site.name} provides residential hydro jetting in Northbrook and nearby towns within about ${site.radiusMiles} miles.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Residential Hydro Jetting",
          description:
            "High-pressure drain and sewer jetting for North Shore homes.",
          path: "/services/residential",
          serviceType: "Residential hydro jetting",
          imagePath: media.drainClog.src,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Residential Hydro Jetting", path: "/services/residential" },
        ]}
      />
      <article>
        <header className="border-b border-[oklch(0.88_0.02_230)] bg-[oklch(0.96_0.015_220)] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[oklch(0.45_0.05_230)]">
              Residential
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              Hydro jetting for North Shore homes
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[oklch(0.4_0.03_235)]">
              Clear the line properly so you are not calling again next month
              for the same backup.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-base leading-relaxed text-[oklch(0.35_0.03_235)] sm:px-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <Image
              src={media.drainClog.src}
              alt={media.drainClog.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
          <p>
            From older laterals in established Northbrook neighborhoods to newer
            construction nearby, residential jetting handles grease from cooking,
            soap and hair buildup, and silt that collects in low spots. We work
            through accessible cleanouts and coordinate access with homeowners.
          </p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            What to do when drains back up
          </h2>
          <p>If sewage or wastewater is rising from a floor drain, stop using water in affected fixtures and call for assistance. If the problem keeps returning, tell us which fixtures are slow, whether an outside cleanout is accessible, and any prior rodding or camera findings. Do not add chemical drain cleaners before a technician arrives.</p>
          <p>Check whether your property has a public sewer connection. For a suspected public-main blockage, your municipality may be able to check the public sewer; private service lines are a separate issue. We assess pipe condition before selecting jetting, rodding or another repair.</p>
          <h2 className="font-heading pt-4 text-2xl font-semibold text-[oklch(0.25_0.04_235)]">
            Common residential jobs
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Main sewer line cleaning before or after camera inspection</li>
            <li>Kitchen sink and laundry drain restoration</li>
            <li>Floor drain and basement backup relief</li>
            <li>HOA and multi-home shared line issues (when accessible)</li>
          </ul>
          <p>
            Not sure if you need snaking or jetting?{" "}
            <Link href="/blog/hydro-jetting-vs-snaking" className="underline">
              Read the comparison
            </Link>{" "}
            or call {site.name} and describe the symptoms.
          </p>
        </div>
      </article>
      <FaqSection items={faqs} title="Residential hydro jetting FAQs" />
      <CtaBand
        phoneDisplay={phone.display}
        phoneTel={phone.tel}
        headline="Book residential hydro jetting"
      />
    </>
  );
}
