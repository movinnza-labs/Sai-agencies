"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { copy } from "@/data/site";

const tabs = {
  clients: { label: copy.focus[0].title, text: copy.focus[0].text },
  candidates: { label: copy.focus[1].title, text: copy.focus[1].text },
} as const;

type TabKey = keyof typeof tabs;

export function About() {
  const [tab, setTab] = useState<TabKey>("clients");

  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-red-50 px-3.5 py-1.5 font-modern-body text-xs font-bold uppercase tracking-[0.18em] text-brand-red-600">
              {copy.whoWeAre.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-5 font-modern text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-brand-navy-900 sm:text-5xl"
            >
              {copy.whoWeAre.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 grid gap-6 font-modern-body text-lg leading-relaxed text-muted sm:grid-cols-2">
            <p>{copy.whoWeAre.text}</p>
            <p>{copy.whoWeAre.more}</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
            <div role="tablist" aria-label={`${copy.focus[0].title} / ${copy.focus[1].title}`} className="grid grid-cols-2 gap-1 rounded-2xl bg-surface p-1">
              {(Object.keys(tabs) as TabKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  type="button"
                  id={`about-tab-${k}`}
                  aria-selected={tab === k}
                  aria-controls={`about-panel-${k}`}
                  onClick={() => setTab(k)}
                  className={`relative rounded-xl py-3 font-modern-body text-[15px] font-semibold transition ${
                    tab === k ? "text-white" : "text-brand-navy hover:text-brand-blue"
                  }`}
                >
                  {tab === k && (
                    <motion.span
                      layoutId="about-tab-pill"
                      className="absolute inset-0 rounded-xl bg-brand-navy"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{tabs[k].label}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={tab}
                id={`about-panel-${tab}`}
                role="tabpanel"
                aria-labelledby={`about-tab-${tab}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-5 font-modern-body text-[17px] leading-relaxed text-ink"
              >
                {tabs[tab].text}
              </motion.p>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/about-us/"
              className="group mt-10 inline-flex items-center gap-3 font-modern-body text-base font-semibold text-brand-navy"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-brand-navy transition group-hover:rotate-45 group-hover:bg-brand-navy group-hover:text-white">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
              {copy.hero.discover}
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal from="right" className="relative ml-auto aspect-[3/4] w-[88%] overflow-hidden rounded-[2rem] lg:mt-16">
            <Image
              src="/images/factory-worker.webp"
              alt="Smiling factory employee at work on the production floor"
              fill
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal
            delay={0.2}
            className="absolute bottom-8 left-0 max-w-[260px] rounded-3xl bg-brand-red-600 p-6 text-white shadow-2xl"
          >
            <p className="font-modern text-xl font-semibold leading-snug">&ldquo;{copy.whoWeAre.pullQuote}&rdquo;</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
