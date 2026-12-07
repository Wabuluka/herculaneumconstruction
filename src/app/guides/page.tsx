import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { Container, Eyebrow } from "@/components/ui";
import { guides } from "@/content/guides";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Building Guides for Uganda – Costs, Approvals & Contractors",
  description:
    "Practical guides from a Kampala contractor: the cost of building a house in Uganda, building plan approval, choosing a contractor, septic tanks and more.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Guides", path: "/guides" }])} />
      <PageHero
        eyebrow="Guides"
        title="Build smarter in Uganda."
        intro="Straight answers to the questions our clients ask before they build: what it costs, which approvals you need and how to choose the right contractor."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <Eyebrow index="01">All guides</Eyebrow>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {guides.map((g, i) => (
              <Reveal as="li" key={g.slug} delay={i * 0.05}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-4xl bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-16/9 overflow-hidden">
                    <Image
                      src={g.image}
                      alt={g.imageAlt}
                      placeholder="blur"
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="bg-gold-400 text-navy-900 absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-xs font-semibold tracking-widest uppercase">
                      {g.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h2 className="font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{g.title}</h2>
                    <p className="text-navy-900/70 mt-3 flex-1">{g.description}</p>
                    <p className="text-gold-600 mt-6 inline-flex items-center gap-2 font-semibold">
                      Read the guide · {g.readMinutes} min
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
