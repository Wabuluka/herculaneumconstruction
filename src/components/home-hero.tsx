"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Button, Container } from "./ui";
import { LogoMark } from "./logo";
import { Stamp } from "./motion";
import { useIntroDone } from "./fx";

const words = ["campuses", "hotels", "homes", "churches", "shopfronts", "sanitation"];

type Photo = { src: StaticImageData; alt: string; label: string };

export function HomeHero({ photos }: { photos: Photo[] }) {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || !ready) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [reduce, ready]);

  return (
    <section className="bg-graph relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:flex lg:min-h-[min(100dvh,60rem)] lg:items-center lg:pb-24">
      {/* soft colour blobs */}
      <div aria-hidden className="bg-caution-400/30 pointer-events-none absolute top-24 -left-40 size-[30rem] rounded-full blur-3xl" />
      <div aria-hidden className="bg-hivis-500/20 pointer-events-none absolute -right-40 bottom-0 size-[34rem] rounded-full blur-3xl" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6 }}
            className="border-navy-900/10 inline-flex items-center gap-3 rounded-full border bg-white/80 py-1.5 pr-4 pl-1.5 text-sm font-medium shadow-sm backdrop-blur"
          >
            <span className="bg-navy-900 text-caution-400 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest uppercase">
              Est. 2018
            </span>
            Kampala, Uganda · PPDA Registered
          </motion.div>

          <h1 className="font-display text-navy-900 mt-8 text-[3.4rem] leading-[0.9] font-extrabold tracking-tight sm:text-8xl xl:text-[7.5rem]">
            <motion.span
              className="block"
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              We build
            </motion.span>
            <span className="relative block h-[1.02em] overflow-hidden">
              <span className="sr-only">{words.join(", ")}</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={words[i]}
                  aria-hidden
                  className="text-hivis-500 absolute inset-x-0 top-0 block"
                  initial={{ y: "100%", rotate: 4 }}
                  animate={{ y: "0%", rotate: 0 }}
                  exit={{ y: "-100%", rotate: -4 }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                >
                  {words[i]}
                </motion.span>
              </AnimatePresence>
            </span>
            <motion.span
              className="relative inline-block"
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              that last.
              <svg
                aria-hidden
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="text-caution-400 absolute -bottom-1 left-0 -z-10 h-[0.32em] w-full"
              >
                <motion.path
                  d="M2 14 C 80 4, 200 4, 298 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="14"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={ready ? { pathLength: 1 } : undefined}
                  transition={{ duration: 0.9, delay: 0.9, ease: "easeInOut" }}
                />
              </svg>
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-navy-900/70 mt-8 max-w-xl text-lg text-pretty sm:text-xl"
          >
            A PPDA-registered construction company in Kampala, delivering building construction, civil engineering,
            water &amp; sewerage works and construction supplies across Uganda, with a team that takes quality and
            safety personally.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button href="/projects">See our projects</Button>
            <Button href="/contact" variant="outline">
              Get a quote
            </Button>
          </motion.div>
        </div>

        <PhotoStack photos={photos} />
      </Container>
    </section>
  );
}

/** Three draggable "site photos" taped to the page. Fling them around. */
function PhotoStack({ photos }: { photos: Photo[] }) {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const layout = [
    { rotate: -8, x: "-6%", y: "8%", z: 1 },
    { rotate: 6, x: "18%", y: "-6%", z: 2 },
    { rotate: -2, x: "4%", y: "30%", z: 3 },
  ];
  const [top, setTop] = useState(2);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <Stamp text="PPDA registered · Est. 2018" className="text-navy-900 absolute -top-8 -right-2 z-30 hidden size-36 rounded-full bg-white/80 shadow-lg backdrop-blur sm:grid">
        <LogoMark className="text-hivis-500 w-14" />
      </Stamp>

      {photos.slice(0, 3).map((p, idx) => {
        const l = layout[idx];
        return (
          <motion.figure
            key={p.label}
            drag={!reduce}
            dragSnapToOrigin
            dragElastic={0.6}
            whileDrag={{ scale: 1.05, rotate: 0, cursor: "grabbing" }}
            whileHover={reduce ? undefined : { scale: 1.03, rotate: l.rotate / 2 }}
            onPointerDown={() => setTop(idx)}
            data-cursor="Drag"
            initial={reduce ? false : { opacity: 0, y: 80, rotate: 0 }}
            animate={ready ? { opacity: 1, y: 0, rotate: l.rotate } : undefined}
            transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.3 + idx * 0.15 }}
            style={{ left: l.x, top: l.y, zIndex: top === idx ? 10 : l.z }}
            className="absolute w-[68%] cursor-grab touch-none rounded-2xl bg-white p-2.5 pb-10 shadow-[0_30px_60px_-20px_rgb(27_28_63/0.45)] sm:p-3 sm:pb-12"
          >
            <span aria-hidden className="bg-caution-400/80 absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3" />
            <div className="relative aspect-4/3 overflow-hidden rounded-xl">
              <Image
                src={p.src}
                alt={p.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 24rem, 70vw"
                preload={idx === 2}
                draggable={false}
                className="size-full object-cover"
              />
            </div>
            <figcaption className="text-navy-900/70 absolute bottom-2.5 left-4 font-mono text-[11px] font-semibold tracking-wider uppercase sm:bottom-4">
              {p.label}
            </figcaption>
          </motion.figure>
        );
      })}
      <p className="text-navy-900/40 absolute -bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] tracking-widest uppercase lg:block">
        ↖ drag the photos ↗
      </p>
    </div>
  );
}
