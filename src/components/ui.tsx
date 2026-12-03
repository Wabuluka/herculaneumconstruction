import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, FileDown } from "lucide-react";
import { site } from "@/content/site";
import { Magnetic } from "./fx";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Small mono "drawing annotation" label, e.g. ── 02 / SERVICES */
export function Eyebrow({
  children,
  index,
  className,
  light = false,
}: {
  children: ReactNode;
  index?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <p
      className={clsx(
        "flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.2em] uppercase",
        light ? "text-gold-400" : "text-hivis-500",
        className,
      )}
    >
      <span aria-hidden className={clsx("h-px w-8", light ? "bg-gold-400" : "bg-hivis-500")} />
      {index && <span className={light ? "text-white/50" : "text-navy-900/40"}>{index} /</span>}
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "dark" | "light" | "outline";
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

export function Button({ href, variant = "primary", children, className, ...rest }: ButtonProps) {
  return (
    <Magnetic strength={0.25}>
    <Link
      href={href}
      className={clsx(
        "group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0",
        variant === "primary" && "bg-hivis-500 hover:shadow-hivis-500/40 text-white hover:shadow-lg",
        variant === "dark" && "bg-navy-900 hover:bg-navy-800 text-white",
        variant === "light" && "text-navy-900 hover:bg-caution-400 bg-white",
        variant === "outline" && "border-navy-900/20 text-navy-900 hover:border-navy-900 border-2",
        className,
      )}
      {...rest}
    >
      {children}
      <span className="relative grid size-5 place-items-center overflow-hidden">
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4"
        />
        <ArrowUpRight
          aria-hidden
          className="absolute size-4 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
        />
      </span>
    </Link>
    </Magnetic>
  );
}

/** Infinite caution-tape marquee strip. */
export function TapeMarquee({
  items,
  className,
  reverse = false,
  tone = "caution",
}: {
  items: readonly string[];
  className?: string;
  reverse?: boolean;
  tone?: "caution" | "navy";
}) {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {items.map((t) => (
        <span key={t} className="flex items-center gap-6 px-6">
          <span className="font-display text-xl font-extrabold tracking-tight whitespace-nowrap uppercase sm:text-2xl">
            {t}
          </span>
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden>
            <path d="M12 2 22 20H2z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={clsx(
        "relative flex overflow-hidden py-3.5",
        tone === "caution" ? "bg-caution-400 text-navy-900" : "bg-navy-900 text-caution-400",
        className,
      )}
    >
      <span className="sr-only">{items.join(", ")}</span>
      <div
        className={clsx("animate-marquee flex w-max", reverse && "[animation-direction:reverse]")}
        style={{ "--marquee-duration": "40s" } as CSSProperties}
      >
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}

/** Dimension line annotation: |←—— label ——→| */
export function Dimension({ label, className }: { label: string; className?: string }) {
  return (
    <div className={clsx("flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase", className)} aria-hidden>
      <span className="h-3 w-px bg-current" />
      <span className="h-px flex-1 bg-current" />
      <span className="whitespace-nowrap">{label}</span>
      <span className="h-px flex-1 bg-current" />
      <span className="h-3 w-px bg-current" />
    </div>
  );
}

/** Download link for the PDF company profile (tender packs, procurement officers). */
export function ProfileDownload({ variant = "light", className }: { variant?: "light" | "dark" | "outline"; className?: string }) {
  return (
    <a
      href={site.profilePdf.href}
      download
      data-cursor="PDF"
      className={clsx(
        "group/dl inline-flex items-center gap-3 rounded-full py-2 pr-5 pl-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
        variant === "light" && "text-navy-900 hover:bg-caution-400 bg-white",
        variant === "dark" && "bg-navy-900 hover:bg-navy-800 text-white",
        variant === "outline" && "border-2 border-white/25 text-white hover:border-caution-400",
        className,
      )}
    >
      <span className="bg-caution-400 text-navy-900 grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover/dl:translate-y-0.5">
        <FileDown className="size-4" aria-hidden />
      </span>
      <span className="text-left leading-tight">
        Download {site.profilePdf.label.toLowerCase()}
        <span className="block font-mono text-[10px] font-medium tracking-widest uppercase opacity-60">{site.profilePdf.size}</span>
      </span>
    </a>
  );
}
