export type GalleryCategory =
  | "All"
  | "Previous Event"
  | "Behind the Scenes"
  | "Cinema Decorations"
  | "Audience Experiences"
  | "Event Preparations";

export interface GalleryItem {
  id: string;
  frameNumber: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  imageSrc: string | null;
  expectedPath: string;
  span: "wide" | "tall" | "standard";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Previous Event",
  "Behind the Scenes",
  "Cinema Decorations",
  "Audience Experiences",
  "Event Preparations",
];

/**
 * AUTHENTIC 2026 ARCHIVAL GALLERY
 * Converted & web-optimised from genuine Tentkotta photography.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    frameNumber: "NEG 01A",
    title: "Housefull Under the Beams",
    category: "Audience Experiences",
    caption:
      "Sunbeams and warm tungsten lamps cutting across the packed screening tent.",
    imageSrc: "/images/2026/editorial-feature.jpg",
    expectedPath: "public/images/2026/editorial-feature.jpg",
    span: "wide",
  },
  {
    id: "gal-02",
    frameNumber: "NEG 02B",
    title: "Night Entrance Archway",
    category: "Cinema Decorations",
    caption:
      "Palm-frond fencing, classic film posters, banana stems, and glowing bulbs greeting visitors.",
    imageSrc: "/images/2026/entrance-night.jpg",
    expectedPath: "public/images/2026/entrance-night.jpg",
    span: "standard",
  },
  {
    id: "gal-03",
    frameNumber: "NEG 03A",
    title: "Cheering the Big Screen",
    category: "Audience Experiences",
    caption:
      "Hands raised in the dark as a classic superstar frame lights up the Tentkotta canvas.",
    imageSrc: "/images/2026/big-screen-crowd.jpg",
    expectedPath: "public/images/2026/big-screen-crowd.jpg",
    span: "standard",
  },
  {
    id: "gal-04",
    frameNumber: "NEG 04B",
    title: "The Cinema Legends Hoarding",
    category: "Cinema Decorations",
    caption:
      "Wide dusk view of the painted-style exterior backdrop celebrating Indian cinema icons.",
    imageSrc: "/images/2026/hoarding-backdrop.jpg",
    expectedPath: "public/images/2026/hoarding-backdrop.jpg",
    span: "standard",
  },
  {
    id: "gal-05",
    frameNumber: "NEG 05A",
    title: "Late-Night Screen Setup",
    category: "Event Preparations",
    caption:
      "Ladder shadows stretched across the blank projection screen during final overnight prep.",
    imageSrc: "/images/2026/bts-screen-setup.jpg",
    expectedPath: "public/images/2026/bts-screen-setup.jpg",
    span: "standard",
  },
  {
    id: "gal-06",
    frameNumber: "NEG 06B",
    title: "The Organising Crew at Tentkotta",
    category: "Behind the Scenes",
    caption:
      "The VIT Talkies team gathered beneath the main marquee between screening slots.",
    imageSrc: "/images/2026/crew-group.jpg",
    expectedPath: "public/images/2026/crew-group.jpg",
    span: "wide",
  },
  {
    id: "gal-07",
    frameNumber: "NEG 07A",
    title: "Visiting School Group at the Marquee",
    category: "Previous Event",
    caption:
      "A massive visiting student group gathered under festive bunting flags outside the tent.",
    imageSrc: "/images/2026/event-overview.jpg",
    expectedPath: "public/images/2026/event-overview.jpg",
    span: "standard",
  },
  {
    id: "gal-08",
    frameNumber: "NEG 08B",
    title: "Daytime Screening Inside the Tent",
    category: "Audience Experiences",
    caption:
      "Young students captivated inside the darkened tent with wooden chairs and ceiling projection.",
    imageSrc: "/images/2026/audience-screening.jpg",
    expectedPath: "public/images/2026/audience-screening.jpg",
    span: "standard",
  },
  {
    id: "gal-09",
    frameNumber: "NEG 09A",
    title: "Evening Guests & Vintage Exit Sign",
    category: "Previous Event",
    caption:
      "Audience and volunteers enjoying snacks by the Tamil/English exit board during a night slot.",
    imageSrc: "/images/2026/evening-audience.jpg",
    expectedPath: "public/images/2026/evening-audience.jpg",
    span: "standard",
  },
  {
    id: "gal-10",
    frameNumber: "NEG 10B",
    title: "Smiles Inside the Tent",
    category: "Behind the Scenes",
    caption:
      "Faculty, guests, and student organisers celebrating the screening together inside the hall.",
    imageSrc: "/images/2026/guests-smiling.jpg",
    expectedPath: "public/images/2026/guests-smiling.jpg",
    span: "standard",
  },
  {
    id: "gal-11",
    frameNumber: "NEG 11A",
    title: "Young Visitors Group Portrait",
    category: "Previous Event",
    caption:
      "A second visiting batch posing enthusiastically before the VIT Talkies cinema wall.",
    imageSrc: "/images/2026/school-group.jpg",
    expectedPath: "public/images/2026/school-group.jpg",
    span: "standard",
  },
  {
    id: "gal-12",
    frameNumber: "NEG 12B",
    title: "Wrap-Up Celebration Cake",
    category: "Behind the Scenes",
    caption:
      "Cutting the Film Society · VIT Talkies cake to mark a memorable edition.",
    imageSrc: "/images/2026/celebration-cake.jpg",
    expectedPath: "public/images/2026/celebration-cake.jpg",
    span: "standard",
  },
];
