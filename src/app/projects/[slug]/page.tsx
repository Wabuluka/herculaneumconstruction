import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Suspense } from "react";
import { getProject, projects } from "@/content/projects";
import { ProjectContent } from "./project-content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const where = project.location === "Uganda" ? "Uganda" : `${project.location}`;
  const description = `${project.type} by Herculaneum Construction, ${where}. ${project.summary}`;
  return pageMeta({
    title: project.title,
    description: description.length > 160 ? `${description.slice(0, 157).replace(/\s+\S*$/, "")}…` : description,
    path: `/projects/${project.slug}`,
    ownImage: true,
  });
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // Don't await params here: the shell is shared by every project URL.
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

/** Instant shell shown while the project content streams in. */
function ProjectSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project">
      <section className="bg-navy-950 bg-blueprint relative flex min-h-[92dvh] items-end overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5 pt-40 pb-16 sm:px-8 sm:pb-20">
          <div className="h-4 w-28 animate-pulse rounded-full bg-white/15" />
          <div className="mt-6 flex gap-2">
            <div className="bg-caution-400/60 h-6 w-24 animate-pulse rounded-full" />
            <div className="h-6 w-24 animate-pulse rounded-full bg-white/15" />
          </div>
          <div className="mt-6 h-16 w-full max-w-3xl animate-pulse rounded-2xl bg-white/15 sm:h-24" />
          <div className="mt-4 h-16 w-2/3 max-w-2xl animate-pulse rounded-2xl bg-white/10 sm:h-24" />
        </div>
      </section>
    </div>
  );
}
