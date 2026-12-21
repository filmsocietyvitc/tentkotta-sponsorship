"use client";

import React from "react";

/**
 * Bespoke Atmospheric 35mm Cinema Projector & Tungsten Beam Artwork
 * Used as the full-screen Hero backdrop (zero external image dependency).
 */
export function HeroProjectorArt() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-charcoal-deep">
      {/* Deep burgundy velvet curtain ambient side washes */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#4a1419]/70 via-[#641e24]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#4a1419]/70 via-[#641e24]/25 to-transparent"
      />

      {/* Warm tungsten overhead marquee glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[42%] h-[680px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(213,164,65,0.22)_0%,rgba(198,106,54,0.12)_35%,rgba(100,30,36,0.08)_60%,transparent_75%)]"
      />

      {/* Precision SVG Vector Cinema Hall & 35mm Projector Beam */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-80"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#F1E4C8" stopOpacity="0.34" />
            <stop offset="35%" stopColor="#D5A441" stopOpacity="0.2" />
            <stop offset="72%" stopColor="#C66A36" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#211E1A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beamTopGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D5A441" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#F1E4C8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#D5A441" stopOpacity="0.02" />
          </linearGradient>
          <radialGradient id="lensFlare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4D6" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#D5A441" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#C66A36" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle arched cinema ceiling ribs */}
        <path
          d="M120 900 C180 180, 1260 180, 1320 900"
          stroke="#D5A441"
          strokeOpacity="0.08"
          strokeWidth="2"
        />
        <path
          d="M250 900 C300 280, 1140 280, 1190 900"
          stroke="#F1E4C8"
          strokeOpacity="0.06"
          strokeWidth="1.5"
        />

        {/* Velvet curtain pleated drapes on left & right */}
        {[0, 46, 92, 138, 184].map((x) => (
          <path
            key={`l-${x}`}
            d={`M${x} 0 Q${x + 28} 450 ${x + 6} 900`}
            stroke="#641E24"
            strokeOpacity="0.45"
            strokeWidth="26"
          />
        ))}
        {[1440, 1394, 1348, 1302, 1256].map((x) => (
          <path
            key={`r-${x}`}
            d={`M${x} 0 Q${x - 28} 450 ${x - 6} 900`}
            stroke="#641E24"
            strokeOpacity="0.45"
            strokeWidth="26"
          />
        ))}

        {/* Volumetric Projector Light Cone crossing from bottom-left */}
        <polygon points="180,395 1460,30 1460,760" fill="url(#beamGrad)" />
        <polygon points="180,395 1460,120 1460,640" fill="url(#beamTopGlow)" />

        {/* Subtle light rays inside beam */}
        <line x1="180" y1="395" x2="1440" y2="170" stroke="#F1E4C8" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="180" y1="395" x2="1440" y2="395" stroke="#D5A441" strokeOpacity="0.07" strokeWidth="1" />
        <line x1="180" y1="395" x2="1440" y2="610" stroke="#F1E4C8" strokeOpacity="0.07" strokeWidth="1" />

        {/* Vintage 35mm Projector Silhouette (Left Midground) */}
        <g opacity="0.58" transform="translate(-10, 185)">
          {/* Reels */}
          <circle cx="98" cy="112" r="56" stroke="#D5A441" strokeOpacity="0.5" strokeWidth="4" fill="#151310" />
          <circle cx="98" cy="112" r="44" stroke="#F1E4C8" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="98" cy="112" r="14" stroke="#D5A441" strokeOpacity="0.6" strokeWidth="2.5" />
          <circle cx="98" cy="80" r="11" fill="#211E1A" stroke="#D5A441" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="98" cy="144" r="11" fill="#211E1A" stroke="#D5A441" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="66" cy="112" r="11" fill="#211E1A" stroke="#D5A441" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="130" cy="112" r="11" fill="#211E1A" stroke="#D5A441" strokeOpacity="0.35" strokeWidth="1.5" />

          <circle cx="38" cy="198" r="40" stroke="#D5A441" strokeOpacity="0.35" strokeWidth="3.5" fill="#151310" />
          <circle cx="38" cy="198" r="10" stroke="#D5A441" strokeOpacity="0.45" strokeWidth="2" />

          {/* Projector Body */}
          <rect x="64" y="168" width="106" height="84" rx="4" fill="#151310" stroke="#D5A441" strokeOpacity="0.4" strokeWidth="2" />
          <path d="M170 190 L206 184 L206 236 L170 230 Z" fill="#1B1714" stroke="#D5A441" strokeOpacity="0.5" strokeWidth="2" />
          {/* Pedestal */}
          <path d="M84 252 L60 720 L166 720 L144 252 Z" fill="#151310" stroke="#D5A441" strokeOpacity="0.16" strokeWidth="1.5" />
        </g>

        {/* Projector Lens Flare */}
        <circle cx="188" cy="395" r="46" fill="url(#lensFlare)" />
        <circle cx="188" cy="395" r="8" fill="#FFF7E2" fillOpacity="0.92" />

        {/* Subtle Audience Theatre Seat Silhouettes at bottom edge */}
        <path
          d="M0 900 L0 835 Q35 812 70 835 Q110 808 150 835 Q195 812 240 838 Q290 806 340 836 Q390 812 440 838 Q490 810 540 836 Q595 812 650 838 Q705 806 760 836 Q815 812 870 838 Q925 810 980 838 Q1035 810 1090 836 Q1145 812 1200 838 Q1255 808 1310 836 Q1370 810 1440 838 L1440 900 Z"
          fill="#151310"
          fillOpacity="0.92"
        />

        {/* Floating warm cinema dust motes inside the beam */}
        {[
          [320, 360, 2],
          [420, 330, 1.5],
          [510, 410, 2.2],
          [600, 290, 1.5],
          [690, 460, 1.8],
          [780, 340, 2.4],
          [860, 250, 1.4],
          [940, 430, 1.8],
          [1030, 310, 2],
          [1120, 490, 1.5],
          [1210, 270, 2.2],
          [1280, 410, 1.6],
          [460, 465, 1.3],
          [730, 225, 1.4],
          [1010, 520, 1.8],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#F1E4C8" fillOpacity={0.32 + (i % 3) * 0.14} />
        ))}
      </svg>
    </div>
  );
}

