import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LogoMark } from "./logo";
import { Container, ProfileDownload } from "./ui";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="bg-blueprint relative overflow-hidden text-white">
      <div className="bg-caution h-3 w-full" aria-hidden />
      <Container className="grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <LogoMark className="w-20 text-white" />
          <p className="font-display mt-6 max-w-sm text-3xl leading-tight font-bold">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            Building, civil, water &amp; sewerage contractor. Registered on the PPDA register of providers of works.
          </p>
          <ProfileDownload variant="outline" className="mt-8" />
        </div>

        <div className="md:col-span-2">
          <h2 className="text-gold-400 font-mono text-xs tracking-[0.2em] uppercase">Explore</h2>
          <ul className="mt-5 space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold-400 text-white/80 transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/build-from-abroad" className="hover:text-gold-400 text-white/80 transition-colors">
                Building from abroad
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-gold-400 font-mono text-xs tracking-[0.2em] uppercase">Services</h2>
          <ul className="mt-5 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-gold-400 text-white/80 transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-gold-400 font-mono text-xs tracking-[0.2em] uppercase">Site office</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/80">
            <li className="flex gap-3">
              <MapPin className="text-gold-400 mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {site.contact.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="block text-white/50">{site.contact.poBox}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-gold-400 mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {site.contact.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-gold-400 block">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="text-gold-400 mt-0.5 size-4 shrink-0" aria-hidden />
              <a href={`mailto:${site.contact.email}`} className="hover:text-gold-400 break-all">
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div aria-hidden className="pointer-events-none -mb-[0.22em] overflow-hidden px-2 select-none">
        <p className="font-display text-center text-[12.6vw] leading-none font-extrabold tracking-tighter text-white/6">
          HERCULANEUM
        </p>
      </div>

      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
        <p>
          © {site.founded}–2026 {site.name}. All rights reserved.
        </p>
        <p className="font-mono tracking-wider uppercase">Est. {site.founded} · Kampala, Uganda</p>
      </Container>
    </footer>
  );
}
