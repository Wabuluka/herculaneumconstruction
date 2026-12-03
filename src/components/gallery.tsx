"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import clsx from "clsx";

/** Masonry-ish photo grid with a keyboard-friendly lightbox. */
export function Gallery({ images, title }: { images: StaticImageData[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lastTrigger.current?.focus();
    };
  }, [open, go]);

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {images.map((img, i) => (
          <motion.li
            key={img.src}
            className="break-inside-avoid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
          >
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpen(i);
              }}
              data-cursor="Zoom"
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-3xl"
              aria-label={`Open photo ${i + 1} of ${images.length}`}
            >
              <Image
                src={img}
                alt={`${title}, photo ${i + 1}`}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
              />
              <span className="bg-caution-400 text-navy-900 absolute top-3 left-3 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold opacity-0 transition-opacity group-hover:opacity-100">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo ${open + 1} of ${images.length}`}
            className="bg-navy-950/95 fixed inset-0 z-70 flex items-center justify-center p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                className="relative max-h-full w-full max-w-6xl"
                initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[open]}
                  alt={`${title}, photo ${open + 1}`}
                  sizes="100vw"
                  className="mx-auto max-h-[82vh] w-auto rounded-2xl object-contain"
                />
              </motion.div>
            </AnimatePresence>

            <p className="absolute top-6 left-6 font-mono text-sm text-white/70">
              {String(open + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="bg-caution-400 text-navy-900 absolute top-4 right-4 grid size-12 place-items-center rounded-full"
            >
              <X className="size-5" />
            </button>
            {(["prev", "next"] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-label={d === "prev" ? "Previous photo" : "Next photo"}
                onClick={(e) => {
                  e.stopPropagation();
                  go(d === "prev" ? -1 : 1);
                }}
                className={clsx(
                  "hover:bg-caution-400 hover:text-navy-900 absolute bottom-6 grid size-14 place-items-center rounded-full bg-white/10 text-white transition-colors sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2",
                  d === "prev" ? "left-6" : "right-6",
                )}
              >
                {d === "prev" ? <ChevronLeft className="size-6" /> : <ChevronRight className="size-6" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
