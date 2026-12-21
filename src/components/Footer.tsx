"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative bg-charcoal-deep text-cream">
      <div className="film-sprockets-x h-3.5 w-full opacity-75" />

      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-12">
        {/* Movie Billing-Block Credits Style Top */}
        <div className="text-center">
          <div className="mx-auto mb-6 flex w-fit items-center gap-4 text-mustard">
            <span className="hidden h-px w-12 bg-mustard/40 sm:block" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logos/film-society-logo-cream.png"
              alt="Film Society — Lights, Lens, Legacy"
              width={479}
              height={127}
              className="h-10 w-auto object-contain sm:h-12"
            />
            <span className="hidden h-px w-12 bg-mustard/40 sm:block" />
          </div>

          <p className="font-mono text-[10px] tracking-[0.28em] text-mustard/90 uppercase">
            FILM SOCIETY PRESENTATION · IN ASSOCIATION WITH VIT CHENNAI VIBRANCE 2027
          </p>
          <p className="mt-3 font-poster text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.95] text-cream">
            {SITE.title}
          </p>
          <p className="mt-3 font-condensed text-[11px] leading-relaxed tracking-[0.22em] text-cream/55 uppercase">
            STORIES &nbsp;•&nbsp; CULTURES &nbsp;•&nbsp; LANGUAGES &nbsp;•&nbsp;
            {SITE.institution} &nbsp;•&nbsp; OFFICIAL SPONSORSHIP PROPOSAL
          </p>
        </div>

        {/* Footer Nav & Back to Top */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-cream/15 pt-8 md:flex-row">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-condensed text-xs tracking-[0.18em] text-cream/70 uppercase transition hover:text-mustard"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            className="inline-flex items-center gap-2 border border-mustard/45 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-mustard uppercase transition hover:bg-mustard hover:text-charcoal"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back To Top
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center font-mono text-[10px] tracking-[0.16em] text-cream/45 uppercase sm:flex-row sm:text-left">
          <span>© 2027 TENTKOTTA × FILM SOCIETY · VIT CHENNAI</span>
          <span>FIN · END OF REEL</span>
        </div>
      </div>
    </footer>
  );
}
