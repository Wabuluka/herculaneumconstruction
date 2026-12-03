"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import type { ProjectWithImages, Sector } from "@/content/projects";
import { ProjectCard } from "./sections";

export function ProjectFilter({ projects, sectors }: { projects: ProjectWithImages[]; sectors: Sector[] }) {
  const [filter, setFilter] = useState<Sector | "All">("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.sector === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
        {(["All", ...sectors] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            className={clsx(
              "relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
              filter === s ? "text-navy-900" : "text-navy-900/60 hover:text-navy-900 bg-white",
            )}
          >
            {filter === s && (
              <motion.span
                layoutId="filter-pill"
                className="bg-caution-400 absolute inset-0 -z-10 rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {s}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              <ProjectCard project={p} index={projects.indexOf(p)} sizes="(min-width: 768px) 50vw, 100vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
