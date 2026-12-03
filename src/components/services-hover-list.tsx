"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";

/**
 * Big service rows. On desktop, hovering a row shows its photo floating
 * under the cursor; on touch devices the photo shows inline.
 */
export function ServicesHoverList({ services }: { services: Service[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-navy-900/15 border-t">
        {services.map((s, i) => (
          <li key={s.slug} className="border-navy-900/15 border-b">
            <Link
              href={`/services/${s.slug}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              data-cursor="Explore"
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-7 sm:gap-8 sm:py-9"
            >
              <span className="text-hivis-500 font-mono text-sm font-bold">0{i + 1}</span>
              <span>
                <span className="font-display text-navy-900 block text-3xl leading-none font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl lg:text-6xl">
                  {s.title}
                </span>
                <span className="text-navy-900/60 mt-3 block max-w-xl text-sm sm:text-base">{s.short}</span>
                <span className="relative mt-4 block aspect-video overflow-hidden rounded-2xl lg:hidden">
                  <Image src={s.image} alt="" placeholder="blur" sizes="100vw" className="size-full object-cover" />
                </span>
              </span>
              <span className="border-navy-900/20 group-hover:bg-navy-900 group-hover:text-caution-400 grid size-12 place-items-center rounded-full border transition-all duration-500 group-hover:rotate-45 sm:size-16">
                <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
          style={{ x: sx, y: sy }}
        >
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                className="relative -mt-36 -ml-52 aspect-4/3 w-[26rem] overflow-hidden rounded-3xl shadow-2xl"
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <Image
                  src={services[active].image}
                  alt=""
                  placeholder="blur"
                  sizes="26rem"
                  className="size-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
