import type { Metadata } from "next";
import { site } from "@/content/site";

/** Next replaces (not merges) `openGraph` per segment, so every page spreads these defaults. */
export const ogDefaults = {
  type: "website",
  siteName: site.name,
  locale: "en_UG",
} satisfies Metadata["openGraph"];

/** Site-wide share card (src/app/opengraph-image.tsx). Project pages override it with their own file. */
const defaultOgImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Herculaneum Construction, Uganda" };

export function pageMeta({
  title,
  description,
  path,
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  /** True when the route has its own opengraph-image file. */
  ownImage?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...ogDefaults, title, description, url: path, ...(ownImage ? {} : { images: [defaultOgImage] }) },
    twitter: { card: "summary_large_image", title, description, ...(ownImage ? {} : { images: [defaultOgImage.url] }) },
  };
}
