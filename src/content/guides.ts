import type { StaticImageData } from "next/image";
import { projectImages } from "./project-images";

/**
 * Guides: long-form answers to the questions Ugandan clients (and Ugandans abroad)
 * type into Google before they hire a contractor. Each one targets a search phrase
 * and links to the matching service page.
 *
 * Keep the copy factual and general. Do not publish prices unless the client has
 * confirmed them (see TODO(client) notes).
 */
export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  /** H1 and <title>, phrased the way people search. */
  title: string;
  description: string;
  category: string;
  /** ISO dates, used for Article schema and the sitemap. */
  published: string;
  updated: string;
  readMinutes: number;
  image: StaticImageData;
  imageAlt: string;
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Service slugs this guide supports (internal links both ways). */
  services: string[];
};

export const guides: Guide[] = [
  {
    slug: "cost-of-building-a-house-in-uganda",
    title: "Cost of Building a House in Uganda: What Drives the Price",
    description:
      "What really decides the cost of building a house in Uganda: design, site, foundations, materials, finishes and approvals. A Kampala contractor's guide to budgeting.",
    category: "Budgeting",
    published: "2026-12-07",
    updated: "2026-12-07",
    readMinutes: 7,
    image: projectImages["lubowa"][0],
    imageAlt: "Residential house under construction in Lubowa, Uganda",
    intro:
      "“How much will my house cost?” is the first question almost every client asks us. The honest answer is that two houses with the same number of bedrooms can differ in cost by a wide margin. This guide explains what drives the price, so you can budget properly and compare quotes on equal terms.",
    sections: [
      {
        heading: "Start with drawings and a bill of quantities",
        paragraphs: [
          "A reliable price starts with approved architectural and structural drawings. From those, a quantity surveyor or contractor prepares a bill of quantities (BoQ): a line-by-line list of every material and work item with its quantity and rate.",
          "Quotes given “per bedroom” or from a photo are guesses. A BoQ lets you see exactly what is included, compare contractors fairly and control changes during construction.",
        ],
      },
      {
        heading: "The biggest factors in the price",
        paragraphs: ["These are the items that move a budget the most on Ugandan residential projects:"],
        bullets: [
          "Size and design: floor area, number of storeys, roof shape and how complex the layout is. Simple rectangular plans cost less per square metre.",
          "The site: sloping plots (common in Kampala and Wakiso) need retaining walls, deeper foundations and more concrete. Our Lubowa project needed retaining walls and boundary walls before the house itself could rise.",
          "Soil and foundations: weak or clay soils, a high water table or murram fill can call for stronger foundations.",
          "Structure: a storeyed house needs a reinforced-concrete frame, suspended slabs and stairs, which add significantly to cost compared with a bungalow.",
          "Finishes: tiles, ceilings, doors, windows, sanitary ware and kitchen fittings can range from basic to premium, and often make the largest difference between two similar houses.",
          "Services: water supply and storage tanks, electrical installation, solar, septic tank and soak pit or a sewer connection.",
          "Location and access: transport distance for materials and how easily lorries can reach the plot.",
          "Professional fees and approvals: architect, structural engineer, surveyor and local authority permit fees.",
        ],
      },
      {
        heading: "Budget in phases",
        paragraphs: [
          "Many Ugandan homes are built in stages as funds allow. Planning the phases up front avoids paying twice, for example by leaving reinforcement starter bars for a future floor.",
        ],
        bullets: [
          "Substructure: site clearance, setting out, excavation, foundations and ground floor slab.",
          "Superstructure: walling, columns, beams, ring beams and suspended slabs.",
          "Roofing: trusses, roof covering, gutters and fascia.",
          "Finishes and services: plaster, flooring, ceilings, doors and windows, plumbing, electrics and painting.",
          "External works: boundary wall, gate, drainage, paving and landscaping.",
        ],
      },
      {
        heading: "Keep a contingency",
        paragraphs: [
          "Material prices in Uganda move with fuel, exchange rates and demand. Clients also change their minds about finishes. Keeping a contingency, often around 10% of the construction budget, means a price rise or a discovery on site does not stop the project.",
        ],
      },
      {
        heading: "How to get an accurate quote from us",
        paragraphs: [
          "Send us your drawings (or a sketch and the plot location), the number of floors and the level of finish you want. We will visit the site, prepare or review the BoQ and give you a phased quotation so you know what each stage will cost before work starts.",
          // TODO(client): add Herculaneum's current indicative price bands per m² (basic / standard / premium finish) once confirmed.
        ],
      },
    ],
    faqs: [
      {
        q: "Is it cheaper to build a bungalow or a storeyed house in Uganda?",
        a: "On a large flat plot, a bungalow is usually cheaper per square metre because it avoids a reinforced-concrete frame, suspended slabs and stairs. On a small or steep plot, building up can work out better because it uses less land and fewer retaining works.",
      },
      {
        q: "Can I build my house in phases?",
        a: "Yes. Many clients build substructure, superstructure, roofing and finishes as separate phases. Plan the phases with your contractor so each stage protects the work already done and leaves the right provisions for the next.",
      },
      {
        q: "What is a bill of quantities (BoQ)?",
        a: "A BoQ is an itemised list of all the materials and work in a project, with quantities and rates. It is the fairest way to compare quotes and to control costs during construction.",
      },
    ],
    services: ["building-construction", "project-management", "construction-materials"],
  },
  {
    slug: "building-plan-approval-uganda",
    title: "How to Get Building Plan Approval in Uganda (Kampala & Wakiso)",
    description:
      "A step-by-step guide to building permits in Uganda: who approves plans in Kampala, Wakiso and other districts, the documents you need, and the occupation permit at the end.",
    category: "Approvals",
    published: "2026-12-07",
    updated: "2026-12-07",
    readMinutes: 6,
    image: projectImages["uhtti"][0],
    imageAlt: "Completed institutional building at the Uganda Hotel & Tourism Training Institute",
    intro:
      "Building without an approved plan in Uganda can lead to fines, stop orders or even demolition. Getting approval is straightforward if you prepare properly. Here is how the process generally works.",
    sections: [
      {
        heading: "Who approves building plans",
        paragraphs: [
          "Building works in Uganda are regulated under the Building Control Act, 2013, together with physical planning law. Applications go to the local authority where the plot is located:",
        ],
        bullets: [
          "Kampala: Kampala Capital City Authority (KCCA).",
          "Wakiso and other districts: the relevant municipal council, town council or district local government (for example, a municipality such as Entebbe or Nansana, or the district for rural areas).",
        ],
      },
      {
        heading: "Documents you will usually need",
        paragraphs: [
          "Requirements differ slightly between authorities, so always confirm the current checklist with the office where you are applying. Typically you will need:",
        ],
        bullets: [
          "Proof of land ownership, such as a land title, plus a recent search confirming who owns it.",
          "Architectural drawings prepared and signed by a registered architect.",
          "Structural drawings and calculations signed by a registered engineer, especially for storeyed buildings.",
          "A site plan showing the building's position, setbacks and access.",
          "Drainage and sanitation details: septic tank and soak pit design, or a sewer connection where one is available.",
          "The completed application form and payment of the assessed fees.",
        ],
      },
      {
        heading: "The approval process, step by step",
        paragraphs: [],
        bullets: [
          "Confirm the land use: make sure the plot is zoned for what you plan to build.",
          "Prepare the drawings with registered professionals.",
          "Submit the application and pay the fees.",
          "Respond to any comments from the planning and building committee.",
          "Receive the approved plan and building permit, and keep a copy on site.",
          "Notify the authority at the stages it requires, so inspections can take place.",
        ],
      },
      {
        heading: "Do not forget the occupation permit",
        paragraphs: [
          "When the building is complete, the owner applies for an occupation permit, which confirms the building was built according to the approved plans and is safe to use. Banks and buyers often ask for it, so keep it with your title deed.",
        ],
      },
      {
        heading: "How a contractor helps",
        paragraphs: [
          "A good contractor builds exactly to the approved drawings, keeps the permit on site, flags any change that needs a revised approval and keeps the records an inspector will ask for. If you are starting from scratch, we can coordinate with architects and engineers so your drawings are ready for submission.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who approves building plans in Kampala?",
        a: "Kampala Capital City Authority (KCCA) approves building plans within Kampala. Outside Kampala, the municipal council, town council or district local government where the plot is located handles approvals.",
      },
      {
        q: "Do I need an architect to get building approval in Uganda?",
        a: "Yes. Local authorities generally require drawings prepared and signed by a registered architect, and structural drawings by a registered engineer for anything beyond simple works.",
      },
      {
        q: "What is an occupation permit?",
        a: "It is the certificate issued after completion confirming the building was built to the approved plans and is fit to occupy. Banks and buyers commonly ask for it.",
      },
    ],
    services: ["building-construction", "project-management"],
  },
  {
    slug: "how-to-choose-a-construction-company-in-uganda",
    title: "How to Choose a Construction Company in Uganda: 10 Checks",
    description:
      "Ten checks to make before hiring a building contractor in Uganda: PPDA and URSB registration, tax compliance, past projects, BoQs, contracts, staged payments and red flags.",
    category: "Hiring a contractor",
    published: "2026-12-07",
    updated: "2026-12-07",
    readMinutes: 6,
    image: projectImages["sheraton"][0],
    imageAlt: "Hotel renovation works by Herculaneum Construction in Kampala",
    intro:
      "Choosing the right contractor protects your money more than any other decision on a building project. Whether you are a homeowner, a business or a procurement officer, these are the checks worth making before you sign.",
    sections: [
      {
        heading: "Ten checks before you sign",
        paragraphs: [],
        bullets: [
          "Company registration: the contractor should be a registered company with the Uganda Registration Services Bureau (URSB), not an individual working informally.",
          "Tax compliance: ask for a current URA tax clearance certificate.",
          "Trading licence: a valid trading licence from the local authority, such as KCCA in Kampala.",
          "PPDA registration: for public-sector work, check the PPDA register of providers. It is also a good sign of a professional company for private work.",
          "Real projects you can visit: ask for addresses and client contacts, and go and look at finished work.",
          "Qualified technical staff: engineers, surveyors and site supervisors on the payroll, not only labourers.",
          "A priced bill of quantities: a detailed BoQ, not a single lump-sum figure.",
          "A written contract: scope, price, programme, payment stages, variations, defects liability and how disputes are resolved.",
          "Payments tied to progress: pay against completed stages that you or your consultant have inspected, not large advances for work not yet done.",
          "Safety and quality: PPE on site, a clear quality-inspection routine and progress reports you can understand.",
        ],
      },
      {
        heading: "Red flags",
        paragraphs: [],
        bullets: [
          "A quote far below everyone else's with no BoQ behind it.",
          "Pressure to pay most of the money up front.",
          "No office address, company documents or verifiable past clients.",
          "Reluctance to put the agreement in writing.",
          "Suggestions to skip approvals or “save” on reinforcement and concrete grade.",
        ],
      },
      {
        heading: "Building from abroad? Add these",
        paragraphs: [
          "If you are managing the project from outside Uganda, agree a reporting rhythm (photos, video and short written updates at each stage), appoint someone you trust or an independent consultant to inspect before payments, and pay only into the company's business account.",
        ],
      },
      {
        heading: "How Herculaneum measures up",
        paragraphs: [
          "Herculaneum Construction Company Ltd is incorporated in Uganda, is on the PPDA register of providers of works, is tax compliant with URA and holds a KCCA trading licence. Our completed projects include the Uganda Hotel & Tourism Training Institute, renovation works at the Sheraton Kampala and pharmacy fit-outs for Guardian Health. Download our company profile for your evaluation file.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I check if a contractor is registered with the PPDA?",
        a: "The PPDA publishes a register of providers. You can search it for the company name, or ask the contractor for their registration details and confirm them with the PPDA.",
      },
      {
        q: "How much should I pay a contractor up front?",
        a: "Agree a modest mobilisation payment and then pay against completed, inspected stages. Avoid paying large sums for work that has not started.",
      },
      {
        q: "What should a construction contract in Uganda include?",
        a: "The scope and drawings, the priced BoQ, the programme, payment stages, how variations are priced, the defects liability period, and how disputes are settled.",
      },
    ],
    services: ["building-construction", "project-management", "civil-engineering"],
  },
  {
    slug: "septic-tank-and-soak-pit-uganda",
    title: "Septic Tanks and Soak Pits in Uganda: A Homeowner's Guide",
    description:
      "How septic tanks and soak pits work, how they are sized and positioned, when to connect to the sewer instead, and how to keep them working. From a Uganda water & sewerage contractor.",
    category: "Water & sanitation",
    published: "2026-12-07",
    updated: "2026-12-07",
    readMinutes: 5,
    image: projectImages["lagos-toilets"][0],
    imageAlt: "Community toilet block with water and sewer connections built by Herculaneum",
    intro:
      "Most homes and many institutions in Uganda are not connected to a public sewer, so a well-built septic tank and soak pit is essential. Getting it wrong leads to smells, overflows and contaminated water. Here is what you should know.",
    sections: [
      {
        heading: "How the system works",
        paragraphs: [
          "Wastewater flows from the building into a watertight septic tank, where solids settle and are broken down. The clarified liquid then flows to a soak pit or drain field, where it seeps into the ground. The tank needs emptying from time to time; the soak pit needs soil that drains well.",
        ],
      },
      {
        heading: "Sizing and position",
        paragraphs: ["A system that works for years is designed, not guessed. The design should consider:"],
        bullets: [
          "The number of people using the building and the expected daily water use.",
          "How well the soil drains, ideally confirmed with a percolation test.",
          "The groundwater level, especially in low-lying or swampy areas.",
          "Safe distances from boreholes, wells, springs, the building's foundations and the boundary.",
          "Access for the emptying truck.",
        ],
      },
      {
        heading: "When to connect to the sewer instead",
        paragraphs: [
          "Where a National Water and Sewerage Corporation (NWSC) sewer line runs near your plot, a sewer connection may be required or simply the better option. Check with NWSC and your local authority early in the design.",
        ],
      },
      {
        heading: "Keeping it working",
        paragraphs: [],
        bullets: [
          "Empty the tank before the sludge builds up too far; your contractor can advise on the interval for your household size.",
          "Keep rainwater out of the system: roof and surface water should go to separate drains.",
          "Do not flush wipes, sanitary products or cooking fat.",
          "Watch for warning signs: slow drains, smells or wet ground over the soak pit.",
        ],
      },
      {
        heading: "Our experience",
        paragraphs: [
          "For the Lagos Project we built community toilet blocks from the ground up, including water supply, drainage, sewer connections and handwashing stations. We bring the same approach to homes, schools, clinics and commercial buildings: proper design, careful excavation and pipework, and testing before handover.",
        ],
      },
    ],
    faqs: [
      {
        q: "How far should a septic tank be from a borehole or well?",
        a: "As far as the site allows, and never closer than the minimum distance set by your local authority and environmental guidelines. The right distance also depends on soil type and groundwater, so have it designed for your plot.",
      },
      {
        q: "How often should a septic tank be emptied?",
        a: "It depends on the tank size and the number of users. Larger households empty more often. Ask your contractor for an interval based on your tank's design.",
      },
      {
        q: "Can rainwater go into the septic tank?",
        a: "No. Rainwater overloads the tank and soak pit and causes overflows. Roof and surface water should drain separately.",
      },
    ],
    services: ["water-sewerage", "building-construction"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function guidesForService(serviceSlug: string) {
  return guides.filter((g) => g.services.includes(serviceSlug));
}
