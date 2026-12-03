"use client";

import { motion, useReducedMotion } from "motion/react";
import clsx from "clsx";

/**
 * Herculaneum "HC" mark, redrawn as strokes from the 2026 profile cover.
 * `animate` draws the mark stroke-by-stroke like a pen plotter.
 */
const strokes = [
  "M133 527H997",
  "M278 200V852",
  "M706 200V852",
  "M1422 848H1209A212.5 212.5 0 0 1 997 636V412A212.5 212.5 0 0 1 1422 412V527H1560",
];

export function LogoMark({
  className,
  animate = false,
  delay = 0,
  speed = 1,
  title = "Herculaneum",
}: {
  className?: string;
  animate?: boolean;
  delay?: number;
  /** Multiplier on the draw duration (0.5 = twice as fast). */
  speed?: number;
  title?: string;
}) {
  const reduce = useReducedMotion();
  const draw = animate && !reduce;

  return (
    <svg
      viewBox="60 125 1570 800"
      className={clsx("h-auto", className)}
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth={132}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={draw ? { pathLength: 0 } : false}
          animate={draw ? { pathLength: 1 } : undefined}
          transition={{ duration: (i === 3 ? 1.1 : 0.55) * speed, delay: delay + i * 0.22 * speed, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={clsx("w-11", light ? "text-white" : "text-navy-900")} />
      <span
        className={clsx(
          "text-[13px] leading-[1.1] font-semibold tracking-tight",
          light ? "text-white" : "text-navy-900",
        )}
      >
        Herculaneum Construction
        <br />
        Company Ltd.
      </span>
    </span>
  );
}
