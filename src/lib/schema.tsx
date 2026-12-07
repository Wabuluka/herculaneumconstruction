import { faqs, profiles, seo, site } from "@/content/site";
import type { Guide } from "@/content/guides";
import { services } from "@/content/services";
import type { ProjectWithImages } from "@/content/projects";

/**
 * schema.org structured data (JSON-LD) so Google understands who Herculaneum is,
 * where it operates in Uganda and what it does.
 */
const abs = (path: string) => `${site.url}${path}`;
export const ORG_ID = abs("/#organization");

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "LocalBusiness"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: "Herculaneum Construction",
    description: site.description,
    url: site.url,
    logo: abs("/icon.svg"),
    image: abs("/opengraph-image"),
    foundingDate: String(site.founded),
    foundingLocation: { "@type": "Place", name: "Uganda" },
    email: site.contact.email,
    telephone: site.contact.phones[0],
    contactPoint: site.contact.phones.map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
      contactType: "sales",
      areaServed: "UG",
      availableLanguage: ["English"],
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "1st Floor, Kyengo Building, Nalukolongo",
      addressLocality: "Kampala",
      addressRegion: "Central Region",
      postOfficeBoxNumber: "141470",
      addressCountry: "UG",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapQuery)}`,
    areaServed: [
      { "@type": "Country", name: "Uganda" },
      ...seo.areaServed.map((name) => ({ "@type": "City", name })),
    ],
    knowsAbout: services.map((s) => s.title),
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "PPDA register of providers of works", recognizedBy: { "@type": "GovernmentOrganization", name: "Public Procurement and Disposal of Public Assets Authority (PPDA)" } },
      { "@type": "EducationalOccupationalCredential", name: "Trade licence", recognizedBy: { "@type": "GovernmentOrganization", name: "Kampala Capital City Authority (KCCA)" } },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: abs(`/services/${s.slug}`) },
      })),
    },
    employee: [{ "@type": "Person", name: site.director.name, jobTitle: site.director.role }],
    sameAs: profiles,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    url: site.url,
    name: site.name,
    inLanguage: "en-UG",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function serviceSchema(s: (typeof services)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`/services/${s.slug}#service`),
    name: `${s.title} in Uganda`,
    serviceType: s.title,
    description: s.body,
    url: abs(`/services/${s.slug}`),
    image: abs(s.image.src),
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "Country", name: "Uganda" }, ...seo.areaServed.map((name) => ({ "@type": "City", name }))],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function faqSchema(list: readonly { q: string; a: string }[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function projectSchema(p: ProjectWithImages) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": abs(`/projects/${p.slug}#project`),
    name: p.title,
    description: p.summary,
    url: abs(`/projects/${p.slug}`),
    image: p.images.slice(0, 6).map((img) => abs(img.src)),
    genre: `${p.type} · ${p.sector}`,
    locationCreated: { "@type": "Place", name: p.location, address: { "@type": "PostalAddress", addressCountry: "UG" } },
    ...(p.year ? { temporalCoverage: p.year.replace(/\s*–\s*/, "/") } : {}),
    creator: { "@id": ORG_ID },
  };
}

export function articleSchema(g: Guide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": abs(`/guides/${g.slug}#article`),
    headline: g.title,
    description: g.description,
    url: abs(`/guides/${g.slug}`),
    mainEntityOfPage: abs(`/guides/${g.slug}`),
    image: [abs(g.image.src)],
    datePublished: g.published,
    dateModified: g.updated,
    inLanguage: "en-UG",
    articleSection: g.category,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: { "@type": "Place", name: "Uganda" },
  };
}
