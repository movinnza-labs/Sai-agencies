"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { serviceIcons } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { copy, services } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-surface py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          id="services-heading"
          eyebrow={copy.services.eyebrow}
          title={copy.services.title}
          intro={copy.services.text}
        />

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={s.id} delay={(i % 3) * 0.08} className="h-full">
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_-15px_rgba(0,44,73,0.25)] transition-shadow hover:shadow-[0_25px_50px_-20px_rgba(0,44,73,0.4)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/50 to-transparent" aria-hidden="true" />
                  </div>
                  <div className="relative flex flex-1 flex-col px-7 pb-7 pt-10">
                    <span className="absolute -top-8 left-7 grid h-16 w-16 place-items-center rounded-lg bg-brand-blue text-white shadow-lg ring-4 ring-white transition-colors duration-300 group-hover:bg-brand-red-600">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-brand-navy">{s.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted">{s.description}</p>
                    <Link
                      href={s.href}
                      className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-brand-blue transition hover:text-brand-red-600"
                      aria-label={`${copy.hero.discover}: ${s.title}`}
                    >
                      {copy.hero.discover}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
}
