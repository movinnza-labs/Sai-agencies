"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import Image from "next/image";
import { primaryPhone } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const up = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/** The part of the title after the colon is shown in colour. `children` holds the buttons. */
export function Hero({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  const [place, promise] = title.split(":");
  const reduce = useReducedMotion();
  const float = reduce ? {} : { animate: { y: [0, -12, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      {/* background */}
      <div className="bg-grid-brand absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="absolute -left-32 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-brand-cyan/20 blur-3xl"
        {...(reduce ? {} : { animate: { x: [0, 40, 0], y: [0, 30, 0] }, transition: { duration: 14, repeat: Infinity, ease: "easeInOut" } })}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-20 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-brand-red/10 blur-3xl"
        {...(reduce ? {} : { animate: { x: [0, -30, 0], y: [0, -40, 0] }, transition: { duration: 16, repeat: Infinity, ease: "easeInOut" } })}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.h1
            {...up(0.1)}
            id="hero-heading"
            className="text-balance font-modern text-[2.3rem] font-bold leading-[1.08] tracking-[-0.03em] text-brand-navy-900 sm:text-5xl xl:text-[3.5rem]"
          >
            {place}:
            <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-blue bg-clip-text text-transparent">{promise}</span>
          </motion.h1>

          <motion.p {...up(0.25)} className="mt-7 max-w-xl font-modern-body text-lg leading-relaxed text-muted sm:text-xl">
            {intro}
          </motion.p>

          <motion.div {...up(0.4)} className="mt-10">
            {children}
          </motion.div>
        </div>

        {/* image composition */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none xl:col-span-6">
          <div className="relative ml-auto aspect-[4/5] w-[82%]">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0 round 2rem)" }}
              animate={{ clipPath: "inset(0% 0 0 0 round 2rem)" }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              className="absolute inset-0 overflow-hidden rounded-[2rem]"
            >
              <Image
                src="/images/workforce-technicians.webp"
                alt="Indian technical workforce in hard hats installing industrial equipment"
                fill
                priority
                quality={85}
                sizes="(min-width: 1024px) 520px, 80vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/40 via-transparent" aria-hidden="true" />
            </motion.div>
            <div
              className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-[2rem] bg-gradient-to-br from-brand-blue to-brand-cyan"
              aria-hidden="true"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="absolute -bottom-8 left-0 w-[48%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl"
          >
            <div className="relative aspect-square">
              <Image
                src="/images/textile-worker.webp"
                alt="Skilled factory worker operating a machine"
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute left-0 top-10 hidden sm:-left-4 sm:block"
          >
            <motion.a
              {...float}
              href={`tel:${primaryPhone.tel}`}
              className="flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-[0_20px_40px_-15px_rgba(0,44,73,0.35)] backdrop-blur"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-blue text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-modern-body leading-tight">
                <span className="block text-sm font-bold text-brand-navy">{primaryPhone.label}</span>
              </span>
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
