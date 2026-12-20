// Set `price` to a number (in BDT) to show "From ৳…". Leave it null to show
// "Custom quote". Prices are not invented here: fill them in when decided.

export type Package = {
  name: string;
  concern: "studio" | "wedding";
  price: number | null;
  unit?: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const packages: Package[] = [
  {
    name: "Starter Reels",
    concern: "studio",
    price: null,
    unit: "per month",
    blurb: "Consistent short-form content for brands getting started.",
    features: ["8 short vertical videos", "1 batch shoot day", "Captions and branded intro", "Content calendar"],
  },
  {
    name: "Brand Film",
    concern: "studio",
    price: null,
    unit: "per project",
    blurb: "A corporate or promotional film that tells your story.",
    features: [
      "Concept and script",
      "1 shoot day, cinema camera",
      "Up to 3 minute film",
      "2 social cut-downs",
      "Bangla and English subtitles",
    ],
    featured: true,
  },
  {
    name: "TVC Production",
    concern: "studio",
    price: null,
    unit: "per project",
    blurb: "Broadcast-ready commercials with full creative and crew.",
    features: [
      "Creative concept and storyboard",
      "Casting and locations",
      "Full crew and lighting",
      "15s / 30s / 60s versions",
      "Vertical versions for social",
    ],
  },
  {
    name: "Live Stream",
    concern: "studio",
    price: null,
    unit: "per event",
    blurb: "Multi-camera streaming for events that cannot fail.",
    features: ["3 camera switching", "Facebook / YouTube / Zoom", "Live graphics", "Backup internet", "Full recording"],
  },
  {
    name: "Silver",
    concern: "wedding",
    price: null,
    unit: "per event",
    blurb: "One event, beautifully covered.",
    features: ["1 photographer", "1 cinematographer", "Edited photos", "Cinematic trailer"],
  },
  {
    name: "Gold",
    concern: "wedding",
    price: null,
    unit: "per event",
    blurb: "Our most-loved package for the main day.",
    features: [
      "2 photographers",
      "2 cinematographers",
      "Drone coverage",
      "Cinematic trailer and full film",
      "Premium album",
    ],
    featured: true,
  },
  {
    name: "Platinum",
    concern: "wedding",
    price: null,
    unit: "full wedding",
    blurb: "Holud, biye and boubhat, start to finish.",
    features: [
      "Full team on every event",
      "Pre-wedding shoot",
      "Live stream for family abroad",
      "Same-day edit reel",
      "Two premium albums",
    ],
  },
];

export function formatPrice(p: Package) {
  if (p.price == null) return "Custom quote";
  return `From ৳${p.price.toLocaleString("en-IN")}`;
}
