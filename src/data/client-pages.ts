import content from "./client-content.json";

/**
 * Page text supplied by the client as PDFs. client-content.json holds it word for word:
 * change wording there only when the client sends new text.
 * [Square brackets] are blanks the client still has to fill in; they show highlighted on the page.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "ul" | "ol" | "cta" | "fact"; items: string[] }
  | { type: "table"; rows: string[][] };
export type Group = { title: string; blocks: Block[] };
export type Section = { title: string; faq?: boolean; blocks: Block[]; groups: Group[] };
export type PageContent = { title: string; intro: string; hero: Block[]; sections: Section[] };
export type ClientPageKey = keyof typeof content;

export const clientContent = content as Record<ClientPageKey, PageContent>;

type Photo = { src: string; alt: string };
const photo = {
  technicians: { src: "/images/workforce-technicians.webp", alt: "Workers in hard hats installing industrial equipment" },
  floor: { src: "/images/factory-floor.webp", alt: "Team at work on a factory floor" },
  supervisor: { src: "/images/site-supervisor.webp", alt: "Site supervisor in a hard hat holding a clipboard" },
  engineers: { src: "/images/engineering-team.webp", alt: "Technical workers in safety helmets at a work site" },
  textile: { src: "/images/textile-worker.webp", alt: "Factory worker operating a machine" },
  interview: { src: "/images/job-interview.webp", alt: "Recruiter interviewing a job candidate" },
  worker: { src: "/images/factory-worker.webp", alt: "Factory employee on the production floor" },
  office: { src: "/images/office-team.webp", alt: "Team in a planning meeting" },
} satisfies Record<string, Photo>;

/** First photo is the page header, the rest are used down the page in order. */
export const clientPhotos: Record<ClientPageKey, Photo[]> = {
  home: [photo.technicians, photo.supervisor, photo.floor, photo.engineers, photo.office],
  manpower: [photo.engineers, photo.floor, photo.technicians, photo.supervisor, photo.office],
  labour: [photo.technicians, photo.supervisor, photo.textile, photo.floor, photo.worker],
  government: [photo.supervisor, photo.office, photo.engineers, photo.interview, photo.technicians],
  mumbai: [photo.office, photo.interview, photo.floor, photo.technicians, photo.engineers],
  pune: [photo.floor, photo.interview, photo.engineers, photo.office, photo.worker],
  jobSeekers: [photo.interview, photo.worker, photo.office, photo.textile, photo.engineers],
  register: [photo.worker, photo.interview, photo.engineers, photo.office, photo.textile],
  jobs: [photo.textile, photo.worker, photo.floor, photo.engineers, photo.interview],
  jobContact: [photo.engineers, photo.interview, photo.worker, photo.office, photo.floor],
};
