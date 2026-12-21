"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clapperboard, Sparkles, Ticket } from "lucide-react";
import { FilmReelSvg, SectionEyebrow } from "./CinemaElements";

const PILLARS = [
  {
    icon: Clapperboard,
    title: "Curated by Film Society",
    text: "Born from a student collective passionate about film appreciation, storytelling, and the communal joy of watching movies together.",
  },
  {
    icon: Sparkles,
    title: "Anchored at Vibrance",
    text: "Hosted during VIT Chennai's flagship cultural festival, Vibrance 2027 — putting cinema right at the heart of campus celebration.",
  },
  {
    icon: Ticket,
    title: "Crafted Like a Theatre",
    text: "From retro ticket booths and vintage signage to curated ambience, Tentkotta recreates the warmth of a classic Indian movie hall.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="paper-texture relative w-full bg-cream py-20 text-charcoal sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Vintage Film Magazine Masthead Line */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y-2 border-charcoal py-2.5 font-mono text-[11px] tracking-[0.2em] text-charcoal/80 uppercase">
          <span>VOL. II · ISSUE 2027</span>
          <span className="font-semibold text-burgundy">
            THE CINEMA FEATURE · SPECIAL SPONSORSHIP EDITION
          </span>
          <span>VIT CHENNAI</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Magazine Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <SectionEyebrow number="02" label="About Tentkotta" tone="dark" />

            <h2 className="mt-5 font-poster text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-burgundy">
              More Than Just A Movie Screening.
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <span className="h-[2px] w-14 bg-mustard-dark" />
              <span className="font-display text-sm italic text-charcoal/75">
                By Film Society · Editorial Feature for Vibrance 2027
              </span>
            </div>

            {/* Newspaper-style two-column editorial body */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-charcoal/20 pt-7 sm:grid-cols-2">
              <p className="editorial-dropcap text-[15px] leading-[1.78] text-charcoal/90">
                Tentkotta is a dedicated cinematic experience presented through
                Film Society at VIT Chennai. Named in tribute to the rustic,
                unforgettable charm of South India&apos;s tent-cinema heritage, it
                transforms ordinary campus spaces into warm, shared spaces for
                cinema lovers.
              </p>
              <div className="space-y-4 text-[15px] leading-[1.78] text-charcoal/90">
                <p>
                  Within the vibrant energy of Vibrance, Tentkotta slows time
                  down — inviting students, friends, and visitors to step away
                  from their small screens and experience stories the way they
                  were meant to be felt: together, in the dark, lit by a single
                  glowing beam.
                </p>
                <p>
                  Returning for Vibrance 2027, our mission remains unchanged yet
                  more ambitious: to honour Indian cinema across traditions and
                  create a cultural landmark partners are proud to belong to.
                </p>
              </div>
            </div>

            {/* Editorial Pull Quote */}
            <blockquote className="relative mt-9 border-l-4 border-burgundy bg-cream-dark/65 px-6 py-5 sm:px-8">
              <p className="font-display text-xl italic leading-snug text-charcoal sm:text-2xl">
                &ldquo;A good film ends when the credits roll. A memorable
                theatre experience stays with the audience long after the lights
                come back on.&rdquo;
              </p>
              <footer className="mt-3 font-mono text-[10px] tracking-[0.22em] text-burgundy uppercase">
                — Tentkotta &apos;27 Curatorial Note
              </footer>
            </blockquote>
          </motion.div>

          {/* Right Archival Magazine Spread Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            {/* Large Magazine Frame — Authentic Tentkotta 2026 Feature Photograph */}
            <div className="relative border-2 border-charcoal bg-cream-light p-2.5 shadow-paper">
              <div className="aspect-[4/3] w-full overflow-hidden border border-charcoal/25 bg-charcoal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/2026/editorial-feature.jpg"
                  alt="Audience gathered inside the Tentkotta screening tent as sunlight beams stream through the hall"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                <p className="font-display text-xs italic text-charcoal/80">
                  Fig. 01 — Sunlight and projector beams meeting inside Tentkotta, Vibrance 2026.
                </p>
                <span className="shrink-0 font-mono text-[10px] text-burgundy uppercase">
                  P. 04
                </span>
              </div>
            </div>

            {/* Subtle Magazine Fact Strip with Reel Ornament */}
            <div className="relative overflow-hidden border-2 border-charcoal bg-forest p-6 text-cream shadow-paper">
              <FilmReelSvg className="pointer-events-none absolute -bottom-7 -right-7 h-32 w-32 text-mustard/15" />
              <p className="font-mono text-[10px] tracking-[0.24em] text-mustard uppercase">
                IN THIS PROPOSAL
              </p>
              <p className="mt-2 font-display text-xl leading-snug text-cream">
                Where heritage cinema storytelling meets meaningful campus brand
                integration.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["FILM SOCIETY", "VIBRANCE 2027", "VIT CHENNAI"].map((chip) => (
                  <span
                    key={chip}
                    className="border border-cream/30 px-2.5 py-1 font-condensed text-[11px] tracking-[0.18em] text-cream/90 uppercase"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Three-Pillar Strip */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-charcoal/20 border-y-2 border-charcoal md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-4 py-7 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-burgundy/40 bg-burgundy/10 text-burgundy">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-condensed text-base font-semibold tracking-[0.12em] text-charcoal uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                    {pillar.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
