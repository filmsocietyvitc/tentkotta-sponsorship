"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Eye, Megaphone, Sparkles, Ticket, X } from "lucide-react";
import { SPONSORSHIP_TIERS, type SponsorshipTier } from "@/data/sponsorship";
import { SectionEyebrow, TicketButton } from "./CinemaElements";

const BADGE_CLASSES: Record<SponsorshipTier["badgeColor"], string> = {
  mustard: "bg-mustard text-charcoal border-charcoal/20",
  orange: "bg-retroOrange text-cream border-charcoal/20",
  forest: "bg-forest text-cream border-mustard/40",
  burgundy: "bg-burgundy text-cream border-mustard/40",
};

export function SponsorshipSection({
  onSelectTier,
}: {
  onSelectTier: (category: string) => void;
}) {
  const [activeTier, setActiveTier] = useState<SponsorshipTier | null>(null);

  useEffect(() => {
    if (!activeTier) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTier(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTier]);

  const handleEnquire = (category: string) => {
    onSelectTier(category);
    setActiveTier(null);
    const el = document.querySelector("#contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="sponsorship"
      className="relative w-full overflow-hidden bg-burgundy py-20 text-cream sm:py-28 lg:py-32"
    >
      {/* Subtle theatre curtain stripe texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[repeating-linear-gradient(90deg,#D5A441_0px,#D5A441_1px,transparent_1px,transparent_64px)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <SectionEyebrow
              number="06"
              label="Sponsorship Opportunities"
              tone="light"
            />
            <h2 className="mt-5 font-poster text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-cream">
              Become Part Of The Picture.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
              Explore our proposed sponsorship passes below. Every package is
              customizable and open for discussion with prospective partners.
            </p>
          </motion.div>

          <p className="max-w-xs border-l-2 border-mustard pl-4 font-mono text-[11px] leading-relaxed text-cream/85">
            All tiers listed are proposed packages open for partnership — no
            sponsors are confirmed yet. Benefits and pricing are tailored with
            our team.
          </p>
        </div>

        {/* Vintage Cinema Ticket Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPONSORSHIP_TIERS.map((tier, idx) => (
            <motion.button
              key={tier.id}
              type="button"
              onClick={() => setActiveTier(tier)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -6, rotate: idx % 2 === 0 ? -0.6 : 0.6 }}
              className="group ticket-notches relative flex w-full flex-col justify-between border-2 border-charcoal bg-cream text-left text-charcoal shadow-ticket transition-shadow duration-300 hover:shadow-[0_22px_45px_-12px_rgba(21,19,16,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
            >
              {/* Top ticket band */}
              <div className="relative p-6 pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-burgundy uppercase">
                    {tier.ticketNumber}
                  </span>
                  <span
                    className={`border px-2 py-0.5 font-condensed text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      BADGE_CLASSES[tier.badgeColor]
                    }`}
                  >
                    {tier.id === "title-partner" ? "Headline Proposal" : "Proposed"}
                  </span>
                </div>

                <h3 className="mt-4 font-poster text-[2rem] leading-[1.02] text-charcoal transition-colors group-hover:text-burgundy">
                  {tier.category}
                </h3>
                <p className="mt-1.5 font-display text-sm italic text-charcoal/75">
                  {tier.subtitle}
                </p>

                <div className="mt-5 border-y border-dashed border-charcoal/30 py-2.5">
                  <p className="font-mono text-xs font-semibold text-burgundy">
                    {tier.amount}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-charcoal/65 uppercase">
                    {tier.availabilityNote}
                  </p>
                </div>

                {/* Preview bullets */}
                <ul className="mt-4 space-y-1.5">
                  {tier.brandVisibility.slice(0, 2).map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-xs leading-relaxed text-charcoal/85"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-burgundy" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tear-off Stub Footer */}
              <div className="flex items-center justify-between border-t-2 border-dashed border-charcoal/35 bg-cream-dark px-6 py-3.5 transition-colors group-hover:bg-mustard/90">
                <span className="inline-flex items-center gap-1.5 font-condensed text-xs font-semibold tracking-[0.18em] text-charcoal uppercase">
                  <Ticket className="h-3.5 w-3.5" />
                  View Proposed Package
                </span>
                <span className="font-mono text-xs font-semibold text-burgundy transition-transform group-hover:translate-x-1">
                  OPEN ▸
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Custom Partnership CTA Strip connected to existing #contact flow */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-mustard/35 bg-charcoal-deep/55 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-mustard uppercase">
              Tailored Partnerships
            </p>
            <p className="mt-1 text-sm text-cream/85">
              Looking for a mix of digital, on-ground, or category-specific
              visibility? We can shape a custom proposal around your goals.
            </p>
          </div>
          <TicketButton
            variant="mustard"
            className="shrink-0"
            onClick={() => handleEnquire("Custom Partnership / Multiple Tiers")}
          >
            Discuss a Custom Package ▸
          </TicketButton>
        </div>
      </div>

      {/* Interactive Ticket Dossier Modal */}
      <AnimatePresence>
        {activeTier && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tier-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveTier(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal-deep/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-mustard bg-cream text-charcoal shadow-poster"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b-2 border-charcoal bg-burgundy px-6 py-5 text-cream sm:px-8">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.24em] text-mustard uppercase">
                    {activeTier.ticketNumber} · {activeTier.availabilityNote}
                  </p>
                  <h3
                    id="tier-modal-title"
                    className="mt-1 font-poster text-3xl leading-tight sm:text-4xl"
                  >
                    {activeTier.category}
                  </h3>
                  <p className="mt-0.5 font-display text-sm italic text-cream/85">
                    {activeTier.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTier(null)}
                  aria-label="Close sponsorship pass details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-cream/40 text-cream transition hover:border-mustard hover:text-mustard"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {/* Package Pricing Box */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border border-dashed border-burgundy bg-cream-dark/70 px-4 py-3">
                  <span className="font-condensed text-xs font-semibold tracking-[0.18em] text-charcoal/80 uppercase">
                    Package Pricing
                  </span>
                  <span className="font-mono text-sm font-semibold text-burgundy">
                    {activeTier.amount}
                  </span>
                </div>

                <p className="mb-6 border-l-2 border-forest bg-cream-light px-4 py-2.5 text-xs leading-relaxed text-charcoal/85">
                  This is a proposed sponsorship package. All benefits listed
                  below are customizable based on mutual discussion, campus
                  approvals, and final event plans.
                </p>

                {/* Deliverable Sections */}
                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 font-condensed text-sm font-semibold tracking-[0.18em] text-burgundy uppercase">
                      <Eye className="h-4 w-4" /> Proposed Brand Visibility
                    </h4>
                    <ul className="mt-2.5 space-y-2 border-t border-charcoal/15 pt-2.5">
                      {activeTier.brandVisibility.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-charcoal/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-condensed text-sm font-semibold tracking-[0.18em] text-burgundy uppercase">
                      <Megaphone className="h-4 w-4" /> Proposed Promotional
                      Benefits
                    </h4>
                    <ul className="mt-2.5 space-y-2 border-t border-charcoal/15 pt-2.5">
                      {activeTier.promotionalBenefits.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-charcoal/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-condensed text-sm font-semibold tracking-[0.18em] text-burgundy uppercase">
                      <Sparkles className="h-4 w-4" /> Proposed On-Ground
                      Activation Opportunities
                    </h4>
                    <ul className="mt-2.5 space-y-2 border-t border-charcoal/15 pt-2.5">
                      {activeTier.onGroundActivations.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-charcoal/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t-2 border-dashed border-charcoal/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-[10px] text-charcoal/65 uppercase">
                    Customizable proposal · No obligation to enquire.
                  </span>
                  <TicketButton
                    variant="burgundy"
                    onClick={() => handleEnquire(activeTier.category)}
                  >
                    Enquire For This Tier ▸
                  </TicketButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
