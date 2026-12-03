"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import type { ReactNode } from "react";

/**
 * Blueprint-style building that constructs itself as `progress` goes 0 → 1.
 * Seven stages mirror the seven delivery steps.
 */
export function BuildingRise({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  return (
    <svg viewBox="0 0 360 340" className={className} fill="none" aria-hidden>
      {/* ground + crane are always there, faint */}
      <line x1="0" y1="320" x2="360" y2="320" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 6" />
      <g stroke="currentColor" strokeOpacity="0.3" strokeWidth="2">
        <path d="M318 320V30M332 320V30M318 30h14" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M318 ${300 - i * 20}l14 -20M332 ${300 - i * 20}l-14 -20`} />
        ))}
        <path d="M120 30H350M120 30l198 -22 14 22" />
        <rect x="336" y="30" width="16" height="22" fill="currentColor" fillOpacity="0.15" />
      </g>
      <CraneLoad progress={progress} />

      {/* 1 Understand: survey pegs */}
      <Stage progress={progress} i={0}>
        <g className="text-caution-400" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M60 320v-34M268 320v-34" />
          <path d="M60 286l14 6-14 6M268 286l14 6-14 6" fill="currentColor" />
          <path d="M60 300H268" strokeDasharray="4 6" strokeWidth="2" />
        </g>
      </Stage>

      {/* 2 Plan: foundation */}
      <Stage progress={progress} i={1}>
        <rect x="48" y="300" width="232" height="20" rx="2" className="fill-white/15 stroke-white" strokeWidth="2" />
        {Array.from({ length: 11 }).map((_, k) => (
          <path key={k} d={`M${54 + k * 21} 318l12 -16`} className="stroke-white/50" strokeWidth="1.5" />
        ))}
      </Stage>

      {/* 3–5 floors */}
      {[0, 1, 2].map((f) => (
        <Stage key={f} progress={progress} i={2 + f}>
          <rect x="62" y={240 - f * 60} width="204" height="60" className="fill-navy-800 stroke-white" strokeWidth="2" />
          {[0, 1, 2, 3].map((w) => (
            <rect
              key={w}
              x={78 + w * 48}
              y={256 - f * 60}
              width="26"
              height="28"
              rx="2"
              className={(w + f) % 3 === 0 ? "fill-caution-400" : "fill-white/20"}
            />
          ))}
        </Stage>
      ))}

      {/* 6 Complete: roof */}
      <Stage progress={progress} i={5}>
        <path d="M50 120L164 70L278 120Z" className="fill-hivis-500 stroke-white" strokeWidth="2" strokeLinejoin="round" />
      </Stage>

      {/* 7 Support: flag + sparkle */}
      <Stage progress={progress} i={6}>
        <path d="M164 70V30" className="stroke-white" strokeWidth="3" strokeLinecap="round" />
        <path d="M164 30h28l-8 9 8 9h-28z" className="fill-caution-400" />
        <g className="stroke-caution-400" strokeWidth="3" strokeLinecap="round">
          <path d="M28 70v14M21 77h14M300 150v12M294 156h12M24 180v10M19 185h10" />
        </g>
      </Stage>
    </svg>
  );
}

function Stage({ progress, i, children }: { progress: MotionValue<number>; i: number; children: ReactNode }) {
  const start = 0.04 + i * 0.13;
  const opacity = useTransform(progress, [start, start + 0.06], [0, 1]);
  const scaleY = useTransform(progress, [start, start + 0.1], [0, 1]);
  return (
    <motion.g style={{ opacity, scaleY, originY: 1, transformBox: "fill-box" }}>{children}</motion.g>
  );
}

/** A load swinging from the crane hook, travelling along the jib with progress. */
function CraneLoad({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], [300, 150]);
  const rope = useTransform(progress, [0, 0.5, 1], [60, 160, 30]);
  return (
    <motion.g style={{ x }}>
      <motion.line x1="0" y1="30" x2="0" y2={rope} className="stroke-white/60" strokeWidth="1.5" />
      <motion.g style={{ y: rope }}>
        <rect x="-14" y="0" width="28" height="12" rx="2" className="fill-caution-400" />
      </motion.g>
    </motion.g>
  );
}
