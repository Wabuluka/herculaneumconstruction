import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, FileCheck2, Landmark, MessageCircle, ReceiptText, ShieldCheck } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { Button, Container, Eyebrow, ProfileDownload } from "@/components/ui";
import { Faq } from "@/components/faq";
import { credentials, site } from "@/content/site";
import { getProject } from "@/content/projects";
import { guides } from "@/content/guides";
import { breadcrumbSchema, faqSchema, JsonLd, ORG_ID } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Build a House in Uganda from Abroad – Trusted Kampala Contractor",
  description:
    "Building in Uganda while living in the UK, US, Europe or the Gulf? A PPDA-registered Kampala contractor with BoQ-based quotes, staged payments and regular photo and video progress updates.",
  path: "/build-from-abroad",
});

// TODO(client): confirm the reporting rhythm and payment terms below match how Herculaneum works with diaspora clients.
const promises = [
  {
    icon: ReceiptText,
    title: "A priced bill of quantities",
    body: "Every quote is itemised, so you can see exactly what you are paying for and compare it with other offers.",
  },
  {
    icon: Landmark,
    title: "Payments tied to progress",
    body: "You pay in stages against completed work, into our company account, never large sums for work not yet done.",
  },
  {
    icon: Camera,
    title: "Photo and video updates",
    body: "Regular progress photos, video walk-throughs and short written reports, sent on WhatsApp or email.",
  },
  {
    icon: MessageCircle,
    title: "One point of contact",
    body: "A named project manager who answers your messages across time zones and keeps decisions in writing.",
  },
  {
    icon: FileCheck2,
    title: "Approvals handled properly",
    body: "We build to approved plans and help coordinate architects, engineers and permit submissions.",
  },
  {
    icon: ShieldCheck,
    title: "A registered company",
    body: "Incorporated in Uganda, PPDA registered, URA tax compliant and KCCA licensed. Check us before you send a shilling.",
  },
] as const;

const steps = [
  { n: "01", title: "Video call", body: "Tell us about your plot, plans and budget. We'll explain how we work." },
  { n: "02", title: "Site visit & land check", body: "We visit the plot, photograph it and flag slope, access or soil issues." },
  { n: "03", title: "Drawings & BoQ", body: "We review or coordinate drawings and price them in a detailed BoQ." },
  { n: "04", title: "Contract & phasing", body: "A written contract with clear stages, so you can build all at once or as funds allow." },
  { n: "05", title: "Build & report", body: "Construction with regular photo and video updates at every stage." },
  { n: "06", title: "Handover", body: "Final inspection, snag list, handover of keys and documents." },
] as const;

const abroadFaqs = [
  {
    q: "Can I build a house in Uganda while living abroad?",
    a: "Yes. Many Ugandans abroad build this way. The keys are a registered contractor, a detailed bill of quantities, a written contract, payments tied to completed stages and regular photo and video reporting. A trusted relative or independent consultant who can visit the site adds extra assurance.",
  },
  {
    q: "How will I know the work is really being done?",
    a: "You receive regular progress photos, video walk-throughs and short written reports. Payments are released against completed stages, so you only pay for work you can see.",
  },
  {
    q: "How do I pay from abroad?",
    a: "Payments go by bank transfer to Herculaneum Construction Company Ltd's business account, with receipts for every payment. Never pay a contractor into a personal account.",
  },
  {
    q: "Do you check the land before building?",
    a: "We visit and assess the plot for slope, access and ground conditions. For ownership, we recommend a land search at the land registry before you commit, and we can point you to professionals who can help.",
  },
  {
    q: "Can you build in phases as I send money?",
    a: "Yes. We price the project in phases (foundations, walling, roofing, finishes) so you can build as funds allow without wasting work between stages.",
  },
] as const;

export default function BuildFromAbroadPage() {
  const lubowa = getProject("lubowa")!;
  const relatedGuides = guides.filter((g) =>
    ["cost-of-building-a-house-in-uganda", "building-plan-approval-uganda", "how-to-choose-a-construction-company-in-uganda"].includes(g.slug),
  );

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "House construction in Uganda for clients living abroad",
            serviceType: "Residential building construction",
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "Country", name: "Uganda" },
            audience: { "@type": "Audience", audienceType: "Ugandans living abroad (diaspora)" },
          },
          faqSchema(abroadFaqs),
          breadcrumbSchema([{ name: "Build from abroad", path: "/build-from-abroad" }]),
        ]}
      />
      <PageHero
        eyebrow="For Ugandans abroad"
        title="Build your home in Uganda, from anywhere."
        intro="Whether you're in London, Boston, Dubai or Stockholm, we build your home in Uganda the way you'd build it yourself: properly priced, properly approved and fully reported."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("Hello Herculaneum, I live abroad and I'd like to build in Uganda.")}`}>
            WhatsApp us
          </Button>
          <Button href="/contact" variant="light">
            Request a quote
          </Button>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <Eyebrow index="01">How we protect your money</Eyebrow>
          <h2 className="font-display mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Building from abroad shouldn&apos;t mean building on trust alone.
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 0.05} className="rounded-3xl bg-white p-7 shadow-sm">
                <span className="bg-gold-400 text-navy-900 grid size-12 place-items-center rounded-2xl">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="font-display mt-5 text-xl font-bold">{title}</h3>
                <p className="text-navy-900/70 mt-2">{body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="abroad-steps" className="bg-navy-900 py-20 text-white sm:py-28">
        <Container>
          <Eyebrow light index="02">
            How it works
          </Eyebrow>
          <h2 id="abroad-steps" className="font-display mt-4 text-4xl font-bold sm:text-5xl">
            From first call to handing over the keys.
          </h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-3xl bg-white/5 p-6">
                <span className="text-gold-400 font-mono text-sm font-bold">{s.n}</span>
                <p className="font-display mt-2 text-2xl font-bold">{s.title}</p>
                <p className="mt-2 text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-4/3 overflow-hidden rounded-4xl">
            <Image src={lubowa.cover} alt={lubowa.title} placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="size-full object-cover" />
          </div>
          <div>
            <Eyebrow index="03">Residential work</Eyebrow>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight">{lubowa.title}</h2>
            <p className="text-navy-900/70 mt-5 text-lg">{lubowa.summary}</p>
            <Link href={`/projects/${lubowa.slug}`} className="text-gold-600 mt-6 inline-block font-semibold underline decoration-2 underline-offset-4">
              See the project
            </Link>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {credentials.map((c) => (
                <li key={c.title} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-navy-900/60 text-sm">{c.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ProfileDownload variant="dark" />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="abroad-faq" className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow index="04">FAQs</Eyebrow>
            <h2 id="abroad-faq" className="font-display mt-4 text-4xl font-extrabold tracking-tight">
              Building in Uganda from abroad
            </h2>
            <ul className="mt-8 space-y-2">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="text-gold-600 font-semibold underline decoration-2 underline-offset-4">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Faq items={abroadFaqs} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
