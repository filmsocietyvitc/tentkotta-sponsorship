"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BRAND_PLACEMENTS,
  type VisibilityCategory,
} from "@/data/brandVisibility";
import { SectionEyebrow } from "./CinemaElements";
import { PlacementMockup } from "./PlacementMockups";

const FILTERS: VisibilityCategory[] = [
  "All",
  "On-Ground",
  "On-Screen",
  "Digital & Merch",
];

export function BrandVisibilitySection() {
  const [filter, setFilter] = useState<VisibilityCategory>("All");

  const visibleItems =
    filter === "All"
      ? BRAND_PLACEMENTS
      : BRAND_PLACEMENTS.filter((item) => item.category === filter);

  return (
    <section
      id="visibility"
      className="paper-texture relative w-full bg-cream py-20 text-charcoal sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Vintage Advertising Catalogue Header */}
        <div className="flex flex-col justify-between gap-8 border-b-2 border-charcoal pb-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <SectionEyebrow number="07" label="Brand Visibility" tone="dark" />
            <h2 className="mt-5 font-poster text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-burgundy">
              Your Brand. Our Big Screen.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              A vintage advertising catalogue of concept placements showing how
              your brand can inhabit the lobby, the ticket stub, the screen, and
              beyond.
            </p>
          </motion.div>

          {/* Filter Index Tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`border px-4 py-2 font-condensed text-xs font-semibold tracking-[0.16em] uppercase transition ${
                    active
                      ? "border-charcoal bg-charcoal text-mustard"
                      : "border-charcoal/30 bg-cream-light text-charcoal hover:border-burgundy hover:text-burgundy"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalogue Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24) }}
              className="group relative flex flex-col border-2 border-charcoal bg-cream-light p-3 shadow-paper transition-colors hover:border-burgundy"
            >
              {/* Plate header */}
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-burgundy uppercase">
                <span>{item.plateNumber}</span>
                <span className="border border-charcoal/20 bg-cream px-2 py-0.5 text-charcoal/80">
                  {item.category}
                </span>
              </div>

              {/* Illustrated Concept Mockup */}
              <div className="relative aspect-[7/4] w-full overflow-hidden border border-charcoal/30 bg-charcoal">
                <PlacementMockup type={item.mockupType} />
                <span className="absolute bottom-2 right-2 bg-charcoal-deep/85 px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-mustard uppercase">
                  PROPOSED PLACEMENT
                </span>
              </div>

              {/* Catalogue Copy */}
              <div className="flex flex-1 flex-col justify-between p-2 pt-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-charcoal group-hover:text-burgundy transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-4 border-t border-dashed border-charcoal/25 pt-2.5 font-mono text-[10px] text-charcoal/60">
                  {item.specNote}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
