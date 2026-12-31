"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { navigation, registerHref } from "@/data/navigation";
import { company, copy, primaryPhone } from "@/data/site";
import { DesktopNav } from "./DesktopNav";

/** `pathname` highlights the current page in the menu. */
export function Header({ pathname = "" }: { pathname?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? "border border-white/60 bg-white/85 shadow-[0_12px_40px_-12px_rgba(0,44,73,0.25)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Logo priority href="/" className="!h-10 sm:!h-11" />

          <DesktopNav pathname={pathname} />

          <div className="flex items-center gap-2">
            <a
              href={`tel:${primaryPhone.tel}`}
              className="hidden items-center gap-2 rounded-full px-3 py-2 font-modern-body text-[15px] font-semibold text-brand-navy transition hover:bg-brand-blue-50 md:flex lg:hidden xl:flex"
              aria-label={`Call ${primaryPhone.label}`}
            >
              <Phone className="h-4 w-4 text-brand-red-600" aria-hidden="true" />
              <span className="hidden xl:inline">{primaryPhone.label}</span>
            </a>
            <Link
              href={registerHref}
              className="group hidden items-center gap-2 whitespace-nowrap rounded-full bg-brand-navy py-2 pl-5 pr-2 font-modern-body text-sm font-semibold text-white transition hover:bg-brand-blue sm:flex"
            >
              {copy.registerApply}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-red-600 transition group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-brand-navy text-white lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="v2-mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="v2-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-brand-navy-950 px-6 pb-6 pt-5 text-white lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-xl bg-white px-3 py-2">
                <Logo href="/" className="!h-9" />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-8 flex-1">
              <ul>
                {navigation.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                    className="border-b border-white/10 py-4"
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === l.href ? "page" : undefined}
                      className="flex items-center justify-between font-modern text-2xl font-semibold"
                    >
                      {l.label}
                      <ArrowUpRight className="h-6 w-6 text-brand-cyan" aria-hidden="true" />
                    </Link>
                    {l.children && (
                      <ul className="mt-2 border-l border-white/15 pl-4">
                        {l.children
                          .filter((c) => c.href !== l.href)
                          .map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={() => setOpen(false)}
                                aria-current={pathname === c.href ? "page" : undefined}
                                className="block py-2 font-modern-body text-base text-white/75 aria-[current=page]:text-brand-cyan"
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 space-y-3">
              <Link
                href={registerHref}
                onClick={() => setOpen(false)}
                className="block rounded-full bg-brand-red-600 py-4 text-center font-semibold"
              >
                {copy.hero.registerApply}
              </Link>
              <a
                href={`tel:${primaryPhone.tel}`}
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 font-semibold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> {primaryPhone.label}
              </a>
              <p className="pt-2 text-center text-sm text-white/50">{company.hours}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
