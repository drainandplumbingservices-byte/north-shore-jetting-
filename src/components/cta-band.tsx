import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PhoneLink } from "@/components/phone-link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CtaBand({
  phoneDisplay,
  phoneTel,
  headline = "Need hydro jetting in Northbrook?",
  copy = `${site.consultationLine} ${site.trustLine}`,
}: {
  phoneDisplay: string;
  phoneTel: string;
  headline?: string;
  copy?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.28_0.05_230)] px-4 py-16 text-white sm:px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 20% 20%, oklch(0.55 0.12 210 / 0.45), transparent), radial-gradient(ellipse 70% 50% at 90% 80%, oklch(0.4 0.08 250 / 0.5), transparent)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {headline}
          </h2>
          <p className="mt-3 text-base text-sky-100/90">{copy}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PhoneLink
            display={phoneDisplay}
            tel={phoneTel}
            source="cta-band"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-sky-300 text-[oklch(0.22_0.04_235)] hover:bg-sky-200",
            )}
          >
            Call {phoneDisplay}
          </PhoneLink>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
            )}
          >
            Free onsite consultation
          </Link>
        </div>
      </div>
      <p className="relative mx-auto mt-6 max-w-6xl text-sm text-sky-100/70">
        Prefer email?{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-2">
          {site.email}
        </a>
      </p>
    </section>
  );
}
