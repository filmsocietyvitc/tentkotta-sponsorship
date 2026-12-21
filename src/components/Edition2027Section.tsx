"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Disc3 } from "lucide-react";
import { EDITION_2027_PILLARS, EDITION_2027_POSTERS } from "@/data/edition2027";
import { SectionEyebrow } from "./CinemaElements";
import { PosterMoodArt } from "./VintageArtworks";

export function Edition2027Section() {
  const [activeSlot, setActiveSlot] = useState(0);

  const variantMap = ["drama", "music", "horizon"] as const;

  return (
    <section
      id="edition-2027"
      className="relative w-full overflow-hidden bg-charcoal py-20 text-cream sm:py-28 lg:py-32"
    >
      <div className="vhs-scanlines pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,106,54,0.12)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative + Pillars */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <SectionEyebrow number="04" label="The 2027 Edition" tone="light" />
              <h2 className="mt-5 font-poster text-[clamp(2.3rem,4.9vw,4rem)] leading-[0.98] text-cream">
                Bigger Stories. More Languages. One Experience.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/80">
                Tentkotta returns at VIT Chennai for Vibrance 2027 as a wider, richer canvas of
                Indian cinema — expanding across programming, regional voices,
                and immersive theatrecraft.
              </p>
            </motion.div>

            {/* Five Expansion Pillars */}
            <ol className="mt-9 space-y-4 border-t border-cream/15 pt-7">
              {EDITION_2027_PILLARS.map((pillar, idx) => (
                <motion.li
                  key={pillar.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="flex gap-4 border-b border-cream/10 pb-4 last:border-b-0"
                >
                  <span className="font-mono text-sm font-semibold text-mustard">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-condensed text-base font-semibold tracking-[0.12em] text-cream uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream/75">
                      {pillar.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Transparent Slate Note */}
            <p className="mt-6 border-l-2 border-retroOrange pl-3.5 font-mono text-[11px] leading-relaxed text-cream/65">
              Official film titles and participating languages for VIT Chennai Vibrance 2027
              will be announced once licensing and curation are finalised.
            </p>
          </div>

          {/* Right Movie-Poster Collage */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-mustard uppercase">
                <Disc3 className="h-4 w-4 animate-[spin_9s_linear_infinite]" />
                <span>From 2026 → Reimagined for 2027</span>
              </div>
              {/* Track Switcher */}
              <div className="flex gap-1.5">
                {EDITION_2027_POSTERS.map((poster, idx) => (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => setActiveSlot(idx)}
                    className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase transition ${
                      activeSlot === idx
                        ? "border-mustard bg-mustard text-charcoal font-semibold"
                        : "border-cream/25 bg-charcoal-deep text-cream/75 hover:border-mustard/60"
                    }`}
                  >
                    REEL 0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Collage Grid — 3 hand-crafted vintage mood posters */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {EDITION_2027_POSTERS.map((poster, idx) => {
                const isActive = activeSlot === idx;
                return (
                  <motion.button
                    key={poster.id}
                    type="button"
                    onClick={() => setActiveSlot(idx)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.1 }}
                    className={`group relative flex flex-col overflow-hidden border-2 bg-charcoal-deep text-left transition-all duration-300 ${
                      isActive
                        ? "border-mustard shadow-[0_18px_40px_-10px_rgba(213,164,65,0.28)] sm:-translate-y-2"
                        : "border-cream/20 opacity-85 hover:border-mustard/60 hover:opacity-100"
                    }`}
                  >
                    {/* Poster Visual */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      {poster.artworkSrc ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={poster.artworkSrc}
                            alt={poster.slotTitle}
                            className="h-full w-full object-cover object-center transition-all duration-500 [filter:contrast(1.08)_saturate(0.92)_sepia(0.14)] group-hover:scale-105 group-hover:[filter:contrast(1.05)_saturate(1.06)_sepia(0)]"
                          />
                          {/* Subtle warm burgundy/mustard cinema poster tint overlay */}
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 mix-blend-multiply opacity-30 transition-opacity duration-500 group-hover:opacity-10 ${
                              idx === 0
                                ? "bg-burgundy"
                                : idx === 1
                                  ? "bg-retroOrange"
                                  : "bg-forest"
                            }`}
                          />
                        </>
                      ) : (
                        <PosterMoodArt variant={variantMap[idx]} />
                      )}
                      {/* Top-right Roman / Script Slot Badge */}
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-mustard/70 bg-charcoal-deep/85 font-display text-sm font-bold text-mustard">
                        {poster.scriptAccent}
                      </span>
                      {/* Bottom Vintage Banner Overlay */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/85 to-transparent p-3.5 pt-10">
                        <span className="font-mono text-[9px] tracking-[0.22em] text-mustard uppercase">
                          {poster.reelTag}
                        </span>
                        <p className="mt-1 font-condensed text-sm font-semibold leading-tight tracking-[0.08em] text-cream uppercase">
                          {poster.slotTitle}
                        </p>
                      </div>
                    </div>

                    {/* Footer Ticket Strip */}
                    <div className="flex items-center justify-between border-t border-cream/15 bg-charcoal px-3 py-2.5">
                      <span className="font-mono text-[9px] tracking-[0.16em] text-cream/75 uppercase">
                        {poster.languageLabel}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-retroOrange" />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Active VHS Track Readout Bar */}
            <div className="mt-6 flex flex-col justify-between gap-3 border border-mustard/35 bg-charcoal-deep p-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.24em] text-retroOrange uppercase">
                  NOW PREVIEWING · {EDITION_2027_POSTERS[activeSlot].reelTag}
                </p>
                <p className="mt-1 font-display text-base text-cream">
                  {EDITION_2027_POSTERS[activeSlot].moodNote}
                </p>
              </div>
              <span className="shrink-0 border border-cream/20 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-cream/70 uppercase">
                SLATE TO BE ANNOUNCED
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
