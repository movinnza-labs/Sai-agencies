import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { organizationSchema } from "@/data/schemas";
import { company, primaryPhone } from "@/data/site";

type Crumb = { label: string; href: string };

type Props = {
  title: string;
  intro?: string;
  /** Pages between Home and this one. */
  parents?: Crumb[];
  /** Name of this page in the breadcrumb. */
  crumb: Crumb;
  image?: { src: string; alt: string };
  action?: { label: string; href: string };
  /** Pages in the same menu group, shown as tabs along the bottom. */
  siblings?: Crumb[];
  tags?: readonly string[];
  /** Smaller heading and text for longer copy. */
  long?: boolean;
  /** Replaces the default structured data (business details and breadcrumb). */
  schemas?: object[];
  children?: React.ReactNode;
};

const fallback = { src: "/images/workforce-technicians.webp", alt: "Workers in hard hats installing industrial equipment" };

/** Shared top section of every inner page: a navy photo panel in the Version 2 style. */
export function PageHero({ title, intro, parents = [], crumb, image = fallback, action, siblings, tags, long, schemas, children }: Props) {
  const crumbs = [{ label: "Home", href: "/" }, ...parents, crumb];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${company.siteUrl}${c.href}`,
    })),
  };

  return (
    <section id="top" aria-labelledby="page-heading" className="px-3 pt-24 sm:px-5 sm:pt-28">
      <JsonLd data={schemas ?? [organizationSchema, breadcrumbs]} />
      <div className="relative isolate mx-auto flex max-w-7xl flex-col overflow-hidden rounded-[2rem] bg-brand-navy-950 text-white lg:min-h-[540px]">
        <div className="absolute inset-0 -z-20 lg:left-[36%]">
          <Image src={image.src} alt={image.alt} fill priority quality={85} sizes="(min-width: 1024px) 820px, 100vw" className="object-cover" />
        </div>
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy-950 via-brand-navy-950/90 to-brand-navy-950/70 lg:bg-gradient-to-r lg:from-[38%] lg:via-brand-navy-950/60 lg:via-[62%] lg:to-brand-navy-950/10"
          aria-hidden="true"
        />
        <div className="absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand-blue/50 blur-3xl" aria-hidden="true" />
        <div
          className="bg-grid-brand absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_right,black,transparent_55%)]"
          aria-hidden="true"
        />
        <div className="absolute -bottom-28 -right-20 -z-10 h-72 w-72 rounded-full border-[44px] border-brand-cyan/25" aria-hidden="true" />

        <div className="flex flex-1 flex-col justify-center px-6 py-14 sm:px-12 lg:py-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-modern-body text-sm font-medium text-white/75">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-4 w-4 text-white/40" aria-hidden="true" />}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.href} className="transition hover:text-brand-cyan">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-brand-cyan">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1
            id="page-heading"
            className={`mt-6 max-w-2xl text-balance font-modern font-bold leading-[1.08] tracking-[-0.03em] ${long ? "text-[2rem] sm:text-4xl xl:text-5xl" : "text-4xl sm:text-5xl xl:text-6xl"}`}
          >
            {title}
          </h1>
          <span className="mt-7 h-1.5 w-20 rounded-full bg-gradient-to-r from-brand-red to-brand-cyan" aria-hidden="true" />
          {intro && <p className={`mt-6 max-w-xl font-modern-body text-lg leading-relaxed text-white/85 ${long ? "" : "sm:text-xl"}`}>{intro}</p>}
          {tags && (
            <ul className="mt-7 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t} className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-modern-body text-sm font-medium backdrop-blur">
                  {t}
                </li>
              ))}
            </ul>
          )}
          {children}
          {action && (
            <Reveal className="mt-9 flex flex-col gap-4 sm:flex-row sm:whitespace-nowrap sm:flex-wrap sm:items-center">
              <Link
                href={action.href}
                className="group inline-flex items-center justify-between gap-3 rounded-full bg-gradient-to-r from-brand-red-600 to-brand-red-600 py-2 pl-7 pr-2 font-modern-body text-base font-semibold shadow-xl shadow-black/30 transition hover:to-brand-red"
              >
                {action.label}
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-brand-red-600 transition group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
              <a
                href={`tel:${primaryPhone.tel}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-4 font-modern-body text-base font-semibold backdrop-blur transition hover:bg-white hover:text-brand-navy"
              >
                <Phone className="h-5 w-5" aria-hidden="true" /> {primaryPhone.label}
              </a>
            </Reveal>
          )}
        </div>

        {siblings && (
          <nav aria-label={parents[0]?.label ?? crumb.label} className="border-t border-white/10 bg-brand-navy-950/70 backdrop-blur-md">
            <ul className="flex gap-2 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:px-10 lg:flex-wrap">
              {siblings.map((s) => (
                <li key={s.href} className="shrink-0">
                  <Link
                    href={s.href}
                    aria-current={s.href === crumb.href ? "page" : undefined}
                    className="block whitespace-nowrap rounded-full px-5 py-2.5 font-modern-body text-[15px] font-semibold text-white/80 transition hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-brand-navy"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
