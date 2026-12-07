import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { Button, Container, Eyebrow } from "./ui";
import { Reveal, WordPop } from "./motion";
import { Spotlight, Tilt } from "./fx";
import type { ProjectWithImages } from "@/content/projects";
import { site } from "@/content/site";

const accentBg = {
  gold: "bg-gold-400",
  ochre: "bg-gold-600",
  sand: "bg-gold-200",
} as const;

/** Inner-page hero: big headline on a blueprint grid with an amber dimension tick. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-blueprint relative overflow-hidden pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      <Spotlight />
      <div
        aria-hidden
        className="bg-gold-400/20 pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full blur-3xl"
      />
      <Container className="relative">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-6 max-w-5xl text-5xl leading-[0.95] font-extrabold tracking-tight text-balance sm:text-7xl lg:text-8xl">
          <WordPop text={title} />
        </h1>
        {intro && (
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg text-pretty text-white/70 sm:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}

export function ProjectCard({
  project,
  index,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  project: ProjectWithImages;
  index: number;
  className?: string;
  sizes?: string;
}) {
  return (
    <Tilt className={className}>
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="View"
      className="group relative block overflow-hidden rounded-4xl bg-navy-900"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          placeholder="blur"
          sizes={sizes}
          className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-snap)] group-hover:scale-110 group-hover:rotate-1"
        />
        <div className="from-navy-950/90 via-navy-950/20 absolute inset-0 bg-linear-to-t to-transparent" />
      </div>
      <span
        className={clsx(
          "text-navy-900 absolute top-5 left-5 rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-widest uppercase",
          accentBg[project.accent],
        )}
      >
        {project.sector}
      </span>
      <span className="absolute top-5 right-5 font-mono text-sm font-semibold text-white/70">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
        <div>
          <p className="font-mono text-xs tracking-wider text-white/60 uppercase">
            {project.location}
            {project.year ? ` · ${project.year}` : ""}
          </p>
          <h3 className="font-display mt-2 text-2xl leading-tight font-bold text-white sm:text-3xl">{project.title}</h3>
        </div>
        <span className="text-navy-900 group-hover:bg-gold-400 grid size-12 shrink-0 place-items-center rounded-full bg-white transition-all duration-500 group-hover:rotate-45">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </div>
    </Link>
    </Tilt>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Container>
        <div className="bg-gold-400 text-navy-900 relative overflow-hidden rounded-[2.5rem] px-6 py-16 sm:px-14 sm:py-20">
          <div aria-hidden className="bg-caution absolute -top-6 -right-24 h-14 w-[30rem] rotate-[18deg] opacity-90" />
          <div aria-hidden className="bg-caution absolute -bottom-6 -left-24 h-14 w-[30rem] rotate-[-12deg] opacity-90" />
          <div className="relative grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-navy-900/75">
                Got a project on the drawing board?
              </p>
              <h2 className="font-display mt-4 text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
                Let’s build it <span className="text-white">together.</span>
              </h2>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <p className="text-navy-900/85 max-w-sm lg:text-right">
                Tell us about your project and we’ll get back to you with next steps and a quote.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/contact" variant="dark">
                  Request a quote
                </Button>
                <a
                  href={`https://wa.me/${site.contact.whatsapp}`}
                  className="text-navy-900 hover:bg-navy-900 hover:text-white inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold transition-colors"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
