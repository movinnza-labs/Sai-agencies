import { Reveal } from "@/components/shared/Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, intro, id, align = "center", theme = "light" }: Props) {
  const dark = theme === "dark";
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && (<p
        className={`mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] ${
          dark ? "text-brand-cyan" : "text-brand-red-600"
        }`}
      >
        <span className={`h-0.5 w-6 ${dark ? "bg-brand-cyan" : "bg-brand-red"}`} aria-hidden="true" />
        {eyebrow}
      </p>)}
      <h2
        id={id}
        className={`font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem] ${
          dark ? "text-white" : "text-brand-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
