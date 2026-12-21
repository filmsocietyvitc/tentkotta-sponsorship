"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/gallery";
import { ArchivePlaceholderFrame, SectionEyebrow } from "./CinemaElements";

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative w-full overflow-hidden bg-charcoal py-20 text-cream sm:py-28 lg:py-32"
    >
      <div className="vhs-scanlines pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <SectionEyebrow number="09" label="The Gallery" tone="light" />
            <h2 className="mt-5 font-poster text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-cream">
              Memories In Every Frame.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/80">
              Authentic moments captured inside and around Tentkotta during
              Vibrance 2026 — click any negative to inspect it inside the
              darkroom lightbox.
            </p>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap gap-2 border-y border-cream/15 py-4">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`border px-3.5 py-1.5 font-condensed text-xs font-medium tracking-[0.16em] uppercase transition ${
                  active
                    ? "border-mustard bg-mustard text-charcoal font-semibold"
                    : "border-cream/25 bg-charcoal-deep text-cream/80 hover:border-mustard/60 hover:text-mustard"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Film-Negative Inspired Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              layout
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className={`group flex flex-col border border-cream/20 bg-charcoal-deep p-2.5 text-left transition-all hover:border-mustard ${
                item.span === "wide" ? "sm:col-span-2" : ""
              }`}
            >
              {/* Top Film Negative Edge */}
              <div className="mb-2 flex items-center justify-between px-1 font-mono text-[9px] tracking-[0.2em] text-mustard/80 uppercase">
                <span>{item.frameNumber}</span>
                <span className="text-cream/55">{item.category}</span>
              </div>

              <div
                className={`relative w-full overflow-hidden border border-cream/15 ${
                  item.span === "wide" ? "aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                {item.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <ArchivePlaceholderFrame
                    frameCode={item.frameNumber}
                    title={item.title}
                    expectedPath={item.expectedPath}
                    tone="dark"
                    compact
                  />
                )}

                <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center border border-mustard/60 bg-charcoal-deep/85 text-mustard opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-2 px-1 pb-1">
                <h3 className="font-display text-sm font-semibold text-cream group-hover:text-mustard transition-colors">
                  {item.title}
                </h3>
                <span className="shrink-0 font-mono text-[9px] text-cream/45 uppercase">
                  VIEW
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Keyboard-Accessible Darkroom Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-charcoal-deep/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border-2 border-mustard/60 bg-charcoal shadow-poster"
            >
              {/* Top Lightbox Header */}
              <div className="flex items-center justify-between border-b border-cream/15 px-5 py-3">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
                  <span className="text-mustard">{activeItem.frameNumber}</span>
                  <span className="text-cream/35">|</span>
                  <span className="text-cream/80">{activeItem.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-8 w-8 items-center justify-center border border-cream/30 text-cream hover:border-mustard hover:text-mustard"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="film-sprockets-x h-3 w-full opacity-75" />

              {/* Main Frame */}
              <div className="relative aspect-[16/10] w-full bg-charcoal-deep">
                {activeItem.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeItem.imageSrc}
                    alt={activeItem.title}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <ArchivePlaceholderFrame
                    frameCode={activeItem.frameNumber}
                    title={activeItem.title}
                    expectedPath={activeItem.expectedPath}
                    tone="dark"
                  />
                )}

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + items.length) % items.length
                        )
                      }
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-mustard/60 bg-charcoal-deep/85 text-cream transition hover:bg-mustard hover:text-charcoal"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % items.length)
                      }
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-mustard/60 bg-charcoal-deep/85 text-cream transition hover:bg-mustard hover:text-charcoal"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="film-sprockets-x h-3 w-full opacity-75" />

              {/* Caption Footer */}
              <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-cream/75">{activeItem.caption}</p>
                </div>
                <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-mustard uppercase">
                  FRAME {lightboxIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
