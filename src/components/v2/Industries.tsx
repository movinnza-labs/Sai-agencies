import Image from "next/image";
import { serviceLineIcons } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { copy, serviceLines } from "@/data/site";
import { Heading } from "./Heading";

/** Words used on the existing site, shown as a moving ribbon. */
const ribbon = [...copy.hero.tags, ...copy.workforce];

export function Industries() {
  return (
    <section id="service-lines" aria-labelledby="industries-heading" className="overflow-hidden bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Heading
          id="industries-heading"
          eyebrow={copy.serviceLines.eyebrow}
          title={copy.serviceLines.title}
          intro={copy.serviceLines.text}
        />
      </div>

      <div className="relative mt-12 flex overflow-hidden border-y border-slate-200 bg-white py-5" aria-hidden="true">
        <div className="flex shrink-0 animate-marquee gap-10 whitespace-nowrap pr-10">
          {[...ribbon, ...ribbon, ...ribbon].map((s, i) => (
            <span key={i} className="flex items-center gap-10 font-modern text-xl font-semibold text-brand-navy/80">
              {s}
              <span className="h-2 w-2 rounded-full bg-brand-red" />
            </span>
          ))}
        </div>
      </div>

      <ul className="mx-auto mt-12 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {serviceLines.map((ind, i) => {
          const Icon = serviceLineIcons[ind.icon];
          const withImage = Boolean(ind.image);
          return (
            <Reveal
              as="li"
              key={ind.title}
              delay={(i % 3) * 0.08}
              className={`group relative isolate flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-8 transition duration-500 hover:-translate-y-1 ${
                withImage ? "text-white" : "border border-slate-200 bg-white"
              }`}
            >
              {withImage && (
                <>
                  <Image
                    src={ind.image!}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, 50vw"
                    className="-z-10 object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy-950/95 via-brand-navy-950/60 to-brand-navy-950/20" aria-hidden="true" />
                </>
              )}
              <span
                className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-500 group-hover:rotate-6 ${
                  withImage
                    ? "bg-white/15 text-white backdrop-blur"
                    : "bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-blue/20"
                }`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className={`font-modern text-2xl font-bold ${withImage ? "text-white" : "text-brand-navy-900"}`}>{ind.title}</h3>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