/**
 * Vintage 90s Indian Cinema Screen-Print Mood Poster Artworks
 * Strictly visual — NO fabricated movie titles or unconfirmed language names.
 */
export function PosterMoodArt({ variant }: { variant: "drama" | "music" | "horizon" }) {
  if (variant === "drama") {
    return (
      <svg
        viewBox="0 0 360 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect width="360" height="480" fill="#641E24" />
        {/* Vintage starburst cream sky */}
        <circle cx="180" cy="190" r="148" fill="#F1E4C8" fillOpacity="0.92" />
        <circle cx="180" cy="190" r="120" fill="#D5A441" fillOpacity="0.32" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * Math.PI) / 8;
          const x2 = 180 + Math.cos(angle) * 260;
          const y2 = 190 + Math.sin(angle) * 260;
          return (
            <line
              key={i}
              x1="180"
              y1="190"
              x2={x2}
              y2={y2}
              stroke="#C66A36"
              strokeOpacity="0.16"
              strokeWidth="12"
            />
          );
        })}
        {/* Dramatic curtain side drapes */}
        <path d="M0 0 H74 Q42 220 0 420 Z" fill="#461318" />
        <path d="M360 0 H286 Q318 220 360 420 Z" fill="#461318" />
        {/* Giant classic 35mm reel monument */}
        <circle cx="180" cy="190" r="92" fill="#211E1A" />
        <circle cx="180" cy="190" r="82" stroke="#D5A441" strokeWidth="3" strokeDasharray="8 6" />
        <circle cx="180" cy="145" r="21" fill="#F1E4C8" />
        <circle cx="180" cy="235" r="21" fill="#F1E4C8" />
        <circle cx="135" cy="190" r="21" fill="#F1E4C8" />
        <circle cx="225" cy="190" r="21" fill="#F1E4C8" />
        <circle cx="180" cy="190" r="14" fill="#C66A36" />
        {/* Unspooling film ribbon */}
        <path
          d="M254 246 Q310 310 220 360 T110 438"
          stroke="#211E1A"
          strokeWidth="22"
          fill="none"
        />
        <path
          d="M254 246 Q310 310 220 360 T110 438"
          stroke="#D5A441"
          strokeWidth="2"
          strokeDasharray="6 8"
          fill="none"
        />
        {/* Stage base */}
        <rect x="0" y="400" width="360" height="80" fill="#211E1A" />
        <rect x="20" y="20" width="320" height="440" stroke="#D5A441" strokeWidth="2" strokeOpacity="0.65" />
      </svg>
    );
  }

  if (variant === "music") {
    return (
      <svg
        viewBox="0 0 360 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect width="360" height="480" fill="#344B3C" />
        {/* Concentric retro orange & mustard vinyl/VHS arcs */}
        <circle cx="180" cy="205" r="165" fill="#24352A" />
        <circle cx="180" cy="205" r="128" fill="#C66A36" fillOpacity="0.88" />
        <circle cx="180" cy="205" r="96" fill="#D5A441" fillOpacity="0.95" />
        <circle cx="180" cy="205" r="64" fill="#F1E4C8" />
        {/* VHS Cassette Silhouette tilted */}
        <g transform="translate(56, 152) rotate(-7)">
          <rect width="248" height="148" rx="6" fill="#211E1A" stroke="#F1E4C8" strokeWidth="2.5" />
          <rect x="18" y="20" width="212" height="58" rx="2" fill="#F1E4C8" />
          <rect x="18" y="20" width="212" height="16" fill="#C66A36" />
          <rect x="18" y="36" width="212" height="8" fill="#641E24" />
          {/* Two tape spools */}
          <circle cx="76" cy="108" r="24" fill="#151310" stroke="#D5A441" strokeWidth="3" />
          <circle cx="76" cy="108" r="9" fill="#F1E4C8" />
          <circle cx="172" cy="108" r="24" fill="#151310" stroke="#D5A441" strokeWidth="3" />
          <circle cx="172" cy="108" r="9" fill="#F1E4C8" />
          <rect x="108" y="94" width="32" height="28" fill="#344B3C" opacity="0.65" />
        </g>
        {/* Unspooling magnetic tape curves */}
        <path
          d="M90 315 C140 370, 260 320, 315 395"
          stroke="#211E1A"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M210 300 C250 385, 110 390, 48 445"
          stroke="#211E1A"
          strokeWidth="5"
          fill="none"
        />
        {/* Decorative marigold diamonds */}
        {[[68, 86], [294, 78], [286, 360]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="9" fill="#D5A441" />
        ))}
        <rect x="20" y="20" width="320" height="440" stroke="#F1E4C8" strokeWidth="2" strokeOpacity="0.55" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="duskSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#211E1A" />
          <stop offset="42%" stopColor="#641E24" />
          <stop offset="76%" stopColor="#C66A36" />
          <stop offset="100%" stopColor="#D5A441" />
        </linearGradient>
      </defs>
      <rect width="360" height="480" fill="url(#duskSky)" />
      {/* Setting sun disc */}
      <circle cx="180" cy="285" r="88" fill="#F1E4C8" fillOpacity="0.92" />
      {/* Horizon lines across sun */}
      {[296, 314, 330, 344].map((y) => (
        <rect key={y} x="70" y={y} width="220" height="6" fill="#C66A36" fillOpacity="0.7" />
      ))}
      {/* Open-air cinema screen monolith */}
      <rect x="64" y="138" width="232" height="126" fill="#211E1A" stroke="#D5A441" strokeWidth="4" />
      <rect x="74" y="148" width="212" height="106" fill="#F1E4C8" fillOpacity="0.14" />
      <polygon points="74,254 180,148 286,254" fill="#D5A441" fillOpacity="0.2" />
      {/* Marquee bulbs along bottom of screen */}
      {Array.from({ length: 11 }).map((_, i) => (
        <circle key={i} cx={82 + i * 19.6} cy="264" r="3.5" fill="#FFF4D6" />
      ))}
      {/* Stylized palm/city silhouettes */}
      <path
        d="M0 365 L0 322 Q45 292 80 340 L118 338 L140 318 L180 340 L220 325 L268 338 Q305 288 360 320 L360 480 L0 480 Z"
        fill="#211E1A"
      />
      {/* 35mm Sprocket border left & right */}
      {Array.from({ length: 11 }).map((_, i) => (
        <React.Fragment key={i}>
          <rect x="12" y={28 + i * 40} width="14" height="22" rx="2" fill="#F1E4C8" fillOpacity="0.35" />
          <rect x="334" y={28 + i * 40} width="14" height="22" rx="2" fill="#F1E4C8" fillOpacity="0.35" />
        </React.Fragment>
      ))}
      {/* Projection light cone */}
      <polygon points="180,458 76,258 284,258" fill="#F1E4C8" fillOpacity="0.08" />
    </svg>
  );
}
