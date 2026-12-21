export const site = {
  name: "Drain & Plumbing Services",
  shortName: "D&PS",
  brandLine: "North Shore Jetting",
  domain: "northshorejetting.com",
  tagline: "Hydro jetting for homes and businesses on the North Shore",
  description:
    "Free onsite hydro jetting consultations within 15 miles of Northbrook, IL 60062. Competitive pricing. Licensed, bonded, and insured Drain & Plumbing Services.",
  phoneDisplay: "(847) 409-1362",
  phoneTel: "+18474091362",
  email: "plumbingclaims@gmail.com",
  /** Match GBP / dpsplumber.com NAP exactly for local SEO. */
  streetAddress: "95 Meyerson Way",
  addressLocality: "Wheeling",
  addressRegion: "IL",
  postalCode: "60090",
  addressCountry: "US",
  geo: {
    latitude: 42.131389,
    longitude: -87.929722,
  },
  primaryCity: "Northbrook",
  primaryState: "IL",
  /** Marketing service radius centered on Northbrook ZIP. */
  serviceZip: "60062",
  radiusMiles: 15,
  trustLine:
    "Competitive pricing. Licensed, bonded, and insured.",
  consultationLine:
    "Request a free onsite consultation within 15 miles of Northbrook, IL 60062.",
  sameAs: [
    "https://www.dpsplumber.com",
    "https://northbrookplumbers.com",
    "https://www.facebook.com/dpsplumber",
    "https://www.youtube.com/@dpsplumberwheeling",
    "https://www.instagram.com/dpsplumber/",
  ],
  hours: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ] as const,
    opens: "07:00",
    closes: "19:00",
  },
  /** Override with NEXT_PUBLIC_SITE_URL if needed; defaults to the live domain. */
  get url() {
    return (
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "https://northshorejetting.com"
    );
  },
} as const;

/**
 * Website phone shown in the UI.
 * Set NEXT_PUBLIC_TRACKING_PHONE to a dedicated call-tracking number
 * (CallRail, Twilio, etc.) that forwards to the business line.
 * Until then, the shared business number is used and clicks are still logged.
 */
export function getWebsitePhone() {
  const tracking = process.env.NEXT_PUBLIC_TRACKING_PHONE?.trim();
  if (tracking) {
    const digits = tracking.replace(/\D/g, "");
    const tel = digits.startsWith("1") ? `+${digits}` : `+1${digits}`;
    return {
      display: formatUsPhone(digits),
      tel,
      isTrackingNumber: true,
    };
  }
  return {
    display: site.phoneDisplay,
    tel: site.phoneTel,
    isTrackingNumber: false,
  };
}

function formatUsPhone(digits: string) {
  const d =
    digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (d.length !== 10) return digits;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export type ServiceArea = {
  slug: string;
  name: string;
  county: string;
  blurb: string;
  /** Extra unique copy for local SEO (avoid thin doorway pages). */
  localNotes: string[];
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: "northbrook",
    name: "Northbrook",
    county: "Cook County",
    blurb:
      "Primary focus for hydro jetting and drain cleaning across residential neighborhoods and commercial corridors.",
    localNotes: [
      "Northbrook homes often deal with main-line backups after heavy rain and older laterals with grease or root intrusion.",
      "We jet kitchen lines, bathroom stacks, and sanitary mains for single-family homes and commercial suites along the business corridors.",
      "Searchers looking for hydro jetting in Northbrook, IL reach this page for clear pricing conversations and same-week openings when available.",
    ],
  },
  {
    slug: "glenview",
    name: "Glenview",
    county: "Cook County",
    blurb:
      "Fast-response hydro jetting for Glenview homes, offices, and restaurant drains.",
    localNotes: [
      "Glenview restaurants and multi-unit buildings benefit from scheduled grease-line jetting before peak service hours.",
      "Residential calls often start as slow basement floor drains that need a full jet, not another short snake.",
    ],
  },
  {
    slug: "deerfield",
    name: "Deerfield",
    county: "Lake County",
    blurb:
      "High-pressure jetting for Deerfield residential laterals and commercial main lines.",
    localNotes: [
      "Deerfield properties with recurring backups after cable cleaning are strong candidates for hydro jetting.",
      "We coordinate access for HOAs and facility managers across Lake County service windows.",
    ],
  },
  {
    slug: "highland-park",
    name: "Highland Park",
    county: "Lake County",
    blurb:
      "Trusted hydro jetting for Highland Park properties with grease, scale, and root issues.",
    localNotes: [
      "Estate and older Highland Park laterals often need careful pressure selection and cleanout access planning.",
      "Commercial kitchens along central corridors use us for preventive mainline jetting.",
    ],
  },
  {
    slug: "northfield",
    name: "Northfield",
    county: "Cook County",
    blurb:
      "Local drain specialists serving Northfield homes and light commercial buildings.",
    localNotes: [
      "Northfield homeowners call when multiple fixtures slow at once—usually a shared lateral issue.",
    ],
  },
  {
    slug: "glencoe",
    name: "Glencoe",
    county: "Cook County",
    blurb:
      "Careful hydro jetting for Glencoe residences and estate plumbing systems.",
    localNotes: [
      "Long runs and mature landscaping in Glencoe make cleanout location and camera follow-up especially useful after jetting.",
    ],
  },
  {
    slug: "winnetka",
    name: "Winnetka",
    county: "Cook County",
    blurb: "Residential and commercial hydro jetting throughout Winnetka.",
    localNotes: [
      "Winnetka service calls often combine jetting with camera inspection when roots are suspected.",
    ],
  },
  {
    slug: "wilmette",
    name: "Wilmette",
    county: "Cook County",
    blurb:
      "Clear stubborn clogs in Wilmette with professional high-pressure jetting.",
    localNotes: [
      "Wilmette kitchen and laundry lines with soap and grease film respond well to a full hydro jet clean.",
    ],
  },
  {
    slug: "wheeling",
    name: "Wheeling",
    county: "Cook County",
    blurb:
      "Home base for Drain & Plumbing Services—commercial kitchen and warehouse drain jetting plus residential mains.",
    localNotes: [
      "Our Wheeling address at 95 Meyerson Way is the NAP listed with Google Business Profile and dpsplumber.com.",
      "Wheeling industrial and restaurant accounts use recurring hydro jetting to stay ahead of FOG buildup.",
    ],
  },
  {
    slug: "buffalo-grove",
    name: "Buffalo Grove",
    county: "Cook & Lake Counties",
    blurb:
      "Hydro jetting for Buffalo Grove homes, HOAs, and retail centers.",
    localNotes: [
      "Buffalo Grove retail and HOA properties often need after-hours jetting windows to avoid disrupting tenants.",
    ],
  },
  {
    slug: "arlington-heights",
    name: "Arlington Heights",
    county: "Cook County",
    blurb:
      "Reliable jetting service for Arlington Heights residential and commercial drains.",
    localNotes: [
      "Arlington Heights mainline calls frequently follow repeated snaking—jetting restores capacity more thoroughly.",
    ],
  },
  {
    slug: "des-plaines",
    name: "Des Plaines",
    county: "Cook County",
    blurb:
      "Industrial-strength hydro jetting for Des Plaines properties and facilities.",
    localNotes: [
      "Des Plaines facility managers schedule preventive jetting on restroom stacks and kitchen laterals.",
    ],
  },
  {
    slug: "mount-prospect",
    name: "Mount Prospect",
    county: "Cook County",
    blurb:
      "Drain cleaning and hydro jetting for Mount Prospect homes and storefronts.",
    localNotes: [
      "Mount Prospect storefront grease lines and residential sewer laterals are common jetting jobs for our crews.",
    ],
  },
  {
    slug: "morton-grove",
    name: "Morton Grove",
    county: "Cook County",
    blurb:
      "Local hydro jetting crews serving Morton Grove residential and commercial clients.",
    localNotes: [
      "Morton Grove multi-unit buildings benefit from stack cleaning when several units report slow drains together.",
    ],
  },
  {
    slug: "niles",
    name: "Niles",
    county: "Cook County",
    blurb:
      "High-pressure drain jetting for Niles apartments, homes, and businesses.",
    localNotes: [
      "Niles apartment stacks and restaurant lines are frequent hydro jetting candidates when backups return quickly.",
    ],
  },
  {
    slug: "skokie",
    name: "Skokie",
    county: "Cook County",
    blurb:
      "Hydro jetting for Skokie multi-unit buildings, restaurants, and homes.",
    localNotes: [
      "Skokie commercial kitchens and denser housing stock create recurring FOG and soap-scum loads that jetting clears effectively.",
    ],
  },
];

