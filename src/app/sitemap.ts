import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { guides } from "@/content/guides";
import { site } from "@/content/site";

const abs = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.contentUpdated;

  const pages: MetadataRoute.Sitemap = [
    { url: abs("/"), priority: 1, changeFrequency: "monthly", lastModified, images: [abs(projects[0].cover.src)] },
    { url: abs("/services"), priority: 0.9, changeFrequency: "monthly", lastModified },
    { url: abs("/projects"), priority: 0.9, changeFrequency: "monthly", lastModified },
    { url: abs("/about"), priority: 0.8, changeFrequency: "yearly", lastModified },
    { url: abs("/contact"), priority: 0.8, changeFrequency: "yearly", lastModified },
    { url: abs("/team"), priority: 0.6, changeFrequency: "yearly", lastModified },
    { url: abs("/guides"), priority: 0.8, changeFrequency: "weekly", lastModified },
    { url: abs("/build-from-abroad"), priority: 0.9, changeFrequency: "monthly", lastModified },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: abs(`/services/${s.slug}`),
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified,
    images: [abs(s.image.src)],
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: abs(`/projects/${p.slug}`),
    priority: 0.7,
    changeFrequency: "yearly",
    lastModified,
    images: p.images.map((img) => abs(img.src)),
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: abs(`/guides/${g.slug}`),
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: g.updated,
    images: [abs(g.image.src)],
  }));

  return [...pages, ...servicePages, ...guidePages, ...projectPages];
}
