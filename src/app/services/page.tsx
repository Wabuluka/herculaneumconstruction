import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import clsx from "clsx";
import { CtaBand, PageHero } from "@/components/sections";
import { Reveal, WipeReveal } from "@/components/motion";
import { Button, Container, Eyebrow } from "@/components/ui";
import { services } from "@/content/services";
import { capabilities } from "@/content/site";
import { getProject } from "@/content/projects";

export const metadata: Metadata = pageMeta({
  title: "Construction Services in Uganda",
  description:
    "Building, civil engineering, water & sewerage, project management and materials supply across Uganda from a PPDA-registered Kampala contractor.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Services"
        title="Everything from foundations to finishes."
        intro="We support clients through the whole project lifecycle, from planning and preparation through execution and completion."
      >
        <nav aria-label="Services" className="mt-12 flex flex-wrap gap-2">
          {services.map((s, i) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="hover:bg-caution-400 hover:text-navy-900 rounded-full border border-white/20 px-4 py-2 text-sm font-medium transition-colors"
            >
              <span className="text-gold-400 mr-2 font-mono text-xs">0{i + 1}</span>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="py-12 sm:py-20">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          const related = s.relatedProjects.map((slug) => getProject(slug)).filter((p) => p !== undefined);
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-28 py-12 sm:py-16">
              <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <WipeReveal className={clsx("aspect-4/3 rounded-4xl", flip && "lg:order-2")}>
                  <Image
                    src={s.image}
                    alt={s.title}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="size-full object-cover"
                  />
                  <span className="bg-navy-900 text-caution-400 font-display absolute bottom-4 left-4 z-0 rounded-2xl px-4 py-2 text-5xl font-extrabold">
                    0{i + 1}
                  </span>
                </WipeReveal>
                <div>
                  <Eyebrow index={`0${i + 1}`}>Service</Eyebrow>
                  <h2 id={`${s.slug}-h`} className="font-display mt-4 text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">
                    {s.title}
                  </h2>
                  <Reveal>
                    <p className="text-navy-900/70 mt-6 text-lg">{s.body}</p>
                  </Reveal>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {s.items.map((item, k) => (
                      <Reveal as="li" key={item} delay={k * 0.06} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-medium shadow-sm">
                        <span className="bg-caution-400 grid size-6 shrink-0 place-items-center rounded-full">
                          <Check className="size-3.5" aria-hidden />
                        </span>
                        {item}
                      </Reveal>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button href={`/services/${s.slug}`} variant="dark">
                      {s.seoTitle}
                    </Button>
                  </div>
                  {related.length > 0 && (
                    <p className="text-navy-900/60 mt-8 text-sm">
                      <span className="font-mono text-xs tracking-widest uppercase">See it in action: </span>
                      {related.map((p, k) => (
                        <span key={p.slug}>
                          <Link href={`/projects/${p.slug}`} className="text-navy-900 decoration-hivis-500 font-semibold underline decoration-2 underline-offset-4">
                            {p.shortTitle}
                          </Link>
                          {k < related.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      {/* Capability */}
      <section aria-labelledby="capability" className="bg-blueprint py-24 text-white sm:py-32">
        <Container>
          <Eyebrow light>Resources &amp; technical capability</Eyebrow>
          <h2 id="capability" className="font-display mt-5 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
            The people and kit behind every job.
          </h2>
          <ul className="mt-14 grid gap-5 md:grid-cols-2">
            {capabilities.map((c, i) => (
              <Reveal
                as="li"
                key={c.title}
                delay={(i % 2) * 0.1}
                className="hover:border-caution-400/70 rounded-4xl border border-white/10 bg-white/4 p-8 transition-colors"
              >
                <span className="text-caution-400 font-mono text-sm font-bold">0{i + 1}</span>
                <h3 className="font-display mt-3 text-3xl font-bold">{c.title}</h3>
                <p className="mt-3 text-white/65">{c.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
