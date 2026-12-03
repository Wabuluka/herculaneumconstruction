"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ReactLenis } from "lenis/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.12, wheelMultiplier: 1 }}>
      {children}
    </ReactLenis>
  );
}

/** Fades + lifts children into view once. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/** Splits a headline into words that pop up one after another. */
export function WordPop({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  // The in-view trigger lives on the wrapper: the words themselves start clipped
  // (translated out of their overflow-hidden boxes), so they'd never "intersect".
  return (
    <motion.span
      className={clsx("inline", className)}
      aria-label={text}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            data-reveal
            className="inline-block"
            variants={{ hidden: { y: "110%", rotate: 6 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Counts up to `value` when scrolled into view. */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  className,
  from,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  from?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const start = from ?? (value > 1000 ? value - 40 : 0);

  // Server HTML shows the final value (SEO / no-JS). On the client we rewind to
  // `start` and count up once visible, writing straight to the DOM (no re-renders).
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = `${prefix}${start}${suffix}`;
      return;
    }
    const controls = animate(start, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, start, value, prefix, suffix]);

  return (
    <span ref={ref} className={clsx("tabular-nums", className)}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

/** Caution-tape scroll progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="bg-caution fixed inset-x-0 top-0 z-60 h-1.5 origin-left"
      style={{ scaleX }}
    />
  );
}

/** Rotating circular "stamp" text badge. */
export function Stamp({
  text,
  children,
  className,
}: {
  text: string;
  children?: ReactNode;
  className?: string;
}) {
  const chars = `${text} • `;
  const id = `stamp-${useId().replace(/:/g, "")}`;
  return (
    <div className={clsx("grid size-32 place-items-center", className ?? "relative")}>
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 size-full" aria-hidden>
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-mono text-[15px] font-semibold uppercase">
          <textPath href={`#${id}`} textLength={486} lengthAdjust="spacing">
            {chars}
          </textPath>
        </text>
      </svg>
      <span className="sr-only">{text}</span>
      {children}
    </div>
  );
}

/** Parallax wrapper – moves children slower/faster than scroll. */
export function Parallax({
  children,
  className,
  speed = 0.15,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={clsx("overflow-hidden", className)}>
      <motion.div style={reduce ? undefined : { y }} className="size-full scale-[1.2]">
        {children}
      </motion.div>
    </div>
  );
}

/** Image wrapper that reveals with a caution-yellow "wipe" like a curtain on a site hoarding. */
export function WipeReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className={clsx("relative overflow-hidden", className)}>
      {children}
      {!reduce && (
        <motion.div
          aria-hidden
          data-reveal-cover
          className="bg-caution-400 absolute inset-0 z-10 origin-right"
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </div>
  );
}

/** Tracks whether the page has been scrolled past `threshold` px. */
export function useScrolled(threshold = 24) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > threshold));
  return scrolled;
}
