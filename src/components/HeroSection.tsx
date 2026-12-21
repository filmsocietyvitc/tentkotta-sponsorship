"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { SITE } from "@/data/site";
import { FilmReelSvg, TicketButton } from "./CinemaElements";
import { HeroProjectorArt } from "./VintageArtworks";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-charcoal-deep pt-20 text-cream"
    >
      {/* Bespoke Vintage 35mm Projector Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroProjectorArt />
        {/* Warm cinematic shadows & vignette for crisp text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal/45 to-charcoal-deep/75" />
        <div className="vhs-scanlines absolute inset-0" />
        <div className="cinema-vignette absolute inset-0" />
        {/* Subtle VHS tracking sweep */}
        <div className="vhs-tracking-bar absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-cream/10 to-transparent" />
      </div>

      {/* Left & Right Subtle 35mm Film Strip Borders (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute inset-y-0 left-0 z-10 w-6 flex-col items-center justify-around border-r border-cream/10 bg-charcoal-deep/75 py-4"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="block h-3.5 w-2.5 rounded-[1px] border border-cream/25 bg-charcoal"
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute inset-y-0 right-0 z-10 w-6 flex-col items-center justify-around border-l border-cream/10 bg-charcoal-deep/75 py-4"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="block h-3.5 w-2.5 rounded-[1px] border border-cream/25 bg-charcoal"
          />
        ))}
      </div>

      {/* Top VHS HUD Metadata Strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-3 px-6 pt-6 font-mono text-[11px] tracking-[0.22em] text-cream/80 uppercase sm:px-10 lg:px-16">
        <div className="flex items-center gap-2.5">
          <Play className="h-3 w-3 fill-retroOrange text-retroOrange" />
          <span className="text-cream">PLAY</span>
          <span className="text-cream/40">|</span>
          <span className="text-mustard">SP · 35MM</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-retroOrange animate-pulse" />
          <span>PROPOSAL DECK · 2027 EDITION</span>
        </div>
      </div>

      {/* Center Movie Poster Hero Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-6 py-14 text-center sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-y border-mustard/45 px-5 py-2 font-condensed text-xs font-medium tracking-[0.28em] text-mustard uppercase sm:text-sm"
        >
          <span>{SITE.subtitle}</span>
          <span className="text-cream/40">•</span>
          <span>{SITE.institution}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-poster text-[clamp(3.3rem,11.5vw,9.6rem)] leading-[0.9] tracking-[0.02em] text-cream drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
        >
          TENTKOTTA
          <span className="ml-2 inline-block text-mustard sm:ml-4">&apos;27</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-lg font-medium italic tracking-[0.08em] text-cream/95 sm:text-2xl lg:text-[1.75rem]"
        >
          {SITE.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base"
        >
          {SITE.description}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <TicketButton href="#about" variant="outline-cream">
            Explore the Experience
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </TicketButton>
          <TicketButton href="#sponsorship" variant="mustard">
            Become a Sponsor
          </TicketButton>
        </motion.div>

        {/* Subtle spinning reel ornament */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.22 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-10 hidden sm:flex items-center gap-4 text-mustard"
        >
          <span className="h-px w-16 bg-mustard/50" />
          <FilmReelSvg className="h-8 w-8 animate-[spin_22s_linear_infinite]" />
          <span className="h-px w-16 bg-mustard/50" />
        </motion.div>
      </div>

      {/* Bottom Classic Cinema Marquee Ribbon */}
      <div className="relative z-20 overflow-hidden border-t border-mustard/35 bg-burgundy py-2.5">
        <div className="animate-marquee flex whitespace-nowrap font-condensed text-xs font-medium tracking-[0.26em] text-cream uppercase">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              <span className="mx-6">TENTKOTTA &apos;27</span>
              <span className="text-mustard">★</span>
              <span className="mx-6">FILM SOCIETY × VIBRANCE 2027</span>
              <span className="text-mustard">★</span>
              <span className="mx-6">A CELEBRATION OF INDIAN CINEMA</span>
              <span className="text-mustard">★</span>
              <span className="mx-6">VIT CHENNAI</span>
              <span className="text-mustard">★</span>
              <span className="mx-6">OFFICIAL SPONSORSHIP PROPOSAL</span>
              <span className="text-mustard">★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
