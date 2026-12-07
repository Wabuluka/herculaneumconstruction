import type { Metadata } from "next";
import { Suspense } from "react";
import { getGuide, guides } from "@/content/guides";
import { pageMeta } from "@/lib/meta";
import { GuideContent } from "./guide-content";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const meta = pageMeta({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

export default function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  // Params are read inside Suspense so the shared shell stays URL-independent (Partial Prefetching).
  return (
    <Suspense fallback={<div className="bg-blueprint min-h-[70dvh]" aria-busy="true" />}>
      <GuideContent params={params} />
    </Suspense>
  );
}