export function getServiceArea(slug: string) {
  return serviceAreas.find((a) => a.slug === slug);
}

export const services = [
  {
    slug: "hydro-jetting",
    title: "Hydro Jetting",
    href: "/services/hydro-jetting",
    summary:
      "High-pressure water jetting that scours pipe walls clean—far beyond what a cable snake can reach.",
  },
  {
    slug: "residential",
    title: "Residential Hydro Jetting",
    href: "/services/residential",
    summary:
      "Restore kitchen, bathroom, and main sewer lines in North Shore homes without harsh chemicals.",
  },
  {
    slug: "commercial",
    title: "Commercial Hydro Jetting",
    href: "/services/commercial",
    summary:
      "Keep restaurants, offices, and facilities running with scheduled and emergency drain jetting.",
  },
] as const;

export const faqs = [
  {
    question: "What is hydro jetting?",
    answer:
      "Hydro jetting is a drain cleaning method that uses high-pressure water through a specialized hose and nozzle to scour grease, scale, soap scum, and soft root intrusion from the inside of drain and sewer pipes.",
  },
  {
    question: "Do you offer hydro jetting in Northbrook, IL?",
    answer:
      "Yes. Drain & Plumbing Services provides residential and commercial hydro jetting in Northbrook, Illinois and nearby North Shore communities within about 15 miles, including Glenview, Deerfield, Highland Park, and Wheeling.",
  },
  {
    question: "Is hydro jetting better than snaking a drain?",
    answer:
      "A drain snake opens a path through a clog. Hydro jetting cleans residue from the pipe walls, which often lasts longer when grease, soap film, or scale caused the backup. Many jobs use both: snake to open, jet to clean.",
  },
  {
    question: "Can you hydro jet commercial kitchen lines?",
    answer:
      "Yes. We jet restaurant and commercial kitchen drains, grease lines, and facility mains on emergency and preventive schedules so service interruptions stay rare.",
  },
  {
    question: "How do I request hydro jetting near me?",
    answer:
      "Call (847) 409-1362 or request a free onsite consultation through the contact form on northshorejetting.com. We cover about 15 miles of Northbrook, IL 60062. Tell us your city, property type, and which fixtures are slow or backing up.",
  },
  {
    question: "Do you offer free onsite consultations?",
    answer:
      "Yes. Request a free onsite consultation for properties within about 15 miles of Northbrook ZIP 60062. We offer competitive pricing and we are licensed, bonded, and insured.",
  },
  {
    question: "Are you the same company as dpsplumber.com?",
    answer:
      "Yes. Northshorejetting.com is the hydro-jetting-focused site for Drain & Plumbing Services—the same North Shore company behind dpsplumber.com. General plumbing lives on dpsplumber.com; this site concentrates on jetting.",
  },
] as const;
