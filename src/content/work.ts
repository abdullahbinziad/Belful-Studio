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
    tone: "#153c4c",
  },
  { title: "Product launch commercial", category: "TVC", tone: "#244d57" },
  { title: "Company profile film", category: "Corporate", tone: "#153c4c" },
  { title: "Annual conference live stream", category: "Live Stream", tone: "#173e50" },
  { title: "Asif & Ishrar: Elegant Nikkah (Full Film)", category: "Wedding", youtubeId: "WJ7xCvzMb5c", tone: "#542a38" },
  { title: "E-commerce catalogue shoot", category: "Product", tone: "#1d494e" },
  { title: "Award night coverage", category: "Event", tone: "#254d58" },
  { title: "Eid campaign OVC", category: "TVC", tone: "#113849" },
  { title: "Samir & Oishee: Wedding Cinematography", category: "Wedding", youtubeId: "Bm6i0EYXof0", tone: "#294d58" },
  { title: "Takey Olpo Kachhe Dakchhi: Couple Film", category: "Wedding", youtubeId: "pFqCjWsR7PI", tone: "#173e50" },
  { title: "Pooja & Ravi: Varmala Reel", category: "Wedding", youtubeId: "S1rfKozd0x8", tone: "#234d54" },
  { title: "Vasudha & Ashish: Baby Shower Highlights", category: "Wedding", youtubeId: "U8crcPhUn04", tone: "#542a38" },
  { title: "Hrutvija & Arjun: Wedding Teaser", category: "Wedding", youtubeId: "ZZCY6CHKYJU", tone: "#134556" },
  { title: "Factory walkthrough", category: "Corporate", tone: "#1c454d" },
];

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
