import type { StaticImageData } from "next/image";
import { projectImages } from "./project-images";

/**
 * Featured projects.
 * Titles come from the company profile and the "Herculaneum Projects" photo folders.
 * Scope bullets describe works visible in the supplied photos.
 *
 * TODO(client): fill in client, contract value, duration and confirm years for each
 * project. Years below are taken from photo dates and should be confirmed.
 * Any optional field left undefined is simply hidden on the site.
 */
export type Sector = "Institutional" | "Hospitality" | "Residential" | "Commercial" | "Community" | "Religious";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  sector: Sector;
  location: string;
  year?: string;
  client?: string;
  duration?: string;
  value?: string;
  type: "New build" | "Renovation" | "Structural works";
  summary: string;
  overview: string[];
  scope: string[];
  highlights: string[];
  accent: "gold" | "hivis" | "caution";
  flagship?: boolean;
  /** Indexes into the project's photo list for the before/after slider. */
  beforeAfter?: { before: number; after: number; beforeLabel: string; afterLabel: string };
};

const projectList: Project[] = [
  {
    slug: "uhtti",
    beforeAfter: { before: 11, after: 0, beforeLabel: "Site works", afterLabel: "Campus" },
    title: "Uganda Hotel & Tourism Training Institute",
    shortTitle: "UHTTI",
    sector: "Institutional",
    location: "Jinja, Uganda", // TODO(client): confirm location
    type: "New build",
    summary:
      "A multi-block training campus: classrooms, a multipurpose hall, training kitchens and landscaped courtyards.",
    overview: [
      "Construction of a modern training campus for the Uganda Hotel and Tourism Training Institute, delivering facilities that let students learn hospitality skills in real-world settings.",
      "The works brought together multi-storey classroom blocks, a multipurpose hall, commercial-grade training kitchens and the external works that tie the campus together.",
    ],
    scope: [
      "Multi-storey classroom block with stone-clad feature walls",
      "Multipurpose hall with coffered suspended ceilings",
      "Commercial training kitchens with extraction canopies",
      "Tiled corridors, finishes and building services",
      "Paved walkways, parking, landscaping and external lighting",
    ],
    highlights: [
      "Institutional-scale campus delivered as an integrated project",
      "High-quality internal finishes across teaching spaces",
      "Complete external works and landscaping",
    ],
    accent: "gold",
    flagship: true,
  },
  {
    slug: "sheraton",
    beforeAfter: { before: 10, after: 3, beforeLabel: "Tiling", afterLabel: "Terrace" },
    title: "Sheraton Hotel Main Renovation Works",
    shortTitle: "Sheraton Kampala",
    sector: "Hospitality",
    location: "Kampala, Uganda",
    year: "2023 – 2026",
    type: "Renovation",
    summary:
      "Renovation works at a five-star hotel: entrances, terraces, bathrooms and a squash court.",
    overview: [
      "A programme of renovation works at the Sheraton Kampala Hotel, carried out in phases across guest-facing and back-of-house areas.",
      "Our crews worked to hospitality standards: careful sequencing, clean and safe work zones, and premium finishes in guest-facing areas.",
    ],
    scope: [
      "Entrance and walkway re-tiling with terracotta pavers",
      "Rooftop terrace tiling and refurbishment",
      "Guest bathroom strip-out, waterproofing and re-tiling",
      "Squash court refurbishment: walls, lighting and timber floor",
      "Washroom vanity and sanitary-ware installation",
      "Sub-base and slab preparation for external works",
    ],
    highlights: [
      "Works in and around a working five-star hotel",
      "Premium finishes in guest-facing areas",
      "Multiple phases across several years",
    ],
    accent: "hivis",
    flagship: true,
  },
  {
    slug: "balikudembe-church",
    beforeAfter: { before: 10, after: 0, beforeLabel: "Columns", afterLabel: "Slab" },
    title: "St. Joseph Balikuddembe Catholic Church", // TODO(client): confirm official name/spelling
    shortTitle: "Balikuddembe Church",
    sector: "Religious",
    location: "Uganda", // TODO(client): confirm parish location
    year: "2024",
    type: "Structural works",
    summary:
      "Reinforced-concrete frame for a new church: pad foundations, columns, beams and a large suspended slab.",
    overview: [
      "Structural works for a new Catholic church building, taking the project from excavation through to a large reinforced-concrete suspended slab.",
      "The work called for disciplined setting-out, heavy reinforcement and well-planned concrete pours, including night pours with a boom pump.",
    ],
    scope: [
      "Excavation and reinforced pad foundations",
      "Reinforced-concrete columns across the full grid",
      "Formwork, falsework and beam reinforcement",
      "Suspended slab reinforcement and pump-placed concrete",
      "Reinforced-concrete staircases",
    ],
    highlights: [
      "Large-span suspended slab poured with a concrete boom pump",
      "Night pours planned and executed safely",
      "Precise column setting-out across a large grid",
    ],
    accent: "caution",
  },
  {
    slug: "lagos-toilets",
    beforeAfter: { before: 9, after: 0, beforeLabel: "Trenches", afterLabel: "Handover" },
    title: "Lagos Project Community Toilets",
    shortTitle: "Lagos Toilets",
    sector: "Community",
    location: "Uganda", // TODO(client): confirm site location
    year: "2024 – 2025",
    type: "New build",
    summary:
      "Modern sanitation blocks built from the ground up: foundations, superstructure, plumbing and handwashing facilities.",
    overview: [
      "Construction of new community sanitation facilities, replacing ageing infrastructure with clean, durable and accessible toilet blocks.",
      "We delivered the full build, from setting-out and foundations to roofing, plumbing and finishes, with handwashing stations and hygiene signage built in.",
    ],
    scope: [
      "Setting-out, excavation and strip foundations",
      "Blockwork superstructure, ring beams and steel roof trusses",
      "Water supply, drainage and sewer connections",
      "Tiled handwashing stations and cubicle partitions",
      "Plastering, painting and external finishes",
    ],
    highlights: [
      "Improved sanitation and hygiene for the community",
      "Foundations-to-finishes delivery",
      "Water and sewerage works delivered in-house",
    ],
    accent: "hivis",
  },
  {
    slug: "guardian-health",
    title: "Guardian Health Pharmacy Renovations",
    shortTitle: "Guardian Health",
    sector: "Commercial",
    location: "Bunga, Mbale, Munyonyo & Kabalagala",
    year: "2024",
    type: "Renovation",
    summary:
      "Fit-out and renovation of retail pharmacy branches across four locations.",
    overview: [
      "Renovation and fit-out of Guardian Health pharmacy branches in Bunga, Mbale, Munyonyo and Kabalagala, giving each store a bright, consistent and customer-friendly look.",
      "Each branch was delivered as a quick-turnaround fit-out, with the same standard of finish across every site.",
    ],
    scope: [
      "Aluminium and glass shopfronts with frameless glass doors",
      "Gypsum ceilings with brand-coloured bulkheads and downlighting",
      "Porcelain floor tiling and wall finishes",
      "Glass partitions and office fit-out",
      "Entrance steps and access ramps",
    ],
    highlights: [
      "Four branches delivered across Kampala and Mbale",
      "Consistent brand finish across every store",
      "Bright, customer-friendly retail spaces",
    ],
    accent: "gold",
  },
  {
    slug: "lubowa",
    beforeAfter: { before: 8, after: 0, beforeLabel: "Earthworks", afterLabel: "Walls up" },
    title: "Residential House Construction in Lubowa",
    shortTitle: "Lubowa Residence",
    sector: "Residential",
    location: "Lubowa, Wakiso",
    year: "2022",
    type: "New build",
    summary:
      "A large private residence on a sloping site: retaining walls, perimeter walls, water features and external works.",
    overview: [
      "Construction works on a substantial private residence in Lubowa, on a site with significant level changes.",
      "Our team handled heavy civil and structural elements, including reinforced retaining walls, perimeter boundary walls, concrete stairs and curved water-feature structures.",
    ],
    scope: [
      "Earthworks, compaction and drainage channels",
      "Reinforced-concrete retaining walls",
      "Block-and-column perimeter boundary wall",
      "Curved reinforced-concrete water features",
      "External concrete staircases",
    ],
    highlights: [
      "Complex sloping-site conditions managed",
      "Heavy reinforced-concrete works on a residential project",
      "Curved water-feature structures built to tight tolerances",
    ],
    accent: "caution",
  },
];

export type ProjectWithImages = Project & { images: StaticImageData[]; cover: StaticImageData };

export const projects: ProjectWithImages[] = projectList.map((p) => {
  const images = projectImages[p.slug] ?? [];
  if (!images.length) throw new Error(`No images found for project "${p.slug}"`);
  return { ...p, images, cover: images[0] };
});

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const sectors = Array.from(new Set(projects.map((p) => p.sector)));
