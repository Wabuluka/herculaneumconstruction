import Image from "next/image";
import { BadgeCheck, Quote } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { ServicesHoverList } from "@/components/services-hover-list";
import { ProcessTimeline } from "@/components/process-timeline";
import { CtaBand, ProjectCard } from "@/components/sections";
import { Counter, Reveal, Stamp, WordPop } from "@/components/motion";
import { Button, Container, Dimension, Eyebrow, ProfileDownload, TapeMarquee } from "@/components/ui";
import { LogoMark } from "@/components/logo";
import { credentials, faqs, site, stats } from "@/content/site";
import { Faq } from "@/components/faq";
import { faqSchema, JsonLd } from "@/lib/schema";
import { services } from "@/content/services";
import { getProject, projects } from "@/content/projects";

export default function Home() {
  const uhtti = getProject("uhtti")!;
  const lagos = getProject("lagos-toilets")!;
  const church = getProject("balikudembe-church")!;

  const heroPhotos = [
    { src: church.images[0], alt: "Suspended slab reinforcement at St. Joseph Balikuddembe Church", label: "Church frame · 2024" },
    { src: lagos.images[0], alt: "Completed community toilet block", label: "Lagos toilets" },
    { src: uhtti.images[0], alt: "Uganda Hotel & Tourism Training Institute campus", label: "UHTTI campus" },
  ];

  return (
    <>
      <HomeHero photos={heroPhotos} />

      {/* Crossed caution tapes */}
      <div className="relative z-10 -my-6 overflow-hidden py-10">
        <TapeMarquee
          items={services.map((s) => s.title)}
          className="-mx-4 -rotate-2 shadow-lg"
        />
        <TapeMarquee
          items={["Quality", "Safety first", "On time", "On budget", "PPDA registered", "Since 2018"]}
          tone="navy"
          reverse
          className="-mx-4 -mt-4 rotate-1"
        />
      </div>

      {/* At a glance */}
      <section aria-labelledby="glance-heading" className="py-24 sm:py-32">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <div>
              <Eyebrow index="01">At a glance</Eyebrow>
              <h2 id="glance-heading" className="font-display mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
                <WordPop text="Small enough to care. Built to deliver." />
              </h2>
            </div>
            <Reveal>
              <p className="text-navy-900/70 max-w-xl text-lg">
                Incorporated in Uganda in {site.founded}, Herculaneum brings together experienced engineers, practical
                site resources and disciplined project management to deliver buildings and infrastructure that stand
                the test of time.
              </p>
            </Reveal>
          </div>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-4xl bg-navy-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="group bg-concrete-50 relative p-8 transition-colors hover:bg-white">
                <Dimension label={`0${i + 1}`} className="text-navy-900/30" />
                <dd className="font-display text-navy-900 group-hover:text-hivis-500 mt-6 text-6xl font-extrabold tracking-tight transition-colors lg:text-[4.2rem]">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
                <dt className="text-navy-900/60 mt-2 font-medium">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="bg-white py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow index="02">What we do</Eyebrow>
              <h2 id="services-heading" className="font-display mt-5 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
                <WordPop text="Five trades. One accountable team." />
              </h2>
            </div>
            <Button href="/services" variant="outline">
              All services
            </Button>
          </div>
          <div className="mt-14">
            <ServicesHoverList services={services} />
          </div>
        </Container>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="work-heading" className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow index="03">Featured projects</Eyebrow>
              <h2 id="work-heading" className="font-display mt-5 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
                <WordPop text="Our work speaks for itself." />
              </h2>
            </div>
            <Reveal>
              <p className="text-navy-900/70 max-w-md">
                From residential and commercial developments to institutional facilities and public infrastructure, our
                projects show our ability to respond to different environments, requirements and levels of complexity.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-6">
            {projects.slice(0, 5).map((p, i) => (
              <Reveal
                key={p.slug}
                delay={(i % 2) * 0.1}
                className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <ProjectCard
                  project={p}
                  index={i}
                  sizes={i < 2 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="/projects" variant="dark">
              View all {projects.length} projects
            </Button>
          </div>
        </Container>
      </section>

      <ProcessTimeline />

      {/* Director's message */}
      <section aria-labelledby="director-heading" className="relative overflow-hidden py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="relative">
            <div className="bg-navy-900 relative aspect-4/5 overflow-hidden rounded-[2.5rem]">
              <Image
                src={uhtti.images[1]}
                alt="Uganda Hotel and Tourism Training Institute entrance"
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="size-full object-cover opacity-80 mix-blend-luminosity"
              />
              <div className="from-navy-950 absolute inset-0 bg-linear-to-t via-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p className="font-display text-2xl font-bold">{site.director.name}</p>
                <p className="text-gold-400 font-mono text-xs tracking-widest uppercase">{site.director.role}</p>
              </div>
            </div>
            <Stamp text="Building lasting value" className="bg-caution-400 text-navy-900 absolute -top-8 -right-6 size-32 rounded-full">
              <Quote className="size-8" aria-hidden />
            </Stamp>
          </Reveal>
          <div>
            <Eyebrow index="05">A message from our director</Eyebrow>
            <h2 id="director-heading" className="sr-only">
              Director’s message
            </h2>
            <blockquote className="font-display text-navy-900 mt-6 text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              <span className="text-hivis-500">“</span>
              <WordPop text={site.director.pullQuote} />
              <span className="text-hivis-500">”</span>
            </blockquote>
            <Reveal delay={0.2}>
              <p className="text-navy-900/70 mt-8 max-w-xl text-lg">{site.director.message[1]}</p>
              <div className="mt-8">
                <Button href="/about" variant="outline">
                  Read our story
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Credentials */}
      <section aria-labelledby="cred-heading" className="bg-navy-900 py-20 text-white">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 id="cred-heading" className="font-display text-3xl font-bold sm:text-4xl">
              Registered. Compliant. <span className="text-caution-400">Ready to tender.</span>
            </h2>
            <div className="flex items-center gap-5">
              <ProfileDownload />
              <LogoMark className="text-gold-400 hidden w-16 sm:block" animate />
            </div>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.08} className="rounded-2xl border border-white/10 bg-white/4 p-6">
                <BadgeCheck className="text-caution-400 size-7" aria-hidden />
                <p className="mt-4 font-semibold">{c.title}</p>
                <p className="mt-1 text-sm text-white/60">{c.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ: answers the questions Ugandan clients search for */}
      <section aria-labelledby="faq-heading" className="py-24 sm:py-32">
        <JsonLd data={faqSchema()} />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow index="06">FAQs</Eyebrow>
            <h2 id="faq-heading" className="font-display mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight">
              Working with a contractor in Uganda?
            </h2>
            <p className="text-navy-900/65 mt-6 text-lg">Straight answers to the questions we hear most.</p>
          </div>
          <Faq items={faqs} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
