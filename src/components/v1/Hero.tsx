"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Download, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company, copy, FOUNDED_YEAR, primaryPhone } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-brand-navy-950">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease }}
      >
        <Image
          src="/images/factory-floor.webp"
          alt="Skilled factory workforce on a production floor"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy-950 via-brand-navy-950/85 to-brand-navy-950/20"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-navy-950/60 to-transparent" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-36 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-12 lg:pb-44 lg:pt-28">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 text-sm text-white backdrop-blur"
          >
            <span className="rounded-full bg-brand-red-600 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide">
              Since {FOUNDED_YEAR}
            </span>
            {copy.hero.welcome}
          </motion.div>

          <h1 id="hero-heading">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mb-4 block font-display text-sm font-bold uppercase tracking-[0.18em] text-brand-cyan sm:text-base"
            >
              {copy.hero.h1}
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Empowering Maharashtrian Youth &amp;{" "}
            <span className="relative whitespace-nowrap text-white">
              Organizations
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 h-3 w-full text-brand-red"
                preserveAspectRatio="none"
              >
                <path d="M2 9C80 3 220 3 298 8" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/80"
          >
            {copy.hero.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-brand-red-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red"
            >
              {copy.hero.discover}
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a
              href={company.applicationForm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-4 text-base font-semibold text-white transition hover:border-white hover:bg-white hover:text-brand-navy"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              {copy.hero.downloadForm}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/75"
          >
            {copy.hero.tags.map((t) => (
              <span key={t} className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-brand-cyan" aria-hidden="true" /> {t}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="hidden self-end lg:col-span-4 lg:col-start-9 lg:block"
          aria-label="Talk to us"
        >
          <div className="rounded-xl border border-white/15 bg-white/10 p-6 text-white backdrop-blur-md">
            <p className="font-display text-xl font-bold">{copy.needHelp}</p>
            <a
              href={`tel:${primaryPhone.tel}`}
              className="mt-5 flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-brand-navy transition hover:bg-brand-blue-50"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-red-600 text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-muted">{company.hours}</span>
                <span className="block text-lg font-bold">{primaryPhone.label}</span>
              </span>
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
