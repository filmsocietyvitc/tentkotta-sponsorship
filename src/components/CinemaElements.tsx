"use client";

import React from "react";
import { Film, ImagePlus } from "lucide-react";

/**
 * 35mm Film-Strip Sprocket Horizontal Divider
 */
export function FilmStripDivider({
  label,
  variant = "dark",
}: {
  label?: string;
  variant?: "dark" | "burgundy";
}) {
  return (
    <div
      className={`relative w-full select-none overflow-hidden border-y border-mustard/25 ${
        variant === "burgundy" ? "bg-burgundy-deep" : "bg-charcoal-deep"
      }`}
    >
      <div className="film-sprockets-x h-3.5 w-full opacity-80" />
      {label ? (
        <div className="flex items-center justify-between gap-4 border-y border-cream/10 px-4 py-1.5 font-mono text-[10px] tracking-[0.26em] text-mustard/85 uppercase sm:px-8">
          <span className="truncate">● {label}</span>
          <span className="hidden sm:inline text-cream/55">
            35MM · KODAK EASTMAN · TENTKOTTA &apos;27
          </span>
          <span className="shrink-0 text-retroOrange">SP ▸</span>
        </div>
      ) : null}
      <div className="film-sprockets-x h-3.5 w-full opacity-80" />
    </div>
  );
}

/**
 * Minimal Classic 35mm Film Reel SVG Ornament
 */
export function FilmReelSvg({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.65" />
      <circle cx="50" cy="50" r="11" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="3.5" fill="currentColor" />
      <circle cx="50" cy="24" r="9.5" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="50" cy="76" r="9.5" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="24" cy="50" r="9.5" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="76" cy="50" r="9.5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Vintage Perforated Cinema Ticket Button
 */
export function TicketButton({
  children,
  href,
  onClick,
  variant = "mustard",
  className = "",
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "mustard" | "burgundy" | "outline-cream" | "charcoal";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const styles = {
    mustard:
      "bg-mustard text-charcoal hover:bg-mustard-light border-charcoal/20 shadow-ticket",
    burgundy:
      "bg-burgundy text-cream hover:bg-burgundy-light border-mustard/35 shadow-ticket",
    "outline-cream":
      "bg-transparent text-cream border-cream/65 hover:border-mustard hover:text-mustard",
    charcoal:
      "bg-charcoal text-cream hover:bg-charcoal-soft border-mustard/40 shadow-ticket",
  }[variant];

  const base = `group relative inline-flex items-center justify-center gap-2.5 border px-6 py-3.5 font-condensed text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard disabled:opacity-55 disabled:cursor-not-allowed ${styles} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 border border-dashed border-current opacity-35"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ticket-notches`} onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ticket-notches`}
    >
      {inner}
    </button>
  );
}

/**
 * Vintage Section Eyebrow Stamp
 */
export function SectionEyebrow({
  number,
  label,
  tone = "dark",
}: {
  number: string;
  label: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase ${
        tone === "light" ? "text-mustard" : "text-burgundy"
      }`}
    >
      <span
        className={`border px-2 py-0.5 font-semibold ${
          tone === "light"
            ? "border-mustard/50 bg-mustard/10 text-mustard"
            : "border-burgundy/40 bg-burgundy/5 text-burgundy"
        }`}
      >
        SEC {number}
      </span>
      <span
        className={`h-px w-8 ${tone === "light" ? "bg-mustard/50" : "bg-burgundy/40"}`}
      />
      <span>{label}</span>
    </div>
  );
}

/**
 * Clearly Labelled Archival Photograph Placeholder Frame
 * Never mimics fake photography — communicates exact replacement slot honestly.
 */
export function ArchivePlaceholderFrame({
  frameCode,
  title,
  expectedPath,
  tone = "dark",
  compact = false,
}: {
  frameCode: string;
  title: string;
  expectedPath: string;
  tone?: "dark" | "cream";
  compact?: boolean;
}) {
  const isDark = tone === "dark";
  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-5 text-center ${
        isDark
          ? "bg-gradient-to-br from-[#2B2520] via-[#211E1A] to-[#171411] text-cream"
          : "bg-gradient-to-br from-[#E9D9B8] via-[#E1CFA8] to-[#D8C294] text-charcoal"
      }`}
    >
      {/* Subtle diagonal drafting grid lines */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-20 ${
          isDark
            ? "bg-[repeating-linear-gradient(135deg,transparent,transparent_18px,rgba(213,164,65,0.18)_18px,rgba(213,164,65,0.18)_19px)]"
            : "bg-[repeating-linear-gradient(135deg,transparent,transparent_18px,rgba(100,30,36,0.14)_18px,rgba(100,30,36,0.14)_19px)]"
        }`}
      />

      {/* Corner registration crop marks */}
      <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-mustard/60" />
      <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-mustard/60" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-mustard/60" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-mustard/60" />

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`mb-2.5 flex h-11 w-11 items-center justify-center border ${
            isDark
              ? "border-mustard/50 bg-burgundy/35 text-mustard"
              : "border-burgundy/40 bg-cream/70 text-burgundy"
          }`}
        >
          {compact ? (
            <Film className="h-5 w-5" />
          ) : (
            <ImagePlus className="h-5 w-5" />
          )}
        </div>

        <span
          className={`font-mono text-[10px] tracking-[0.22em] uppercase ${
            isDark ? "text-mustard" : "text-burgundy"
          }`}
        >
          {frameCode} · PHOTO PLACEHOLDER
        </span>
        <p
          className={`mt-1.5 font-display font-semibold leading-snug ${
            compact ? "text-sm" : "text-base sm:text-lg"
          }`}
        >
          {title}
        </p>
        <p
          className={`mt-2 max-w-[240px] border px-2.5 py-1 font-mono text-[10px] leading-tight break-all ${
            isDark
              ? "border-cream/20 bg-charcoal-deep/70 text-cream/70"
              : "border-charcoal/20 bg-cream/70 text-charcoal/75"
          }`}
        >
          ADD: {expectedPath}
        </p>
      </div>
    </div>
  );
}
