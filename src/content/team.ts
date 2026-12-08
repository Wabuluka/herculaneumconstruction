// Source: company profile p.12. Headshots not supplied yet – cards fall back to initials.
// TODO(client): add headshots (src/assets/team/<slug>.jpg) and years of experience.
// TODO(client): confirm spelling of "Linday".
export const team = [
  {
    slug: "simon-bayingana",
    name: "Simon Bayingana",
    role: "Administrative Director",
    bio: "Provides strategic and administrative leadership to support the effective operation and growth of the company.",
  },
  {
    slug: "enoch-yiga",
    name: "Enoch Yiga",
    role: "Technical Director",
    bio: "Oversees technical planning, engineering coordination, construction methodologies and the quality of project execution, working closely with project teams.",
  },
  {
    slug: "linday-kamukulu",
    name: "Linday Kamukulu",
    role: "Business Development & Relationship Manager",
    bio: "Leads our business development activities and manages relationships with clients, partners and other key stakeholders.",
  },
  {
    slug: "jovia-nakayiwa",
    name: "Jovia Nakayiwa",
    role: "Projects Manager",
    bio: "Oversees the planning, coordination and execution of Herculaneum’s projects from mobilisation through completion.",
  },
] as const;

export type TeamMember = (typeof team)[number];
