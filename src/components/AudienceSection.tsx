"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Globe2, Sparkles, GraduationCap, Handshake } from "lucide-react";
import { AUDIENCE_HIGHLIGHTS, AUDIENCE_VALUE_POINTS } from "@/data/audience";
import { SectionEyebrow } from "./CinemaElements";

const ICONS = [Users, Globe2, Sparkles, GraduationCap, Handshake];

export function AudienceSection() {
  return (
    <section
      id="audience"
      className="paper-texture relative w-full bg-cream py-20 text-charcoal sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <SectionEyebrow number="05" label="The Audience" tone="dark" />
            <h2 className="mt-5 font-poster text-[clamp(2.4rem,5.2vw,4.3rem)] leading-[0.98] text-burgundy">
              A Brand That Becomes Part Of The Experience.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-base leading-relaxed text-charcoal/85 lg:col-span-5"
          >
            Partnering with Tentkotta places your brand inside a warm, attentive,
            culturally connected space at VIT Chennai — turning passive impressions
            into genuine student recall during Vibrance 2027.
          </motion.p>
        </div>

        {/* Concise Audience-Value Overview (Supported Qualitative Claims Only) */}
        <div className="mt-12 border-2 border-charcoal bg-cream-light p-5 shadow-paper sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/20 pb-3">
            <span className="font-condensed text-xs font-semibold tracking-[0.24em] text-burgundy uppercase">
              Why Sponsor Tentkotta &apos;27 · Audience Value Snapshot
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-charcoal/65 uppercase">
              VIT Chennai · Vibrance 2027
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_VALUE_POINTS.map((point, idx) => (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col border border-burgundy/25 bg-cream p-5"
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-burgundy uppercase">
                  {point.eyebrow}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-charcoal">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Five Community & Value Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className={`border border-charcoal/25 p-6 transition-colors hover:border-burgundy ${
                  idx === 0
                    ? "bg-forest text-cream md:col-span-2 lg:col-span-1"
                    : "bg-cream-light text-charcoal"
                }`}
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center border ${
                    idx === 0
                      ? "border-mustard/60 bg-mustard/15 text-mustard"
                      : "border-burgundy/35 bg-burgundy/10 text-burgundy"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className={`font-display text-xl font-semibold ${
                    idx === 0 ? "text-cream" : "text-charcoal"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    idx === 0 ? "text-cream/85" : "text-charcoal/80"
                  }`}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}

          {/* Editorial Sponsor Invitation Block */}
          <div className="flex flex-col justify-between border-2 border-burgundy bg-burgundy p-6 text-cream">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-mustard uppercase">
                COMMERCIAL VALUE
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
                Undivided attention before the lights dim.
              </h3>
            </div>
            <p className="mt-4 border-t border-cream/20 pt-3 text-sm text-cream/85">
              Every brand integration is tailored to feel like an authentic part
              of the Tentkotta story — never an intrusive interruption.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
