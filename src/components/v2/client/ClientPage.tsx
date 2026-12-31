import { clientContent, clientPhotos, type ClientPageKey } from "@/data/client-pages";
import { jobSeekerPages, servicePages } from "@/data/navigation";
import { seo } from "@/data/pages";
import { pageSchemas } from "@/data/schemas";
import { PageHero } from "../inner/PageHero";
import { ClientSections } from "./ClientSections";
import { Blocks } from "./Rich";

type Props = {
  page: Exclude<ClientPageKey, "home">;
  /** Replaces the enquiry form. */
  form?: React.ReactNode;
  /** Shown between the header and the client's text. */
  children?: React.ReactNode;
};

/** Inner page made only from the client's supplied text. */
export function ClientPage({ page, form, children }: Props) {
  const { title, intro, hero } = clientContent[page];
  const { path } = seo[page];
  const service = servicePages.some((p) => p.href === path);
  const siblings = service ? servicePages : jobSeekerPages;
  const label = siblings.find((p) => p.href === path)!.label;
  const parent = service ? { label: "Services", href: seo.services.path } : { label: "Job Seekers", href: seo.jobSeekers.path };
  return (
    <>
      <PageHero
        title={title}
        intro={intro}
        parents={parent.href === path ? [] : [parent]}
        crumb={{ label: parent.href === path ? parent.label : label, href: path }}
        image={clientPhotos[page][0]}
        siblings={siblings}
        long
        schemas={pageSchemas(page)}
      >
        <div className="mt-8 max-w-xl">
          <Blocks blocks={hero} dark />
        </div>
      </PageHero>
      {children}
      <ClientSections page={page} form={form} />
    </>
  );
}
