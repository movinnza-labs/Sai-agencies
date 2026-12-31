"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import {
  emptyEnquiry,
  submitEnquiry,
  validateEnquiry,
  type EnquiryData,
  type EnquiryErrors,
} from "@/lib/enquiry";

type Variant = "corporate" | "modern";

export const formStyles: Record<Variant, { input: string; label: string; button: string }> = {
  corporate: {
    input:
      "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-slate-400 transition focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20",
    label: "mb-1.5 block text-sm font-semibold text-ink",
    button:
      "inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-red/20 transition hover:bg-brand-red disabled:opacity-70 sm:w-auto",
  },
  modern: {
    input:
      "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-[15px] text-ink placeholder:text-slate-400 transition focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-cyan/15",
    label: "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted",
    button:
      "inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-navy via-brand-blue to-brand-blue-700 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-blue/25 transition hover:shadow-brand-blue/40 hover:brightness-110 disabled:opacity-70 sm:w-auto",
  },
};

/** Same fields, labels and button text as the existing site's contact form. */
export function EnquiryForm({ variant = "corporate", subject }: { variant?: Variant; subject?: string }) {
  const s = formStyles[variant];
  const uid = useId();
  const [data, setData] = useState<EnquiryData>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const set = (k: keyof EnquiryData) => (v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validateEnquiry(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    await submitEnquiry(data, subject);
    setStatus("done");
  }

  const error = (k: keyof EnquiryData) =>
    errors[k] && (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-brand-red-600">
        {errors[k]}
      </p>
    );

  const field = (
    k: Exclude<keyof EnquiryData, "message">,
    label: string,
    opts: { type?: string; required?: boolean; autoComplete?: string; inputMode?: "tel" | "email" | "text" } = {},
  ) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className={s.label}>
        {label}
        {opts.required && <span className="text-brand-red-600"> *</span>}
      </label>
      <input
        id={`${uid}-${k}`}
        name={k}
        type={opts.type ?? "text"}
        inputMode={opts.inputMode}
        autoComplete={opts.autoComplete}
        placeholder={label}
        value={data[k]}
        onChange={(e) => set(k)(e.target.value)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
        className={`${s.input} ${errors[k] ? "border-brand-red-600 ring-2 ring-brand-red/15" : ""}`}
      />
      {error(k)}
    </div>
  );

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "done" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center gap-4 py-12 text-center"
          role="status"
        >
          <CircleCheck className="h-14 w-14 text-brand-blue" aria-hidden="true" />
          {/* Until a form backend is connected the message is sent from the visitor's email app. */}
          <p className="max-w-md text-muted">Your email app has opened with your message. Press send there.</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={onSubmit}
          exit={{ opacity: 0 }}
          className="grid gap-5 sm:grid-cols-2"
          aria-label="Contact form"
        >
          <div className="sm:col-span-2">{field("name", "Name", { required: true, autoComplete: "name" })}</div>
          {field("phone", "Phone", { type: "tel", inputMode: "tel", required: true, autoComplete: "tel" })}
          {field("email", "Email", { type: "email", inputMode: "email", required: true, autoComplete: "email" })}

          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-message`} className={s.label}>
              Message
            </label>
            <textarea
              id={`${uid}-message`}
              name="message"
              rows={4}
              value={data.message}
              onChange={(e) => set("message")(e.target.value)}
              placeholder="Message"
              className={`${s.input} resize-y`}
            />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className={s.button} disabled={status === "sending"}>
              {status === "sending" ? (
                <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-5 w-5" aria-hidden="true" />
              )}
              Send Message
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
