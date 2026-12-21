export interface AudienceValuePoint {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

/**
 * CONCISE AUDIENCE VALUE SUMMARY
 * Uses only supported qualitative facts about Tentkotta at VIT Chennai's Vibrance festival.
 * No unverified attendance, reach, or screening numbers are included.
 */
export const AUDIENCE_VALUE_POINTS: AudienceValuePoint[] = [
  {
    id: "setting",
    eyebrow: "THE SETTING",
    title: "VIT Chennai · Vibrance 2027",
    description:
      "Hosted inside VIT Chennai's flagship cultural festival, bringing together campus life and festival visitors in a single cinema venue.",
  },
  {
    id: "attention",
    eyebrow: "ATTENTION",
    title: "Focused, Shared Viewing",
    description:
      "An intentional tent-cinema format where audiences sit together with minimal distractions before and between screenings.",
  },
  {
    id: "reach-type",
    eyebrow: "CULTURAL FIT",
    title: "Multi-Regional Campus Appeal",
    description:
      "Built around Indian cinema across traditions — a natural setting for youth-focused, lifestyle, food, beverage, and media brands.",
  },
  {
    id: "format",
    eyebrow: "INTEGRATION",
    title: "On-Ground & Digital Touchpoints",
    description:
      "Flexible placement concepts spanning the entrance, ticket stubs, screen slates, lobby zones, and club social channels.",
  },
];

export const AUDIENCE_HIGHLIGHTS = [
  {
    title: "Pan-India Student Community",
    description:
      "Students hailing from states across India, bringing varied tastes, purchasing habits, and cultural perspectives.",
  },
  {
    title: "Diverse Linguistic & Cultural Roots",
    description:
      "Cinema acts as a shared bridge across regional backgrounds, opening natural conversations for inclusive brands.",
  },
  {
    title: "Vibrance Festival Attendees",
    description:
      "Celebratory campus footfall exploring curated experiences, showcases, and partner zones throughout the festival.",
  },
  {
    title: "Broader University Ecosystem",
    description:
      "Beyond students — spanning faculty, organising collectives, student clubs, and visiting festival participants.",
  },
  {
    title: "Direct Brand Engagement",
    description:
      "Unlike passive banner ads, cinema captures focused, distraction-free attention for meaningful product discovery.",
  },
] as const;
