"use client";

import React from "react";
import type { BrandPlacement } from "@/data/brandVisibility";

/**
 * Vintage Advertising Catalogue Visual Mockups
 * Clean architectural diagrams showing how partner brands integrate organically.
 */
export function PlacementMockup({ type }: { type: BrandPlacement["mockupType"] }) {
  switch (type) {
    case "entrance":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#211E1A" />
          {/* Grand Theatre Arch */}
          <rect x="44" y="28" width="192" height="120" fill="#641E24" stroke="#D5A441" strokeWidth="3" />
          <rect x="54" y="38" width="172" height="32" fill="#D5A441" />
          <text x="140" y="59" textAnchor="middle" fill="#211E1A" fontSize="11" fontWeight="700" letterSpacing="2">
            YOUR BRAND × TK &apos;27
          </text>
          {/* Marquee Bulbs */}
          {Array.from({ length: 13 }).map((_, i) => (
            <circle key={i} cx={56 + i * 14} cy="24" r="2.6" fill="#FFF4D6" />
          ))}
          {/* Arch Opening */}
          <path d="M90 148 V98 A50 32 0 0 1 190 98 V148 Z" fill="#151310" stroke="#F1E4C8" strokeWidth="2" />
          <rect x="92" y="138" width="96" height="10" fill="#C66A36" opacity="0.65" />
          <line x1="20" y1="148" x2="260" y2="148" stroke="#F1E4C8" strokeOpacity="0.4" strokeWidth="2" />
        </svg>
      );

    case "ticket":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#344B3C" />
          <g transform="translate(24,38) rotate(-4 116 42)">
            <rect width="232" height="84" fill="#F1E4C8" stroke="#211E1A" strokeWidth="2.5" />
            <circle cx="0" cy="42" r="9" fill="#344B3C" />
            <circle cx="232" cy="42" r="9" fill="#344B3C" />
            <line x1="168" y1="8" x2="168" y2="76" stroke="#641E24" strokeDasharray="4 4" strokeWidth="1.5" />
            <rect x="16" y="14" width="136" height="18" fill="#641E24" />
            <text x="84" y="27" textAnchor="middle" fill="#F1E4C8" fontSize="9" fontWeight="700" letterSpacing="1.8">
              TENTKOTTA &apos;27
            </text>
            <text x="84" y="52" textAnchor="middle" fill="#211E1A" fontSize="10" fontWeight="700">
              SPONSOR LOGO
            </text>
            <text x="84" y="67" textAnchor="middle" fill="#641E24" fontSize="7" letterSpacing="1.2">
              ADMIT ONE · COUPON STUB
            </text>
            <text x="200" y="40" textAnchor="middle" fill="#211E1A" fontSize="7" fontWeight="700">
              NO. 001
            </text>
            <text x="200" y="55" textAnchor="middle" fill="#C66A36" fontSize="7" fontWeight="700">
              PARTNER
            </text>
          </g>
        </svg>
      );

    case "screen":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#151310" />
          {/* Curtains */}
          <rect x="0" y="0" width="26" height="160" fill="#641E24" />
          <rect x="254" y="0" width="26" height="160" fill="#641E24" />
          {/* Cinema Screen */}
          <rect x="38" y="22" width="204" height="106" fill="#F1E4C8" stroke="#D5A441" strokeWidth="3" />
          <rect x="46" y="30" width="188" height="90" fill="none" stroke="#641E24" strokeDasharray="3 3" strokeWidth="1" />
          <text x="140" y="62" textAnchor="middle" fill="#641E24" fontSize="8" letterSpacing="2">
            NOW PRESENTING
          </text>
          <text x="140" y="84" textAnchor="middle" fill="#211E1A" fontSize="14" fontWeight="700" letterSpacing="1.5">
            YOUR BRAND
          </text>
          <text x="140" y="102" textAnchor="middle" fill="#C66A36" fontSize="7.5" letterSpacing="1.4">
            PRE-SHOW &amp; INTERMISSION SPOT
          </text>
          {/* Seat silhouettes */}
          <path d="M36 160 Q58 136 80 160 Q105 136 130 160 Q155 136 180 160 Q205 136 244 160 Z" fill="#211E1A" />
        </svg>
      );

    case "standee":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#E5D3AD" />
          <line x1="0" y1="138" x2="280" y2="138" stroke="#211E1A" strokeWidth="2" />
          {[56, 118, 180].map((x, idx) => (
            <g key={x}>
              <rect x={x} y={24 + (idx === 1 ? -8 : 6)} width="44" height={114 - (idx === 1 ? -8 : 6)} fill={idx === 1 ? "#641E24" : "#211E1A"} stroke="#D5A441" strokeWidth="1.5" />
              <rect x={x + 6} y={40 + (idx === 1 ? -8 : 6)} width="32" height="22" fill="#D5A441" />
              <line x1={x + 8} y1={74 + (idx === 1 ? -8 : 6)} x2={x + 36} y2={74 + (idx === 1 ? -8 : 6)} stroke="#F1E4C8" strokeWidth="2" />
              <line x1={x + 8} y1={84 + (idx === 1 ? -8 : 6)} x2={x + 28} y2={84 + (idx === 1 ? -8 : 6)} stroke="#F1E4C8" strokeOpacity="0.6" strokeWidth="2" />
              <rect x={x - 4} y="136" width="52" height="5" fill="#211E1A" />
            </g>
          ))}
        </svg>
      );

    case "digital":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#211E1A" />
          {/* Retro TV Frame */}
          <rect x="64" y="20" width="152" height="114" rx="10" fill="#641E24" stroke="#D5A441" strokeWidth="2.5" />
          <rect x="76" y="32" width="102" height="86" rx="4" fill="#F1E4C8" />
          <rect x="84" y="42" width="86" height="22" fill="#344B3C" />
          <text x="127" y="57" textAnchor="middle" fill="#D5A441" fontSize="8" fontWeight="700" letterSpacing="1.2">
            DIGITAL POSTER
          </text>
          <rect x="84" y="72" width="86" height="22" fill="#C66A36" opacity="0.25" />
          <text x="127" y="86" textAnchor="middle" fill="#211E1A" fontSize="8" fontWeight="700">
            CO-BRANDED
          </text>
          {/* TV dials */}
          <circle cx="197" cy="52" r="8" fill="#D5A441" />
          <circle cx="197" cy="76" r="8" fill="#D5A441" />
          {[96, 102, 108].map((y) => (
            <line key={y} x1="186" y1={y} x2="208" y2={y} stroke="#F1E4C8" strokeWidth="1.5" />
          ))}
          <line x1="90" y1="134" x2="78" y2="148" stroke="#D5A441" strokeWidth="3" />
          <line x1="190" y1="134" x2="202" y2="148" stroke="#D5A441" strokeWidth="3" />
        </svg>
      );

    case "instagram":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#E5D3AD" />
          {/* Three Story/Reel Cards */}
          {[32, 106, 180].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y={idx === 1 ? 16 : 26}
                width="68"
                height={idx === 1 ? 124 : 110}
                rx="4"
                fill={idx === 0 ? "#641E24" : idx === 1 ? "#211E1A" : "#344B3C"}
                stroke="#D5A441"
                strokeWidth="2"
              />
              <rect x={x + 8} y={idx === 1 ? 26 : 36} width="52" height="5" fill="#F1E4C8" opacity="0.45" />
              <rect x={x + 12} y={idx === 1 ? 48 : 54} width="44" height="44" fill="#D5A441" opacity={idx === 1 ? 0.95 : 0.72} />
              <polygon points={`${x + 29},${idx === 1 ? 61 : 67} ${x + 29},${idx === 1 ? 79 : 85} ${x + 43},${idx === 1 ? 70 : 76}`} fill="#211E1A" />
              <text x={x + 34} y={idx === 1 ? 112 : 114} textAnchor="middle" fill="#F1E4C8" fontSize="6.5" letterSpacing="1">
                {idx === 1 ? "REEL TAG" : "STORY"}
              </text>
            </g>
          ))}
        </svg>
      );

    case "stall":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#211E1A" />
          {/* Striped Retro Concession Canopy */}
          <rect x="48" y="30" width="184" height="24" fill="#641E24" stroke="#D5A441" strokeWidth="2" />
          <text x="140" y="46" textAnchor="middle" fill="#F1E4C8" fontSize="9.5" fontWeight="700" letterSpacing="2">
            PARTNER KIOSK
          </text>
          {[48, 78, 108, 138, 168, 198].map((x, idx) => (
            <polygon
              key={x}
              points={`${x},54 ${x + 30},54 ${x + 26},72 ${x + 4},72`}
              fill={idx % 2 === 0 ? "#D5A441" : "#F1E4C8"}
            />
          ))}
          <rect x="64" y="72" width="12" height="68" fill="#C66A36" />
          <rect x="204" y="72" width="12" height="68" fill="#C66A36" />
          <rect x="52" y="102" width="176" height="38" fill="#344B3C" stroke="#D5A441" strokeWidth="2" />
          <text x="140" y="125" textAnchor="middle" fill="#F1E4C8" fontSize="9" letterSpacing="1.6">
            BRAND ACTIVATION BOOTH
          </text>
          <line x1="20" y1="140" x2="260" y2="140" stroke="#F1E4C8" strokeOpacity="0.4" strokeWidth="2" />
        </svg>
      );

    case "sampling":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#641E24" />
          {/* Popcorn / Welcome Kit Cups */}
          <polygon points="62,130 50,62 112,62 100,130" fill="#F1E4C8" stroke="#211E1A" strokeWidth="2" />
          {[62, 76, 90].map((x) => (
            <line key={x} x1={x} y1="62" x2={x + (x === 76 ? 0 : x < 76 ? 4 : -4)} y2="130" stroke="#C66A36" strokeWidth="6" />
          ))}
          <rect x="132" y="54" width="90" height="76" fill="#D5A441" stroke="#211E1A" strokeWidth="2" />
          <rect x="144" y="68" width="66" height="46" fill="#211E1A" />
          <text x="177" y="88" textAnchor="middle" fill="#F1E4C8" fontSize="8" fontWeight="700">
            WELCOME
          </text>
          <text x="177" y="102" textAnchor="middle" fill="#D5A441" fontSize="7">
            SAMPLE KIT
          </text>
          <path d="M156 54 Q177 28 198 54" fill="none" stroke="#F1E4C8" strokeWidth="3" />
          <line x1="28" y1="130" x2="252" y2="130" stroke="#F1E4C8" strokeWidth="2" />
        </svg>
      );

    case "merch":
      return (
        <svg viewBox="0 0 280 160" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="160" fill="#E5D3AD" />
          {/* Vintage Tee */}
          <path
            d="M44 40 L76 26 L104 26 L136 40 L124 68 L112 62 L112 134 L68 134 L68 62 L56 68 Z"
            fill="#641E24"
            stroke="#211E1A"
            strokeWidth="2"
          />
          <rect x="76" y="64" width="28" height="24" fill="#D5A441" />
          <text x="90" y="79" textAnchor="middle" fill="#211E1A" fontSize="6" fontWeight="700">
            TK&apos;27
          </text>
          {/* Tote Bag */}
          <path d="M174 60 Q198 22 222 60" fill="none" stroke="#211E1A" strokeWidth="4" />
          <rect x="158" y="58" width="80" height="76" fill="#F1E4C8" stroke="#211E1A" strokeWidth="2" />
          <rect x="172" y="78" width="52" height="32" fill="#344B3C" />
          <text x="198" y="97" textAnchor="middle" fill="#D5A441" fontSize="7" fontWeight="700">
            LOGO
          </text>
        </svg>
      );
  }
}
