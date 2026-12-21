export type Service = {
  slug: string;
  name: string;
  short: string;
  tagline: string; // one line for cards and lists
  concern: "studio" | "wedding";
  keyword: string; // primary search phrase this page targets
  metaTitle: string;
  metaDescription: string;
  summary: string; // one-line answer used at the top of the page (GEO)
  intro: string[];
  deliverables: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
};

const process = [
  { step: "Brief", text: "A call to pin down goals, audience, budget and deadline." },
  { step: "Pre-production", text: "Concept, script, storyboard, casting, locations and schedule." },
  { step: "Production", text: "Shoot day with a crew sized to the job, from one camera to multi-cam." },
  { step: "Post-production", text: "Edit, colour grade, sound design, motion graphics and subtitles." },
  { step: "Delivery", text: "Masters and cut-downs for TV, YouTube, Facebook, Reels and TikTok." },
];

export const productionProcess = process;

export const services: Service[] = [
  {
    slug: "tvc-production",
    tagline: "Commercials for TV, YouTube and social, from script to screen.",
    name: "TVC & OVC Production",
    short: "TVC & OVC",
    concern: "studio",
    keyword: "TVC production company in Bangladesh",
    metaTitle: "TVC Production Company in Dhaka, Bangladesh | Renoun Studio",
    metaDescription:
      "Renoun Studio produces TV commercials and online video commercials in Dhaka: concept, script, shoot, edit and delivery for TV, YouTube and Facebook.",
    summary:
      "Renoun Studio makes TV commercials (TVC) and online video commercials (OVC) in Dhaka, handling concept, script, casting, shoot, edit and delivery in one team.",
    intro: [
      "A good commercial earns attention in the first two seconds and leaves one clear message behind. We build every TVC and OVC around that single message, then plan the shoot so the budget lands on screen.",
      "We deliver broadcast masters for Bangladeshi TV channels and platform-ready cut-downs for YouTube pre-roll, Facebook, Instagram Reels and TikTok from the same shoot.",
    ],
    deliverables: [
      "Creative concept and script",
      "Storyboard and shot list",
      "Casting, location and art direction",
      "Cinema camera shoot with lighting crew",
      "Edit, colour grade and sound mix",
      "15s, 30s and 60s cuts plus vertical versions",
    ],
    idealFor: ["Product launches", "Brand campaigns", "Festival and Eid campaigns", "Retail and FMCG brands"],
    faqs: [
      {
        q: "How long does a TVC take to produce in Bangladesh?",
        a: "A typical TVC takes 2 to 4 weeks from approved brief to final delivery: about one week of pre-production, one to two shoot days, and one to two weeks of post-production.",
      },
      {
        q: "Do you deliver versions for social media too?",
        a: "Yes. Every TVC package can include 9:16 and 1:1 cut-downs for Reels, TikTok and Facebook, shot with vertical framing in mind.",
      },
      {
        q: "Can you work from our agency's script?",
        a: "Yes. We can produce from your script and storyboard, or develop the creative from a brief.",
      },
    ],
  },
  {
    slug: "corporate-video-production",
    tagline: "Company profiles, explainers and brand films people finish watching.",
    name: "Corporate & Promotional Video",
    short: "Corporate video",
    concern: "studio",
    keyword: "corporate video production Dhaka",
    metaTitle: "Corporate & Promotional Video Production in Dhaka | Renoun Studio",
    metaDescription:
      "Corporate films, company profiles, product explainers and promotional videos produced in Dhaka by Renoun Studio.",
    summary:
      "Renoun Studio produces corporate films, company profile videos, explainers and promotional content for businesses in Dhaka and across Bangladesh.",
    intro: [
      "Company profiles, factory walkthroughs, CSR stories, product explainers and recruitment films: we turn what your business does into a video people actually finish watching.",
      "Interviews are lit and recorded properly, b-roll is planned in advance, and the edit is built for where the video will live, whether that is a website, a pitch deck or a trade fair screen.",
    ],
    deliverables: [
      "Company profile and documentary films",
      "Product and service explainers",
      "Interview and testimonial videos",
      "Factory and facility tours",
      "Motion graphics and subtitles in English and Bangla",
    ],
    idealFor: ["Corporate offices", "Manufacturers and exporters", "NGOs and development projects", "Hospitals and universities"],
    faqs: [
      {
        q: "Can you film at our factory outside Dhaka?",
        a: "Yes. We travel with our crew and equipment anywhere in Bangladesh, including Gazipur, Narayanganj, Chattogram and the EPZs.",
      },
      {
        q: "Do you add Bangla and English subtitles?",
        a: "Yes, bilingual subtitles and on-screen text are part of our post-production.",
      },
    ],
  },
  {
    slug: "live-streaming",
    tagline: "Multi-camera streams to Facebook, YouTube and Zoom, with backup internet.",
    name: "Live Streaming",
    short: "Live streaming",
    concern: "studio",
    keyword: "live streaming service in Dhaka",
    metaTitle: "Live Streaming Service in Dhaka | Multi-Camera Event Streaming | Renoun Studio",
    metaDescription:
      "Multi-camera live streaming for conferences, launches, concerts and weddings in Dhaka. Stream to Facebook, YouTube and Zoom with graphics and backup internet.",
    summary:
      "Renoun Studio provides multi-camera live streaming in Dhaka to Facebook, YouTube, Zoom and custom platforms, with live graphics, audio mixing and bonded backup internet.",
    intro: [
      "A live stream has no second take. We plan the camera positions, audio feed and internet path before the day, run a full rehearsal, and keep a backup connection ready so the stream stays up.",
      "Your audience sees switched multi-camera coverage with lower-thirds, sponsor slides and clean audio, and you get the full recording after the event.",
    ],
    deliverables: [
      "2 to 6 camera live switching",
      "Streaming to Facebook, YouTube, Zoom and RTMP",
      "Live lower-thirds, logos and sponsor graphics",
      "Direct audio from the venue mixer",
      "Bonded or backup internet",
      "Full event recording after the stream",
    ],
    idealFor: ["Conferences and seminars", "Product launches", "Concerts and cultural programs", "Weddings for family abroad"],
    faqs: [
      {
        q: "What internet do you need at the venue?",
        a: "We prefer a dedicated wired line of at least 20 Mbps upload, and we bring a bonded mobile backup so the stream survives if the venue line drops.",
      },
      {
        q: "Can you stream to several platforms at once?",
        a: "Yes, we can stream simultaneously to Facebook, YouTube and other RTMP destinations.",
      },
    ],
  },
  {
    slug: "event-coverage",
    tagline: "Photo and video for events, with same-day highlight reels.",
    name: "Event & Program Coverage",
    short: "Event coverage",
    concern: "studio",
    keyword: "event coverage Dhaka",
    metaTitle: "Event & Program Video Coverage in Dhaka | Renoun Studio",
    metaDescription:
      "Photo and video coverage for corporate events, seminars, launches, award nights and cultural programs in Dhaka, with same-day highlight reels.",
    summary:
      "Renoun Studio covers corporate events, seminars, award nights and cultural programs in Dhaka with photo and video teams, including same-day highlight reels for social media.",
    intro: [
      "We cover the moments that matter on the day, from stage speeches to candid networking, and hand over a highlight reel your team can post while the event is still trending.",
      "Coverage scales from a single photographer to a full crew with drone, gimbal and multi-camera stage recording.",
    ],
    deliverables: [
      "Event photography",
      "Multi-camera stage recording",
      "Same-day or next-day highlight reel",
      "Drone and gimbal coverage",
      "Speaker and guest interviews",
    ],
    idealFor: ["Corporate events", "Seminars and conferences", "Award nights", "Picnics and annual programs"],
    faqs: [
      {
        q: "How fast do we get the photos and highlight video?",
        a: "Selected photos can be delivered on the same day, and a 60 to 90 second highlight reel within 24 hours. Full edits follow within about a week.",
      },
    ],
  },
  {
    slug: "product-photography",
    tagline: "Packshots and lifestyle images that sell on Daraz, Shopify and social.",
    name: "Product Photography",
    short: "Product photography",
    concern: "studio",
    keyword: "product photography Dhaka",
    metaTitle: "Product Photography in Dhaka for E-commerce & Brands | Renoun Studio",
    metaDescription:
      "Studio product photography in Dhaka for e-commerce, catalogues, food and lifestyle brands. White background, creative and model shoots.",
    summary:
      "Renoun Studio shoots product photography in Dhaka for e-commerce listings, catalogues and social media, from clean white-background packshots to styled lifestyle images.",
    intro: [
      "Good product photos sell before the customer reads a word. We shoot clean, consistent packshots for marketplaces and styled creative images for your social feed.",
      "Every image is colour-corrected and retouched, and delivered in the sizes Daraz, Shopify, Facebook Shop and your own website need.",
    ],
    deliverables: [
      "White-background e-commerce packshots",
      "Creative and lifestyle product shots",
      "Food and beverage photography",
      "Model and apparel shoots",
      "Short product videos and stop-motion",
      "Retouching and marketplace-ready sizes",
    ],
    idealFor: ["E-commerce sellers", "Fashion and jewellery brands", "Restaurants and cafés", "Cosmetics and FMCG"],
    faqs: [
      {
        q: "Can we send products to you instead of attending the shoot?",
        a: "Yes. Send the products to us, approve a sample shot online, and we deliver the full set when it is done.",
      },
    ],
  },
  {
    slug: "social-media-content",
    tagline: "A month of Reels and TikToks, shot in batches and edited per platform.",
    name: "Social Media Content & Reels",
    short: "Reels & social",
    concern: "studio",
    keyword: "social media video production Bangladesh",
    metaTitle: "Social Media Video & Reels Production in Bangladesh | Renoun Studio",
    metaDescription:
      "Monthly Reels, TikTok and Facebook video content for brands in Bangladesh: planning, shooting and editing in batches.",
    summary:
      "Renoun Studio produces monthly short-form video for brands in Bangladesh: Reels, TikTok and Facebook content planned, shot in batches and edited for each platform.",
    intro: [
      "Short-form video needs volume and consistency. We plan a month of content, shoot it in one or two batch days, and edit each piece for the platform it will run on.",
      "Hooks, captions, trending audio and on-screen text are part of the edit, so your team only has to press publish.",
    ],
    deliverables: [
      "Monthly content calendar",
      "Batch shoot days",
      "Vertical edits with captions",
      "Motion graphics and branded templates",
      "Creator and influencer coordination",
    ],
    idealFor: ["Restaurants and retail", "Real estate", "Fashion and lifestyle brands", "Personal brands"],
    faqs: [
      {
        q: "How many videos are in a monthly package?",
        a: "Packages usually include 8 to 20 short videos a month, depending on the shoot days and editing needed.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    tagline: "Meta and YouTube ads that put your content in front of buyers.",
    name: "Digital Marketing",
    short: "Digital marketing",
    concern: "studio",
    keyword: "digital marketing agency Dhaka",
    metaTitle: "Digital Marketing Agency in Dhaka | Renoun Studio",
    metaDescription:
      "Facebook and YouTube ad campaigns, page management and content strategy from Renoun Studio, a creative and digital marketing agency in Dhaka.",
    summary:
      "Renoun Studio runs Facebook, Instagram and YouTube ad campaigns and page management for brands in Dhaka, using the video and photo content we produce.",
    intro: [
      "The best content still needs to reach the right people. We plan campaigns, run paid ads on Meta and YouTube, and report on what each taka brought back.",
      "Because the same team makes the content, creatives can be adjusted quickly when the numbers say so.",
    ],
    deliverables: [
      "Campaign strategy and media plan",
      "Facebook, Instagram and YouTube ads",
      "Page management and community replies",
      "Monthly performance report",
    ],
    idealFor: ["Growing brands", "Product launches", "E-commerce", "Events and ticketing"],
    faqs: [
      {
        q: "Do you manage the ad budget?",
        a: "We set up and optimise campaigns in your ad account, and the ad spend is paid directly by you to the platform.",
      },
    ],
  },
  {
    slug: "wedding-cinematography",
    tagline: "Holud, biye and boubhat, filmed and photographed with care.",
    name: "Wedding Cinematography & Photography",
    short: "Wedding films",
    concern: "wedding",
    keyword: "wedding cinematography in Dhaka",
    metaTitle: "Wedding Photography & Cinematography in Dhaka | Renoun Studio Weddings",
    metaDescription:
      "Renoun Studio Weddings films and photographs holud, biye, akdh and boubhat in Dhaka and across Bangladesh. Cinematic trailers, full films and photo albums.",
    summary:
      "Renoun Studio Weddings photographs and films holud, biye, akdh and boubhat in Dhaka and across Bangladesh, delivering cinematic trailers, full-length films and printed albums.",
    intro: [
      "Your wedding happens once. We plan the day with you, quietly capture the real moments, and turn them into a film your family will watch for decades.",
      "Each event can be covered on its own or as a full wedding package, with drone, live streaming for relatives abroad, and premium printed albums.",
    ],
    deliverables: [
      "Candid and traditional photography",
      "Cinematic trailer (3 to 5 minutes)",
      "Full-length wedding film",
      "Drone coverage",
      "Live streaming for family abroad",
      "Premium printed album",
    ],
    idealFor: ["Gaye holud", "Biye and akdh", "Boubhat and reception", "Engagement and pre-wedding shoots"],
    faqs: [
      {
        q: "How early should we book a wedding photographer in Dhaka?",
        a: "Book 2 to 3 months ahead for peak season (November to February). Popular dates fill up fast.",
      },
      {
        q: "When will we receive our photos and film?",
        a: "Edited photos arrive in about 2 to 3 weeks, the cinematic trailer in about 3 weeks, and the full film and album in 4 to 6 weeks.",
      },
      {
        q: "Do you travel outside Dhaka for weddings?",
        a: "Yes, we cover weddings anywhere in Bangladesh. Travel and stay are added to the package.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const studioServices = services.filter((s) => s.concern === "studio");
