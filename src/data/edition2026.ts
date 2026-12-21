export interface Edition2026Frame {
  id: string;
  frameCode: string;
  title: string;
  caption: string;
  detail: string;
  imageSrc: string | null;
  expectedPath: string;
  category: string;
  aspect: "landscape" | "portrait";
}

/**
 * 2026 EDITION ARCHIVE
 * Populated with verified, web-optimised photographs from Tentkotta at Vibrance 2026.
 */
export const EDITION_2026_FRAMES: Edition2026Frame[] = [
  {
    id: "overview-2026",
    frameCode: "REEL 01 · FR 01A",
    title: "The VIT Talkies Tent & Marquee",
    caption:
      "Festive bunting flags radiating from horn loudspeakers above the cinema legends wall and visiting student crowd.",
    detail: "Converted from IMG_0601.HEIC.",
    imageSrc: "/images/2026/event-overview.jpg",
    expectedPath: "public/images/2026/event-overview.jpg",
    category: "Previous Event",
    aspect: "landscape",
  },
  {
    id: "entrance-2026",
    frameCode: "REEL 01 · FR 04B",
    title: "The Palm-Frond Entrance at Night",
    caption:
      "The iconic VIT Talkies archway dressed with banana stems, classic movie posters, glowing tungsten bulbs, and loudspeakers.",
    detail: "Converted from IMG_0536.HEIC.",
    imageSrc: "/images/2026/entrance-night.jpg",
    expectedPath: "public/images/2026/entrance-night.jpg",
    category: "Entrance & Decor",
    aspect: "portrait",
  },
  {
    id: "big-screen-2026",
    frameCode: "REEL 01 · FR 09A",
    title: "Electric Big-Screen Moments",
    caption:
      "A packed audience cheering with hands raised as a classic superstar scene lights up the projection screen.",
    detail: "From IMG_0559.JPG.",
    imageSrc: "/images/2026/big-screen-crowd.jpg",
    expectedPath: "public/images/2026/big-screen-crowd.jpg",
    category: "Screening",
    aspect: "landscape",
  },
  {
    id: "audience-2026",
    frameCode: "REEL 02 · FR 12A",
    title: "Inside the Tent Screening",
    caption:
      "Classic wooden chairs, ground seating, and a ceiling-mounted projector bringing cinema to young audiences.",
    detail: "Converted from IMG_0574.HEIC.",
    imageSrc: "/images/2026/audience-screening.jpg",
    expectedPath: "public/images/2026/audience-screening.jpg",
    category: "Audience",
    aspect: "landscape",
  },
  {
    id: "hoarding-2026",
    frameCode: "REEL 02 · FR 17B",
    title: "Cinema Legends Backdrop",
    caption:
      "The wide exterior hoarding celebrating iconic figures of Indian cinema under evening dusk lighting.",
    detail: "Converted from IMG_0519.HEIC.",
    imageSrc: "/images/2026/hoarding-backdrop.jpg",
    expectedPath: "public/images/2026/hoarding-backdrop.jpg",
    category: "Decor",
    aspect: "landscape",
  },
  {
    id: "bts-2026",
    frameCode: "REEL 02 · FR 24A",
    title: "After-Hours Setup & Calibration",
    caption:
      "Behind-the-scenes night prep before the tent screen lit up for guests — ladder shadows casting a classic silhouette.",
    detail: "Converted from IMG_0517.HEIC.",
    imageSrc: "/images/2026/bts-screen-setup.jpg",
    expectedPath: "public/images/2026/bts-screen-setup.jpg",
    category: "Preparations",
    aspect: "landscape",
  },
];
