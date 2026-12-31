"use client";

import { motion } from "framer-motion";
import { processIcons } from "@/components/shared/icons";
import { copy, processSteps } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="bg-surface py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading id="process-heading" title={copy.process.title} intro={copy.process.text} />

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => {
            const Icon = processIcons[step.icon];
            return (
              <motion.li
                key={step.text}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.1 + (i % 3) * 0.12 }}
                className="group relative flex gap-5 rounded-xl bg-white p-6 shadow-[0_10px_30px_-15px_rgba(0,44,73,0.25)]"
              >
                <div className="relative shrink-0">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-blue-50 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-brand-red-600 text-xs font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                </div>
                <p className="self-center text-[15px] font-semibold leading-relaxed text-brand-navy">{step.text}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
