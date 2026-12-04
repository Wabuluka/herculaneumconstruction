import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import Image from "next/image";
import { HardHat, ShieldCheck, Leaf, ClipboardList, TrendingUp, TriangleAlert } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections";
import { Counter, Parallax, Reveal, WipeReveal } from "@/components/motion";
import { Container, Dimension, Eyebrow, ProfileDownload } from "@/components/ui";
import { ProcessTimeline } from "@/components/process-timeline";
import { credentials, safetyPillars, site, stats } from "@/content/site";
import { getProject } from "@/content/projects";

export const metadata: Metadata = pageMeta({
  title: "About Us – PPDA-Registered Contractor in Kampala",
  description:
    "Incorporated in Uganda in 2018, Herculaneum is a PPDA-registered, URA-compliant and KCCA-licensed building and civil engineering contractor in Kampala.",
  path: "/about",
});

const pillarIcons = [HardHat, ShieldCheck, Leaf, ClipboardList, TrendingUp, TriangleAlert];

export default function AboutPage() {
  const church = getProject("balikudembe-church")!;
  const lubowa = getProject("lubowa")!;
  const lagos = getProject("lagos-toilets")!;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="Our story"
        title="Together, we build lasting value."
        intro="Herculaneum Construction Company Ltd was incorporated in Uganda in 2018. We provide civil engineering, building construction, water supply and sewerage services, and construction material supply, and we’re registered on the PPDA register of providers of works."
      >
        <div className="mt-10">
          <ProfileDownload />
        </div>
      </PageHero>

      {/* Story + photo collage */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <WipeReveal className="row-span-2 aspect-3/4 rounded-4xl">
              <Image
                src={church.images[4]}
                alt="Night concrete pour with a boom pump"
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="size-full object-cover"
              />
            </WipeReveal>
            <WipeReveal delay={0.15} className="aspect-square rounded-4xl">
              <Image src={lubowa.images[2]} alt="Herculaneum crew in hard hats and hi-vis fixing pool reinforcement" placeholder="blur" sizes="25vw" className="size-full object-cover" />
            </WipeReveal>
            <WipeReveal delay={0.3} className="aspect-square rounded-4xl">
              <Image src={lagos.images[8]} alt="Herculaneum crew in hard hats and hi-vis setting out foundations" placeholder="blur" sizes="25vw" className="size-full object-cover" />
            </WipeReveal>
          </div>
          <div>
            <Eyebrow index="01">Who we are</Eyebrow>
            <h2 className="font-display mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
              Ugandan builders with <span className="text-hivis-500">big-project discipline.</span>
            </h2>
            <Reveal>
              <div className="text-navy-900/70 mt-8 space-y-5 text-lg">
                <p>
                  Our capabilities span building construction, civil engineering, water and sewerage works, consultancy,
                  project management and construction material supply.
                </p>
                <p>
                  By bringing together experienced technical personnel, project planning capabilities and practical site
                  resources, we support our clients throughout the project lifecycle, from planning and preparation
                  through execution and completion.
                </p>
              </div>
            </Reveal>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-navy-900/15 border-t pt-4">
                  <dd className="font-display text-4xl font-extrabold">
                    <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </dd>
                  <dt className="text-navy-900/60 text-sm">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Director's message */}
      <section aria-labelledby="director" className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow index="02">Director’s message</Eyebrow>
            <div className="bg-navy-900 text-caution-400 mt-6 grid size-28 place-items-center rounded-full">
              <span className="font-display text-4xl font-extrabold">SB</span>
            </div>
            <p className="font-display mt-5 text-2xl font-bold">{site.director.name}</p>
            <p className="text-hivis-500 font-mono text-xs tracking-widest uppercase">{site.director.role}</p>
          </div>
          <div>
            <h2 id="director" className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              “{site.director.pullQuote}”
            </h2>
            <div className="text-navy-900/75 mt-10 space-y-6 text-lg leading-relaxed">
              {site.director.message.map((para, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>
            <p className="font-display text-navy-900 mt-10 -rotate-2 text-4xl font-bold italic">— Simon B.</p>
          </div>
        </Container>
      </section>

      <Parallax className="h-[60vh] min-h-[22rem]" speed={0.12}>
        <Image src={church.images[0]} alt="Reinforced slab ready for pour" placeholder="blur" sizes="100vw" className="size-full object-cover" />
      </Parallax>

      {/* Safety, quality & sustainability */}
      <section aria-labelledby="safety" className="bg-graph py-24 sm:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow index="03">Safety, quality &amp; sustainability</Eyebrow>
              <h2 id="safety" className="font-display mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
                Everyone goes home <span className="bg-caution-400 px-2">safe.</span>
              </h2>
            </div>
            <p className="text-navy-900/70 text-lg">
              We implement workplace safety procedures, first aid, quality inspections, environmental protection measures,
              work planning and progress reporting on every site. ISO certification is under development.
            </p>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {safetyPillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <Reveal
                  as="li"
                  key={p.title}
                  delay={(i % 3) * 0.08}
                  className="group border-navy-900/10 hover:border-navy-900 relative overflow-hidden rounded-4xl border bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:-rotate-1 hover:shadow-xl"
                >
                  <span className="bg-caution-400 text-navy-900 group-hover:bg-hivis-500 grid size-14 place-items-center rounded-2xl transition-colors group-hover:text-white">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="font-display mt-6 text-2xl font-bold">{p.title}</h3>
                  <p className="text-navy-900/65 mt-2">{p.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Certifications */}
      <section aria-labelledby="certs" className="bg-navy-900 py-24 text-white">
        <Container>
          <Eyebrow light index="04">
            Certifications &amp; compliance
          </Eyebrow>
          <h2 id="certs" className="font-display mt-5 text-4xl font-bold sm:text-5xl">
            Legally registered, tax compliant and licensed.
          </h2>
          <Dimension label="Credentials" className="mt-10 text-white/30" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c) => (
              <li key={c.title} className="rounded-2xl bg-white/6 p-6">
                <p className="text-caution-400 font-display text-xl font-bold">{c.title}</p>
                <p className="mt-2 text-sm text-white/65">{c.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
