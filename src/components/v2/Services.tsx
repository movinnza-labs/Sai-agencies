"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { serviceIcons } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy, primaryPhone, services } from "@/data/site";
import { Heading } from "./Heading";

export function Services() {
  const [featured, ...rest] = services;
  const FeaturedIcon = serviceIcons[featured.icon];

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Heading
            id="services-heading"
            eyebrow={copy.services.eyebrow}
            title={copy.services.title}
          />
          <Reveal delay={0.1} className="max-w-md">
            <p className="font-modern-body text-lg leading-relaxed text-muted">
              {copy.services.text}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Featured card */}
          <Reveal className="lg:col-span-2">
            <Link
              href={featured.href}
              className="group relative isolate flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[1.75rem] p-8 pt-28 text-white sm:p-10 sm:pt-32"
              aria-label={`${copy.hero.discover}: ${featured.title}`}
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(min-width: 1024px) 820px, 100vw"
                className="-z-10 object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy-950 via-brand-navy-950/60 to-brand-navy-950/10"
                aria-hidden="true"
              />
              <span className="absolute left-8 top-8 font-modern text-sm font-semibold text-white/70 sm:left-10 sm:top-10">01</span>
              <span className="absolute right-8 top-8 grid h-14 w-14 place-items-center rounded-full bg-white text-brand-navy transition duration-300 group-hover:rotate-45 group-hover:bg-brand-red-600 group-hover:text-white sm:right-10 sm:top-10">
                <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
              </span>
              <FeaturedIcon className="h-10 w-10 text-brand-cyan" aria-hidden="true" />
              <h3 className="mt-4 max-w-lg font-modern text-3xl font-bold leading-tight sm:text-4xl">{featured.title}</h3>
              <p className="mt-3 max-w-xl font-modern-body text-white/80">{featured.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.points.map((p) => (
                  <li key={p} className="rounded-full bg-white/15 px-3.5 py-1.5 font-modern-body text-sm backdrop-blur">
                    {p}
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>

          {rest.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={s.id} delay={(i + 1) * 0.06}>
                <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="h-full">
                  <Link
                    href={s.href}
                    aria-label={`${copy.hero.discover}: ${s.title}`}
                    className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-8 transition-colors duration-500 hover:border-transparent"
                  >
                    <span
                      className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-gradient-to-br from-brand-navy to-brand-blue transition-transform duration-500 ease-out group-hover:scale-y-100"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-blue/25">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-modern text-sm font-semibold text-slate-400 transition group-hover:text-white/60">
                        0{i + 2}
                      </span>
                    </div>
                    <h3 className="relative mt-8 font-modern text-xl font-bold leading-snug text-brand-navy-900 transition group-hover:text-white">
                      {s.title}
                    </h3>
                    <p className="relative mt-3 flex-1 font-modern-body leading-relaxed text-muted transition group-hover:text-white/80">
                      {s.description}
                    </p>
                    <span className="relative mt-6 inline-flex items-center gap-2 font-modern-body text-[15px] font-semibold text-brand-blue transition group-hover:text-white">
                      {copy.hero.discover}
                      <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" aria-hidden="true" />
                    </span>
                  </Link>
                </motion.div>
              </Reveal>
            );
          })}

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] bg-brand-navy p-8 text-white sm:flex-row sm:items-center sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[36px] border-white/5" aria-hidden="true" />
              <div className="relative">
                <p className="font-modern text-3xl font-bold">{copy.needHelp}</p>
                <a href={`tel:${primaryPhone.tel}`} className="mt-3 inline-flex items-center gap-2 font-modern text-xl font-semibold text-brand-cyan hover:text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" /> {primaryPhone.label}
                </a>
                <p className="mt-2 font-modern-body text-white/70">{company.hours}</p>
              </div>
              <Link
                href="#contact"
                className="group relative inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white py-2 pl-6 pr-2 font-modern-body font-semibold text-brand-navy sm:self-center"
              >
                {copy.contact.button}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-red-600 text-white transition group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
