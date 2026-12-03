import type { StaticImageData } from "next/image";
import { projectImages } from "./project-images";

// Source: company profile p.8–9 and the August 2026 outline (section 03).
export type Service = {
  slug: string;
  title: string;
  short: string;
  body: string;
  items: string[];
  image: StaticImageData;
  relatedProjects: string[];
  /** SEO: page <title> and H1 for /services/<slug>, aimed at how Ugandan clients search. */
  seoTitle: string;
  seoDescription: string;
  /** Longer copy for the service page. */
  details: string[];
};

export const services: Service[] = [
  {
    slug: "building-construction",
    seoTitle: "Building Contractors in Kampala, Uganda",
    seoDescription: "PPDA-registered building contractors in Kampala delivering commercial, residential and institutional buildings, renovations and fit-outs across Uganda.",
    details: [
      "Herculaneum Construction is a Kampala-based building contractor delivering new buildings, renovations and fit-outs for government institutions, development partners, businesses and families across Uganda.",
      "Our work ranges from institutional campuses, like the Uganda Hotel & Tourism Training Institute, to hotel renovation works at the Sheraton Kampala, retail fit-outs for Guardian Health pharmacies and private homes in Lubowa.",
      "Every building project is planned, supervised and quality-checked by our own technical team, with safety procedures on site from mobilisation through to handover.",
    ],
    title: "Building Construction",
    short: "Commercial, residential and institutional construction, renovations and associated works.",
    body: "From training campuses to private homes and retail fit-outs, we build and renovate structures that are safe, functional and built to last.",
    items: ["Commercial", "Residential", "Institutional", "Renovations & fit-outs"],
    image: projectImages["uhtti"][5],
    relatedProjects: ["uhtti", "sheraton", "guardian-health"],
  },
  {
    slug: "civil-engineering",
    seoTitle: "Civil Engineering Contractors in Uganda",
    seoDescription: "Civil engineering contractors in Uganda for earthworks, roads, drainage and reinforced-concrete structures. PPDA registered, based in Kampala.",
    details: [
      "From earthworks and drainage to reinforced-concrete frames, our civil engineering team delivers the structural and infrastructure works that buildings and communities depend on.",
      "On St. Joseph Balikuddembe Catholic Church we built pad foundations, a full grid of reinforced-concrete columns and a large suspended slab placed by boom pump, including night pours. In Lubowa we delivered retaining walls, boundary walls and concrete stairs on a steeply sloping site.",
      "We bring the setting-out discipline, reinforcement detailing and concrete quality control that civil works in Uganda’s conditions demand.",
    ],
    title: "Civil Engineering",
    short: "Infrastructure, earthworks, roads, drainage and related civil works.",
    body: "Heavy reinforced-concrete, earthworks and infrastructure works delivered with disciplined setting-out, quality control and the right plant on site.",
    items: ["Roads", "Bridges", "Drainage", "Earthworks", "Reinforced-concrete structures"],
    image: projectImages["balikudembe-church"][1],
    relatedProjects: ["balikudembe-church", "lubowa"],
  },
  {
    slug: "water-sewerage",
    seoTitle: "Water & Sewerage Contractors in Uganda",
    seoDescription: "Water supply, sewerage and sanitation works across Uganda: pipework, drainage, sewer connections and community toilet facilities. PPDA-registered contractor.",
    details: [
      "Reliable water supply and safe sanitation are some of the most valuable infrastructure a community can have. We deliver water supply, sewerage and associated utility works for public and private clients across Uganda.",
      "For the Lagos Project we built new community toilet blocks from the ground up, including water supply, drainage and sewer connections, tiled handwashing stations and hygiene signage.",
      "Our teams handle the full scope in-house: excavation, pipework, connections, testing and finishes.",
    ],
    title: "Water & Sewerage",
    short: "Water supply infrastructure, sewerage systems and associated works.",
    body: "Clean water in, waste water out. We deliver water supply, sanitation and sewerage works that improve public health and last for decades.",
    items: ["Water supply", "Sewerage", "Sanitation facilities", "Utility works"],
    image: projectImages["lagos-toilets"][6],
    relatedProjects: ["lagos-toilets"],
  },
  {
    slug: "project-management",
    seoTitle: "Construction Project Management in Uganda",
    seoDescription: "Construction project management in Uganda: planning, programming, site supervision, quality control and progress reporting from a Kampala-based team.",
    details: [
      "Good projects are planned before they are built. Our project management covers the whole lifecycle: understanding requirements, programming and procurement, mobilising people and equipment, supervising works, monitoring quality and safety, and handing over.",
      "Clients get structured work programmes, daily work planning, site supervision and regular progress reporting, so they always know where their project stands.",
    ],
    title: "Project Management",
    short: "Technical coordination, planning, supervision & project management.",
    body: "Structured programmes, daily work planning, site supervision and progress reporting that keep projects on time, on budget and on spec.",
    items: ["Planning & programming", "Site supervision", "Technical coordination", "Progress reporting"],
    image: projectImages["lubowa"][2],
    relatedProjects: ["uhtti", "balikudembe-church"],
  },
  {
    slug: "construction-materials",
    seoTitle: "Construction Materials Supplier in Kampala",
    seoDescription: "Supply of general construction materials in Kampala and across Uganda to keep your project moving. Herculaneum Construction Company Ltd.",
    details: [
      "We supply general construction materials to support project delivery, both on our own sites and for clients who need dependable supply.",
      "Talk to us about what your project needs and when; we’ll confirm availability and delivery.",
    ],
    title: "Construction Materials",
    short: "Supply of general construction materials to support project delivery.",
    body: "Reliable supply of general construction materials, so your project never stalls waiting on stock.",
    // TODO(client): confirm which material lines are actually supplied.
    items: ["General construction supplies", "Reinforcement & steel", "Aggregates & cement", "Finishing materials"],
    image: projectImages["balikudembe-church"][9],
    relatedProjects: [],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
