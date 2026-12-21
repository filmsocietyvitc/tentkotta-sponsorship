"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Film } from "lucide-react";
import { EDITION_2026_FRAMES } from "@/data/edition2026";
import { ArchivePlaceholderFrame, SectionEyebrow } from "./CinemaElements";

export function Edition2026Section() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.65, 340);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="edition-2026"
      className="relative w-full overflow-hidden bg-burgundy py-20 text-cream sm:py-28 lg:py-32"
    >
      {/* Subtle diagonal velvet stripe motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[repeating-linear-gradient(90deg,#F1E4C8_0px,#F1E4C8_1px,transparent_1px,transparent_72px)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <SectionEyebrow number="03" label="The 2026 Edition" tone="light" />
            <h2 className="mt-5 font-poster text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-cream">
              Where The Story Began.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
              At Vibrance 2026, Tentkotta laid its foundation — uniting classic
              cinema hospitality, a vintage ticket counter, handcrafted
              decorations, and an open-air evening screening experience.
            </p>
          </motion.div>

          {/* Horizontal Gallery Controls */}
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden font-mono text-[10px] tracking-[0.22em] text-mustard/80 uppercase sm:inline">
              SCROLL REEL
            </span>
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll 2026 gallery left"
              className="flex h-11 w-11 items-center justify-center border border-mustard/50 bg-burgundy-deep text-cream transition hover:bg-mustard hover:text-charcoal disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              disabled={!canScrollRight}
              aria-label="Scroll 2026 gallery right"
              className="flex h-11 w-11 items-center justify-center border border-mustard/50 bg-burgundy-deep text-cream transition hover:bg-mustard hover:text-charcoal disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Archive Verification Badge */}
        <div className="mt-7 inline-flex flex-wrap items-center gap-2.5 border border-mustard/40 bg-charcoal-deep/55 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-mustard">
          <Film className="h-3.5 w-3.5 shrink-0" />
          <span>
            2026 ARCHIVE: Authentic moments captured at Tentkotta, Vibrance
            2026.
          </span>
        </div>
      </div>

      {/* Horizontal Scrolling 35mm Film-Strip Gallery */}
      <div className="relative z-10 mt-12 border-y-2 border-charcoal-deep bg-charcoal-deep py-4 shadow-poster">
        <div className="film-sprockets-x mb-3 h-3.5 w-full opacity-80" />

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-12"
        >
          {EDITION_2026_FRAMES.map((frame, index) => (
            <motion.article
              key={frame.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
              className="group w-[84vw] max-w-[430px] shrink-0 snap-start border border-cream/15 bg-charcoal p-3 transition-colors duration-300 hover:border-mustard/65"
            >
              {/* Frame Header Metadata */}
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-mustard/85 uppercase">
                <span>{frame.frameCode}</span>
                <span className="text-cream/55">{frame.category}</span>
              </div>

              {/* Photo or Clearly Labelled Placeholder */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-cream/15 bg-charcoal-deep">
                {frame.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={frame.imageSrc}
                    alt={frame.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <ArchivePlaceholderFrame
                    frameCode={frame.frameCode}
                    title={frame.title}
                    expectedPath={frame.expectedPath}
                    tone="dark"
                    compact
                  />
                )}
              </div>

              {/* Editorial Caption */}
              <div className="mt-3.5 px-1 pb-1">
                <h3 className="font-display text-lg font-semibold text-cream">
                  {frame.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/75">
                  {frame.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="film-sprockets-x mt-3 h-3.5 w-full opacity-80" />
      </div>

      {/* Bottom Transition Note */}
      <div className="relative z-10 mx-auto mt-10 max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-6 font-condensed text-xs tracking-[0.2em] text-cream/80 uppercase">
          <span>6 KEY MOMENTS DOCUMENTED · VIT CHENNAI VIBRANCE 2026</span>
          <span className="text-mustard">
            NEXT REEL: EXPANDING FOR 2027 ▸
          </span>
        </div>
      </div>
    </section>
  );
}
