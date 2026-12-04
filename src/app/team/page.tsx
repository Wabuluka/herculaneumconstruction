import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import Image from "next/image";
import { CtaBand, PageHero } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { Container, Eyebrow, TapeMarquee } from "@/components/ui";
import { team } from "@/content/team";
import { capabilities } from "@/content/site";
import { getProject } from "@/content/projects";

export const metadata: Metadata = pageMeta({
  title: "Leadership & Engineering Team",
  description:
    "Meet the leadership and technical team behind Herculaneum Construction in Kampala: 20+ technical staff with 30+ years of combined experience across Uganda.",
  path: "/team",
});

const cardTones = [
  "bg-navy-900 text-white",
  "bg-caution-400 text-navy-900",
  "bg-hivis-500 text-white",
  "bg-white text-navy-900",
];
const tilts = ["sm:-rotate-2", "sm:rotate-1", "sm:-rotate-1", "sm:rotate-2"];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export default function TeamPage() {
  const lagos = getProject("lagos-toilets")!;
  const lubowa = getProject("lubowa")!;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Team", path: "/team" }])} />
      <PageHero
        eyebrow="Leadership & technical team"
        title="The people behind the hard hats."
        intro="A hands-on leadership team backed by 20+ technical staff across engineering, surveying, project engineering and site operations, with 30+ years of combined experience."
      />

      <section aria-labelledby="leaders" className="bg-graph py-24 sm:py-32">
        <Container>
          <Eyebrow index="01">Leadership</Eyebrow>
          <h2 id="leaders" className="font-display mt-5 text-5xl font-extrabold tracking-tight sm:text-6xl">
            Meet the crew chiefs.
          </h2>
          <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={i * 0.1}>
                <article
                  className={`group h-full rounded-4xl p-7 shadow-[0_20px_50px_-25px_rgb(27_28_63/0.5)] transition-all duration-500 hover:rotate-0 hover:-translate-y-2 ${cardTones[i]} ${tilts[i]}`}
                >
                  <div className="flex items-start justify-between">
                    {/* TODO(client): replace initials with headshots */}
                    <div className="font-display grid size-24 place-items-center rounded-full bg-black/10 text-4xl font-extrabold ring-4 ring-current/15 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      {initials(m.name)}
                    </div>
                    <span className="font-mono text-sm font-bold opacity-60">0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-8 text-3xl leading-none font-bold">{m.name}</h3>
                  <p className="mt-2 font-mono text-xs font-semibold tracking-widest uppercase opacity-70">{m.role}</p>
                  <p className="mt-5 text-sm leading-relaxed opacity-80">{m.bio}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <TapeMarquee
        items={["Electrical engineering", "Surveying", "Project engineering", "Site operations", "Quality inspection", "Health & safety"]}
        className="rotate-1"
      />

      <section aria-labelledby="crew" className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <Reveal className="relative aspect-4/5 overflow-hidden rounded-4xl sm:w-4/5">
              <Image src={lagos.images[9]} alt="Herculaneum crew in hard hats and hi-vis working in a trench" placeholder="blur" sizes="(min-width: 1024px) 40vw, 80vw" className="size-full object-cover" />
            </Reveal>
            <Reveal delay={0.2} className="absolute right-0 -bottom-10 aspect-square w-1/2 overflow-hidden rounded-4xl border-8 border-concrete-50 sm:-bottom-6">
              <Image src={lubowa.images[5]} alt="Lubowa crew member in full PPE compacting a trench" placeholder="blur" sizes="30vw" className="size-full object-cover" />
            </Reveal>
          </div>
          <div className="mt-10 lg:mt-0">
            <Eyebrow index="02">Our crew</Eyebrow>
            <h2 id="crew" className="font-display mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight">
              Skilled hands. <span className="text-hivis-500">Safety-first heads.</span>
            </h2>
            <ul className="mt-10 space-y-6">
              {capabilities.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.06} className="border-navy-900/10 border-l-4 border-l-caution-400 pl-5">
                  <h3 className="font-display text-xl font-bold">{c.title}</h3>
                  <p className="text-navy-900/65 mt-1">{c.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
