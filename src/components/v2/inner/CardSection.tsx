import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { copy } from "@/data/site";
import { Heading } from "../Heading";

type Card = { title: string; text?: string; href?: string; linkLabel?: string; icon?: LucideIcon; image?: string };

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  cards: readonly Card[];
  columns?: 2 | 3 | 4;
  /** light: white page, tinted: pale section, dark: navy rounded panel. */
  tone?: "light" | "tinted" | "dark";
  /** Join the cards with a line, for step-by-step content. */
  steps?: boolean;
};

const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

/** Icon or photo cards. Cards with an href are links. */
export function CardSection({ id, eyebrow, title, intro, cards, columns = 3, tone = "light", steps }: Props) {
  const dark = tone === "dark";
  const body = (
    <>
      <Heading id={`${id}-heading`} eyebrow={eyebrow} title={title} intro={intro} theme={dark ? "dark" : "light"} />
      <div className="relative mt-12">
        {steps && (
          <span className="absolute left-0 right-0 top-16 hidden h-0.5 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-red lg:block" aria-hidden="true" />
        )}
        <ul className={`relative grid gap-5 ${cols[columns]}`}>
          {cards.map((c, i) => {
            const Icon = c.icon;
            const light = dark || !!c.image;
            const surface = c.image
              ? "min-h-[380px] justify-end text-white"
              : dark
                ? "border border-white/10 bg-white/[0.06] hover:bg-white/10"
                : "border border-slate-200 bg-white hover:border-transparent hover:shadow-[0_35px_60px_-25px_rgba(0,44,73,0.4)]";
            return (
              <Reveal
                as="li"
                key={c.title}
                delay={(i % columns) * 0.08}
                className={`group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-8 transition duration-300 ${surface}`}
              >
                {c.image && (
                  <>
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 600px, 95vw"
                      className="-z-20 object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy-950 via-brand-navy-950/80 to-brand-navy-950/20" aria-hidden="true" />
                  </>
                )}
                <div className={`flex items-center justify-between ${c.image ? "mb-auto pb-16" : "mb-7"}`}>
                  {Icon && (
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-blue/30 transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                  )}
                  <span
                    className={`font-modern text-5xl font-bold leading-none ${light ? "text-white/20" : "text-brand-blue/10"}`}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 className={`font-modern text-2xl font-bold leading-snug ${light ? "text-white" : "text-brand-navy-900"}`}>
                  {c.href ? (
                    <Link href={c.href} className="after:absolute after:inset-0">
                      {c.title}
                    </Link>
                  ) : (
                    c.title
                  )}
                </h3>
                {c.text && (
                  <p className={`mt-3 font-modern-body text-[17px] leading-relaxed ${c.image ? "" : "flex-1"} ${light ? "text-white/80" : "text-muted"}`}>
                    {c.text}
                  </p>
                )}
                {c.href && (
                  <span
                    className={`mt-6 inline-flex items-center gap-3 font-modern-body text-[15px] font-semibold ${light ? "text-white" : "text-brand-blue"}`}
                    aria-hidden="true"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-red-600 text-white transition group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                    {c.linkLabel ?? copy.hero.discover}
                  </span>
                )}
                <span
                  className="absolute bottom-0 left-0 h-1.5 w-0 bg-gradient-to-r from-brand-red via-brand-blue to-brand-cyan transition-all duration-500 group-hover:w-full"
                  aria-hidden="true"
                />
              </Reveal>
            );
          })}
        </ul>
      </div>
    </>
  );

  if (dark) {
    return (
      <section id={id} aria-labelledby={`${id}-heading`} className="px-3 sm:px-5">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-navy-950 px-5 py-16 sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-cyan/20 blur-3xl" aria-hidden="true" />
          <div className="relative">{body}</div>
        </div>
      </section>
    );
  }
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-20 sm:py-28 ${tone === "tinted" ? "bg-surface" : ""}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">{body}</div>
    </section>
  );
}
