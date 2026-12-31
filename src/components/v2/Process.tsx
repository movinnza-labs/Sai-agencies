"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { processIcons } from "@/components/shared/icons";
import { copy, processSteps } from "@/data/site";
import { Heading } from "./Heading";

/** Vertical timeline whose progress line fills as the visitor scrolls. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="recruitment-process" aria-labelledby="process-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Heading
          id="process-heading"
          title={copy.process.title}
          intro={copy.process.text}
          className="mx-auto text-center"
        />

        <ol ref={ref} className="relative mt-16">
          <span className="absolute bottom-0 left-7 top-0 w-0.5 bg-slate-200 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <motion.span
            style={{ scaleY }}
            className="absolute bottom-0 left-7 top-0 w-0.5 origin-top bg-gradient-to-b from-brand-blue via-brand-cyan to-brand-red md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {processSteps.map((step, i) => {
            const Icon = processIcons[step.icon];
            const right = i % 2 === 1;
            return (
              <li key={step.text} className="relative grid gap-6 pb-12 last:pb-0 md:grid-cols-2 md:gap-16">
                <span className="absolute left-7 top-1 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-4 border-white bg-brand-navy text-white shadow-lg md:left-1/2">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <motion.div
                  initial={{ opacity: 0, x: right ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`ml-20 rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-xl md:ml-0 ${
                    right ? "md:col-start-2" : "md:col-start-1 md:text-right"
                  }`}
                >
                  <span className="font-modern text-sm font-bold uppercase tracking-widest text-brand-red-600">Step 0{i + 1}</span>
                  <p className="mt-2 font-modern text-lg font-semibold leading-snug text-brand-navy-900 sm:text-xl">{step.text}</p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
