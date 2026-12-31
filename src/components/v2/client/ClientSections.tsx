import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { clientContent, clientPhotos, type ClientPageKey } from "@/data/client-pages";
import { planForm } from "@/data/pages";
import { Contact } from "../Contact";
import { Blocks, CtaRow } from "./Rich";
import { ClientSection } from "./Sections";

/** Everything below the page header, in the client's order. The last section holds the form. */
export function ClientSections({ page, form, children }: { page: ClientPageKey; form?: React.ReactNode; /** Shown before the closing section. */ children?: React.ReactNode }) {
  const { title, sections } = clientContent[page];
  const photos = clientPhotos[page].slice(1);
  const last = sections[sections.length - 1];
  const buttons = last.blocks.flatMap((b) => (b.type === "cta" ? b.items : []));
  return (
    <>
      {sections.slice(0, -1).map((s, i) => (
        <ClientSection key={s.title} id={`section-${i + 1}`} section={s} first={i === 0} photos={[...photos.slice(i % photos.length), ...photos.slice(0, i % photos.length)]} />
      ))}
      {children}
      <div className="h-10 sm:h-16" />
      <Contact
        eyebrow={planForm[page].heading}
        title={last.title}
        text={<Blocks blocks={last.blocks.filter((b) => b.type !== "cta")} dark />}
        actions={<CtaRow items={buttons} dark className="lg:flex-col lg:!items-start" />}
        formTitle={planForm[page].form}
        formText={null}
        form={form ?? <EnquiryForm variant="modern" subject={title} />}
      />
    </>
  );
}
