import type { Metadata } from "next";
import { IBM_Plex_Sans, Sora } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { media } from "@/lib/media";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/seo";
import { getWebsitePhone, site } from "@/lib/site";
import "./globals.css";

const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Hydro Jetting Northbrook IL | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "hydro jetting Northbrook",
    "hydro jetting near me",
    "commercial hydro jetting Illinois",
    "residential drain jetting North Shore",
    "sewer jetting Glenview",
    "drain cleaning Northbrook IL",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: `${site.name} | North Shore Jetting`,
    title: `Hydro Jetting Northbrook IL | ${site.name}`,
    description: site.description,
    images: [
      {
        url: media.heroJetting.src,
        width: 700,
        height: 583,
        alt: media.heroJetting.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Hydro Jetting Northbrook IL | ${site.name}`,
    description: site.description,
    images: [media.heroJetting.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  other: {
    "geo.region": "US-IL",
    "geo.placename": "Northbrook",
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const phone = getWebsitePhone();

  return (
    <html
      lang="en-US"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={localBusinessJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <SiteHeader phoneDisplay={phone.display} phoneTel={phone.tel} />
        <main className="flex-1">{children}</main>
        <SiteFooter phoneDisplay={phone.display} phoneTel={phone.tel} />
      </body>
    </html>
  );
}
