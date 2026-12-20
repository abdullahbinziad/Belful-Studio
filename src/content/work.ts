// Portfolio entries. These are placeholders that show the layout: replace
// them with real projects (title, client, year, video link, cover image).

export const workCategories = [
  "TVC",
  "Corporate",
  "Live Stream",
  "Event",
  "Product",
  "Wedding",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export type WorkItem = {
  title: string;
  category: WorkCategory;
  client?: string;
  year?: string;
  videoUrl?: string; // YouTube link
  cover?: string; // /images/work/... once real images are added
  tone: string; // placeholder colour for the frame until a cover exists
};

export const work: WorkItem[] = [
  { title: "Product launch commercial", category: "TVC", tone: "#3b2a1a" },
  { title: "Company profile film", category: "Corporate", tone: "#1d2a33" },
  { title: "Annual conference live stream", category: "Live Stream", tone: "#2b1d33" },
  { title: "Gaye holud highlights", category: "Wedding", tone: "#3a1f24" },
  { title: "E-commerce catalogue shoot", category: "Product", tone: "#22301f" },
  { title: "Award night coverage", category: "Event", tone: "#332b1a" },
  { title: "Eid campaign OVC", category: "TVC", tone: "#1a2633" },
  { title: "Reception cinematic film", category: "Wedding", tone: "#33261d" },
  { title: "Factory walkthrough", category: "Corporate", tone: "#1f2b2b" },
];
