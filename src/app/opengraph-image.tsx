import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Herculaneum Construction: building, civil and water works across Uganda";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: "Since 2018",
    title: "We build what lasts.",
    meta: "Building · Civil engineering · Water & sewerage",
    photo: "uhtti",
  });
}
