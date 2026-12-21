import { media } from "@/lib/media";
import { faqs, serviceAreas, site } from "@/lib/site";

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Plumber", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: ["North Shore Jetting", "DPS Hydro Jetting"],
    description: site.description,
    url: site.url,
    telephone: site.phoneTel,
    email: site.email,
    image: [
      absoluteUrl(media.logo.src),
      absoluteUrl(media.heroJetting.src),
      absoluteUrl(media.manholeJetting.src),
    ],
    logo: absoluteUrl(media.logo.src),
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Check, Credit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      postalCode: site.postalCode,
      addressCountry: site.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: site.geo.latitude,
          longitude: site.geo.longitude,
        },
        geoRadius: `${site.radiusMiles * 1609.34}`,
      },
      ...serviceAreas.map((area) => ({
        "@type": "City",
        name: area.name,
        containedInPlace: {
          "@type": "State",
          name: "Illinois",
        },
      })),
    ],
    openingHoursSpecification: site.hours.days.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: site.hours.opens,
      closes: site.hours.closes,
    })),
    sameAs: [...site.sameAs],
    knowsAbout: [
      "Hydro jetting",
      "High-pressure drain cleaning",
      "Residential sewer jetting",
      "Commercial drain jetting",
      "Grease line cleaning",
      "Mainline drain cleaning",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hydro jetting services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Hydro Jetting",
            url: absoluteUrl("/services/residential"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial Hydro Jetting",
            url: absoluteUrl("/services/commercial"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hydro Jetting",
            url: absoluteUrl("/services/hydro-jetting"),
          },
        },
      ],
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneTel,
        contactType: "customer service",
        areaServed: "US-IL",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: `${site.name} | North Shore Jetting`,
    description: site.description,
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-US",
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(
  items: readonly { question: string; answer: string }[] = faqs,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaName?: string;
  imagePath?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    image: absoluteUrl(opts.imagePath || media.heroJetting.src),
    provider: { "@id": `${site.url}/#business` },
    areaServed: opts.areaName
      ? {
          "@type": "City",
          name: opts.areaName,
          containedInPlace: { "@type": "State", name: "Illinois" },
        }
      : serviceAreas.map((a) => a.name),
  };
}
