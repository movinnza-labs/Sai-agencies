import { Check } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { copy, YEARS_OF_EXPERIENCE } from "@/data/site";
import { Heading } from "../Heading";

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  paragraphs: readonly string[];
  points?: readonly string[];
  image: { src: string; alt: string };
  /** Small overlapping photo. */
  inset?: { src: string; alt: string };
  quote?: string;
  /** Show the years-of-experience badge on the photo. */
  years?: boolean;
  /** Image on the left. */
  flip?: boolean;
  tinted?: boolean;
  children?: React.ReactNode;
};

/** Text beside a layered photo composition, echoing the homepage hero. */
export function SplitSection({ id, eyebrow, title, paragraphs, points, image, inset, quote, years, flip, tinted, children }: Props) {
  const [lead, ...rest] = paragraphs;
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`overflow-x-clip py-20 sm:py-28 ${tinted ? "bg-surface" : ""}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <Heading id={`${id}-heading`} eyebrow={eyebrow} title={title} />
          <Reveal delay={0.1} className="mt-8 space-y-5 font-modern-body text-[17px] leading-relaxed text-muted">
            <p className="border-l-4 border-brand-cyan pl-5 text-lg font-medium text-ink">{lead}</p>
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          {points && (
            <Reveal as="div" delay={0.15}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-modern font-semibold text-brand-navy shadow-sm transition hover:-translate-y-0.5 hover:border-brand-cyan"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {children}
        </div>

        <Reveal from={flip ? "left" : "right"} className={`relative lg:col-span-5 ${quote || inset ? "pb-16" : "pb-4"} ${flip ? "pl-4" : "pr-4"}`}>
          <div className="relative">
            <div
              className={`absolute top-4 h-full w-full rounded-[2rem] bg-gradient-to-br from-brand-blue to-brand-cyan ${flip ? "-left-4" : "-right-4"}`}
              aria-hidden="true"
            />
            <div className="group relative aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-[2rem]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 480px, 95vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/50 via-transparent" aria-hidden="true" />
            </div>
          </div>
          {years && (
            <div className="absolute left-5 top-5 rounded-2xl bg-white p-4 shadow-xl">
              <p className="font-modern text-4xl font-bold text-brand-red-600">{YEARS_OF_EXPERIENCE}+</p>
              <p className="font-modern-body text-sm font-semibold text-brand-navy">{copy.yearsLabel}</p>
            </div>
          )}
          {quote && (
            <p className="absolute bottom-0 left-5 right-9 rounded-3xl bg-brand-red-600 p-6 font-modern text-xl font-semibold leading-snug text-white shadow-2xl sm:right-auto sm:max-w-xs">
              &ldquo;{quote}&rdquo;
            </p>
          )}
          {inset && (
            <div className={`absolute bottom-0 aspect-square w-[46%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl ${flip ? "right-0 lg:-right-6" : "left-0 lg:-left-8"}`}>
              <Image src={inset.src} alt={inset.alt} fill sizes="230px" className="object-cover" />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
