/**
 * Company-wide facts. Source: "Herculaneum Company Profile 2026" (PDF) and
 * "Company Profile Outline – August 2026" (docx).
 * Edit here and every page updates.
 */
export const site = {
  name: "Herculaneum Construction Company Ltd",
  shortName: "Herculaneum",
  tagline: "Together, we build lasting value.",
  description:
    "Herculaneum Construction Company Ltd is a Ugandan contractor delivering building construction, civil engineering, water & sewerage works, project management and construction material supply. PPDA registered. Based in Kampala.",
  // Set NEXT_PUBLIC_SITE_URL in production. TODO(client): confirm the real domain.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://herculaneum.co.ug").replace(/\/$/, ""),
  founded: 2018,
  /** Bump when content changes; used for sitemap <lastmod>. */
  contentUpdated: "2026-12-07",
  profilePdf: {
    href: "/downloads/herculaneum-company-profile-2026.pdf",
    label: "Company profile 2026",
    size: "PDF · 9 MB",
  },
  contact: {
    addressLines: ["1st Floor, Kyengo Building", "Nalukolongo, Rubaga Division", "Kampala, Uganda"],
    poBox: "P.O. Box 141470, Kampala, Uganda",
    phones: ["+256 703 364 318", "+256 702 229 451"],
    // TODO(client): swap for a company-domain address (e.g. info@herculaneum.co.ug).
    email: "herculaneum980@gmail.com",
    // Assumes the first number is on WhatsApp – confirm with the client.
    whatsapp: "256703364318",
    mapQuery: "Kyengo Building, Nalukolongo, Kampala, Uganda",
  },
  director: {
    name: "Simon Bayingana",
    role: "Administrative Director",
    message: [
      "At Herculaneum, we believe that every successful project begins with trust, quality, and a commitment to excellence. Since our establishment, we have dedicated ourselves to delivering reliable construction and civil engineering solutions that meet our clients’ expectations while contributing to Uganda’s infrastructure development.",
      "Our strength lies in our experienced technical team, commitment to safety, and ability to execute projects with professionalism, integrity, and efficiency. We approach every assignment with the same focus on quality workmanship, timely delivery, and value for money.",
      "As we continue to grow, we are investing in our people, equipment, and management systems to ensure we remain a trusted partner for government institutions, development partners, private sector clients, and communities across Uganda.",
      "We appreciate the confidence our clients have placed in us and look forward to building lasting partnerships founded on mutual trust, innovation, and outstanding results. We invite you to work with Herculaneum Construction Company Ltd. and experience a company that is committed to delivering infrastructure that stands the test of time.",
    ],
    pullQuote:
      "Every successful project begins with trust, quality, and a commitment to excellence.",
  },
} as const;

export const stats = [
  { value: 2018, prefix: "", suffix: "", label: "Year established", format: "plain" },
  { value: 20, prefix: "", suffix: "+", label: "Technical staff", format: "plain" },
  { value: 30, prefix: "", suffix: "+", label: "Years of combined team experience", format: "plain" },
  { value: 100, prefix: "UGX ", suffix: "M", label: "Capital investment", format: "plain" },
] as const;

export const credentials = [
  { title: "PPDA Registered", body: "On the PPDA register of providers of works." },
  { title: "URA Tax Compliant", body: "Fully tax compliant with the Uganda Revenue Authority." },
  { title: "KCCA Trade Licence", body: "Licensed to trade by Kampala Capital City Authority." },
  { title: "Legally Registered", body: "Incorporated under the laws of Uganda in 2018." },
] as const;

export const safetyPillars = [
  { title: "Occupational health & safety", body: "Workplace safety procedures, PPE on every site and first-aid preparedness." },
  { title: "Quality assurance", body: "Quality inspections at each stage, from setting-out to handover." },
  { title: "Environmental responsibility", body: "Environmental protection measures and tidy, controlled sites." },
  { title: "Planning & reporting", body: "Work programmes, daily work planning and regular progress reporting." },
  { title: "Continuous improvement", body: "Ongoing development of our management systems. ISO certification is under development." },
  { title: "Risk management", body: "Risks identified early and managed through structured site supervision." },
] as const;

