import Image from "next/image";
import { serviceLineIcons } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { copy, serviceLines } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

/** The service list published on the existing Services page. */
export function Industries() {
  return (
    <section id="service-lines" aria-labelledby="service-lines-heading" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          id="service-lines-heading"
          eyebrow={copy.serviceLines.eyebrow}
          title={copy.serviceLines.title}
          intro={copy.serviceLines.text}
        />
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceLines.map((ind, i) => {
            const Icon = serviceLineIcons[ind.icon];
            return (
              <Reveal as="li" key={ind.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="group relative flex h-full items-center gap-5 overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-2xl">
                  {ind.image ? (
                    <>
                      <Image
                        src={ind.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 400px, 50vw"
                        className="object-cover opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div
                        className="absolute inset-0 bg-brand-navy-950/75 opacity-0 transition duration-500 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-brand-navy to-brand-blue opacity-0 transition duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-brand-red-50 text-brand-red-600 transition group-hover:bg-white/15 group-hover:text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="relative font-display text-lg font-bold text-brand-navy transition group-hover:text-white">
                    {ind.title}
                  </h3>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
