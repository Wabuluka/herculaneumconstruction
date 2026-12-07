import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { CtaBand, PageHero, ProjectCard } from "@/components/sections";
import { Reveal, WipeReveal } from "@/components/motion";
import { Container, Eyebrow, ProfileDownload } from "@/components/ui";
import { Faq } from "@/components/faq";
import { getService, services } from "@/content/services";
import { guidesForService } from "@/content/guides";
import { getProject } from "@/content/projects";
import { faqs, processSteps } from "@/content/site";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export async function ServiceContent({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.relatedProjects.map(getProject).filter((p) => p !== undefined);
  const others = services.filter((s) => s.slug !== service.slug);
  const relatedGuides = guidesForService(service.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow={service.title} title={service.seoTitle} intro={service.short}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/services"
            className="hover:text-gold-400 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-white/70 uppercase"
          >
            <ArrowLeft className="size-4" aria-hidden /> All services
          </Link>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-start">
          <WipeReveal className="aspect-4/3 rounded-4xl lg:sticky lg:top-28">
            <Image
              src={service.image}
              alt={`${service.title} by Herculaneum Construction in Uganda`}
              placeholder="blur"
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="size-full object-cover"
            />
          </WipeReveal>
          <div>
            <Eyebrow index="01">What we deliver</Eyebrow>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {service.title} across Uganda
            </h2>
            <div className="text-navy-900/75 mt-6 space-y-5 text-lg leading-relaxed">
              {service.details.map((d, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{d}</p>
                </Reveal>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.items.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-medium shadow-sm">
                  <span className="bg-gold-400 grid size-6 shrink-0 place-items-center rounded-full">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ProfileDownload variant="dark" />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="svc-process" className="bg-navy-900 py-20 text-white">
        <Container>
          <Eyebrow light index="02">
            How we deliver
          </Eyebrow>
          <h2 id="svc-process" className="font-display mt-4 text-4xl font-bold">
            Seven steps from brief to handover.
          </h2>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {processSteps.map((p) => (
              <li key={p.n} className="rounded-2xl bg-white/5 p-5">
                <span className="text-gold-400 font-mono text-sm font-bold">{p.n}</span>
                <p className="font-display mt-2 text-xl font-bold">{p.title}</p>
                <p className="mt-1 text-sm text-white/60">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="svc-projects" className="py-20 sm:py-28">
          <Container>
            <Eyebrow index="03">Related projects</Eyebrow>
            <h2 id="svc-projects" className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {service.title} we’ve delivered
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="svc-faq" className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow index={related.length ? "04" : "03"}>FAQs</Eyebrow>
            <h2 id="svc-faq" className="font-display mt-4 text-4xl font-extrabold tracking-tight">
              Questions clients ask us
            </h2>
          </div>
          <Faq items={faqs} />
        </Container>
      </section>

      {relatedGuides.length > 0 && (
        <nav aria-label="Related guides" className="pt-16">
          <Container>
            <p className="text-navy-900/50 font-mono text-xs tracking-[0.2em] uppercase">Helpful guides</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="hover:border-gold-400 block h-full rounded-2xl border-2 border-transparent bg-white p-5 shadow-sm transition-colors"
                  >
                    <span className="text-gold-600 font-mono text-xs tracking-widest uppercase">{g.category}</span>
                    <span className="font-display mt-1 block text-lg font-bold">{g.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}

      <nav aria-label="Other services" className="py-16">
        <Container>
          <p className="text-navy-900/50 font-mono text-xs tracking-[0.2em] uppercase">Other services</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="border-navy-900/15 hover:bg-gold-400 hover:border-gold-400 inline-block rounded-full border-2 px-5 py-2.5 font-semibold transition-colors"
                >
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <CtaBand />
    </>
  );
}
