import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { CtaBand, PageHero } from "@/components/sections";
import { ProjectFilter } from "@/components/project-filter";
import { Container } from "@/components/ui";
import { projects, sectors } from "@/content/projects";

export const metadata: Metadata = pageMeta({
  title: "Construction Projects in Uganda",
  description:
    "Construction projects across Uganda: a hotel training campus, Sheraton Kampala renovations, a church frame, community sanitation, pharmacy fit-outs and homes.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Projects", path: "/projects" }])} />
      <PageHero
        eyebrow="Featured projects"
        title="Our work speaks for itself."
        intro="Buildings, renovations, structural frames and sanitation works delivered across Uganda. Pick a sector, or just scroll."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <ProjectFilter projects={projects} sectors={sectors} />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
