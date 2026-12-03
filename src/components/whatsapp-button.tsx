"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { useScrolled } from "./motion";

const message = "Hello Herculaneum, I'd like to talk about a project.";

/**
 * Floating "Chat on WhatsApp" bubble. Appears after a little scroll, shows a
 * one-time speech bubble, and gives a gentle wiggle every so often.
 */
export function WhatsAppButton() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const scrolled = useScrolled(240);
  const [bubble, setBubble] = useState(false);
  const [wiggle, setWiggle] = useState(0);

  // One-time greeting bubble, a few seconds after the button first appears.
  useEffect(() => {
    if (!scrolled) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("hc-wa-bubble") === "1";
    } catch {}
    if (seen) return;
    const show = setTimeout(() => setBubble(true), 2500);
    const hide = setTimeout(() => {
      setBubble(false);
      try {
        sessionStorage.setItem("hc-wa-bubble", "1");
      } catch {}
    }, 9500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [scrolled]);

  // Gentle periodic wiggle.
  useEffect(() => {
    if (reduce || !scrolled) return;
    const t = setInterval(() => setWiggle((w) => w + 1), 12000);
    return () => clearInterval(t);
  }, [reduce, scrolled]);

  const href = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
  const visible = scrolled || pathname === "/contact";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed right-4 bottom-4 z-30 flex items-end gap-3 sm:right-6 sm:bottom-6"
          initial={reduce ? false : { opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 30 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
        >
          <AnimatePresence>
            {bubble && (
              <motion.button
                type="button"
                onClick={() => setBubble(false)}
                initial={{ opacity: 0, x: 16, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 16, scale: 0.9 }}
                className="text-navy-900 relative mb-2 hidden max-w-[14rem] rounded-2xl rounded-br-sm bg-white px-4 py-3 text-left text-sm shadow-xl sm:block"
                aria-label="Dismiss message"
              >
                <span className="font-semibold">Planning a project?</span>
                <span className="text-navy-900/65 block">Chat with our team on WhatsApp.</span>
              </motion.button>
            )}
          </AnimatePresence>

          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Chat"
            aria-label="Chat with Herculaneum on WhatsApp"
            key={wiggle}
            animate={reduce || wiggle === 0 ? undefined : { rotate: [0, -14, 12, -8, 6, 0] }}
            transition={{ duration: 0.7 }}
            whileHover={reduce ? undefined : { scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] sm:size-16"
          >
            {!reduce && (
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" />
            )}
            <svg viewBox="0 0 32 32" className="relative size-7 sm:size-8" fill="currentColor" aria-hidden>
              <path d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.1.56 4.16 1.62 5.97L4 27l6.24-1.6a12.1 12.1 0 0 0 5.8 1.47h.01c6.63 0 12.03-5.37 12.03-11.97C28.08 8.36 22.68 3 16.04 3Zm0 21.85h-.01a10 10 0 0 1-5.1-1.39l-.37-.22-3.7.95.99-3.6-.24-.37a9.9 9.9 0 0 1-1.53-5.25c0-5.49 4.49-9.96 10-9.96 2.67 0 5.18 1.04 7.07 2.92a9.86 9.86 0 0 1 2.93 7.04c0 5.5-4.5 9.88-10.04 9.88Zm5.5-7.42c-.3-.15-1.78-.87-2.06-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.46-2.42-1.48a9.03 9.03 0 0 1-1.67-2.07c-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.72.22 1.37.19 1.88.12.57-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
