import { ArrowRight, BadgeCheck, ChevronDown, Factory, Quote, Users } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import type { Block, Section } from "@/data/client-pages";
import { Heading } from "../Heading";
import { Blocks, Facts, Rich } from "./Rich";

type Photo = { src: string; alt: string };
type Props = { id: string; section: Section; photos: Photo[]; first?: boolean };

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const pad = "py-16 sm:py-24";
const groupIcons = [Users, Factory, BadgeCheck];
const card = "rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:shadow-[0_35px_60px_-25px_rgba(0,44,73,0.4)] sm:p-8";
const ofType = <T extends Block["type"]>(blocks: Block[], type: T) => blocks.filter((b) => b.type === type) as Extract<Block, { type: T }>[];

function Photo({ photo, flip }: { photo: Photo; flip?: boolean }) {
  return (
    <div className="relative">
      <div
        className={`absolute top-4 h-full w-full rounded-[2rem] bg-gradient-to-br from-brand-blue to-brand-cyan ${flip ? "-left-4" : "-right-4"}`}
        aria-hidden="true"
      />
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] lg:aspect-[5/6] lg:max-h-[540px]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 480px, 92vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
    </div>
  );
}

function Faq({ id, section }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`bg-surface ${pad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Heading id={`${id}-heading`} title={section.title} className="[&_h2]:sm:text-[2.6rem]" />
        </div>
        <div className="space-y-4 lg:col-span-7">
          {section.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <details open={i === 0} className="group rounded-3xl border border-slate-200 bg-white shadow-sm open:shadow-lg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-modern text-lg font-semibold leading-snug text-brand-navy-900 sm:text-xl">{g.title}</h3>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-navy text-white transition group-open:rotate-180 group-open:bg-brand-red-600">
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </span>
                </summary>
                <div className="px-6 pb-6">
                  <Blocks blocks={g.blocks} />
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Compare({ id, section }: Props) {
  const at = section.blocks.findIndex((b) => b.type === "table");
  const [head, ...rows] = (section.blocks[at] as Extract<Block, { type: "table" }>).rows;
  const before = section.blocks.slice(0, at);
  const after = section.blocks.slice(at + 1);
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={pad}>
      <div className={wrap}>
        <Heading id={`${id}-heading`} title={section.title} />
        {before.length > 0 && (
          <Reveal className="mt-6 max-w-3xl">
            <Blocks blocks={before} />
          </Reveal>
        )}
        <Reveal className="mt-10">
          <div
            tabIndex={0}
            role="region"
            aria-labelledby={`${id}-heading`}
            className="overflow-x-auto rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_30px_70px_-35px_rgba(0,44,73,0.45)]"
          >
            <table className={`w-full text-left font-modern-body ${head.length > 3 ? "min-w-[760px]" : "min-w-[560px]"}`}>
              <thead>
                <tr className="bg-brand-navy-950 text-white">
                  {head.map((h, i) => (
                    <th key={h} scope="col" className={`px-5 py-5 align-bottom font-modern text-base font-semibold sm:px-7 sm:text-lg ${i === 1 ? "bg-brand-blue" : ""}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]} className="border-t border-slate-200">
                    {r.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-5 py-4 font-semibold text-brand-navy-900 sm:px-7">
                          {c}
                        </th>
                      ) : (
                        <td key={i} className={`px-5 py-4 sm:px-7 ${i === 1 ? "bg-brand-blue-50 font-semibold text-brand-navy" : "text-muted"}`}>
                          <Rich text={c} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        {after.length > 0 && (
          <Reveal className="mt-8 max-w-4xl">
            <Blocks blocks={after} />
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Three short topics: cards on a navy panel. */
function GroupCards({ id, section }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="px-3 py-6 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-navy-950 px-5 py-16 sm:px-12 sm:py-20">
        <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-cyan/20 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <Heading id={`${id}-heading`} title={section.title} theme="dark" />
          {section.blocks.length > 0 && (
            <div className="mt-6 max-w-3xl">
              <Blocks blocks={section.blocks} dark />
            </div>
          )}
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {section.groups.map((g, i) => {
              const Icon = groupIcons[i % groupIcons.length];
              return (
                <Reveal
                  as="li"
                  key={g.title}
                  delay={i * 0.08}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-7 transition duration-300 hover:bg-white/10 sm:p-8"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mb-4 mt-7 font-modern text-2xl font-bold leading-snug text-white">{g.title}</h3>
                  <Blocks blocks={g.blocks} dark />
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Longer topics: alternating photo and text rows. */
function GroupRows({ id, section, photos }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`overflow-x-clip bg-surface ${pad}`}>
      <div className={wrap}>
        <Heading id={`${id}-heading`} title={section.title} />
        {section.blocks.length > 0 && (
          <Reveal className="mt-6 max-w-3xl">
            <Blocks blocks={section.blocks} />
          </Reveal>
        )}
        <div className="mt-14 space-y-20 sm:space-y-28">
          {section.groups.map((g, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={g.title} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <h3 className="mb-6 font-modern text-2xl font-bold leading-tight text-brand-navy-900 sm:text-4xl">{g.title}</h3>
                  <Blocks blocks={g.blocks} />
                </Reveal>
                <Reveal from={flip ? "left" : "right"} className={`lg:col-span-5 ${flip ? "pl-4" : "pr-4"}`}>
                  <Photo photo={photos[i % photos.length]} flip={flip} />
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Paragraphs or list items as cards, for short separate points. */
function PointCards({ id, section, items, kind }: Props & { items: string[]; kind: "ul" | "ol" | "p" | "quote" }) {
  const rest = section.blocks.filter((b) => (kind === "ul" || kind === "ol" ? b.type !== kind : b.type !== "p"));
  const List = kind === "ol" ? "ol" : "ul";
  const cols = items.length % 3 === 0 ? "md:grid-cols-3" : items.length === 5 ? "md:grid-cols-2 lg:grid-cols-6" : "md:grid-cols-2";
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`bg-surface ${pad}`}>
      <div className={wrap}>
        <Heading id={`${id}-heading`} title={section.title} />
        <List className={`mt-12 grid gap-5 ${cols}`}>
          {items.map((t, i) => (
            <Reveal
              as="li"
              key={t}
              delay={(i % 3) * 0.08}
              className={`${card} ${items.length === 5 ? (i < 3 ? "lg:col-span-2" : "lg:col-span-3") : ""}`}
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan font-modern text-lg font-bold text-white" aria-hidden="true">
                {kind === "quote" ? <Quote className="h-5 w-5" /> : kind === "ol" ? i + 1 : <ArrowRight className="h-5 w-5" />}
              </span>
              <p className="font-modern-body text-[17px] leading-relaxed text-ink">
                <Rich text={t} />
              </p>
            </Reveal>
          ))}
        </List>
        {rest.length > 0 && (
          <Reveal className="mt-10">
            <Blocks blocks={rest} />
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Text with company facts beside it. */
function WithFacts({ id, section }: Props) {
  const facts = section.blocks.flatMap((b) => (b.type === "fact" || b.type === "ul" ? b.items : []));
  const text = section.blocks.filter((b) => b.type !== "fact" && b.type !== "ul");
  const split = section.blocks.findIndex((b) => b.type === "fact" || b.type === "ul");
  const after = section.blocks.slice(split + 1);
  const lead = text.filter((b) => !after.includes(b));
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={pad}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <Heading id={`${id}-heading`} title={section.title} className="[&_h2]:sm:text-[2.6rem]" />
          <Reveal className="mt-7">
            <Blocks blocks={lead} lead />
          </Reveal>
        </div>
        <Reveal from="right" className="space-y-6 rounded-[2rem] bg-gradient-to-br from-brand-blue-700 to-brand-navy-900 p-6 sm:p-9">
          <Facts items={facts} dark />
          {after.length > 0 && <Blocks blocks={after} dark />}
        </Reveal>
      </div>
    </section>
  );
}

/** One paragraph set large on a blue panel. */
function Statement({ id, section }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="px-3 py-10 sm:px-5 sm:py-16">
      <div className="relative mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-blue to-brand-navy px-6 py-14 text-white sm:px-12 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[50px] border-white/10" aria-hidden="true" />
        <div className="relative lg:col-span-5">
          <Heading id={`${id}-heading`} title={section.title} theme="dark" className="[&_h2]:sm:text-[2.6rem]" />
        </div>
        <Reveal className="relative lg:col-span-7">
          <p className="font-modern-body text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">
            <Rich text={ofType(section.blocks, "p")[0].text} />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Split({ id, section, photos, first }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`overflow-x-clip ${pad}`}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className={`lg:col-span-7 ${first ? "" : "lg:order-2"}`}>
          <Heading id={`${id}-heading`} title={section.title} />
          <Reveal className="mt-8">
            <Blocks blocks={section.blocks} lead />
          </Reveal>
        </div>
        <Reveal from={first ? "right" : "left"} className={`lg:col-span-5 ${first ? "pr-4" : "pl-4"}`}>
          <Photo photo={photos[0]} flip={!first} />
        </Reveal>
      </div>
    </section>
  );
}

/** Picks a layout from the shape of the client's text. */
export function ClientSection(props: Props) {
  const { section } = props;
  const { blocks, groups } = section;
  const paras = ofType(blocks, "p").map((b) => b.text);
  const list = blocks.find((b): b is { type: "ul" | "ol"; items: string[] } => b.type === "ul" || b.type === "ol");

  if (section.faq) return <Faq {...props} />;
  if (blocks.some((b) => b.type === "table")) return <Compare {...props} />;
  if (groups.length) return groups.every((g) => g.blocks.length === 1) ? <GroupCards {...props} /> : <GroupRows {...props} />;
  if (blocks.some((b) => b.type === "fact") || (list && blocks[0].type === "p")) return <WithFacts {...props} />;
  if (list) return <PointCards {...props} items={list.items} kind={list.type} />;
  if (paras.every((t) => /^\[[^\]]+\]$/.test(t))) return <PointCards {...props} items={paras} kind="quote" />;
  if (blocks.length === 1) return <Statement {...props} />;
  if (!props.first && blocks.length > 2) return <PointCards {...props} items={paras} kind="p" />;
  return <Split {...props} />;
}

