"use client";

import { usePathname } from "next/navigation";
import { useCallback, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { captureAttribution } from "@/lib/attribution";

type PhoneLinkProps = ComponentProps<"a"> & {
  display: string;
  tel: string;
  source?: string;
};

export function PhoneLink({
  display,
  tel,
  source = "link",
  className,
  onClick,
  children,
  ...props
}: PhoneLinkProps) {
  const pathname = usePathname();

  const track = useCallback(() => {
    const attribution = captureAttribution();
    const payload = {
      pagePath: pathname || "/",
      phoneDisplayed: display,
      referrer: typeof document !== "undefined" ? document.referrer : "",
      utmSource: attribution.utmSource,
      utmMedium: attribution.utmMedium,
      utmCampaign: attribution.utmCampaign,
      source,
    };
    try {
      const body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          "/api/track-call",
          new Blob([body], { type: "application/json" }),
        );
      } else {
        void fetch("/api/track-call", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        });
      }
    } catch {
      /* never block the call */
    }
  }, [display, pathname, source]);

  return (
    <a
      href={`tel:${tel}`}
      className={cn(className)}
      onClick={(e) => {
        track();
        onClick?.(e);
      }}
      {...props}
    >
      {children ?? display}
    </a>
  );
}
