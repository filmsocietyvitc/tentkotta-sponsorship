"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TEAM_DEPARTMENTS,
  TEAM_MEMBERS,
  type TeamDepartment,
} from "@/data/team";
import { SectionEyebrow } from "./CinemaElements";

type DeptFilter = "All Departments" | TeamDepartment;

export function CoreTeamSection() {
  const [selectedDept, setSelectedDept] =
    useState<DeptFilter>("All Departments");

  const visibleDepartments =
    selectedDept === "All Departments" ? TEAM_DEPARTMENTS : [selectedDept];

  return (
    <section
      id="core-team"
      className="relative w-full overflow-hidden bg-cream text-charcoal"
    >
      {/* Top Burgundy Magazine Masthead Band */}
      <div className="bg-burgundy py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="max-w-2xl"
            >
              <SectionEyebrow number="08" label="Core Team" tone="light" />
              <h2 className="mt-5 font-poster text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-cream">
                The Cast &amp; Crew.
              </h2>
              <p className="mt-4 font-display text-lg italic text-cream/90">
                Every great cinematic experience has a team working behind the
                scenes.
              </p>
            </motion.div>

            <p className="max-w-xs border-l-2 border-mustard pl-4 font-mono text-[11px] leading-relaxed text-cream/85">
              Meet the Film Society Core 2026–27 team, faculty coordinator, and
              advisors behind Tentkotta at VIT Chennai. Hover any poster to
              reveal full colour.
            </p>
          </div>

          {/* Department Index Tabs */}
          <div className="mt-10 flex flex-wrap gap-2">
            {(["All Departments", ...TEAM_DEPARTMENTS] as DeptFilter[]).map(
              (dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`border px-4 py-2 font-condensed text-xs font-semibold tracking-[0.16em] uppercase transition ${
                      active
                        ? "border-mustard bg-mustard text-charcoal"
                        : "border-cream/30 bg-burgundy-deep/60 text-cream hover:border-mustard hover:text-mustard"
                    }`}
                  >
                    {dept}
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* Cream Editorial Spread with Department Groupings */}
      <div className="paper-texture py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] space-y-16 px-5 sm:px-8 lg:px-12">
          {visibleDepartments.map((department) => {
            const members = TEAM_MEMBERS.filter(
              (m) => m.department === department
            );
            return (
              <div key={department}>
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-charcoal pb-2.5">
                  <h3 className="font-condensed text-xl font-bold tracking-[0.18em] text-burgundy uppercase sm:text-2xl">
                    {department}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-charcoal/60 uppercase">
                    {members.length} CREDIT{members.length > 1 ? "S" : ""}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
                  {members.map((member, idx) => (
                    <motion.article
                      key={member.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="group border-2 border-charcoal bg-cream-light p-3 shadow-paper"
                    >
                      {/* Portrait Frame with Monochrome -> Full Colour Hover */}
                      <div className="relative aspect-[4/5] w-full overflow-hidden border border-charcoal/30 bg-charcoal">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={member.portraitSrc}
                          alt={`${member.fullName} — ${member.designation}`}
                          className="portrait-vintage h-full w-full object-cover object-top group-hover:scale-[1.03]"
                        />

                        <span className="absolute left-2.5 top-2.5 bg-charcoal-deep/85 px-2 py-0.5 font-mono text-[9px] tracking-[0.2em] text-mustard uppercase">
                          {member.creditNumber}
                        </span>
                      </div>

                      {/* Film-Credit Card Details */}
                      <div className="mt-3.5 px-1 pb-1">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-burgundy uppercase">
                          {member.designation}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold leading-snug text-charcoal">
                          {member.fullName}
                        </h4>
                        <p className="mt-2 border-t border-dashed border-charcoal/25 pt-2 text-xs leading-relaxed text-charcoal/80">
                          {member.intro}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
