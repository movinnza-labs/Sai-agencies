import { ArrowRight, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { copy, YEARS_OF_EXPERIENCE } from "@/data/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-2">
        <Reveal from="left" className="relative pb-10 pr-6 sm:pr-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/office-team.webp"
              alt="HR professionals in a staffing planning meeting"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-1/2 overflow-hidden rounded-xl border-[6px] border-white shadow-xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/site-supervisor.webp"
                alt="Site supervisor with a checklist"
                fill
                sizes="280px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -left-3 top-8 rounded-lg bg-brand-navy px-5 py-4 text-white shadow-xl sm:-left-6">
            <p className="font-display text-4xl font-extrabold leading-none">{YEARS_OF_EXPERIENCE}+</p>
            <p className="mt-1 text-sm text-white/80">{copy.yearsLabel}</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-brand-red-600">
              <span className="h-0.5 w-6 bg-brand-red" aria-hidden="true" />
              {copy.whoWeAre.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-[2.6rem]"
            >
              {copy.whoWeAre.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{copy.whoWeAre.text}</p>
            <p className="mt-4 leading-relaxed text-muted">{copy.whoWeAre.more}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="mt-8 flex gap-4 rounded-xl border-l-4 border-brand-red bg-brand-blue-50/60 p-6">
              <Quote className="h-8 w-8 shrink-0 text-brand-red" aria-hidden="true" />
              <blockquote className="font-display text-xl font-bold leading-snug text-brand-navy">
                {copy.whoWeAre.pullQuote}
              </blockquote>
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/about-us/"
              className="group mt-9 inline-flex items-center gap-2 rounded-md bg-brand-navy px-7 py-3.5 font-semibold text-white transition hover:bg-brand-blue"
            >
              {copy.hero.discover}
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
