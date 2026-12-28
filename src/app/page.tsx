import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { PhoneLink } from "@/components/phone-link";
import { blogPosts } from "@/lib/blog";
import { formatUsDateShort } from "@/lib/dates";
import { media } from "@/lib/media";
import { getWebsitePhone, serviceAreas, services, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const phone = getWebsitePhone();
  const towns = serviceAreas.slice(0, 12);

  return (
    <>
      <section className="relative min-h-[min(680px,78svh)] overflow-hidden bg-[oklch(0.18_0.04_235)] text-white">
        <Image
          src={media.heroJetting.src}
          alt={media.heroJetting.alt}
          fill
          priority
          className="object-cover object-[62%_40%]"
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[oklch(0.16_0.04_235_/0.92)] via-[oklch(0.18_0.04_235_/0.75)] to-[oklch(0.2_0.04_235_/0.35)]"
        />
        <div
          aria-hidden
          className="hero-glow absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,oklch(0.55_0.12_210_/0.25),transparent_50%)]"
        />
        <div className="relative mx-auto flex min-h-[min(680px,78svh)] max-w-6xl flex-col justify-center px-4 pb-12 pt-12 sm:px-6 sm:pb-16">
          <p className="animate-rise text-sm font-semibold uppercase tracking-widest text-sky-100">
            North Shore Jetting · {site.name}
          </p>
          <h1 className="animate-rise-delay mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Hydro jetting & sewer cleaning on the North Shore
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-sky-100/85 sm:text-lg">
            Free onsite consultations within {site.radiusMiles} miles of
            Northbrook ZIP {site.serviceZip}. Competitive pricing—licensed,
            bonded, and insured. Serving homes, restaurants and commercial properties from our Wheeling base.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <PhoneLink
              display={phone.display}
              tel={phone.tel}
              source="home-hero"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-sky-300 text-[oklch(0.2_0.04_235)] hover:bg-sky-200",
              )}
            >
              Call {phone.display}
            </PhoneLink>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white",
              )}
            >
              Request a free consultation
            </Link>
          </div>
          <p className="mt-4 text-sm text-sky-100">For urgent backups, call for availability. After-hours and weekend emergency fees may apply.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[oklch(0.25_0.04_235)] sm:text-4xl">
              Built for stubborn drains—not temporary punch-throughs
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[oklch(0.42_0.03_235)]">
              Hydro jetting uses controlled high-pressure water to scour grease,
              scale, and soft root intrusion from the full pipe wall. That is why
              it outperforms a single cable snake for recurring backups in
              kitchens, restrooms, and main sewer lines.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src={media.manholeJetting.src}
              alt={media.manholeJetting.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {services.map((service, i) => {
            const img =
              i === 0
                ? media.crewJetting
                : i === 1
                  ? media.drainClog
                  : media.equipment;
            return (
              <div key={service.slug}>
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition duration-500 hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-heading text-xl font-semibold">
                  <Link
                    href={service.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[oklch(0.42_0.03_235)]">
                  {service.summary}
                </p>
                <Link
                  href={service.href}
                  className="mt-4 inline-block text-sm font-medium text-[oklch(0.35_0.08_230)] hover:underline"
                >
                  Learn more
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Real North Shore jobs, branded DPS crews
        </h2>
        <p className="mt-4 max-w-2xl text-base text-[oklch(0.42_0.03_235)]">
          Blue vans, sleeve logos, and the same Drain & Plumbing Services team
          behind every hydro jetting call.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[media.fleetVan, media.drivewayVan, media.lawnVan, media.patioJetting, media.yardVan, media.cameraReelCrew].map(
            (img) => (
              <div
                key={img.src}
                className="relative aspect-[4/3] overflow-hidden rounded-lg"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
            ),
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          {media.jettingExplainer.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-[oklch(0.42_0.03_235)]">
          {media.jettingExplainer.description}
        </p>
        <div className="mt-8 overflow-hidden rounded-lg bg-[oklch(0.18_0.04_235)]">
          <video
            className="aspect-video w-full"
            controls
            playsInline
            preload="none"
            poster={media.heroJetting.src}
            aria-label={media.jettingExplainer.title}
          >
            <source src={media.jettingExplainer.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      <section className="bg-[oklch(0.95_0.015_220)] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Serving Northbrook and nearby towns
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[oklch(0.42_0.03_235)]">
            Our Wheeling-based crew serves Northbrook and nearby North Shore communities. Choose your town for service details and how to prepare for a visit.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-4">
            {towns.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="text-[oklch(0.3_0.05_230)] underline-offset-4 hover:underline"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/service-areas"
            className="mt-8 inline-block text-sm font-medium text-[oklch(0.35_0.08_230)] hover:underline"
          >
            Full service area map →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Hydro jetting and drain care guides
            </h2>
            <p className="mt-3 max-w-xl text-base text-[oklch(0.42_0.03_235)]">
              Understand recurring backups, compare cleaning methods, and prepare your home or facility for a service visit.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-[oklch(0.35_0.08_230)] hover:underline"
          >
            Browse all resources
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {blogPosts.slice(0, 4).map((post) => (
            <article
              key={post.slug}
              className="border-t border-[oklch(0.85_0.03_230)] pt-5"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
                {formatUsDateShort(post.publishedAt)}
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold leading-snug">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[oklch(0.42_0.03_235)]">
                {post.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <FaqSection />
      <CtaBand phoneDisplay={phone.display} phoneTel={phone.tel} />
    </>
  );
}
