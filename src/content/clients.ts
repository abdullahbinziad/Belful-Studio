export const clients = [
  { id: "sosas", name: "SOSAS", label: "সমন্বিত সাংস্কৃতিক সংসদ", website: "https://sosasbd.org/", logo: "/images/clients/sosas.webp" },
  { id: "dhaka-university", name: "University of Dhaka", label: "ঢাকা বিশ্ববিদ্যালয়", website: "https://www.du.ac.bd/", logo: "/images/clients/dhaka-university.webp" },
  { id: "ducsu", name: "DUCSU", label: "ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় ছাত্র সংসদ", website: "https://ducsu.du.ac.bd/", logo: "/images/clients/ducsu.webp" },
  { id: "retina", name: "Retina", label: "Medical & Dental Admission Coaching", website: "https://retinabd.org/", logo: "/images/clients/retina.webp" },
  { id: "saimum", name: "Saimum Shilpigosthi", label: "সাইমুম শিল্পীগোষ্ঠী", website: "https://academy.saimum.org/", logo: "/images/clients/saimum.webp" },
] as const;

export type Client = (typeof clients)[number];
