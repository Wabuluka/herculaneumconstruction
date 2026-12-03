"use client";

import Image, { type StaticImageData } from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

/**
 * Drag (or use arrow keys on) the caution-striped handle to compare
 * the site "before" with the finished "after".
 */
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  title,
}: {
  before: StaticImageData;
  after: StaticImageData;
  beforeLabel?: string;
  afterLabel?: string;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduce = useReducedMotion();
  const pos = useMotionValue(50);
  const [value, setValue] = useState(50);
  const clip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(pos, (v) => `${v}%`);

  // Little "teaser" wiggle the first time it scrolls into view.
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(pos, [50, 78, 22, 50], {
      duration: 2.2,
      ease: "easeInOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, pos]);


  return (
    <div
      ref={ref}
      data-cursor="Drag"
      className="relative aspect-16/10 w-full touch-pan-y overflow-hidden rounded-4xl bg-navy-900 select-none"
    >
      {/* AFTER underneath */}
      <Image src={after} alt={`${title}: ${afterLabel}`} placeholder="blur" sizes="(min-width: 1024px) 80vw, 100vw" className="absolute inset-0 size-full object-cover" />
      {/* BEFORE on top, clipped */}
      <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
        <Image src={before} alt={`${title}: ${beforeLabel}`} placeholder="blur" sizes="(min-width: 1024px) 80vw, 100vw" className="size-full object-cover grayscale-[0.35]" />
      </motion.div>

      <span className="bg-navy-900/85 absolute top-4 left-4 rounded-full px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest text-white uppercase backdrop-blur">
        {beforeLabel}
      </span>
      <span className="bg-caution-400 text-navy-900 absolute top-4 right-4 rounded-full px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase">
        {afterLabel}
      </span>

      {/* handle */}
      <motion.div aria-hidden className="absolute inset-y-0 -ml-1.5 w-3" style={{ left }}>
        <div className="bg-caution h-full w-full shadow-[0_0_0_2px_rgb(27_28_63/0.6)]" />
        <div className="bg-caution-400 text-navy-900 absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white shadow-xl">
          <ChevronsLeftRight className="size-6" />
        </div>
      </motion.div>

      {/* Accessible control */}
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={`Compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()} photos`}
        onChange={(e) => {
          const v = Number(e.target.value);
          pos.set(v);
          setValue(v);
        }}
        className="peer absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
      <div className="pointer-events-none absolute inset-0 rounded-4xl ring-4 ring-hivis-500 opacity-0 peer-focus-visible:opacity-100" />
    </div>
  );
}
