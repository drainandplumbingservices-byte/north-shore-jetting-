export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-hydro-jetting",
    title: "What Is Hydro Jetting? A Clear Guide for Northbrook Property Owners",
    description:
      "Learn how hydro jetting works, when you need it, and why high-pressure water cleans drains more thoroughly than snaking alone.",
    publishedAt: "2026-03-01",
    updatedAt: "2026-03-01",
    keywords: [
      "hydro jetting",
      "drain cleaning Northbrook",
      "high pressure water jetting",
    ],
    body: [
      "Hydro jetting uses a specialized hose and nozzle to send water through your drain lines at high pressure. Instead of punching a temporary hole through a clog, the jet stream scours grease, soap scum, mineral scale, and soft root intrusion from the full circumference of the pipe.",
      "For homes and businesses around Northbrook, Glenview, and Deerfield, that thorough clean matters. Freeze–thaw cycles, older clay or cast-iron laterals, and busy commercial kitchens all build residue that a cable machine often leaves behind.",
      "A typical residential hydro jetting visit starts with an assessment of the clog and pipe condition. When appropriate, we jet the line, then confirm flow is restored. Commercial jobs may include grease-line maintenance on a recurring schedule so lunch rushes and weekend service stay uninterrupted.",
      "Hydro jetting is not always the first step for every clog—fragile or collapsed pipes need a different approach—but when the line is structurally sound, it is one of the most effective ways to restore capacity and reduce repeat backups.",
    ],
  },
  {
    slug: "hydro-jetting-vs-snaking",
    title: "Hydro Jetting vs. Drain Snaking: Which Fix Lasts Longer?",
    description:
      "Compare cable snaking and hydro jetting so you can choose the right drain cleaning method for residential and commercial lines.",
    publishedAt: "2026-03-08",
    updatedAt: "2026-03-08",
    keywords: [
      "hydro jetting vs snaking",
      "drain snake",
      "commercial drain cleaning",
    ],
    body: [
      "A drain snake (auger) is excellent for breaking through a localized blockage—think a wad of paper, a toy, or a dense grease plug. It creates a path for water to pass. What it usually does not do is remove the film coating the pipe walls.",
      "Hydro jetting attacks that film. Grease in restaurant lines, soap and hair residue in apartment stacks, and silt in outdoor drains respond well to controlled high-pressure water. The result is a cleaner bore and, in many cases, fewer callbacks.",
      "We still snake when it is the right tool: retrieving a foreign object, opening a line quickly before a full jet, or working in situations where jetting is not suitable. Many jobs use both—snake to open, jet to clean.",
      "If you have had the same drain snaked more than once in a season, ask about hydro jetting. Recurring backups are a signal that residue is rebuilding quickly.",
    ],
  },
  {
    slug: "signs-you-need-commercial-drain-cleaning",
    title: "5 Signs Your Commercial Building Needs Hydro Jetting",
    description:
      "Warning signs for restaurants, offices, and multi-unit buildings in the Northbrook area that point to professional hydro jetting.",
    publishedAt: "2026-03-15",
    updatedAt: "2026-03-15",
    keywords: [
      "commercial hydro jetting",
      "restaurant drain cleaning",
      "Northbrook commercial plumbing",
    ],
    body: [
      "Slow floor drains in kitchens and restrooms are early warnings. When multiple fixtures slow at once, the shared line—not a single trap—is usually the problem.",
      "Gurgling when toilets flush or sinks drain often means air is fighting past a partial obstruction. That is a classic grease or scale buildup pattern in commercial laterals.",
      "Foul odors that return after surface cleaning suggest organic material is sitting in the line. Jetting removes the source instead of masking it.",
      "Grease interceptor issues and frequent FOG (fats, oils, grease) citations pair naturally with a preventive jetting schedule. Keeping mains clear protects your interceptor investment.",
      "If a previous contractor snaked the line and problems returned within weeks, plan a thorough hydro jet and consider a maintenance interval tailored to your business hours and kitchen volume.",
    ],
  },
  {
    slug: "prepare-for-hydro-jetting-appointment",
    title: "How to Prepare for a Hydro Jetting Appointment",
    description:
      "Simple steps homeowners and facility managers can take before hydro jetting so service is faster and safer.",
    publishedAt: "2026-03-22",
    updatedAt: "2026-03-22",
    keywords: [
      "hydro jetting appointment",
      "drain cleaning tips",
      "Illinois plumbing",
    ],
    body: [
      "Clear access to cleanouts, basement floor drains, and exterior cleanout caps. Moving storage bins and landscaping obstacles ahead of time shortens the visit.",
      "Note which fixtures are slow or backing up, and when the problem started. Photos of standing water or prior camera reports help us plan nozzle selection and pressure.",
      "For commercial sites, identify a contact who can approve work and shut down water to affected zones if needed. Coordinating around lunch or tenant hours prevents surprises.",
      "Avoid pouring chemical drain cleaners before we arrive. They rarely solve structural residue issues and can create a safety hazard for anyone opening the line.",
      "After jetting, ask about camera inspection if roots or pipe defects are suspected. Clean pipes make camera footage much easier to read—and that is how you catch problems before the next backup.",
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
