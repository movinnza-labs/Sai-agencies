import { Quote } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy, testimonials } from "@/data/site";
import { Heading } from "./Heading";

/**
 * Approved client testimonials render from data/site.ts. Until real reviews
 * are supplied, the section presents the company's published motto, mission
 * and values (no invented customer quotes).
 */
export function Testimonials() {
  if (testimonials.length > 0) {
    return (
      <section aria-labelledby="testimonials-heading" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Heading id="testimonials-heading" title="Client Testimonials" />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 0.08} className="rounded-[1.75rem] border border-slate-200 bg-white p-8">
                <Quote className="h-8 w-8 text-brand-cyan" aria-hidden="true" />
                <blockquote className="mt-4 font-modern-body text-lg leading-relaxed text-ink">{t.quote}</blockquote>
                <p className="mt-6 font-modern font-semibold text-brand-navy">{t.name}</p>
                <p className="font-modern-body text-sm text-muted">
                  {t.role}, {t.company}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="testimonials-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-6">
        <Reveal>
          <p className="inline-flex rounded-full bg-brand-red-50 px-3.5 py-1.5 font-modern-body text-xs font-bold uppercase tracking-[0.18em] text-brand-red-600">
            {copy.values.title}
          </p>
          <h2 id="testimonials-heading" className="mt-6 font-modern-body text-sm font-bold uppercase tracking-[0.18em] text-muted">
            {copy.values.motto}
          </h2>
          <figure className="mt-4">
            <blockquote className="font-modern text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-brand-navy-900 sm:text-5xl">
              &ldquo;Our motto is to create an ecosystem which is a{" "}
              <span className="bg-gradient-to-r from-brand-red-600 to-brand-red bg-clip-text text-transparent">win-win</span> for
              recruiters and candidates.&rdquo;
            </blockquote>
            <figcaption className="mx-auto mt-6 max-w-xl font-modern-body text-lg text-muted">
              <span className="font-semibold text-brand-navy">{copy.values.mission}:</span> {company.mission}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-12 font-modern-body text-sm font-bold uppercase tracking-[0.18em] text-muted">{copy.values.vision}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3" aria-label={copy.values.vision}>
            {company.values.map((v, i) => (
              <li
                key={v}
                className={`rounded-full px-6 py-3 font-modern text-base font-semibold transition hover:-translate-y-0.5 ${
                  i % 2 === 0
                    ? "bg-brand-navy text-white"
                    : "border-2 border-brand-blue/20 bg-white text-brand-navy"
                }`}
              >
                {v}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
