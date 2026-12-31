import { company } from "@/data/site";

/** Same fields as the existing site's contact form: Name, Phone, Email, Message. */
export type EnquiryData = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryData, string>>;

export const emptyEnquiry: EnquiryData = { name: "", phone: "", email: "", message: "" };

/** Messages copied from the existing site's form settings. */
export const formMessages = {
  required: "This field is required.",
  invalid: "There's something wrong. The form is invalid.",
};

export function validateEnquiry(d: EnquiryData): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!d.name.trim()) e.name = formMessages.required;

  const digits = d.phone.replace(/\D/g, "");
  if (!digits) e.phone = formMessages.required;
  else if (digits.length < 10 || digits.length > 13) e.phone = formMessages.invalid;

  if (!d.email.trim()) e.email = formMessages.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = formMessages.invalid;

  return e;
}

function openEmail(subject: string, body: string) {
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Integration point for the enquiry form.
 *
 * No backend exists yet, so this opens the visitor's email app with the
 * message pre-filled to the company inbox. Replace the body of this function
 * with a call to an API route / CRM / form service when the backend is ready.
 */
export async function submitEnquiry(
  d: EnquiryData,
  subject = "New message from Sai agency Website",
): Promise<{ ok: boolean; via: "mailto" | "api" }> {
  const body = [`Name: ${d.name}`, `Phone: ${d.phone}`, `Email: ${d.email}`, "", d.message].join("\n");

  openEmail(subject, body);
  return { ok: true, via: "mailto" };
}

/** Job-seeker registration fields, from the SEO plan. */
export const registrationFields = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
  { name: "whatsapp", label: "WhatsApp", type: "tel", full: true },
  { name: "city", label: "City / State", required: true, autoComplete: "address-level2" },
  { name: "preferredLocation", label: "Preferred work location", full: true },
  { name: "trade", label: "Trade / Skill", required: true },
  { name: "experience", label: "Experience" },
  { name: "education", label: "Education", full: true },
  { name: "expectedSalary", label: "Expected salary", full: true },
] as const satisfies readonly {
  name: string;
  label: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  /** Only shown on the full form at /job-seekers/register/. */
  full?: boolean;
}[];

/** Integration point for job registrations. Email only until a backend exists (see submitEnquiry). */
export async function submitRegistration(values: Record<string, string>, job?: string) {
  const lines = registrationFields.filter((f) => values[f.name]).map((f) => `${f.label}: ${values[f.name]}`);
  if (job) lines.unshift(`Job: ${job}`);
  openEmail(job ? `Job application: ${job}` : "Job registration", lines.join("\n"));
}
