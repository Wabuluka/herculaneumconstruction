"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { LogoMark } from "./logo";

/* ------------------------------------------------------------------ */
/* Custom cursor                                                       */
/* Any element with data-cursor="Label" turns the dot into a pill.     */
/* ------------------------------------------------------------------ */
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || reduce) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(el?.getAttribute("data-cursor") ?? null);
    };
    const leave = () => setVisible(false);
    const pd = () => setDown(true);
    const pu = () => setDown(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", pd);
    window.addEventListener("pointerup", pu);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointerup", pu);
    };
  }, [enabled, reduce, x, y]);

  if (!enabled || reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-90"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={clsx(
          "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[11px] font-bold tracking-widest uppercase",
          label ? "bg-caution-400 text-navy-900 shadow-lg" : "bg-hivis-500 mix-blend-multiply",
        )}
        animate={{
          width: label ? 84 : 14,
          height: label ? 84 : 14,
          scale: down ? 0.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic: children drift toward the pointer while hovered.          */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });

  return (
    <motion.span
      ref={ref}
      className={clsx("inline-block", className)}
      style={reduce ? undefined : { x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Tilt: subtle 3D tilt + glare following the pointer.                 */
/* ------------------------------------------------------------------ */
export function Tilt({ children, className, max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.22), transparent 55%)`;

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <div className={clsx("[perspective:1200px]", className)}>
      <motion.div
        className="relative [transform-style:preserve-3d]"
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 rounded-4xl opacity-0 transition-opacity duration-300 [div:hover>&]:opacity-100"
          style={{ background: glare }}
        />
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Spotlight: soft glow following the pointer over dark sections.      */
/* ------------------------------------------------------------------ */
export function Spotlight({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(-500, { stiffness: 120, damping: 25 });
  const y = useSpring(-500, { stiffness: 120, damping: 25 });
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgb(255 200 26 / 0.16), transparent 70%)`;

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent || reduce) return;
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    parent.addEventListener("pointermove", move);
    return () => parent.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (reduce) return null;
  return <motion.div ref={ref} aria-hidden className={clsx("pointer-events-none absolute inset-0", className)} style={{ background: bg }} />;
}

/* ------------------------------------------------------------------ */
/* Preloader: logo draws itself while "construction" reaches 100%.     */
/* Shown once per browser session. A tiny inline script in the layout  */
/* marks <html data-intro="seen"> before paint so repeat visits skip.  */
/* ------------------------------------------------------------------ */
const phases = ["Surveying site", "Pouring foundations", "Raising walls", "Fitting the roof", "Handing over"];

export function Preloader() {
  const pathname = usePathname();
  // Only the page the visitor *landed* on matters; later client navigations to "/" never show it.
  const [landing] = useState(pathname);
  const [done, setDone] = useState(landing !== "/");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const finish = () => {
      try {
        sessionStorage.setItem("hc-intro", "1");
      } catch {}
      root.dataset.intro = "seen";
      root.style.overflow = "";
      window.dispatchEvent(new Event("hc:intro-done"));
    };

    const skip =
      landing !== "/" ||
      root.dataset.intro === "seen" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      // JS arrived late: the CSS failsafe has already hidden the loader, don't bring it back.
      performance.now() > 2000;
    if (skip) {
      finish();
      const t = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(t);
    }

    root.style.overflow = "hidden";
    const start = performance.now();
    const total = 1100;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        timer = setTimeout(() => {
          finish();
          setDone(true);
        }, 120);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      root.style.overflow = "";
    };
  }, [landing]);

  const phase = phases[Math.min(phases.length - 1, Math.floor((pct / 100) * phases.length))];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="preloader bg-blueprint fixed inset-0 z-100 flex flex-col items-center justify-center text-white"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <LogoMark animate className="text-caution-400 w-36 sm:w-48" speed={0.55} />
          <div className="mt-12 w-64 sm:w-80">
            <div className="flex justify-between font-mono text-xs tracking-widest text-white/60 uppercase">
              <span>{phase}…</span>
              <span className="text-caution-400 tabular-nums">{pct}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="bg-caution h-full rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <div aria-hidden className="bg-caution absolute inset-x-0 bottom-0 h-4" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** True once the intro loader has lifted (or immediately if it isn't shown). */
export function useIntroDone() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const seen =
      document.documentElement.dataset.intro === "seen" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen) {
      const t = setTimeout(() => setReady(true), 0);
      return () => clearTimeout(t);
    }
    // Start the hero just as the loader curtain begins to lift.
    const on = () => setReady(true);
    window.addEventListener("hc:intro-done", on);
    return () => window.removeEventListener("hc:intro-done", on);
  }, []);
  return ready;
}

/** Adds `hydrated` to <html> once React is running; disables the CSS reveal failsafe. */
export function HydrationMarker() {
  useEffect(() => {
    document.documentElement.classList.add("hydrated");
  }, []);
  return null;
}
