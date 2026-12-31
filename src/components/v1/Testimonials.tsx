import { Quote } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy, testimonials } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

/**
 * Renders approved client testimonials from data/site.ts. None are published
 * yet, so the section shows the company's own stated motto and values instead
 * of invented reviews.
 */
export function Testimonials() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section aria-labelledby="testimonials-heading" className="relative overflow-hidden bg-brand-blue-50/60 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          id="testimonials-heading"
          
          title={hasTestimonials ? "Client Testimonials" : copy.values.title}
        />

        {hasTestimonials ? (
          <ul className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 0.08} className="rounded-xl bg-white p-8 shadow-lg">
                <Quote className="h-9 w-9 text-brand-red" aria-hidden="true" />
                <blockquote className="mt-4 leading-relaxed text-ink">{t.quote}</blockquote>
                <p className="mt-6 font-display font-bold text-brand-navy">{t.name}</p>
                <p className="text-sm text-muted">
                  {t.role}, {t.company}
                </p>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto mt-14 max-w-4xl rounded-2xl bg-white p-8 text-center shadow-[0_30px_60px_-30px_rgba(0,44,73,0.35)] sm:p-14">
            <Quote className="mx-auto h-12 w-12 text-brand-red" aria-hidden="true" />
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-brand-red-600">{copy.values.motto}</p>
            <figure>
              <blockquote className="mt-3 font-display text-2xl font-bold leading-snug text-brand-navy sm:text-3xl">
                “{company.motto}”
              </blockquote>
              <figcaption className="mt-5 text-muted">
                <span className="font-semibold text-brand-navy">{copy.values.mission}:</span> {company.mission}
              </figcaption>
            </figure>
            <p className="mt-10 text-sm font-bold uppercase tracking-[0.16em] text-brand-red-600">{copy.values.vision}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-3" aria-label={copy.values.vision}>
              {company.values.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-brand-blue/20 bg-brand-blue-50 px-5 py-2 text-sm font-semibold text-brand-navy"
                >
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
