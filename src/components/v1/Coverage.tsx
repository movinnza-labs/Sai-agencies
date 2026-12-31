import { Clock, MapPin, Navigation } from "lucide-react";
import { MaharashtraMap } from "@/components/shared/MaharashtraMap";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Coverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-heading" className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <Reveal from="left" className="order-2 lg:order-1">
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-brand-blue-50 p-6 sm:p-10">
            <MaharashtraMap className="h-auto w-full" />
            <div className="mt-4 flex flex-wrap gap-5 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-brand-red" aria-hidden="true" /> {company.officeName}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-brand-blue-50 ring-2 ring-brand-blue/50" aria-hidden="true" />
                {company.address.region}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="coverage-heading"
            align="left"
            eyebrow={copy.coverage.eyebrow}
            title={copy.serveDifferently.title}
            intro={copy.serveDifferently.text}
          />
          <Reveal delay={0.15}>
            <div className="mt-8 rounded-xl bg-brand-navy p-6 text-white">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-brand-cyan" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  <span className="block font-display text-lg font-bold">{company.officeName}</span>
                  {company.address.line1}, {company.address.line2}, {company.address.city} –{" "}
                  {company.address.postalCode}, {company.address.region}
                </address>
              </div>
              <div className="mt-4 flex items-center gap-4 text-white/80">
                <Clock className="h-5 w-5 shrink-0 text-brand-cyan" aria-hidden="true" /> {company.hours}
              </div>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-brand-navy transition hover:bg-brand-blue-50"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
