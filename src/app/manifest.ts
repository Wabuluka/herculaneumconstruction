import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Herculaneum",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5f1",
    theme_color: "#1b1c3f",
    lang: "en-UG",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
