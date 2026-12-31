"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Reveal } from "@/components/shared/Reveal";

const btn = "grid h-12 w-12 place-items-center rounded-full bg-white text-brand-navy shadow-xl transition hover:bg-brand-red-600 hover:text-white";
/** Mosaic positions on large screens; fills a 4-column grid for eight photos. */
const spans = ["lg:col-span-2 lg:row-span-2", "", "lg:row-span-2"];

/** Photo mosaic. Each photo opens full size; arrow keys and Escape work in the viewer. */
export function GalleryGrid({ images }: { images: { src: string; alt: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const move = (d: number) => setAt((i) => (i + d + images.length) % images.length);

  return (
    <>
      <ul className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4">
        {images.map((g, i) => (
          <Reveal as="li" key={g.src} delay={(i % 4) * 0.06} className={`relative ${spans[i] ?? ""}`}>
            <button
              type="button"
              onClick={() => {
                setAt(i);
                dialog.current?.showModal();
              }}
              className="group absolute inset-0 overflow-hidden rounded-[1.75rem]"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 1024px) 640px, (min-width: 640px) 50vw, 95vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-brand-navy-950/0 transition group-hover:bg-brand-navy-950/45" aria-hidden="true" />
              <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white text-brand-navy shadow-lg transition group-hover:bg-brand-red-600 group-hover:text-white">
                <Expand className="h-5 w-5" aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Gallery"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        className="m-auto h-[85vh] w-[94vw] max-w-6xl overflow-hidden rounded-[2rem] bg-brand-navy-950 backdrop:bg-brand-navy-950/85 backdrop:backdrop-blur-sm"
      >
        <Image src={images[at].src} alt={images[at].alt} fill sizes="94vw" className="pointer-events-none object-contain" />
        <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`${btn} absolute right-4 top-4`}>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous" onClick={() => move(-1)} className={btn}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="rounded-full bg-brand-navy-950/80 px-4 py-2 font-modern font-semibold text-white" aria-live="polite">
            {at + 1} / {images.length}
          </span>
          <button type="button" aria-label="Next" onClick={() => move(1)} className={btn}>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
