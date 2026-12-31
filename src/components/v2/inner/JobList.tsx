"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formStyles } from "@/components/shared/EnquiryForm";
import { dateText, salaryText, type Job } from "@/data/jobs";

const unique = (values: string[]) => [...new Set(values)].sort();

/** Openings with state, city and trade filters. */
export function JobList({ jobs }: { jobs: Job[] }) {
  const [filter, setFilter] = useState({ state: "", city: "", trade: "" });
  const shown = jobs.filter((j) =>
    (Object.keys(filter) as (keyof typeof filter)[]).every((k) => !filter[k] || j[k] === filter[k]),
  );

  const select = (k: keyof typeof filter, label: string) => (
    <label className="block">
      <span className={formStyles.modern.label}>{label}</span>
      <select
        value={filter[k]}
        onChange={(e) => setFilter((f) => ({ ...f, [k]: e.target.value }))}
        className={formStyles.modern.input}
      >
        <option value="">All</option>
        {unique(jobs.map((j) => j[k])).map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      <div className="grid gap-5 rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:grid-cols-3">
        {select("state", "State")}
        {select("city", "City")}
        {select("trade", "Trade")}
      </div>
      <p className="mt-6 font-modern-body text-muted" aria-live="polite">
        {shown.length} / {jobs.length}
      </p>
      <ul className="mt-4 grid gap-5 md:grid-cols-2">
        {shown.map((j) => (
          <li key={j.slug} className="group relative rounded-[1.75rem] border border-slate-200 bg-white p-8 transition hover:border-brand-blue/30 hover:shadow-[0_25px_50px_-25px_rgba(0,44,73,0.35)]">
            <h2 className="font-modern text-2xl font-bold text-brand-navy-900">
              <Link href={`/jobs/${j.slug}/`} className="after:absolute after:inset-0">
                {j.title}
              </Link>
            </h2>
            <p className="mt-2 flex items-center gap-2 font-modern-body text-muted">
              <MapPin className="h-4 w-4 text-brand-red-600" aria-hidden="true" /> {j.city}, {j.state}
            </p>
            <p className="mt-4 font-modern-body font-semibold text-brand-navy">{salaryText(j)}</p>
            <p className="mt-1 font-modern-body text-sm text-muted">Last date: {dateText(j.validThrough)}</p>
            <ArrowUpRight className="absolute right-8 top-8 h-6 w-6 text-brand-blue transition group-hover:rotate-45" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </>
  );
}
