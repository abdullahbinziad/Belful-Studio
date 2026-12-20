// Portfolio entries. These are placeholders that show the layout: replace
// them with real projects (title, client, year, video link, cover image).

export const workCategories = [
  "TVC",
  "Corporate",
  "Live Stream",
  "Event",
  "Product",
  "Wedding",
  "News Media",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export type WorkItem = {
  title: string;
  category: WorkCategory;
  client?: string; // shown under the title, e.g. the media partner
  year?: string;
  videoUrl?: string; // YouTube link
  youtubeId?: string; // YouTube video id: shows the real thumbnail and plays inline
  cover?: string; // /images/work/... once real images are added
  tone: string; // placeholder colour for the frame until a cover exists
};

export const work: WorkItem[] = [
  {
    title: "Interview: Nazrul Islam Bhuiyan, Ashiyan Group",
    category: "News Media",
    client: "Daily Manobkantha",
    youtubeId: "yUt2RX_0GwY",
    tone: "#1d2a33",
  },
  { title: "Product launch commercial", category: "TVC", tone: "#3b2a1a" },
  { title: "Company profile film", category: "Corporate", tone: "#1d2a33" },
  { title: "Annual conference live stream", category: "Live Stream", tone: "#2b1d33" },
  { title: "Asif & Ishrar: Elegant Nikkah (Full Film)", category: "Wedding", youtubeId: "WJ7xCvzMb5c", tone: "#3a1f24" },
  { title: "E-commerce catalogue shoot", category: "Product", tone: "#22301f" },
  { title: "Award night coverage", category: "Event", tone: "#332b1a" },
  { title: "Eid campaign OVC", category: "TVC", tone: "#1a2633" },
  { title: "Samir & Oishee: Wedding Cinematography", category: "Wedding", youtubeId: "Bm6i0EYXof0", tone: "#33261d" },
  { title: "Takey Olpo Kachhe Dakchhi: Couple Film", category: "Wedding", youtubeId: "pFqCjWsR7PI", tone: "#2f2032" },
  { title: "Pooja & Ravi: Varmala Reel", category: "Wedding", youtubeId: "S1rfKozd0x8", tone: "#3d2b1e" },
  { title: "Vasudha & Ashish: Baby Shower Highlights", category: "Wedding", youtubeId: "U8crcPhUn04", tone: "#4a1c24" },
  { title: "Hrutvija & Arjun: Wedding Teaser", category: "Wedding", youtubeId: "ZZCY6CHKYJU", tone: "#5b2a22" },
  { title: "Factory walkthrough", category: "Corporate", tone: "#1f2b2b" },
];

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
