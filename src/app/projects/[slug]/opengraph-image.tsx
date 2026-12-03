import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Herculaneum Construction project";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return renderOgCard({
    eyebrow: project.sector,
    title: project.title,
    meta: [project.location, project.year].filter(Boolean).join(" · "),
    photo: project.slug,
  });
}
