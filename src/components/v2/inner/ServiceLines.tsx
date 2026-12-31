import Image from "next/image";
import { serviceLineIcons } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { copy, serviceLines } from "@/data/site";
import { Heading } from "../Heading";

/** The nine service lines as a navy panel beside a photo. */
export function ServiceLines({ image }: { image: { src: string; alt: string } }) {
  return (
    <section id="service-lines" aria-labelledby="service-lines-heading" className="px-3 sm:px-5">
      <div className="relative isolate mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-brand-navy-950 lg:grid-cols-12">
        <div className="relative min-h-[300px] lg:col-span-5">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950 via-brand-navy-950/50 to-brand-navy-950/10 lg:via-brand-navy-950/60" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-end p-6 pt-32 sm:p-12">
            <Heading id="service-lines-heading" theme="dark" eyebrow={copy.serviceLines.eyebrow} title={copy.serviceLines.title} intro={copy.serviceLines.text} />
          </div>
        </div>
        <ul className="grid gap-3 p-5 sm:grid-cols-2 sm:p-10 lg:col-span-7">
          {serviceLines.map((s, i) => {
            const Icon = serviceLineIcons[s.icon];
            return (
              <Reveal
                as="li"
                key={s.title}
                delay={(i % 2) * 0.06}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:border-brand-cyan/60 hover:bg-white/10 sm:last:col-span-2"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white transition duration-500 group-hover:-rotate-6">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-modern text-lg font-semibold leading-snug text-white">{s.title}</h3>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
