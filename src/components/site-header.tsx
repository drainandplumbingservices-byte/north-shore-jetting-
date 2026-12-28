"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { captureAttribution } from "@/lib/attribution";
import { Menu, Phone, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PhoneLink } from "@/components/phone-link";
import { media } from "@/lib/media";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/services/hydro-jetting", label: "Hydro Jetting" },
  { href: "/services/residential", label: "Residential" },
  { href: "/services/commercial", label: "Commercial" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/blog", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  phoneDisplay,
  phoneTel,
}: {
  phoneDisplay: string;
  phoneTel: string;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => { captureAttribution(); }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[oklch(0.16_0.04_235)]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex min-w-0 shrink items-center gap-3">
          <Image
            src={media.logo.src}
            alt={media.logo.alt}
            width={media.logo.width}
            height={media.logo.height}
            className="h-12 w-auto max-w-[min(52vw,280px)] object-contain object-left sm:h-14"
            priority
            unoptimized
          />
          <span className="hidden min-w-0 md:block">
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-sky-200/85">
              North Shore Jetting
            </span>
            <span className="block truncate text-xs text-white/55">
              {site.domain}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white/80 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <PhoneLink
            display={phoneDisplay}
            tel={phoneTel}
            source="header"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden bg-sky-400 text-[oklch(0.22_0.035_235)] hover:bg-sky-300 sm:inline-flex",
            )}
          >
            <Phone className="size-4" />
            {phoneDisplay}
          </PhoneLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-white/20 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base text-white/90"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <PhoneLink
              display={phoneDisplay}
              tel={phoneTel}
              source="mobile-nav"
              className="mt-2 inline-flex items-center gap-2 font-medium text-sky-300"
            >
              <Phone className="size-4" />
              Call {phoneDisplay}
            </PhoneLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
