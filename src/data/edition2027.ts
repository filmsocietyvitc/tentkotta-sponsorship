export interface Edition2027PosterCard {
  id: string;
  reelTag: string;
  slotTitle: string;
  languageLabel: string;
  scriptAccent: string;
  artworkSrc: string | null;
  moodNote: string;
  accentColor: "mustard" | "orange" | "forest" | "burgundy";
}

export const EDITION_2027_PILLARS = [
  {
    number: "01",
    title: "More Movies",
    description:
      "An expanded multi-slot screening schedule curated to sustain energy across the festival calendar.",
  },
  {
    number: "02",
    title: "Multiple Indian Languages",
    description:
      "Celebrating the full breadth of Indian storytelling traditions. Final language slate to be announced.",
  },
  {
    number: "03",
    title: "Bigger Cinematic Experience",
    description:
      "Upgraded staging, projection presence, atmospheric lighting, and deeper theatre-inspired production design.",
  },
  {
    number: "04",
    title: "More Diverse Selections",
    description:
      "Spanning eras, moods, and genres so every corner of the audience finds a story that resonates.",
  },
  {
    number: "05",
    title: "Expanded Audience Experience",
    description:
      "Richer pre-show engagement, photo stops, optional branded touchpoints, and interactive cinema-lobby zones.",
  },
] as const;

/**
 * 2027 VISION COLLAGE
 * Uses real 3:4 framed photographs from Tentkotta's 2026 edition as the baseline vision for 2027.
 */
export const EDITION_2027_POSTERS: Edition2027PosterCard[] = [
  {
    id: "slot-01",
    reelTag: "REEL 01 · ENTRANCE",
    slotTitle: "GRAND MARQUEE & ENTRY",
    languageLabel: "2026 BASE · 2027 UPGRADE",
    scriptAccent: "I",
    artworkSrc: "/images/posters/concept-2027-entrance.jpg",
    moodNote:
      "Built on our 2026 palm-frond entrance archway — planning upgraded marquee lighting, poster displays, and vintage hospitality for 2027.",
    accentColor: "mustard",
  },
  {
    id: "slot-02",
    reelTag: "REEL 02 · THE HALL",
    slotTitle: "EXPANDED SCREENING TENT",
    languageLabel: "2026 ARCHIVE · SLATE SOON",
    scriptAccent: "II",
    artworkSrc: "/images/posters/concept-2027-hall.jpg",
    moodNote:
      "Built on our 2026 tent interior — envisioning stronger staging, projection presence, and richer theatre ambience for 2027.",
    accentColor: "orange",
  },
  {
    id: "slot-03",
    reelTag: "REEL 03 · THE GROUNDS",
    slotTitle: "FESTIVAL PAVILION & LOBBY",
    languageLabel: "OPEN FOR PARTNERSHIPS",
    scriptAccent: "III",
    artworkSrc: "/images/posters/concept-2027-grounds.jpg",
    moodNote:
      "Built on our 2026 exterior marquee — planning expanded bunting, photo stops, and optional sponsor lobby zones for 2027.",
    accentColor: "forest",
  },
];
