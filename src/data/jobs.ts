/**
 * Live job openings. Add an entry and it appears on /jobs/ and gets its own
 * page at /jobs/<slug>/ with JobPosting structured data for Google Jobs.
 * Openings past `validThrough` drop off at the next build/deploy.
 */
export type Job = {
  /** URL part: role-city, e.g. "helper-jalna". */
  slug: string;
  title: string;
  description: string;
  trade: string;
  city: string;
  state: string;
  /** Monthly salary range in INR. */
  salary: { min: number; max: number };
  shift: string;
  posts: number;
  /** YYYY-MM-DD */
  datePosted: string;
  validThrough: string;
};

const allJobs: Job[] = [];

const today = new Date().toISOString().slice(0, 10);
export const jobs = allJobs.filter((j) => j.validThrough >= today);

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const salaryText = (j: Job) => `${inr(j.salary.min)} – ${inr(j.salary.max)}`;
export const dateText = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
