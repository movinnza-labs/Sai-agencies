"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Clock, Mail, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { socialIcons } from "@/components/shared/icons";
import { company, copy, navLinks, primaryPhone } from "@/data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
      {/* Utility bar */}
      <div className="hidden bg-brand-navy-900 text-[13px] text-white/80 md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 transition hover:text-white">
              <Mail className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
              {company.email}
            </a>
            <span className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
              {company.hours}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline">{company.descriptor}</span>
            {company.social.map((s) => {
              const Icon = socialIcons[s.name];
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sai Agencies on ${s.name}`}
                  className="transition hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(0,44,73,0.25)]" : "border-b border-slate-100"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-300 sm:px-6 ${
            scrolled ? "h-[68px]" : "h-[84px]"
          }`}
        >
          <Logo priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="relative px-3.5 py-2 text-[15px] font-semibold text-ink transition hover:text-brand-blue after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-red after:transition-transform hover:after:scale-x-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${primaryPhone.tel}`}
              className="hidden items-center gap-3 xl:flex"
              aria-label={`Call Sai Agencies on ${primaryPhone.label}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-blue-50 text-brand-blue">
                <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">{copy.needHelp}</span>
                <span className="block text-[15px] font-bold text-brand-navy">{primaryPhone.label}</span>
              </span>
            </a>
            <Link
              href="#contact"
              className="hidden rounded-md bg-brand-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-red/25 transition hover:bg-brand-red sm:inline-flex"
            >
              {copy.contact.button}
            </Link>
            <a
              href={`tel:${primaryPhone.tel}`}
              className="grid h-11 w-11 place-items-center rounded-md bg-brand-blue-50 text-brand-blue sm:hidden"
              aria-label="Call Sai Agencies"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-brand-navy lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="v1-mobile-menu"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-brand-navy-950/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              id="v1-mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <Logo className="!h-10" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-md text-brand-navy hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
                <ul className="divide-y divide-slate-100">
                  {navLinks.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block py-4 text-lg font-semibold text-ink hover:text-brand-blue"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-slate-100 p-5">
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-md bg-brand-red-600 py-3.5 text-center font-semibold text-white"
                >
                  {copy.contact.button}
                </Link>
                <a
                  href={`tel:${primaryPhone.tel}`}
                  className="flex items-center justify-center gap-2 rounded-md border border-brand-blue/30 py-3.5 font-semibold text-brand-blue"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> {primaryPhone.label}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
