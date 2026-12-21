export interface SponsorshipTier {
  id: string;
  ticketNumber: string;
  category: string;
  subtitle: string;
  amount: string;
  badgeColor: "mustard" | "orange" | "forest" | "burgundy";
  availabilityNote: string;
  brandVisibility: string[];
  promotionalBenefits: string[];
  onGroundActivations: string[];
}

/**
 * PROPOSED SPONSORSHIP PACKAGES
 * All tiers represent open, customizable proposals for prospective partners.
 * No sponsors are confirmed and no fixed pricing is implied.
 */
export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: "title-partner",
    ticketNumber: "TK-27 / PROPOSAL 01",
    category: "Title Partner",
    subtitle: "Proposed Presenting Association · Customizable",
    amount: "Custom package — discuss with our team",
    badgeColor: "mustard",
    availabilityNote: "Proposed Exclusive Tier · Open for Enquiry",
    brandVisibility: [
      "Proposed co-branding alongside the Tentkotta '27 event title",
      "Proposed priority logo placement on the entrance archway and main screen slate",
      "Proposed prominent placement on event posters, passes, and main backdrop",
    ],
    promotionalBenefits: [
      "Proposed pre-event and post-event digital campaign integration",
      "Proposed featured acknowledgement across official club announcements",
      "Proposed mentions in stage introductions and event wrap-up content",
    ],
    onGroundActivations: [
      "Proposed prime-zone branded stall or experiential booth space",
      "Proposed audience product sampling or welcome-kit integration",
      "Proposed direct engagement moments ahead of headline screenings",
    ],
  },
  {
    id: "powered-by",
    ticketNumber: "TK-27 / PROPOSAL 02",
    category: "Powered By Partner",
    subtitle: "Proposed High-Impact Billing · Customizable",
    amount: "Custom package — discuss with our team",
    badgeColor: "orange",
    availabilityNote: "Proposed Limited Tier · Open for Enquiry",
    brandVisibility: [
      "Proposed 'Powered By' lockup placement on select event collateral",
      "Proposed inclusion on pre-screening visual reels or intermission slides",
      "Proposed branded standees positioned along key lobby pathways",
    ],
    promotionalBenefits: [
      "Proposed tagging and shoutouts across promotional posts and reels",
      "Proposed inclusion in digital sponsorship announcements",
      "Proposed logo presence across event recap content",
    ],
    onGroundActivations: [
      "Proposed dedicated stall or kiosk space near the venue entrance",
      "Proposed interactive contest or audience engagement slot",
      "Proposed promotional flyer or coupon distribution during check-in",
    ],
  },
  {
    id: "associate-partner",
    ticketNumber: "TK-27 / PROPOSAL 03",
    category: "Associate Partner",
    subtitle: "Proposed Festival Association · Customizable",
    amount: "Custom package — discuss with our team",
    badgeColor: "forest",
    availabilityNote: "Proposed Multi-Slot Tier · Open for Enquiry",
    brandVisibility: [
      "Proposed logo inclusion on event posters and partner recognition wall",
      "Proposed select ticket-stub or wristband branding option",
      "Proposed on-screen thank-you credit inclusion",
    ],
    promotionalBenefits: [
      "Proposed collaborative social media story or carousel mention",
      "Proposed inclusion in digital partner roundup communications",
      "Proposed opportunity to contribute branded giveaways",
    ],
    onGroundActivations: [
      "Proposed shared or compact branding counter option",
      "Proposed standee placement inside the screening precinct",
      "Proposed voucher distribution during audience dispersal",
    ],
  },
  {
    id: "beverage-partner",
    ticketNumber: "TK-27 / PROPOSAL 04",
    category: "Beverage Partner",
    subtitle: "Proposed Refreshment Rights · Customizable",
    amount: "Custom package — discuss with our team",
    badgeColor: "orange",
    availabilityNote: "Proposed Category Slot · Open for Enquiry",
    brandVisibility: [
      "Proposed branding around the refreshment or concession counter",
      "Proposed cup, sleeve, or serving-station branding opportunities",
      "Proposed listing as refreshment partner on venue signage",
    ],
    promotionalBenefits: [
      "Proposed feature placement in behind-the-scenes and event-day reels",
      "Proposed intermission reminder slide inclusion",
      "Proposed social media integration tied to the movie-night setting",
    ],
    onGroundActivations: [
      "Proposed on-ground beverage kiosk or sampling activation",
      "Proposed special combo or ticket-linked refreshment offer",
      "Proposed direct product trial opportunities for attendees",
    ],
  },
  {
    id: "experience-partner",
    ticketNumber: "TK-27 / PROPOSAL 05",
    category: "Experience Partner",
    subtitle: "Proposed Interactive Lobby Zone · Customizable",
    amount: "Custom package — discuss with our team",
    badgeColor: "mustard",
    availabilityNote: "Proposed Curated Slot · Open for Enquiry",
    brandVisibility: [
      "Proposed co-branding of a photo booth, retro corner, or lounge zone",
      "Proposed custom thematic props and backdrop branding",
      "Proposed signage guiding attendees toward the experience zone",
    ],
    promotionalBenefits: [
      "Proposed user-generated content tags and event-day story features",
      "Proposed highlight in event photography and recap assets",
      "Proposed digital teaser announcing the themed activity",
    ],
    onGroundActivations: [
      "Proposed creative footprint for an interactive brand moment",
      "Proposed gamified quiz, trivia, or cinema-themed challenge",
      "Proposed instant reward or merchandise drop integration",
    ],
  },
  {
    id: "media-partner",
    ticketNumber: "TK-27 / PROPOSAL 06",
    category: "Media Partner",
    subtitle: "Proposed Editorial & Coverage Collaboration · Barter Optional",
    amount: "Custom package — discuss with our team",
    badgeColor: "burgundy",
    availabilityNote: "Proposed Barter / Hybrid · Open for Enquiry",
    brandVisibility: [
      "Proposed Media Partner logo on official collateral and credit reel",
      "Proposed acknowledgement across press notes and screening briefs",
      "Proposed media pass and coverage access coordination",
    ],
    promotionalBenefits: [
      "Proposed cross-promotion across partner and club editorial channels",
      "Proposed preview or backstage storytelling access",
      "Proposed co-branded recap article, reel, or highlight package",
    ],
    onGroundActivations: [
      "Proposed on-site vox-pop or audience reaction filming corner",
      "Proposed backstage organiser interview opportunity",
      "Proposed curated screening feature tie-in",
    ],
  },
];
