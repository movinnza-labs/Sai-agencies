"use client";

import { Send } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { formStyles } from "@/components/shared/EnquiryForm";
import { jobs } from "@/data/jobs";
import { cta } from "@/data/pages";
import { formMessages, registrationFields, submitRegistration } from "@/lib/enquiry";

type Props = {
  /** Short form (Job Seekers page) or every field (Register page). */
  short?: boolean;
  job?: string;
};

const s = formStyles.modern;

/** Job-seeker registration. Never add Aadhaar or bank fields here (SEO plan rule). */
export function RegisterForm({ short, job }: Props) {
  const uid = useId();
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fields = registrationFields.filter((f) => !short || !("full" in f));

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = new FormData(ev.currentTarget);
    const values = Object.fromEntries(fields.map((f) => [f.name, String(form.get(f.name) ?? "").trim()]));
    const found: Record<string, string> = {};
    for (const f of fields) {
      const digits = values[f.name].replace(/\D/g, "").length;
      if ("required" in f && !values[f.name]) found[f.name] = formMessages.required;
      else if ("type" in f && values[f.name] && (digits < 10 || digits > 13)) found[f.name] = formMessages.invalid;
    }
    if (!form.get("consent")) found.consent = formMessages.required;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    await submitRegistration(values, job);
    router.push("/job-seekers/register/thank-you/");
  }

  const aria = (k: string) => ({
    id: `${uid}-${k}`,
    name: k,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });
  const error = (k: string) =>
    errors[k] && (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-brand-red-600">
        {errors[k]}
      </p>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-label={cta.submitRegistration}>
      {job && <p className="font-modern text-lg font-semibold text-brand-navy sm:col-span-2">{job}</p>}
      {fields.map((f, i) => (
        <div key={f.name} className={i === fields.length - 1 && i % 2 === 0 ? "sm:col-span-2" : ""}>
          <label htmlFor={`${uid}-${f.name}`} className={s.label}>
            {f.label}
            {"required" in f && <span className="text-brand-red-600"> *</span>}
          </label>
          <input
            {...aria(f.name)}
            type={"type" in f ? f.type : "text"}
            autoComplete={"autoComplete" in f ? f.autoComplete : undefined}
            className={`${s.input} ${errors[f.name] ? "border-brand-red-600 ring-2 ring-brand-red/15" : ""}`}
          />
          {error(f.name)}
        </div>
      ))}
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 font-modern-body text-[15px] text-muted">
          <input {...aria("consent")} type="checkbox" value="yes" className="mt-1 h-5 w-5 shrink-0 accent-brand-blue" />
          <span>
            I agree to the use of my details as set out in the{" "}
            <Link href="/privacy-policy/" className="font-semibold text-brand-blue underline">
              Privacy Policy
            </Link>
            . <span className="text-brand-red-600">*</span>
          </span>
        </label>
        {error("consent")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={s.button}>
          <Send className="h-5 w-5" aria-hidden="true" />
          {short ? cta.registerApply : cta.submitRegistration}
        </button>
      </div>
    </form>
  );
}

/** Pre-fills the job from /job-seekers/register/?job=<slug>. */
export function RegisterFormFromUrl() {
  const slug = useSearchParams().get("job");
  const job = jobs.find((j) => j.slug === slug);
  return <RegisterForm key={slug} job={job && `${job.title}, ${job.city}`} />;
}
