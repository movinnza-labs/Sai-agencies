import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { copy } from "@/data/site";

const strengths = [copy.connecting, copy.serveDifferently];
import { Heading } from "./Heading";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading
            id="why-heading"
            title={copy.excellence.title}
            intro={copy.excellence.text}
          />
          <Reveal delay={0.1} className="relative mt-10 aspect-[16/11] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/site-supervisor.webp"
              alt="Site supervisor in a hard hat and safety vest holding a checklist"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <Link
              href="#contact"
              className="group absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 font-modern-body text-sm font-semibold text-brand-navy shadow-xl"
            >
              {copy.contact.button}
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-red-600 text-white transition group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>

        <ol className="space-y-4">
          {strengths.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={0.05}
              className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-8 transition hover:border-brand-blue/30 hover:shadow-[0_25px_50px_-25px_rgba(0,44,73,0.35)] sm:p-10"
            >
              <span
                className="pointer-events-none absolute -right-2 -top-6 font-modern text-[7rem] font-bold leading-none text-brand-blue/[0.06] transition group-hover:text-brand-cyan/15"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <span className="font-modern text-sm font-bold text-brand-red-600">0{i + 1}</span>
              <h3 className="mt-3 font-modern text-2xl font-bold text-brand-navy-900">{s.title}</h3>
              <p className="mt-3 max-w-md font-modern-body text-lg leading-relaxed text-muted">{s.text}</p>
              <span
                className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-brand-blue to-brand-cyan transition-all duration-500 group-hover:w-full"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
