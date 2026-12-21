export type VisibilityCategory = "All" | "On-Ground" | "On-Screen" | "Digital & Merch";

export interface BrandPlacement {
  id: string;
  plateNumber: string;
  title: string;
  category: Exclude<VisibilityCategory, "All">;
  mockupType:
    | "entrance"
    | "ticket"
    | "screen"
    | "standee"
    | "digital"
    | "instagram"
    | "stall"
    | "sampling"
    | "merch";
  summary: string;
  specNote: string;
}

/**
 * PROPOSED BRAND VISIBILITY OPPORTUNITIES
 * All placements are illustrative proposals open for discussion with prospective sponsors.
 */
export const BRAND_PLACEMENTS: BrandPlacement[] = [
  {
    id: "entrance",
    plateNumber: "PLATE 01",
    title: "Event Entrance Branding",
    category: "On-Ground",
    mockupType: "entrance",
    summary:
      "First-impression marquee archway welcoming attendees walking into the Tentkotta screening precinct.",
    specNote: "Proposed placement · dimensions & scope open for discussion.",
  },
  {
    id: "ticket",
    plateNumber: "PLATE 02",
    title: "Ticket Branding",
    category: "On-Ground",
    mockupType: "ticket",
    summary:
      "Vintage perforated cinema stubs kept as souvenirs — pairing partner branding with optional offer space.",
    specNote: "Proposed placement · layout & print run finalized with partners.",
  },
  {
    id: "screen",
    plateNumber: "PLATE 03",
    title: "On-Screen Advertisements",
    category: "On-Screen",
    mockupType: "screen",
    summary:
      "Pre-show title slates, static sponsor frames, and short video spots before screenings and during intermissions.",
    specNote: "Proposed placement · duration & frequency customizable.",
  },
  {
    id: "standee",
    plateNumber: "PLATE 04",
    title: "Standee Placements",
    category: "On-Ground",
    mockupType: "standee",
    summary:
      "Strategic vertical standees lining ticketing queues, lobby walkways, and audience seating corridors.",
    specNote: "Proposed placement · count & locations agreed upon discussion.",
  },
  {
    id: "digital",
    plateNumber: "PLATE 05",
    title: "Digital Promotions",
    category: "Digital & Merch",
    mockupType: "digital",
    summary:
      "Co-branded digital teasers, screening schedule graphics, and announcement posters shared across club channels.",
    specNote: "Proposed placement · schedule & creative guidelines customizable.",
  },
  {
    id: "instagram",
    plateNumber: "PLATE 06",
    title: "Instagram Campaigns",
    category: "Digital & Merch",
    mockupType: "instagram",
    summary:
      "Story features, countdown posts, collaborative reels, and event-day recap tags reaching student feeds.",
    specNote: "Proposed placement · deliverable count agreed with our team.",
  },
  {
    id: "stall",
    plateNumber: "PLATE 07",
    title: "Branded Stalls",
    category: "On-Ground",
    mockupType: "stall",
    summary:
      "Dedicated booth or kiosk footprint styled to blend naturally with our retro cinema lobby aesthetic.",
    specNote: "Proposed placement · setup & campus approvals coordinated together.",
  },
  {
    id: "sampling",
    plateNumber: "PLATE 08",
    title: "Product Sampling",
    category: "On-Ground",
    mockupType: "sampling",
    summary:
      "Direct hands-on product distribution at check-in, refreshment counters, or seated movie-night welcome kits.",
    specNote: "Proposed placement · subject to campus approval & volume.",
  },
  {
    id: "merch",
    plateNumber: "PLATE 09",
    title: "Event Merchandise",
    category: "Digital & Merch",
    mockupType: "merch",
    summary:
      "Optional visibility on vintage-styled tees, tote bags, badges, or collectible mini-posters.",
    specNote: "Proposed placement · production scope finalized with partners.",
  },
];
