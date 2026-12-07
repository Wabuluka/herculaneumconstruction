import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections";
import { Container, Eyebrow, ProfileDownload } from "@/components/ui";
import { Faq } from "@/components/faq";
import { getGuide, guides } from "@/content/guides";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { articleSchema, breadcrumbSchema, faqSchema, JsonLd } from "@/lib/schema";

const dateFmt = new Intl.DateTimeFormat("en-UG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function GuideContent({ params }: Pick<PageProps<"/guides/[slug]">, "params">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const relatedServices = guide.services.map(getService).filter((s) => s !== undefined);
  const otherGuides = guides.filter((g) => g.slug !== guide.slug);
  const sectionId = (i: number) => `section-${i + 1}`;

  return (
    <>
      <JsonLd
        data={[
          articleSchema(guide),
          faqSchema(guide.faqs),
          breadcrumbSchema([
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow={guide.category} title={guide.title}>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs tracking-widest text-white/70 uppercase">
          <Link href="/guides" className="hover:text-gold-400 inline-flex items-center gap-2">
            <ArrowLeft className="size-4" aria-hidden /> All guides
          </Link>
          <span>
            Updated <time dateTime={guide.updated}>{dateFmt.format(new Date(guide.updated))}</time>
          </span>
          <span>{guide.readMinutes} min read</span>
        </div>
      </PageHero>

      <article className="py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_18rem]">
          <div className="max-w-3xl">
            <p className="text-navy-900 text-xl leading-relaxed sm:text-2xl">{guide.intro}</p>

            <div className="relative mt-10 aspect-16/9 overflow-hidden rounded-4xl">
              <Image
                src={guide.image}
                alt={guide.imageAlt}
                placeholder="blur"
                preload
                sizes="(min-width: 1024px) 48rem, 100vw"
                className="size-full object-cover"
              />
            </div>

            {guide.sections.map((sec, i) => (
              <section key={sec.heading} id={sectionId(i)} aria-labelledby={`${sectionId(i)}-h`} className="mt-14 scroll-mt-28">
                <h2 id={`${sectionId(i)}-h`} className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {sec.heading}
                </h2>
                <div className="text-navy-900/80 mt-5 space-y-5 text-lg leading-relaxed">
                  {sec.paragraphs.map((p, k) => (
                    <p key={k}>{p}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-6 space-y-3">
                    {sec.bullets.map((b) => (
                      <li key={b} className="text-navy-900/80 flex gap-3 text-lg leading-relaxed">
                        <span className="bg-gold-400 text-navy-900 mt-1.5 grid size-5 shrink-0 place-items-center rounded-full">
                          <Check className="size-3" aria-hidden />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside className="bg-navy-900 mt-16 rounded-4xl p-8 text-white sm:p-10">
              <p className="text-gold-400 font-mono text-xs font-semibold tracking-[0.2em] uppercase">Talk to a contractor</p>
              <p className="font-display mt-3 text-3xl font-bold">Planning a project? Get a quote from Herculaneum.</p>
              <p className="mt-3 text-white/70">
                Call {site.contact.phones[0]}, message us on WhatsApp or send your drawings through the contact form.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="bg-gold-400 text-navy-900 hover:bg-gold-500 rounded-full px-6 py-3 text-sm font-semibold transition-colors"
                >
                  Request a quote
                </Link>
                <a
                  href={`https://wa.me/${site.contact.whatsapp}`}
                  className="text-navy-900 hover:bg-gold-400 rounded-full bg-white px-6 py-3 text-sm font-semibold transition-colors"
                >
                  WhatsApp us
                </a>
              </div>
            </aside>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="On this page">
              <p className="text-navy-900/50 font-mono text-xs tracking-[0.2em] uppercase">On this page</p>
              <ol className="mt-4 space-y-2">
                {guide.sections.map((sec, i) => (
                  <li key={sec.heading}>
                    <a href={`#${sectionId(i)}`} className="text-navy-900/75 hover:text-gold-600 text-sm font-medium">
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {relatedServices.length > 0 && (
              <nav aria-label="Related services">
                <p className="text-navy-900/50 font-mono text-xs tracking-[0.2em] uppercase">Related services</p>
                <ul className="mt-4 space-y-2">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="text-navy-900 hover:text-gold-600 inline-flex items-center gap-1.5 text-sm font-semibold"
                      >
                        {s.title} <ArrowUpRight className="size-3.5" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <ProfileDownload variant="dark" />
          </aside>
        </Container>
      </article>

      <section aria-labelledby="guide-faq" className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>FAQs</Eyebrow>
            <h2 id="guide-faq" className="font-display mt-4 text-4xl font-extrabold tracking-tight">
              Common questions
            </h2>
          </div>
          <Faq items={guide.faqs} />
        </Container>
      </section>

      <nav aria-label="More guides" className="py-16">
        <Container>
          <p className="text-navy-900/50 font-mono text-xs tracking-[0.2em] uppercase">More guides</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {otherGuides.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/guides/${o.slug}`}
                  className="border-navy-900/15 hover:bg-gold-400 hover:border-gold-400 inline-block rounded-full border-2 px-5 py-2.5 font-semibold transition-colors"
                >
                  {o.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/build-from-abroad"
                className="border-navy-900/15 hover:bg-gold-400 hover:border-gold-400 inline-block rounded-full border-2 px-5 py-2.5 font-semibold transition-colors"
              >
                Building in Uganda from abroad
              </Link>
            </li>
          </ul>
        </Container>
      </nav>

      <CtaBand />
    </>
  );
}
