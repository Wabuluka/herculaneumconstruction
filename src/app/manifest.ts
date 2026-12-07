import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Herculaneum",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8f6",
    theme_color: "#212447",
    lang: "en-UG",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
