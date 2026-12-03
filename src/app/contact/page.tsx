import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion";
import { Container, Eyebrow } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us – Get a Construction Quote in Kampala",
  description:
    "Request a construction quote from Herculaneum Construction. Visit Kyengo Building, Nalukolongo, Kampala, call +256 703 364 318 or chat on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = site;
  const cards = [
    {
      icon: Phone,
      title: "Call us",
      lines: contact.phones.map((p) => ({ text: p, href: `tel:${p.replace(/\s/g, "")}` })),
      tone: "bg-caution-400 text-navy-900",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      lines: [{ text: "Chat with us", href: `https://wa.me/${contact.whatsapp}` }],
      tone: "bg-hivis-500 text-white",
    },
    {
      icon: Mail,
      title: "Email",
      lines: [{ text: contact.email, href: `mailto:${contact.email}` }],
      tone: "bg-navy-900 text-white",
    },
    {
      icon: MapPin,
      title: "Visit",
      lines: [...contact.addressLines, contact.poBox].map((t) => ({ text: t, href: undefined })),
      tone: "bg-white text-navy-900",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your project."
        intro="Whether it’s a tender, a renovation or a new build, tell us what you’re planning and we’ll get back to you with next steps."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow index="01">Reach us directly</Eyebrow>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.08} className={`rounded-[1.75rem] p-6 shadow-sm ${c.tone}`}>
                  <c.icon className="size-7" aria-hidden />
                  <p className="font-display mt-5 text-xl font-bold">{c.title}</p>
                  <div className="mt-1 text-sm opacity-85">
                    {c.lines.map((l) =>
                      l.href ? (
                        <a key={l.text} href={l.href} className="block break-all underline-offset-4 hover:underline">
                          {l.text}
                        </a>
                      ) : (
                        <span key={l.text} className="block">
                          {l.text}
                        </span>
                      ),
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>

            <div className="border-navy-900/10 mt-6 overflow-hidden rounded-[1.75rem] border bg-white">
              <iframe
                title="Map showing Herculaneum’s office at Kyengo Building, Nalukolongo"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`}
                className="h-72 w-full grayscale-[0.4]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="relative rounded-4xl bg-white p-6 shadow-[0_30px_60px_-30px_rgb(27_28_63/0.35)] sm:p-10">
            <div aria-hidden className="bg-caution absolute -top-3 left-10 h-6 w-32 -rotate-3 rounded-sm" />
            <Eyebrow index="02">Request a quote</Eyebrow>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight">Send us the brief.</h2>
            <p className="text-navy-900/60 mt-2 mb-8">A few details now save a lot of back-and-forth later.</p>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
