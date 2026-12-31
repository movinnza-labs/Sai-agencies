import { processIcons } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { copy, processSteps } from "@/data/site";
import { Heading } from "../Heading";

/** The six recruitment stages as a card grid (the homepage uses a timeline). */
export function ProcessGrid() {
  return (
    <section id="recruitment-process" aria-labelledby="process-heading" className="relative overflow-hidden py-20 sm:py-28">
      <div className="bg-grid-brand absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <Heading id="process-heading" title={copy.process.title} intro={copy.process.text} className="mx-auto text-center" />
        <ol className="mt-16 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => {
            const Icon = processIcons[s.icon];
            return (
              <Reveal
                as="li"
                key={s.text}
                delay={(i % 3) * 0.08}
                className="group relative rounded-[1.75rem] border border-slate-200 bg-white p-8 pt-14 transition hover:border-brand-cyan hover:shadow-[0_35px_60px_-25px_rgba(0,44,73,0.4)]"
              >
                <span className="absolute -top-8 left-8 grid h-16 w-16 place-items-center rounded-2xl bg-brand-navy text-white shadow-xl shadow-brand-navy/30 transition duration-500 group-hover:bg-brand-red-600">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="absolute right-8 top-5 font-modern text-5xl font-bold leading-none text-brand-blue/10" aria-hidden="true">
                  0{i + 1}
                </p>
                <p className="font-modern text-lg font-semibold leading-relaxed text-brand-navy-900">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
