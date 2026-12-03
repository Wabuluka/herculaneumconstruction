import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { BeforeAfter } from "@/components/before-after";
import { CtaBand } from "@/components/sections";
import { Reveal, WordPop } from "@/components/motion";
import { Container, Eyebrow } from "@/components/ui";
import { getProject, projects } from "@/content/projects";
import { breadcrumbSchema, JsonLd, projectSchema } from "@/lib/schema";

/**
 * Everything that depends on the URL's `slug`. Rendered inside <Suspense> by
 * page.tsx so the shared App Shell stays URL-independent (Partial Prefetching).
 */
export async function ProjectContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  const facts = [
    ["Client", project.client],
    ["Location", project.location],
    ["Year", project.year],
    ["Duration", project.duration],
    ["Sector", project.sector],
    ["Type", project.type],
    ["Contract value", project.value],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <>
      <JsonLd
        data={[
          projectSchema(project),
          breadcrumbSchema([
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ]),
        ]}
      />
      {/* Hero */}
      <section className="bg-navy-950 relative flex min-h-[92dvh] items-end overflow-hidden text-white">
        <Image
          src={project.cover}
          alt={`${project.title} by Herculaneum Construction, ${project.location}`}
          placeholder="blur"
          preload
          sizes="100vw"
          className="absolute inset-0 size-full object-cover opacity-70"
        />
        <div className="from-navy-950 via-navy-950/40 absolute inset-0 bg-linear-to-t to-transparent" />
        <Container className="relative pt-40 pb-16 sm:pb-20">
          <Link
            href="/projects"
            className="hover:text-caution-400 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-white/70 uppercase"
          >
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
          <p className="mt-6 flex flex-wrap gap-2">
            <span className="bg-caution-400 text-navy-900 rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-widest uppercase">
              {project.sector}
            </span>
            <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] font-bold tracking-widest uppercase">
              {project.type}
            </span>
          </p>
          <h1 className="font-display mt-6 max-w-5xl text-5xl leading-[0.92] font-extrabold tracking-tight text-balance sm:text-7xl lg:text-8xl">
            <WordPop text={project.title} />
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/75 sm:text-xl">{project.summary}</p>
        </Container>
      </section>

      {/* Overview + at a glance */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow index="01">Project overview</Eyebrow>
            <div className="text-navy-900/80 mt-6 space-y-5 text-xl leading-relaxed">
              {project.overview.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <h2 className="font-display mt-14 text-3xl font-bold">Scope of work</h2>
            <ul className="mt-6 space-y-3">
              {project.scope.map((s, i) => (
                <Reveal as="li" key={s} delay={i * 0.05} className="border-navy-900/10 flex gap-4 border-b pb-3 text-lg">
                  <span className="text-hivis-500 font-mono text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </Reveal>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-navy-900 rounded-4xl p-8 text-white">
              <h2 className="text-gold-400 font-mono text-xs font-semibold tracking-[0.2em] uppercase">Project at a glance</h2>
              <dl className="mt-6 divide-y divide-white/10">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3.5">
                    <dt className="text-white/55">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="bg-caution-400 text-navy-900 mt-5 rounded-4xl p-8">
              <h2 className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] uppercase">
                <Sparkles className="size-4" aria-hidden /> Key achievements
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 font-semibold">
                    <Check className="mt-0.5 size-5 shrink-0" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      {/* Then & now */}
      {project.beforeAfter && (
        <section aria-labelledby="then-now" className="bg-graph py-20 sm:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow index="02">Then &amp; now</Eyebrow>
                <h2 id="then-now" className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Watch it <span className="text-hivis-500">rise.</span>
                </h2>
              </div>
              <p className="text-navy-900/50 font-mono text-sm">← drag the handle →</p>
            </div>
            <div className="mt-10">
              <BeforeAfter
                before={project.images[project.beforeAfter.before]}
                after={project.images[project.beforeAfter.after]}
                beforeLabel={project.beforeAfter.beforeLabel}
                afterLabel={project.beforeAfter.afterLabel}
                title={project.title}
              />
            </div>
          </Container>
        </section>
      )}

      {/* Gallery */}
      <section aria-labelledby="gallery" className="bg-white py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow index={project.beforeAfter ? "03" : "02"}>On site</Eyebrow>
              <h2 id="gallery" className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Photo log
              </h2>
            </div>
            <p className="text-navy-900/50 font-mono text-sm">{project.images.length} photos · tap to enlarge</p>
          </div>
          <div className="mt-10">
            <Gallery images={project.images} title={`${project.title}, ${project.location}`} />
          </div>
        </Container>
      </section>

      {/* Next project */}
      <Link href={`/projects/${next.slug}`} data-cursor="Next" className="group bg-navy-950 relative block overflow-hidden text-white">
        <Image
          src={next.cover}
          alt=""
          placeholder="blur"
          sizes="100vw"
          className="absolute inset-0 size-full object-cover opacity-30 transition-all duration-1000 group-hover:scale-105 group-hover:opacity-50"
        />
        <Container className="relative flex items-center justify-between gap-6 py-20 sm:py-28">
          <div>
            <p className="text-caution-400 font-mono text-xs tracking-[0.2em] uppercase">Next project</p>
            <p className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">{next.title}</p>
          </div>
          <span className="bg-caution-400 text-navy-900 grid size-16 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 sm:size-24">
            <ArrowUpRight className="size-8" aria-hidden />
          </span>
        </Container>
      </Link>

      <CtaBand />
    </>
  );
}
