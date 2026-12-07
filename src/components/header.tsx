"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileDown, Menu, Phone, X } from "lucide-react";
import clsx from "clsx";
import { LogoMark } from "./logo";
import { useScrolled } from "./motion";
import { nav, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
        <div
          className={clsx(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-3 py-2 pl-4 transition-all duration-500",
            scrolled || open
              ? "border-navy-900/10 bg-white/85 shadow-[0_8px_30px_-12px_rgb(27_28_63/0.35)] backdrop-blur-xl"
              : "border-transparent bg-white/60 backdrop-blur-md",
          )}
        >
          <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <LogoMark className="text-navy-900 w-10 transition-transform duration-500 group-hover:-rotate-6" />
            <span className="text-navy-900 hidden text-[13px] leading-[1.1] font-semibold tracking-tight sm:block">
              Herculaneum
              <br />
              <span className="text-concrete-600 font-medium">Construction Co. Ltd</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={clsx(
                      "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(item.href) ? "text-navy-900" : "text-navy-900/70 hover:text-navy-900",
                    )}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="bg-gold-400 absolute inset-0 -z-10 rounded-full"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.profilePdf.href}
              download
              data-cursor="PDF"
              title={`Download ${site.profilePdf.label} (${site.profilePdf.size})`}
              aria-label={`Download ${site.profilePdf.label} (${site.profilePdf.size})`}
              className="border-navy-900/15 text-navy-900 hover:bg-gold-400 hidden size-11 place-items-center rounded-full border bg-white transition-colors md:grid"
            >
              <FileDown className="size-5" aria-hidden />
            </a>
            <a
              href={`tel:${site.contact.phones[0].replace(/\s/g, "")}`}
              className="bg-navy-900 hover:bg-gold-400 hover:text-navy-900 hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white transition-colors lg:inline-flex"
            >
              <Phone className="size-4" aria-hidden />
              {site.contact.phones[0]}
            </a>
            <Link
              href="/contact"
              className="bg-gold-400 text-navy-900 hover:bg-navy-900 hover:text-white hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors md:inline-flex lg:hidden"
            >
              Get a quote <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <button
              type="button"
              className="bg-navy-900 grid size-11 place-items-center rounded-full text-white md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="bg-blueprint fixed inset-0 z-40 flex flex-col justify-between px-6 pt-28 pb-10 text-white md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-2">
                {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        "font-display flex items-baseline gap-3 text-5xl font-bold tracking-tight",
                        item.href !== "/" && isActive(item.href) ? "text-gold-400" : "text-white",
                      )}
                    >
                      <span className="text-gold-400 font-mono text-sm">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="space-y-1 text-sm text-white/70">
              <div className="bg-caution mb-6 h-3 w-full rounded-full" />
              {site.contact.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block text-lg font-semibold text-white">
                  {p}
                </a>
              ))}
              <a href={`mailto:${site.contact.email}`} className="block">
                {site.contact.email}
              </a>
              <a href={site.profilePdf.href} download className="text-gold-400 mt-3 flex items-center gap-2 font-semibold">
                <FileDown className="size-4" aria-hidden /> Download company profile ({site.profilePdf.size})
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
