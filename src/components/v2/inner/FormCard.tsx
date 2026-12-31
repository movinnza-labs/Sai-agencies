import { Clock, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { inner } from "@/data/pages";
import { company, copy } from "@/data/site";

/** Job-seeker form beside a navy panel with the three steps and contact details. */
export function FormCard({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby="form-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-30px_rgba(0,44,73,0.45)] lg:grid-cols-12">
          <aside
            aria-label={copy.coverage.eyebrow}
            className="relative isolate flex flex-col justify-between gap-12 overflow-hidden bg-gradient-to-br from-brand-blue-700 to-brand-navy-900 p-7 text-white sm:p-12 lg:col-span-4 lg:p-10"
          >
            <div className="absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full border-[44px] border-white/[0.07]" aria-hidden="true" />
            <ol className="relative space-y-8">
              <span className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-white/20" aria-hidden="true" />
              {inner.jobSteps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white font-modern font-bold text-brand-navy">{i + 1}</span>
                  <div>
                    <p className="font-modern text-xl font-semibold">{s.title}</p>
                    <p className="mt-1 font-modern-body leading-relaxed text-white/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="space-y-4 border-t border-white/15 pt-8 font-modern-body font-medium">
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex items-center gap-3 hover:underline">
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" /> {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:underline">
                  <Mail className="h-5 w-5 shrink-0" aria-hidden="true" /> {company.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0" aria-hidden="true" /> {company.hours}
              </li>
            </ul>
          </aside>
          <div className="p-7 sm:p-12 lg:col-span-8">
            <h2 id="form-heading" className="mb-8 font-modern text-3xl font-bold text-brand-navy-900 sm:text-4xl">
              {title}
            </h2>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
