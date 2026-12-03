import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Suspense } from "react";
import { getService, services } from "@/content/services";
import { ServiceContent } from "./service-content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({ title: service.seoTitle, description: service.seoDescription, path: `/services/${service.slug}` });
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // Params are read inside Suspense so the shared shell stays URL-independent (Partial Prefetching).
  return (
    <Suspense fallback={<div className="bg-blueprint min-h-[70dvh]" aria-busy="true" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