export const capabilities = [
  {
    title: "People",
    body: "Experienced engineering and technical personnel across electrical engineering, surveying, project engineering and site operations.",
  },
  {
    title: "Project management",
    body: "Structured planning, work programmes, site supervision, daily work planning and progress reporting.",
  },
  {
    title: "Equipment",
    body: "Construction trucks, pickups, generators, surveying equipment and a broad range of construction tools.",
  },
  {
    title: "Quality & safety",
    body: "Quality inspections, safety procedures, first-aid preparedness, environmental controls and ongoing management-system development.",
  },
] as const;

export const processSteps = [
  { n: "01", title: "Understand", body: "Requirements & objectives" },
  { n: "02", title: "Plan", body: "Programme, resources, procurement" },
  { n: "03", title: "Mobilise", body: "People, equipment, materials" },
  { n: "04", title: "Execute", body: "Construction and site operations" },
  { n: "05", title: "Monitor", body: "Quality, safety, progress" },
  { n: "06", title: "Complete", body: "Testing, inspection, handover" },
  { n: "07", title: "Support", body: "Post-completion support" },
] as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Local SEO. Places come from the company profile and project folders only:
 * Kampala (office), Wakiso (P.O. box, Lubowa), Mbale (Guardian Health branch).
 * TODO(client): add any other districts where Herculaneum has delivered work.
 */
export const seo = {
  region: "UG-102", // ISO 3166-2 code for Kampala
  placename: "Kampala, Uganda",
  areaServed: ["Kampala", "Wakiso", "Mbale"],
  keywords: [
    "construction company in Uganda",
    "construction companies in Kampala",
    "building contractors in Uganda",
    "building contractor Kampala",
    "civil engineering contractors Uganda",
    "water and sewerage contractors Uganda",
    "PPDA registered contractor",
    "renovation contractors Kampala",
    "construction materials supplier Kampala",
    "build a house in Uganda from abroad",
    "cost of building a house in Uganda",
    "Herculaneum Construction",
  ],
} as const;

/**
 * Public profiles of the company (Google Business Profile, Facebook, LinkedIn…).
 * Feeds schema.org `sameAs`, which helps Google tie the website to the Maps listing.
 * TODO(client): add the Google Business Profile URL once the listing is verified.
 */
export const profiles: string[] = [];

/** Questions Ugandan clients and procurement officers actually ask. Answers use profile facts only. */
export const faqs = [
  {
    q: "Is Herculaneum Construction registered with the PPDA?",
    a: "Yes. Herculaneum Construction Company Ltd is on the PPDA register of providers of works. We are also tax compliant with the Uganda Revenue Authority (URA) and hold a trade licence from Kampala Capital City Authority (KCCA).",
  },
  {
    q: "Where in Uganda do you work?",
    a: "Our office is at Kyengo Building, Nalukolongo, in Kampala’s Rubaga Division, and we take on projects across Uganda. Our recent work includes projects in Kampala, Wakiso and Mbale.",
  },
  {
    q: "What kind of construction work do you do?",
    a: "Building construction (commercial, residential and institutional), civil engineering (earthworks, roads, drainage and reinforced-concrete structures), water supply and sewerage works, project management, and the supply of general construction materials.",
  },
  {
    q: "Do you bid for government and donor-funded tenders?",
    a: "Yes. As a PPDA-registered contractor we work with government institutions, development partners, private-sector clients and communities. You can download our company profile for your evaluation file.",
  },
  {
    q: "Do you handle renovations as well as new buildings?",
    a: "Yes. Alongside new builds, we deliver renovations and fit-outs, including hotel renovation works at the Sheraton Kampala and pharmacy fit-outs for Guardian Health.",
  },
  {
    q: "How do I get a quote?",
    a: `Call ${site.contact.phones.join(" or ")}, message us on WhatsApp, email ${site.contact.email}, or send your project details through the contact form on this website.`,
  },
] as const;
