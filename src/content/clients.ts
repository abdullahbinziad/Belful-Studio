export const clients = [
  { id: "sosas", name: "SOSAS", label: "সমন্বিত সাংস্কৃতিক সংসদ", website: "https://sosasbd.org/", logo: "/images/clients/sosas.webp" },
  { id: "dhaka-university", name: "University of Dhaka", label: "ঢাকা বিশ্ববিদ্যালয়", website: "https://www.du.ac.bd/", logo: "/images/clients/dhaka-university.webp" },
  { id: "ducsu", name: "DUCSU", label: "ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় ছাত্র সংসদ", website: "https://ducsu.du.ac.bd/", logo: "/images/clients/ducsu.webp" },
  { id: "retina", name: "Retina", label: "Medical & Dental Admission Coaching", website: "https://retinabd.org/", logo: "/images/clients/retina.webp" },
  { id: "saimum", name: "Saimum Shilpigosthi", label: "সাইমুম শিল্পীগোষ্ঠী", website: "https://academy.saimum.org/", logo: "/images/clients/saimum.webp" },
  { id: "islamicaid", name: "Islamic Aid Bangladesh", label: "Charitable organization", website: "https://islamicaidbd.org/", logo: "/images/clients/islamicaid.webp" },
  { id: "sadaka", name: "SADAKA", label: "Sadaka Research Foundation", website: "https://srf.com.bd/", logo: "/images/clients/sadaka.webp" },
  { id: "mastul-international", name: "MASTUL International", label: "Land development and real estate", website: "https://mastulinternational.com/", logo: "/images/clients/mastul-international.webp" },
  { id: "dreamer-properties", name: "Dreamer Properties Ltd.", label: "Real estate and property development", website: "https://www.dplgroupbd.com/", logo: "/images/clients/dreamer-properties.webp" },
  { id: "bsrea", name: "BSREA", label: "Bangladesh Sustainable and Renewable Energy Association", website: "https://bsreabd.org/", logo: "/images/clients/bsrea.webp" },
  { id: "dhaka-college", name: "Dhaka College", label: "ঢাকা কলেজ", website: "https://www.dhakacollege.edu.bd/", logo: "/images/clients/dhaka-college.webp" },
  { id: "ditl", name: "DITL", label: "Design Ideas & Technology Ltd.", website: "https://ditlbd.com/", logo: "/images/clients/ditl.webp" },
  { id: "ieb", name: "IEB", label: "The Institution of Engineers, Bangladesh", website: "https://www.iebbd.org/", logo: "/images/clients/ieb.webp" },
  { id: "iuac", name: "IUAC", label: "International University Admission Center", website: "https://iuacglobal.com/", logo: "/images/clients/iuac.webp" },
  { id: "world-university", name: "World University of Bangladesh", label: "Higher education", website: "https://www.wub.edu.bd/", logo: "/images/clients/world-university.webp" },
  { id: "rooh-international", name: "ROOH International School", label: "International school", website: "https://roohschool.edu.bd/", logo: "/images/clients/rooh-international.webp" },
  { id: "rehab", name: "REHAB", label: "Real Estate & Housing Association of Bangladesh", website: "https://www.rehab-bd.org/", logo: "/images/clients/rehab.webp" },
  { id: "trauma-nursing", name: "Trauma Nursing College", label: "Nursing education", website: "https://traumanursing.edu.bd/", logo: "/images/clients/trauma-nursing.webp" },
  { id: "spark-medical-academy", name: "Spark Medical Academy", label: "Medical education and training", website: "https://sparkmedicalacademy.com/", logo: "/images/clients/spark-medical-academy.webp" },
  { id: "synapse-medical-academy", name: "Synapse Medical Academy", label: "Medical education and training", website: "https://www.synapsepg.org/", logo: "/images/clients/synapse-medical-academy.webp" },
] as const;

export type Client = (typeof clients)[number];
