"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { copy, YEARS_OF_EXPERIENCE } from "@/data/site";

/** Only the figures and words used on the existing site. */
const stats: { value: number | string; label?: string }[] = [
  { value: YEARS_OF_EXPERIENCE, label: copy.yearsLabel },
  ...copy.hero.tags.map((t) => ({ value: t })),
];

/**
 * Server-renders the real value (good for SEO and no-JS visitors). On the
 * client, if the number starts below the fold it resets to `from` and counts
 * up when scrolled into view.
 */
function Counter({ value, from, suffix }: { value: number; from: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already visible
    mv.set(from);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate(mv, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [from, value, mv, reduce]);

  return (
    <span ref={ref}>
      <motion.span>{text}</motion.span>
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Sai Agencies at a glance" className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-navy-950 px-6 py-14 sm:px-12 lg:py-16">
        <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full bg-brand-blue/50 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-brand-cyan/25 blur-3xl" aria-hidden="true" />
        <ul className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {stats.map((s, i) => (
            <motion.li
              key={String(s.value)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="lg:px-8 lg:first:pl-0"
            >
              {typeof s.value === "number" ? (
                <p className="bg-gradient-to-br from-white to-brand-cyan bg-clip-text font-modern text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
                  <Counter value={s.value} from={0} suffix="+" />
                </p>
              ) : (
                <p className="font-modern text-3xl font-bold tracking-tight text-white sm:text-4xl lg:mt-4">{s.value}</p>
              )}
              {s.label && <p className="mt-3 font-modern-body text-lg font-semibold text-white">{s.label}</p>}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
