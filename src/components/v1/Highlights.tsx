import { Award, Building2, GraduationCap, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { copy, primaryPhone, YEARS_OF_EXPERIENCE } from "@/data/site";

const items = [
  { icon: Award, value: `${YEARS_OF_EXPERIENCE}+`, label: copy.yearsLabel },
  { icon: Building2, value: copy.focus[0].title, label: copy.focus[0].text },
  { icon: GraduationCap, value: copy.focus[1].title, label: copy.focus[1].text },
  { icon: Phone, value: copy.needHelp, label: primaryPhone.label, href: `tel:${primaryPhone.tel}` },
];

export function Highlights() {
  return (
    <section aria-label="Company highlights" className="relative z-10 -mt-24 px-5 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgba(0,44,73,0.3)]">
        <ul className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {items.map((it, i) => (
            <li key={it.value} className="group relative">
              <Reveal delay={i * 0.08} className="flex items-start gap-4 p-7">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-brand-blue-50 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                  <it.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold leading-snug text-brand-navy">{it.value}</p>
                  {it.href ? (
                    <a href={it.href} className="mt-1 block text-[15px] font-semibold text-brand-blue hover:text-brand-red-600">
                      {it.label}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm leading-relaxed text-muted">{it.label}</p>
                  )}
                </div>
              </Reveal>
              <span
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
