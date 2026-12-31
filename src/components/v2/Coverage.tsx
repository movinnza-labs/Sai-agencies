import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { MaharashtraMap } from "@/components/shared/MaharashtraMap";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy } from "@/data/site";
import { Heading } from "./Heading";

export function Coverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-heading" className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-navy-950 px-6 py-20 sm:px-12 lg:py-24">
        <div className="bg-grid-brand absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" aria-hidden="true" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Heading
              id="coverage-heading"
              theme="dark"
              eyebrow={copy.coverage.eyebrow}
              title={copy.serveDifferently.title}
              intro={copy.serveDifferently.text}
            />
            <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <MapPin className="h-6 w-6 text-brand-cyan" aria-hidden="true" />
                <p className="mt-3 font-modern text-lg font-semibold text-white">{company.officeName}</p>
                <address className="mt-1 font-modern-body text-sm not-italic leading-relaxed text-white/65">
                  {company.address.line1}, {company.address.line2}, {company.address.city} – {company.address.postalCode}
                </address>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <Clock className="h-6 w-6 text-brand-cyan" aria-hidden="true" />
                <p className="mt-3 font-modern text-lg font-semibold text-white">{copy.needHelp}</p>
                <a href={`tel:${company.phones[0].tel}`} className="mt-1 block font-modern-body text-sm text-white/80 hover:text-white">{company.phones[0].label}</a>
                <p className="mt-1 font-modern-body text-sm text-white/65">{company.hours}</p>
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-1.5 font-modern-body text-sm font-semibold text-brand-cyan"
                >
                  Get directions
                  <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal from="right" className="relative">
            <MaharashtraMap theme="dark" className="h-auto w-full drop-shadow-[0_0_40px_rgba(0,174,239,0.25)]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
