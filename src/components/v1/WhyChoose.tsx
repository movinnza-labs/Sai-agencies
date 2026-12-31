import { Check } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { copy } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const points = [copy.connecting, copy.serveDifferently];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="relative overflow-hidden bg-brand-navy py-24 sm:py-28">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand-blue/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="why-heading"
            align="left"
            theme="dark"
            title={copy.excellence.title}
            intro={copy.excellence.text}
          />
          <ul className="mt-10 space-y-5">
            {points.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 0.07}
                className="flex gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-5 transition hover:border-brand-cyan/40 hover:bg-white/[0.07]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red-600 text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal from="right" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src="/images/workforce-technicians.webp"
              alt="Technical workforce in safety helmets working at an industrial site"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-xl bg-white p-6 shadow-2xl sm:left-auto sm:w-80">
            <p className="font-display text-lg font-bold text-brand-navy">{copy.workforce.join(" · ")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
