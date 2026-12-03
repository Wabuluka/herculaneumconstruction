"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

// Module-level: false until the first page has mounted in this browser tab.
let hasNavigated = false;

/**
 * Re-mounts on every navigation: a navy + caution-tape panel sweeps off the
 * screen as the new page appears.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  // The wipe only plays on client-side navigations, never on the server-rendered landing page,
  // so a slow script can never leave the screen covered.
  const [wipe] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  if (reduce || !wipe) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-80 flex origin-top flex-col"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
      >
        <div className="bg-navy-900 flex-1" />
        <div className="bg-caution h-6" />
      </motion.div>
      {children}
    </>
  );
}
