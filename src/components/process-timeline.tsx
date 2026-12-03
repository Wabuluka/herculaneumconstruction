"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { processSteps } from "@/content/site";
import { Container, Eyebrow } from "./ui";
import { BuildingRise } from "./building-rise";

/**
 * "How we deliver" – a pinned section where scrolling slides the 7 steps
 * sideways along a crane-rail track while a hook travels with the progress.
 * Falls back to a simple stacked list with reduced motion and on small screens.
 */
export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const built = useTransform(scrollYProgress, (v) => `${Math.round(Math.min(1, v * 1.08) * 100)}% built`);

  return (
    <section aria-labelledby="process-heading" className="bg-blueprint text-white">
      {/* Desktop: pinned horizontal scroll */}
      <div ref={ref} className={reduce ? "hidden" : "relative hidden h-[300vh] lg:block"}>
        <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
          <Container className="flex items-end justify-between gap-10">
            <div>
              <Eyebrow light index="04">
                How we deliver
              </Eyebrow>
              <h2 id="process-heading" className="font-display mt-5 max-w-3xl text-6xl leading-[0.95] font-extrabold tracking-tight">
                Seven steps from <span className="text-caution-400">brief</span> to{" "}
                <span className="text-gold-400">handover.</span>
              </h2>
              <motion.p className="text-caution-400 mt-6 font-mono text-sm font-bold tracking-widest uppercase tabular-nums">
                {built}
              </motion.p>
            </div>
            <BuildingRise progress={scrollYProgress} className="h-[min(34vh,17rem)] w-auto shrink-0 text-white" />
          </Container>

          {/* crane rail */}
          <div className="relative mt-10">
            <div className="absolute top-0 right-0 left-0 h-2 bg-white/10" />
            <motion.div className="bg-caution absolute top-0 left-0 h-2" style={{ width: progress }} />
            <Hook progress={progress} />
          </div>

          <motion.ol style={{ x }} className="mt-12 flex gap-6 pl-[max(1.25rem,calc((100vw-80rem)/2+2rem))]">
            {processSteps.map((s, i) => (
              <li
                key={s.n}
                className="group relative w-[22rem] shrink-0 rounded-4xl border border-white/10 bg-white/4 p-8 backdrop-blur-sm transition-colors hover:border-caution-400/60 hover:bg-white/8"
              >
                <span className="font-display text-caution-400 block text-8xl leading-none font-extrabold opacity-90">
                  {s.n}
                </span>
                <h3 className="font-display mt-8 text-3xl font-bold">{s.title}</h3>
                <p className="mt-2 text-white/60">{s.body}</p>
                {i < processSteps.length - 1 && (
                  <span aria-hidden className="text-gold-400 absolute top-1/2 -right-5 z-10 font-mono text-xl">
                    →
                  </span>
                )}
              </li>
            ))}
          </motion.ol>
        </div>
      </div>

      {/* Mobile / reduced-motion: stacked */}
      <div className={reduce ? "py-24" : "py-24 lg:hidden"}>
        <Container>
          <Eyebrow light index="04">
            How we deliver
          </Eyebrow>
          <h2 className="font-display mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight">
            Seven steps from <span className="text-caution-400">brief</span> to{" "}
            <span className="text-gold-400">handover.</span>
          </h2>
          <ol className="border-caution-400/40 mt-12 space-y-8 border-l-4 pl-6">
            {processSteps.map((s) => (
              <li key={s.n} className="relative">
                <span aria-hidden className="bg-caution-400 absolute top-2 -left-[2.05rem] size-4 rounded-full" />
                <span className="text-caution-400 font-mono text-sm font-bold">{s.n}</span>
                <h3 className="font-display text-3xl font-bold">{s.title}</h3>
                <p className="text-white/60">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </div>
    </section>
  );
}

function Hook({ progress }: { progress: MotionValue<string> }) {
  return (
    <motion.div aria-hidden className="absolute top-2 -ml-4" style={{ left: progress }}>
      <div className="mx-auto h-8 w-0.5 bg-white/60" />
      <svg viewBox="0 0 32 40" className="text-caution-400 w-8">
        <rect x="8" y="0" width="16" height="10" rx="2" fill="currentColor" />
        <path d="M16 10v12a7 7 0 1 1-7-7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
