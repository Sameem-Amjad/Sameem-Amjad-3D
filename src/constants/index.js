// ─────────────────────────────────────────────────────────────
//  Real portfolio data for Sameem Amjad — Founder & Lead Architect Engineer, DevoraX
//  Projects sourced from the DevoraX case-study (Supabase `projects` table).
//  NOTE: `links.booking` is the DevoraX scheduler, not a third-party one.
// ─────────────────────────────────────────────────────────────

import { caseStudies } from "./caseStudies";
import { doors, devoraxPages } from "./doors";

export const profile = {
  name: "Sameem Amjad",
  role: "Founder & Lead Architect Engineer",
  company: "DevoraX",
  // Hero headline is the name — a portfolio is a personal brand, not a job ad.
  // `kicker` is the role line that sits under it in acid.
  headline: ["Sameem", "Amjad"],
  // The two lines under the name carry the positioning, so they carry the
  // words buyers actually search. Keyword research (2026-09-29): people type
  // "freelance full stack developer" and "fix my vibe coded app"; nobody
  // types "AI agents & full-stack systems", and none of the reviews are
  // about AI, so AI moves to the end of the pitch rather than leading it.
  kicker: "Freelance Full-Stack Developer",
  // "Finish and ship" is the positioning chosen 2026-10-09: "fix/rescue"
  // is the crowded, cheap end of the market. The search phrases ("fix vibe
  // coded app") live on the pages thedevorax.tech owns for them: see
  // constants/doors.js.
  subheadline:
    "I finish and ship stuck apps: payments that work, and real iOS and Android apps, prepared and submitted to the App Store and Google Play. For founders who built with Lovable, Replit, Bolt or Sharetribe, or whose developer left. Next.js, React Native, Supabase, Stripe and AWS.",
  // Third person, facts only: Person.description in the schema, the opening
  // of llms.txt and the footer's about line. It is the paragraph an
  // assistant quotes when asked who he is, so every clause must be checkable.
  bio:
    "Sameem Amjad is a freelance full-stack developer based in Pakistan and the founder of DevoraX. He finishes and ships stuck web and mobile apps: payments that work, and real iOS and Android apps, prepared and submitted to the App Store and Google Play. He works on Next.js, React Native, Supabase, Stripe and AWS, including apps built with AI tools such as Lovable, Bolt, Replit and Cursor, and marketplaces on Sharetribe. He has sold on Fiverr since 2022, with a 5.0 rating across 50+ projects for clients in the US, UK, Canada and Hong Kong.",
  location: "Available worldwide · Remote",
  availability: "Available for new projects",
  email: "sameemamjadarsu@gmail.com",
  // Business WhatsApp. `phone` is the display form; the wa.me link below
  // needs the bare international digits.
  phone: "+92 371 1285190",
};

/* How the studio describes itself, word for word (thedevorax.tech's own
   entity statement). Use it verbatim wherever this site describes DevoraX in
   a sentence; do not paraphrase it per page. */
export const devoraxStatement =
  "DevoraX is a two-person software studio, founded in 2022 and based in Pakistan, that finishes and ships stuck apps for founders: payments that work, and real iOS and Android apps, prepared and submitted to the App Store and Google Play.";

export const links = {
  devorax: "https://thedevorax.tech",
  fiverr: "https://www.fiverr.com/sameemamjad", // confirmed from fiverr_reviews.json freelancerUrl
  // Booking: the real scheduler, on DevoraX. Picks a slot from Sameem's
  // live Google Calendar availability and sends a calendar invite with a
  // Meet link. Was "https://cal.com/" — cal.com's own marketing homepage,
  // not a booking page — so all ten "Book a call" CTAs dead-ended there.
  booking: "https://thedevorax.tech/book",
  email: "mailto:sameemamjadarsu@gmail.com",
  // wa.me opens the WhatsApp app on phones and WhatsApp Web on desktop.
  // Use whatsappHref() when a prefilled message helps; this bare form is
  // what the schema graph and llms.txt cite.
  // Written out literally (bare international digits) so check:links,
  // which reads source text, can test it.
  whatsapp: "https://wa.me/923711285190",
  // Profiles about Sameem himself — the schema graph's sameAs, and the
  // footer.
  // The URL thedevorax.tech links everywhere. The older numeric one in the
  // GitHub README stops resolving once a custom URL is set.
  linkedin: "https://www.linkedin.com/in/sameem-amjad-dev",
  github: "https://github.com/Sameem-Amjad",
  x: "https://x.com/SameemAmjad",
  // Marketplace profiles, added 30 Nov 2026 at Sameem's request; the same
  // addresses thedevorax.tech lists (FOUNDER_PROFILES in its data/brand.ts).
  // Share-tracking parameters removed. PeoplePerHour is where its
  // pph.me/sameem-amjad short link redirects (the page's canonical URL).
  upwork: "https://www.upwork.com/freelancers/~01138a1c09cad4ab6e",
  peopleperhour:
    "https://www.peopleperhour.com/freelancer/sameem-amjad-senior-backend-full-stack-engineer-zzyjxjay",
  freelancer: "https://www.freelancer.com/u/sameemamjadarsu7",
};

/* A wa.me link with the first message already typed. The page it came from
   is in the text so a WhatsApp lead says where it started — GA sees the
   click, but only the message itself reaches the phone. */
export const whatsappHref = (pathname = "/") => {
  const page = pathname && pathname !== "/" ? `sameemamjad.com${pathname}` : "sameemamjad.com";
  const text = `Hi Sameem, I found you on ${page} and I'd like to talk about a project.`;
  return `${links.whatsapp}?text=${encodeURIComponent(text)}`;
};

export const navLinks = [
  { id: "work", title: "Work" },
  { id: "services", title: "Services" },
  { id: "process", title: "Process" },
  { id: "contact", title: "Contact" },
];

// A tab can link out: `door` is a key in constants/doors.js (the page on
// thedevorax.tech that owns that offer); `page` is a /services/<slug> page on
// this site (constants/services.js), kept for the personal Next.js page.
export const services = [
  {
    key: "rescue",
    title: "Finish & Ship",
    label: "Finish",
    blurb:
      "Your app works in the demo and breaks with real users. I find out why, finish it and ship it: to the web, the App Store and Google Play.",
    detail:
      "A lot of apps now start in Lovable, Bolt, Replit or Cursor, on Sharetribe, or with a contractor who has since disappeared. They look finished, then fall over at login, payments, deploy or App Store review. Most work starts with the $400 audit, credited to the fix if you go ahead.",
    // Shown under the detail as a link: every place that quotes a price links
    // to thedevorax.tech/pricing, the one pricing page.
    priceNote: true,
    points: [
      "Login, Supabase security rules and exposed keys",
      "Stripe checkout, webhooks and subscriptions",
      "Deploys: Vercel, AWS, custom domains and SSL",
      "iOS and Android apps, prepared and submitted to the App Store and Google Play",
      "Slow pages, broken layouts and mobile UI bugs",
      "Moving the app off the builder onto accounts you own",
    ],
    tech: ["Lovable", "Bolt", "Next.js", "Supabase", "Stripe", "AWS"],
    icon: "shield",
    accent: "from-amber-400/25 to-transparent",
    door: "audit",
  },
  {
    key: "web",
    title: "Web Platforms",
    label: "Web",
    blurb:
      "Next.js & React apps with SSR, role-based dashboards and real-time data — engineered for speed and SEO.",
    detail:
      "Most businesses do not need a clever frontend, they need one that loads fast, ranks, and does not fall over when traffic arrives. I build multi-tenant platforms with real dashboards, real permissions and real data behind them.",
    points: [
      "Server-rendered Next.js for speed and search visibility",
      "Role-based admin, seller and customer dashboards",
      "Real-time data over sockets, not polling",
      "Stripe payments, subscriptions and webhook flows",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    icon: "web",
    page: "nextjs-developer",
    accent: "from-violet-500/25 to-transparent",
    span: "md:col-span-2",
  },
  {
    key: "mobile",
    title: "Mobile Apps",
    label: "Mobile",
    blurb:
      "Cross-platform React Native & Flutter apps live on the App Store and Google Play.",
    detail:
      "One codebase, both stores, and an actual release process at the end of it. I have taken marketplace, delivery, social and AI apps through App Store and Google Play review; the store links are on the project cards.",
    points: [
      "React Native and Flutter, one codebase for iOS and Android",
      "Push, deep links, offline state and background sync",
      "App Store and Play Store submission handled end to end",
      "Over-the-air updates so fixes do not wait on review",
    ],
    tech: ["React Native", "Flutter", "Firebase", "Node.js"],
    icon: "mobile",
    door: "lovable",
    accent: "from-cyan-400/25 to-transparent",
    span: "",
  },
  {
    key: "ai",
    title: "AI Agents & Automation",
    label: "AI",
    blurb:
      "Agentic systems, voice agents and AI orchestration — software that decides and acts, not a chat box bolted onto a landing page.",
    detail:
      "Most \"AI features\" are a prompt box wired to an API. The work worth paying for is agentic: systems that plan a task, call real tools, check their own output and hand back something you can act on. I build those, wire them into the systems you already run, and keep them inside a cost you agreed to.",
    points: [
      "Agentic workflows that plan, call tools and complete real tasks",
      "Voice agents — speech in, action out, over phone or web",
      "RAG and AI orchestration over your own data, not the open internet",
      "LLM features with structured outputs you can actually trust",
      "Cleaning up AI-generated codebases into something production-grade",
    ],
    tech: ["OpenAI", "LangChain", "Python", "Whisper", "Vector DBs"],
    icon: "ai",
    accent: "from-fuchsia-500/25 to-transparent",
    span: "md:col-span-2",
  },
  {
    key: "cloud",
    title: "Backend & Cloud",
    label: "Backend",
    blurb:
      "Node/NestJS services on AWS — queues, media pipelines, sockets and secure APIs.",
    detail:
      "The part nobody sees until it breaks. Services that scale horizontally, queues that absorb spikes, and infrastructure you can hand to another engineer without an apology.",
    points: [
      "Node and NestJS services, containerised and horizontally scaled",
      "Queues and event streams that absorb traffic spikes",
      "AWS infrastructure as code, with CI/CD from day one",
      "Monitoring and alerting so you hear it from us, not your users",
    ],
    tech: ["Node.js", "NestJS", "Python", "AWS", "Docker", "Kubernetes"],
    icon: "cloud",
    accent: "from-emerald-400/25 to-transparent",
    span: "",
  },
  {
    key: "architecture",
    title: "Solution Architecture",
    label: "Architecture",
    blurb:
      "System design and architecture for products that have to survive their own success — before a line of code is written.",
    detail:
      "The most expensive decisions on a project are made in week one, by whoever happens to be in the room. I do that part deliberately: the data model, the service boundaries, what is queued and what is synchronous, and which parts are allowed to be boring. Usually it means building less, not more.",
    points: [
      "System design and architecture reviews before the build starts",
      "Data modelling and service boundaries that survive the next feature",
      "Scaling paths costed honestly — what breaks first, and at what number",
      "Technical due diligence on a codebase you are about to buy or inherit",
      "Rescuing projects that shipped fast and are now stuck",
    ],
    tech: ["System Design", "Microservices", "Event-Driven", "PostgreSQL", "AWS"],
    icon: "compass",
    accent: "from-sky-400/25 to-transparent",
    span: "",
  },
];

// Leadership / team
export const team = [
  {
    name: "Sameem Amjad",
    badge: "Founder",
    role: "Founder & Lead Architect Engineer",
    title: "Full-Stack Engineer · Web · Mobile · AI",
    image: "/myimage/profile-960.webp",
    bio: "I turn ideas and half-finished apps into products people can use, from first MVPs to apps live on both stores. Clean architecture, honest communication, and software that solves real business problems.",
    tags: ["Next.js", "React Native", "Node.js", "AWS", "AI"],
  },
  {
    name: "Usman",
    badge: "Co-founder",
    role: "Co-founder",
    title: "Full-Stack AI Architect · Web · Mobile",
    image: "/myimage/usman_cto-960.webp",
    bio: "Expert Full-Stack AI Architect with 5+ years building scalable Generative-AI systems, custom web apps and SaaS platforms. I turn slow, outdated systems into fast, scalable, user-friendly products — architecting cross-platform mobile (React Native, Flutter) and high-concurrency web on Kubernetes & AWS.",
    tags: ["Generative AI", "React Native", "Flutter", "Kubernetes", "AWS", "SaaS"],
    // Usman asked (2026-10-19) for his whole card to open his own portfolio.
    website: "https://muhammadusman.sameemamjad.com/",
  },
];

// ── Featured (curated, rich cards) ──────────────────────────────
// Every number on a card has to survive a buyer checking it (2026-10-08).
// Store facts come from the live App Store / Google Play listings; nothing
// is a "client-reported" figure nobody can see. `role` says whose project it
// was: employer work is labelled as employer work, because these were
// built while Sameem was employed elsewhere, not delivered by DevoraX.
// Context confirmed by Sameem on 2026-10-09: direct clients are labelled
// "direct client", employer work names the employer.
//
// Per-entry fields worth knowing:
//   updated       – YYYY-MM-DD the page's content last changed. It is the
//                   project page's <lastmod> in the sitemap (lastmodFor in
//                   seo.js). Bump it when you edit the entry or its
//                   caseStudies.js text; first set from git history.
//   featuresLabel – heading over the feature cards, "what I built" by
//                   default. Set where thedevorax.tech limits Sameem's part
//                   (Dooz: the backend; Pastel: his employer's iOS app) so the
//                   heading doesn't claim the whole product.
// Role lines never say more than thedevorax.tech says of the same project.
//
// Demo media (2026-10-19, attribution confirmed by Sameem that day):
//   video   – { src, poster, caption, duration, uploadDate }. Self-hosted in
//             public/video under a versioned name (<slug>-v1.mp4) so it can
//             be cached immutably; bump the version if a recording changes.
//             duration is ISO 8601, uploadDate is the recording date. The
//             captions are the demo hub's, verbatim.
//   gallery – [{ src, alt }], three 2560×1538 renders on the DevoraX bucket.
//             The URLs are written out in full, not built from a template:
//             scripts/project-images.mjs finds images by scanning src for
//             literal Supabase URLs, and a built string would be skipped.
// "Live demo" links go to the project's page on the demo hub (noindexed;
// that page holds the demo logins), written out in full so
// `npm run check:links` tests each one. Never put a demo login, password,
// passcode or a VoiceDesk ?key= URL on this site.
const GALLERY_ALTS = [
  "overview with desktop and mobile screens, tech stack and live domain",
  "product screen and key features",
  "three mobile screens",
];
const gallery = (name, ...srcs) => srcs.map((src, i) => ({ src, alt: `${name}: ${GALLERY_ALTS[i]}` }));

export const featuredProjects = [
  {
    title: "Loopedin",
    updated: "2026-10-08",
    tagline: "Social + local-events app · built at Zencloud, live on both stores",
    role: "Backend engineer · Zencloud",
    category: "Node.js · Microservices · AWS",
    filter: "Platforms",
    industry: "media",
    description:
      "Social app blending short-form video with local event discovery. I built the backend at Zencloud: a serverless video pipeline on AWS MediaConvert, real-time messaging on Socket.io + Redis, and a gamified LoopScore engine. It launched on the App Store and Google Play in September 2026.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780687758048-dmnf119254.png",
    accent: "from-cyan-400 to-blue-500",
    stats: [
      { k: "Launched", v: "Sep 2026" },
      { k: "Stores", v: "iOS + Android" },
      { k: "My part", v: "Backend" },
    ],
    tags: ["TypeScript", "Node.js", "Socket.io", "Redis", "AWS"],
    web: "https://loopedin.life/",
    android: "https://play.google.com/store/apps/details?id=com.zencloud.loopedin",
    ios: "https://apps.apple.com/us/app/loopedin-life/id6757230032",
  },
  {
    title: "Dooz Inspected Cars",
    updated: "2026-11-16",
    tagline: "Used-car marketplace in Jordan · 100K+ downloads on Google Play",
    role: "Backend engineer · direct client",
    featuresLabel: "what the product does",
    category: "Angular · NestJS · React Native",
    filter: "Mobile",
    industry: "marketplaces",
    description:
      "Dooz hired me directly to work on its shared NestJS backend. The product is a platform to search, buy, finance and insure inspected used cars, with 150-point inspection reports and financing calculators; that one backend serves the Angular web app and the React Native apps for iOS and Android.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780687463421-x75fdi95mk8.png",
    accent: "from-cyan-400 to-blue-500",
    stats: [
      { k: "Google Play", v: "100K+ downloads" },
      { k: "Platforms", v: "Web · iOS · Android" },
      { k: "My part", v: "NestJS backend" },
    ],
    tags: ["Angular", "NestJS", "React Native", "PostgreSQL"],
    web: "https://dooz.com/en/cars-for-sale",
    android: "https://play.google.com/store/apps/details?id=com.dooz.app&hl=en",
    ios: "https://apps.apple.com/us/app/dooz-cars/id1627030530",
  },
  {
    // Was "ConstrActive" (/work/constractive, which vercel.json redirects
    // here): the same Fiverr client. The earlier GoHighLevel CRM work for that
    // business is one sentence in its case study; constraction.ca is now this
    // contract generator.
    title: "ConstrAction",
    updated: "2026-10-19",
    tagline: "Bilingual contract generator for Quebec contractors · live at constraction.ca",
    role: "Full-stack engineer · Fiverr client",
    category: "Next.js 15 · Supabase · Stripe",
    filter: "Platforms",
    industry: "real-estate",
    description:
      "Contract generator for Quebec contractors: ready-to-sign PDFs in English or French, paid per contract or monthly. Fiverr client, live at constraction.ca.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/constraction-1-overview.jpg",
    accent: "from-orange-400 to-red-500",
    stats: [
      { k: "Languages", v: "EN · FR" },
      { k: "Contracts", v: "PDF" },
      { k: "Billing", v: "Stripe" },
    ],
    tags: ["Next.js", "Supabase", "Stripe", "next-intl", "React-PDF"],
    web: "https://constraction.ca",
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/constraction" }],
    video: {
      src: "/video/constraction-v1.mp4",
      poster: "/video/constraction-v1-poster.jpg",
      caption:
        "2-minute walkthrough recorded on the live demo: the bilingual landing page, the guided contract builder and the admin panel.",
      duration: "PT2M6S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "ConstrAction",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/constraction-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/constraction-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/constraction-3-screens.jpg"
    ),
  },
  {
    title: "VoiceDesk",
    updated: "2026-10-19",
    tagline: "White-label AI voice receptionist · built for a Fiverr client",
    role: "Full-stack engineer · Fiverr client",
    category: "Node.js · Deepgram · Twilio",
    filter: "AI",
    industry: "food-hospitality",
    description:
      "White-label AI receptionist: voice agents that answer calls in real time from each business's own knowledge base, book and capture leads. For a Fiverr client.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/voicedesk-1-overview.jpg",
    accent: "from-indigo-400 to-violet-500",
    stats: [
      { k: "Voice", v: "Real-time" },
      { k: "Brand", v: "White-label" },
      { k: "Phone", v: "Twilio" },
    ],
    tags: ["Node.js", "WebSockets", "Deepgram", "Gemini / Claude", "Twilio", "Supabase"],
    // No public product link; the hub page links the demo dashboard.
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/voicedesk" }],
    video: {
      src: "/video/voicedesk-v1.mp4",
      poster: "/video/voicedesk-v1-poster.jpg",
      caption: "3-minute walkthrough recorded on the live demo, including a real voice call.",
      duration: "PT3M11S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "VoiceDesk",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/voicedesk-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/voicedesk-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/voicedesk-3-screens.jpg"
    ),
  },
  {
    title: "Pianissimo Online",
    updated: "2026-10-19",
    tagline: "Gamified online piano academy in English and Spanish · Fiverr client",
    role: "Full-stack engineer · Fiverr client",
    category: "Next.js 14 · Supabase · PWA",
    filter: "Web",
    industry: "education",
    description:
      "Installable app for an online piano school: courses, practice XP and badges, teacher feedback and a community, in English and Spanish. For a Fiverr client.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/pianissimo-1-overview.jpg",
    accent: "from-fuchsia-400 to-purple-500",
    stats: [
      { k: "Languages", v: "EN · ES" },
      { k: "Installs as", v: "PWA" },
      { k: "Realtime", v: "Supabase" },
    ],
    tags: ["Next.js", "Supabase Realtime", "Cloudinary", "PWA", "next-intl"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/pianissimo" }],
    video: {
      src: "/video/pianissimo-v1.mp4",
      poster: "/video/pianissimo-v1-poster.jpg",
      caption:
        "2-minute walkthrough recorded on the live demo: the bilingual site, the student dashboard, courses, the leaderboard and teacher grading.",
      duration: "PT1M55S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "Pianissimo Online",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/pianissimo-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/pianissimo-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/pianissimo-3-screens.jpg"
    ),
  },
  {
    title: "Pastel Marketplace",
    updated: "2026-10-19",
    tagline: "Antiques marketplace on Sharetribe · I work on its iOS app",
    role: "Software engineer · Pastel",
    featuresLabel: "what the product does",
    category: "Next.js · Firebase · Sharetribe",
    filter: "E-Commerce",
    industry: "marketplaces",
    description:
      "Marketplace for antiques and vintage pieces with provenance, running on Sharetribe with Shippo for shipping, on web, iOS and Android. I joined Pastel as a software engineer in 2026 and work on its iOS marketplace app.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780686446029-4r69nforunv.png",
    accent: "from-orange-400 to-red-500",
    stats: [
      { k: "Platform", v: "Sharetribe" },
      { k: "Apps", v: "Web · iOS · Android" },
      { k: "My part", v: "iOS app" },
    ],
    tags: ["Next.js", "Firebase", "Sharetribe", "Shippo"],
    web: "https://mypastel.com/",
    ios: "https://apps.apple.com/us/app/pastel-antique-marketplace/id6753628917",
  },
  {
    title: "Koor Food Delivery",
    updated: "2026-11-16",
    tagline: "Homemade-food marketplace · v1 live on Google Play · DevoraX client",
    role: "Worked on the build · DevoraX client",
    featuresLabel: "what the app does",
    category: "React Native · NestJS · AWS",
    filter: "Mobile",
    industry: "food-hospitality",
    description:
      "Marketplace connecting customers with home chefs. NestJS backend, Elasticsearch-powered discovery, Firebase for live order tracking and AWS (EC2, S3, CloudFront) underneath. Version one went live on Google Play in October 2025.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780682366449-mqcg4kehwuc.png",
    accent: "from-yellow-400 to-orange-500",
    stats: [
      { k: "Launched", v: "Oct 2025" },
      { k: "Platform", v: "Android" },
      { k: "Tracking", v: "Real-time" },
    ],
    tags: ["React Native", "NestJS", "Firebase", "Elasticsearch", "AWS"],
    android: "https://play.google.com/store/apps/details?id=com.koor_user",
  },
  // DevoraX client work (the owner's instruction, 12 Nov 2026): no client named.
  {
    title: "Afriva",
    updated: "2026-11-13",
    tagline: "African-fashion marketplace: a storefront for shoppers and a dashboard for each seller · DevoraX client",
    role: "Full-stack engineer · DevoraX client",
    category: "Next.js 15 · Supabase",
    filter: "E-Commerce",
    industry: "marketplaces",
    description:
      "A DevoraX client project: two connected apps on one Supabase database. Shoppers browse, buy, track their orders and ask for returns in the storefront; each seller handles its own orders, products and returns from a separate dashboard.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/afriva-1-overview.jpg",
    accent: "from-lime-400 to-green-500",
    stats: [
      { k: "Apps", v: "Store · seller" },
      { k: "Framework", v: "Next.js 15" },
      { k: "Security", v: "Postgres RLS" },
    ],
    tags: ["Next.js", "Supabase", "Redux Toolkit", "Tailwind CSS"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/afriva" }],
    video: {
      src: "/video/afriva-v1.mp4",
      poster: "/video/afriva-v1-poster.jpg",
      caption:
        "2-minute walkthrough: the storefront, a category sorted by price, a product page, a demo shopper paying for two shirts with a test card, then the seller packing that order and confirming a return.",
      duration: "PT1M50S",
      uploadDate: "2026-11-13",
    },
    gallery: gallery(
      "Afriva",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/afriva-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/afriva-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/afriva-3-screens.jpg"
    ),
  },
  {
    title: "TAL Workforce",
    updated: "2026-11-16",
    tagline: "UK welfare app for mobile workers · live on iOS and Android",
    role: "Full-stack engineer · Webrange Solutions",
    category: "Flutter · React · Node.js",
    filter: "Mobile",
    industry: "workforce",
    description:
      "Connects mobile workers with venues offering rest and welfare facilities, paid for by their employers. Location-based venue search across a Flutter app, a React web dashboard and a Node.js backend on AWS. Built while I was at Webrange Solutions.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780689110015-zywscjbzpj.png",
    accent: "from-teal-400 to-emerald-400",
    stats: [
      { k: "Market", v: "UK" },
      { k: "Platforms", v: "Web · iOS · Android" },
      { k: "Built at", v: "Webrange" },
    ],
    tags: ["Flutter", "React", "Node.js", "AWS"],
    web: "https://talservices.co.uk/",
    android: "https://play.google.com/store/apps/details?id=com.zencloud.tal&hl=en",
    ios: "https://apps.apple.com/in/app/tal-services/id6737687790",
  },
  {
    title: "WOD Pro League",
    updated: "2026-10-08",
    tagline: "Online functional-fitness league · built at Zencloud",
    role: "Full-stack engineer · Zencloud",
    category: "Flutter · React · Node.js · AWS",
    filter: "Mobile",
    industry: "fitness",
    description:
      "Competition platform with real-time leaderboards and score submission, built by the Zencloud team I was part of: Flutter apps, an AWS Lambda + S3 backend, and Redis + Socket.io for live updates. The client's own words, on Zencloud's site: more than 600 athletes joined in the first season.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780689938803-y248gktlxs9.png",
    accent: "from-purple-400 to-indigo-500",
    stats: [
      { k: "Season one", v: "600+ athletes" },
      { k: "Leaderboards", v: "Real-time" },
      { k: "Backend", v: "AWS Lambda" },
    ],
    tags: ["Flutter", "React", "Node.js", "AWS", "Redis"],
    // Site and both store listings 404 as of 2026-09-21. LiveLinks hides a
    // project with no valid URLs, so the card shows without dead badges.
    // The 600-athlete figure is the client's quote on zencloudtechnologies.com.
    // TODO: restore when Sameem supplies the current links.
  },
  {
    title: "JUJU Streaming",
    updated: "2026-10-09",
    tagline: "Media-streaming backend · FFmpeg + BullMQ pipeline",
    role: "Backend engineer · direct client",
    category: "Node.js · AWS · Media",
    filter: "Platforms",
    industry: "media",
    description:
      "Backend for a streaming app serving video, audio and other media types: a Fluent-FFmpeg + BullMQ processing pipeline on AWS S3/EC2, signed URLs, role-based access and subscription billing. A direct client project with no public link.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780689640497-3073j1xez4v.png",
    accent: "from-purple-400 to-indigo-500",
    stats: [
      { k: "Pipeline", v: "FFmpeg + BullMQ" },
      { k: "Access", v: "Signed URLs" },
      { k: "Client", v: "Direct" },
    ],
    tags: ["Node.js", "AWS", "FFmpeg", "BullMQ"],
  },
  {
    title: "Pathana",
    updated: "2026-11-16",
    tagline: "Career-planning platform for students and counselors · built at ivector",
    role: "Full-stack engineer · ivector",
    category: "Next.js · Node.js · Firebase",
    filter: "Web",
    industry: "education",
    description:
      "Guides students from high school towards a career with personalized roadmaps, milestone tracking and counselor collaboration. Built at ivector, where I work as a software engineer.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780686955522-g97v6wiz2bm.png",
    accent: "from-cyan-400 to-blue-500",
    stats: [
      { k: "Users", v: "Students · counselors" },
      { k: "Frontend", v: "Next.js" },
      { k: "Status", v: "Live site" },
    ],
    tags: ["Next.js", "Node.js", "Firebase", "AWS"],
    web: "https://www.pathana.net/",
  },
  {
    title: "Three28",
    updated: "2026-10-09",
    tagline: "Creator video-monetization app · live on the App Store",
    role: "Full-stack engineer · direct client",
    category: "React Native · NestJS · AWS",
    filter: "Mobile",
    industry: "media",
    description:
      "A direct client project: creators upload, distribute and sell their video with their own pricing, merch and payments, plus an analytics dashboard. React Native app on a NestJS/AWS backend, on the App Store since July 2024.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780683222648-emwgaqd7yf.png",
    accent: "from-purple-400 to-indigo-500",
    stats: [
      { k: "Platform", v: "iOS" },
      { k: "Pricing", v: "Creator-set" },
      { k: "Merch", v: "Built in" },
    ],
    tags: ["React Native", "NestJS", "AWS"],
    ios: "https://apps.apple.com/us/app/three28/id6504447934",
  },
  {
    title: "Digital Power of Attorney",
    updated: "2026-11-16",
    tagline: "Danish digital power-of-attorney service · built at Zencloud",
    role: "Backend engineer · Zencloud",
    category: "Node.js · React · Flutter · AWS",
    filter: "Platforms",
    industry: "legal-finance",
    description:
      "e-fuldmagt manages digital powers of attorney for the Danish market. At Zencloud I built secure sign-in with MitID through Criipto, generated PDF documents, document management and REST APIs built to GDPR requirements, behind a Danish/English interface.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780689033958-rhhcbvu4tq.png",
    accent: "from-purple-400 to-indigo-500",
    stats: [
      { k: "Identity", v: "MitID" },
      { k: "Documents", v: "Generated PDFs" },
      { k: "Built at", v: "Zencloud" },
    ],
    tags: ["Node.js", "Express", "React", "Flutter", "AWS"],
    // www.e-fuldmagt.dk fails TLS (2026-10-19); the bare domain is the live site.
    web: "https://e-fuldmagt.dk/en",
    // Sameem's own deploy of the code with sample data, so a visitor can try
    // both sides. The hub page links the user app and the admin console and
    // holds the demo logins. "Live" above stays the client's real product.
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/efuldmagt" }],
    video: {
      src: "/video/efuldmagt-v1.mp4",
      poster: "/video/efuldmagt-v1-poster.jpg",
      caption: "2-minute walkthrough of the website and the admin console, recorded on the demo data.",
      duration: "PT2M8S",
      uploadDate: "2026-10-19",
    },
    gallery: gallery(
      "e-fuldmagt",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/efuldmagt-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/efuldmagt-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/efuldmagt-3-screens.jpg"
    ),
  },
  {
    title: "Waitmate",
    updated: "2026-10-08",
    tagline: "Hospitality management suite · demo build",
    role: "Full-stack engineer",
    category: "React · Supabase · React Native",
    filter: "Web",
    industry: "food-hospitality",
    description:
      "Reservations, tables, staff and guest CRM for restaurants and hotels in one system, with multi-location support and a React Native companion app. The link is a demo build with sample data.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780686310124-toexmepxwz.png",
    accent: "from-cyan-400 to-blue-500",
    stats: [
      { k: "Status", v: "Demo" },
      { k: "Data", v: "Supabase" },
      { k: "Companion", v: "React Native" },
    ],
    tags: ["React", "Supabase", "React Native"],
    web: "https://waitmate.vercel.app/dashboard",
  },
  {
    title: "iDecorwala",
    updated: "2026-10-19",
    tagline: "Corporate website for an interior surfaces and fit-out company · direct client",
    role: "Full-stack engineer · direct client",
    category: "Next.js 16 · Supabase",
    filter: "Web",
    industry: "real-estate",
    description:
      "Search-optimised corporate site for an interior surfaces and fit-out company, with products and articles managed as content. Direct client; idecorwala.com.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/idecorwala-1-overview.jpg",
    accent: "from-yellow-400 to-amber-600",
    stats: [
      { k: "Framework", v: "Next.js 16" },
      { k: "Content", v: "Supabase" },
      { k: "Client", v: "Direct" },
    ],
    tags: ["Next.js", "Supabase", "Tailwind CSS", "SEO"],
    web: "https://www.idecorwala.com/",
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/idecorwala" }],
    video: {
      src: "/video/idecorwala-v1.mp4",
      poster: "/video/idecorwala-v1-poster.jpg",
      caption: "75-second walkthrough of the live website.",
      duration: "PT1M17S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "iDecorwala",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/idecorwala-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/idecorwala-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/idecorwala-3-screens.jpg"
    ),
  },
  // Client projects added 2026-11-02, credited "client project" as Sameem
  // confirmed that day: no platform is named, and each links only its demo.
  {
    title: "Bevy Irie",
    updated: "2026-11-02",
    tagline: "Trust-first website for a Lagos property manager serving landlords abroad · client project",
    role: "Full-stack engineer · client project",
    category: "Next.js 16 · Upstash Redis",
    filter: "Web",
    industry: "real-estate",
    description:
      "A client project: a website for a Lagos property manager whose clients are landlords living abroad, with enquiries and a private owner dashboard of visitor analytics that stores no IP addresses.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/bevyirie-1-overview.jpg",
    accent: "from-amber-400 to-yellow-600",
    stats: [
      { k: "Audience", v: "Landlords abroad" },
      { k: "Analytics", v: "Private" },
      { k: "Framework", v: "Next.js 16" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Upstash Redis", "Zod"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/bevyirie" }],
    video: {
      src: "/video/bevyirie-v1.mp4",
      poster: "/video/bevyirie-v1-poster.jpg",
      caption:
        "2-minute walkthrough of the website and the owner dashboard, recorded on the demo.",
      duration: "PT1M59S",
      uploadDate: "2026-11-02",
    },
    gallery: gallery(
      "Bevy Irie",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/bevyirie-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/bevyirie-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/bevyirie-3-screens.jpg"
    ),
  },
  {
    title: "SteamBlast Arena",
    updated: "2026-11-02",
    tagline: "Multiplayer maths and literacy game for primary school children · client project",
    role: "Full-stack engineer · client project",
    category: "Phaser 3 · Socket.IO · Node.js",
    filter: "Platforms",
    industry: "education",
    description:
      "A client project: a real-time multiplayer game for children aged 5 to 12, where a steamed player answers a maths or literacy question to get back in. Bots, teacher classes and a parent portal.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/steamblast-1-overview.jpg",
    accent: "from-sky-400 to-blue-600",
    stats: [
      { k: "Players", v: "2–8" },
      { k: "Ages", v: "5–12" },
      { k: "Questions", v: "Maths · literacy" },
    ],
    tags: ["Phaser 3", "React", "Socket.IO", "Node.js", "Sequelize", "PWA"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/steamblast" }],
    video: {
      src: "/video/steamblast-v1.mp4",
      poster: "/video/steamblast-v1-poster.jpg",
      caption:
        "2½-minute walkthrough: a round against bots, the Chamber, the shop, the parent portal, the teacher dashboard and the admin panel.",
      duration: "PT2M23S",
      uploadDate: "2026-10-29",
    },
    gallery: gallery(
      "SteamBlast Arena",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/steamblast-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/steamblast-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/steamblast-3-screens.jpg"
    ),
  },
  {
    title: "ExpertProfile.AI",
    updated: "2026-11-02",
    tagline: "Expert-recognition website with a no-code CMS · client project",
    role: "Full-stack engineer · client project",
    category: "Next.js 16 · Supabase",
    filter: "Platforms",
    industry: "media",
    description:
      "A client project: an editorial website that publishes lists of verified experts, each with their role, why they were included and public links, run from a no-code CMS.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/expertprofile-1-overview.jpg",
    accent: "from-emerald-500 to-teal-700",
    stats: [
      { k: "Experts per list", v: "8–15" },
      { k: "CMS", v: "No-code" },
      { k: "Data", v: "Supabase" },
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Row-level security", "JSON-LD"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/expertprofile" }],
    video: {
      src: "/video/expertprofile-v1.mp4",
      poster: "/video/expertprofile-v1-poster.jpg",
      caption:
        "2½-minute walkthrough of the website and the CMS, recorded on the demo data.",
      duration: "PT2M29S",
      uploadDate: "2026-10-23",
    },
    gallery: gallery(
      "ExpertProfile.AI",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/expertprofile-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/expertprofile-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/expertprofile-3-screens.jpg"
    ),
  },
  {
    title: "SolNotary",
    updated: "2026-11-02",
    tagline: "On-chain notarization on Solana with a paid reveal · client project",
    role: "Full-stack engineer · client project",
    category: "Next.js 16 · Solana · Supabase",
    filter: "Platforms",
    industry: "legal-finance",
    description:
      "A client project: it seals a text on Solana by writing only its hash, then publishes the text for an exact crypto payment, on a public page anyone can verify in their browser.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/solnotary-1-overview.jpg",
    accent: "from-violet-400 to-purple-600",
    stats: [
      { k: "Chain", v: "Solana" },
      { k: "Hash", v: "SHA-256" },
      { k: "Sign-in", v: "Wallet" },
    ],
    tags: ["Next.js", "TypeScript", "Solana web3.js", "Supabase"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/solnotary" }],
    video: {
      src: "/video/solnotary-v1.mp4",
      poster: "/video/solnotary-v1-poster.jpg",
      caption:
        "2-minute walkthrough: a verified record, a new notarization paid with test SOL, and the admin overview.",
      duration: "PT1M53S",
      uploadDate: "2026-11-02",
    },
    gallery: gallery(
      "SolNotary",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/solnotary-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/solnotary-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/solnotary-3-screens.jpg"
    ),
  },
  {
    title: "GentleR",
    updated: "2026-11-02",
    tagline: "Calm lessons and a private journal that saves itself · client project",
    role: "Full-stack engineer · client project",
    category: "Next.js 16 · Supabase",
    filter: "Web",
    industry: "health",
    description:
      "A client project: three short lessons anyone can read, and a private journal that saves as you type and that only its writer can read. No streaks, reminders or tracking.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/gentler-1-overview.jpg",
    accent: "from-green-600 to-emerald-800",
    stats: [
      { k: "Lessons", v: "3" },
      { k: "Entries", v: "Owner-only" },
      { k: "Export", v: ".txt" },
    ],
    tags: ["Next.js", "React 19", "TypeScript", "Supabase", "Tailwind CSS"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/gentler" }],
    video: {
      src: "/video/gentler-v1.mp4",
      poster: "/video/gentler-v1-poster.jpg",
      caption:
        "2-minute walkthrough: a lesson, writing with autosave, the journal, display settings and the account page.",
      duration: "PT2M12S",
      uploadDate: "2026-10-22",
    },
    gallery: gallery(
      "GentleR",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/gentler-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/gentler-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/gentler-3-screens.jpg"
    ),
  },
  {
    title: "Royal Malt",
    updated: "2026-11-02",
    tagline: "Cinematic launch site for an alcohol-free malt drink · client project",
    role: "Front-end engineer · client project",
    category: "TanStack Start · React 19",
    filter: "Web",
    industry: "food-hospitality",
    description:
      "A client project: a one-page launch site for an alcohol-free vanilla malt drink, with a product film, the brand story, trade specs and a distributor enquiry form, prerendered for shared hosting.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/royalmalt-1-overview.jpg",
    accent: "from-yellow-500 to-amber-700",
    stats: [
      { k: "Output", v: "Static HTML" },
      { k: "Audience", v: "Buyers + trade" },
      { k: "Styling", v: "Tailwind v4" },
    ],
    tags: ["TanStack Start", "React", "TypeScript", "Tailwind CSS", "Vite"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/royalmalt" }],
    video: {
      src: "/video/royalmalt-v1.mp4",
      poster: "/video/royalmalt-v1-poster.jpg",
      caption:
        "1½-minute walkthrough: the film intro and launch hero, the product story and ingredients, trade specs and gallery, a partnership enquiry and the FAQ.",
      duration: "PT1M29S",
      uploadDate: "2026-11-02",
    },
    gallery: gallery(
      "Royal Malt",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/royalmalt-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/royalmalt-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/royalmalt-3-screens.jpg"
    ),
  },
  {
    title: "Mint Choc Media",
    updated: "2026-11-02",
    tagline: "Landing page for a London social-first creative studio · client project",
    role: "Front-end engineer · client project",
    category: "React 18 · Vite · Motion",
    filter: "Web",
    industry: "media",
    description:
      "A client project: a one-page site for a London creative studio, with four services served as flavours, a campaign reel and a brief form at the end, set in the brand's own typefaces.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/mintchoc-1-overview.jpg",
    accent: "from-green-400 to-emerald-700",
    stats: [
      { k: "Services", v: "4" },
      { k: "Goal", v: "A brief" },
      { k: "Fonts", v: "Self-hosted" },
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Motion", "TypeScript"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/mintchoc" }],
    video: {
      src: "/video/mintchoc-v1.mp4",
      poster: "/video/mintchoc-v1-poster.jpg",
      caption:
        "1¼-minute walkthrough: the hero, the four services, the founder, the campaign reel, results, client quotes and a campaign brief.",
      duration: "PT1M17S",
      uploadDate: "2026-11-02",
    },
    gallery: gallery(
      "Mint Choc Media",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/mintchoc-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/mintchoc-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/mintchoc-3-screens.jpg"
    ),
  },
  // DevoraX client work (the owner's answer, 11 Nov 2026): no client named.
  {
    title: "Triagely",
    updated: "2026-11-11",
    tagline: "AI support triage and wholesale lead scoring for an online store · DevoraX client",
    role: "AI engineer · DevoraX client",
    category: "Python · Google Gemini",
    filter: "AI",
    industry: "marketplaces",
    description:
      "A DevoraX client project: a tool that sorts a store's customer messages, drafts replies from its own policy and tone, and scores wholesale leads hot, warm or cold. Nothing is ever sent.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/triagely-1-overview.jpg",
    accent: "from-blue-500 to-indigo-600",
    stats: [
      { k: "Categories", v: "6" },
      { k: "Leads", v: "Hot · warm · cold" },
      { k: "Sending", v: "Never automatic" },
    ],
    tags: ["Python", "Google Gemini", "CSV", "Rules in code"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/triagely" }],
    video: {
      src: "/video/triagely-v1.mp4",
      poster: "/video/triagely-v1-poster.jpg",
      caption:
        "2-minute walkthrough: the safety rules, the review page with its flagged drafts, the wholesale view and live scoring, how it works and the sample output.",
      duration: "PT1M53S",
      uploadDate: "2026-11-11",
    },
    gallery: gallery(
      "Triagely",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/triagely-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/triagely-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/triagely-3-screens.jpg"
    ),
  },
  {
    title: "Tallyfile",
    updated: "2026-11-11",
    tagline: "Invoice PDFs to one CSV for Excel, checked by code · DevoraX client",
    role: "AI engineer · DevoraX client",
    category: "Python · Google Gemini",
    filter: "AI",
    industry: "legal-finance",
    description:
      "A DevoraX client project: invoice PDFs to one CSV for Excel. The AI reads each invoice, and plain code checks every number; any row that fails says needs review and why.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/tallyfile-1-overview.jpg",
    accent: "from-green-500 to-emerald-700",
    stats: [
      { k: "Fields", v: "8" },
      { k: "Checks", v: "In code" },
      { k: "Output", v: "CSV for Excel" },
    ],
    tags: ["Python", "Google Gemini", "pypdf", "CSV"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/tallyfile" }],
    video: {
      src: "/video/tallyfile-v1.mp4",
      poster: "/video/tallyfile-v1-poster.jpg",
      caption:
        "2-minute walkthrough: the five checks, the seven sample invoices, the text the AI reads, a total that doesn't add up and the fix the checker refuses, and the sample output.",
      duration: "PT1M54S",
      uploadDate: "2026-11-11",
    },
    gallery: gallery(
      "Tallyfile",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/tallyfile-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/tallyfile-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/tallyfile-3-screens.jpg"
    ),
  },
  {
    title: "Biscuit",
    updated: "2026-11-11",
    tagline: "AI chat assistant for a dog-grooming salon's website, answering from its FAQ · DevoraX client",
    role: "AI engineer · DevoraX client",
    category: "Gemini · Vercel functions · Supabase",
    filter: "AI",
    industry: "local-services",
    description:
      "A DevoraX client project: a chat widget for a grooming salon's Wix site. It answers from the salon's own FAQ, and anything the FAQ doesn't cover gets the salon's email instead of a guess.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/biscuit-1-overview.jpg",
    accent: "from-teal-400 to-cyan-600",
    stats: [
      { k: "Answers from", v: "Salon FAQ" },
      { k: "Embed", v: "One script tag" },
      { k: "AI key", v: "Server-side" },
    ],
    tags: ["Google Gemini", "Vercel", "Supabase", "JavaScript"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/biscuit" }],
    video: {
      src: "/video/biscuit-v1.mp4",
      poster: "/video/biscuit-v1-poster.jpg",
      caption:
        "1½-minute walkthrough: the salon site, a price answer and a polite refusal, suggested questions, the FAQ page handing a question to Biscuit, and the demo booking page.",
      duration: "PT1M30S",
      uploadDate: "2026-11-11",
    },
    gallery: gallery(
      "Biscuit",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/biscuit-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/biscuit-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/biscuit-3-screens.jpg"
    ),
  },
  {
    title: "LinguaBridge",
    updated: "2026-11-11",
    tagline: "Marketing website for a translation agency, built to turn a visit into a quote request",
    role: "Front-end engineer",
    category: "Next.js 16 · React 19 · Framer Motion",
    filter: "Web",
    industry: "media",
    description:
      "A one-page marketing site for a translation agency under the LinguaBridge brand: six services, per-word pricing in plain view, and a quote form that already knows which service the visitor picked.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/linguabridge-1-overview.jpg",
    accent: "from-teal-400 to-cyan-600",
    stats: [
      { k: "Services", v: "6" },
      { k: "Pricing", v: "Per word" },
      { k: "Goal", v: "A quote" },
    ],
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/linguabridge" }],
    video: {
      src: "/video/linguabridge-v1.mp4",
      poster: "/video/linguabridge-v1-poster.jpg",
      caption:
        "1½-minute walkthrough: the typed hero, the six services, how it works, per-word pricing, testimonials and counters, the language marquee, and a quote request with the service pre-selected and a file attached.",
      duration: "PT1M30S",
      uploadDate: "2026-11-11",
    },
    gallery: gallery(
      "LinguaBridge",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/linguabridge-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/linguabridge-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/linguabridge-3-screens.jpg"
    ),
  },
  {
    title: "LearnHub",
    updated: "2026-11-12",
    tagline: "Members' course platform: paid tiers unlock video courses, a library and progress tracking",
    role: "Full-stack engineer",
    category: "Next.js 16 · Supabase · Stripe",
    filter: "Platforms",
    industry: "education",
    description:
      "A subscription learning platform: tiers gate video courses and a media library served from private storage, the player resumes where you stopped, and admins manage plans and roles with every change logged.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/learnhub-1-overview.jpg",
    accent: "from-amber-400 to-orange-600",
    stats: [
      { k: "Tiers", v: "3" },
      { k: "Media", v: "Signed links" },
      { k: "Security", v: "Postgres RLS" },
    ],
    tags: ["Next.js", "Supabase", "Stripe", "TypeScript"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/learnhub" }],
    video: {
      src: "/video/learnhub-v1.mp4",
      poster: "/video/learnhub-v1-poster.jpg",
      caption:
        "2-minute walkthrough: pricing built from the catalogue, a Pro learner resuming a video lesson with a timestamped note, the library, then the demo admin granting a plan and finding it in the audit log.",
      duration: "PT2M10S",
      uploadDate: "2026-11-12",
    },
    gallery: gallery(
      "LearnHub",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/learnhub-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/learnhub-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/learnhub-3-screens.jpg"
    ),
  },
  // DevoraX client work (the owner's instruction, 12 Nov 2026): no client named.
  {
    title: "Career Seal",
    updated: "2026-11-13",
    tagline: "Visa-sponsored job search for skilled workers, with resumes matched to roles by AI · DevoraX client",
    role: "Full-stack engineer · DevoraX client",
    category: "Next.js 15 · Express · MongoDB",
    filter: "Platforms",
    industry: "workforce",
    description:
      "A DevoraX client project: a job search for people who need a visa to work abroad. Members upload a resume, Gemini suggests matching job titles, and they save and apply to sponsored roles in the UK, the US and the UAE.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/careerseal-1-overview.jpg",
    accent: "from-sky-400 to-blue-600",
    stats: [
      { k: "Regions", v: "UK · US · UAE" },
      { k: "Resume match", v: "Google Gemini" },
      { k: "AI calls", v: "Daily cap" },
    ],
    tags: ["Next.js", "TypeScript", "Express", "MongoDB", "Google Gemini"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/careerseal" }],
    video: {
      src: "/video/careerseal-v1.mp4",
      poster: "/video/careerseal-v1-poster.jpg",
      caption:
        "1½-minute walkthrough: plans, the one-click demo login, sponsored listings, a nurse's resume matched by Gemini, a search in the US, saving and applying, and the application history.",
      duration: "PT1M34S",
      uploadDate: "2026-11-13",
    },
    gallery: gallery(
      "Career Seal",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/careerseal-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/careerseal-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/careerseal-3-screens.jpg"
    ),
  },
  // DevoraX client work (the owner's instruction, 12 Nov 2026). The demo
  // catalogue is public-domain classics, not the publisher's own titles.
  {
    title: "Glorious Publications",
    updated: "2026-11-13",
    tagline: "Online bookshop for a small publisher, with print and e-book editions and a page-flip preview · DevoraX client",
    role: "Full-stack engineer · DevoraX client",
    category: "Next.js 14 · MongoDB",
    filter: "E-Commerce",
    industry: "media",
    description:
      "A DevoraX client project: an online shop for a small publisher's books. Readers preview the opening pages and order a hard copy or an e-book; the publisher manages titles, stock and orders from an admin.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/glorious-1-overview.jpg",
    accent: "from-yellow-500 to-amber-700",
    stats: [
      { k: "Editions", v: "Print · e-book" },
      { k: "Prices", v: "Set on the server" },
      { k: "Preview", v: "Page flip" },
    ],
    tags: ["Next.js", "MongoDB", "Mongoose", "Tailwind CSS"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/glorious" }],
    video: {
      src: "/video/glorious-v1.mp4",
      poster: "/video/glorious-v1-poster.jpg",
      caption:
        "1½-minute walkthrough: the catalogue, search and filters, a book page, the page-flip preview, an order for two titles, then the admin dashboard and an order moved to processing.",
      duration: "PT1M38S",
      uploadDate: "2026-11-13",
    },
    gallery: gallery(
      "Glorious Publications",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/glorious-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/glorious-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/glorious-3-screens.jpg"
    ),
  },
];

// ── More work (compact, filterable grid) ────────────────────────
export const moreProjects = [
  {
    title: "Hear With You",
    updated: "2026-10-09",
    role: "Full-stack engineer · direct client",
    category: "Flutter · NestJS · Next.js",
    filter: "AI",
    industry: "media",
    description:
      "AI storytelling app that reads personalized stories in the listener's own cloned voice. For a direct client, I built the Flutter app, the NestJS backend, the Next.js admin and landing page, and the deploy pipeline. Live on the App Store since June 2026.",
    image: "",
    accent: "from-fuchsia-400 to-purple-500",
    stats: [
      { k: "AI", v: "Voice cloning" },
      { k: "Live", v: "App Store" },
    ],
    tags: ["Flutter", "NestJS", "Next.js", "AI"],
    ios: "https://apps.apple.com/us/app/hear-with-you/id6766187555",
  },
  // Demo builds and a proof of concept: no client, sample data only, and
  // each says so on its card and case study.
  {
    title: "FirstPass",
    updated: "2026-10-19",
    tagline: "MPJE exam preparation for pharmacy graduates · demo build",
    role: "Full-stack engineer · demo build",
    category: "Next.js 16 · Supabase · Stripe",
    filter: "Web",
    industry: "education",
    description:
      "Demo build with sample data: a subscription study platform for the MPJE pharmacy law exam, with state-by-state practice questions and readiness tracking.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/firstpass-1-overview.jpg",
    accent: "from-blue-400 to-indigo-500",
    stats: [
      { k: "Exam", v: "MPJE" },
      { k: "Billing", v: "Stripe" },
      { k: "Status", v: "Demo" },
    ],
    tags: ["Next.js", "Supabase", "Stripe", "Tailwind CSS"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/firstpass" }],
    video: {
      src: "/video/firstpass-v1.mp4",
      poster: "/video/firstpass-v1-poster.jpg",
      caption:
        "2-minute walkthrough recorded on the live demo: the student dashboard, a practice quiz and the admin console.",
      duration: "PT2M1S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "FirstPass",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/firstpass-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/firstpass-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/firstpass-3-screens.jpg"
    ),
  },
  {
    title: "SiteWrite",
    updated: "2026-10-19",
    tagline: "Offline-first RICS home survey platform for surveying firms · demo build",
    role: "Full-stack engineer · demo build",
    category: "React · Supabase · Offline PWA",
    filter: "Platforms",
    industry: "real-estate",
    description:
      "Demo build with sample data: an offline-first surveyor app for RICS home surveys, plus an admin portal where the firm controls wording, templates and team.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/sitewrite-1-overview.jpg",
    accent: "from-teal-400 to-cyan-500",
    stats: [
      { k: "Approved phrases", v: "783" },
      { k: "On site", v: "Offline" },
      { k: "Status", v: "Demo" },
    ],
    tags: ["React", "TypeScript", "Supabase", "Workbox", "IndexedDB", "jsPDF"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/sitewrite" }],
    video: {
      src: "/video/sitewrite-v1.mp4",
      poster: "/video/sitewrite-v1-poster.jpg",
      caption:
        "2-minute walkthrough recorded on the live demo: the surveyor app, the branded report and the firm admin app.",
      duration: "PT2M7S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "SiteWrite",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/sitewrite-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/sitewrite-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/sitewrite-3-screens.jpg"
    ),
  },
  {
    title: "AR Lip Filler Preview",
    updated: "2026-10-19",
    tagline: "Real-time AR preview of lip filler results in the browser · proof of concept",
    role: "Full-stack engineer · proof of concept",
    category: "React · MediaPipe · WebGL2",
    filter: "AI",
    industry: "health",
    description:
      "Proof of concept for aesthetic clinics: the phone camera tracks the face and reshapes the lips live, so a patient can preview filler styles before treatment.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/ar-lip-filler-1-overview.jpg",
    accent: "from-pink-400 to-rose-500",
    stats: [
      { k: "Face tracking", v: "MediaPipe" },
      { k: "Runs in", v: "Browser" },
      { k: "Stage", v: "Proof of concept" },
    ],
    tags: ["React", "MediaPipe", "WebGL2", "FastAPI", "PostgreSQL"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/ar-lip-filler" }],
    video: {
      src: "/video/ar-lip-filler-v1.mp4",
      poster: "/video/ar-lip-filler-v1-poster.jpg",
      caption:
        "90-second walkthrough recorded on the live demo, using an AI-generated face of a person who does not exist.",
      duration: "PT1M30S",
      uploadDate: "2026-10-07",
    },
    gallery: gallery(
      "AR Lip Filler Preview",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/ar-lip-filler-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/ar-lip-filler-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/ar-lip-filler-3-screens.jpg"
    ),
  },
  // A proof of concept built for a client (confirmed 2026-11-02).
  {
    title: "CAD Interior Studio",
    updated: "2026-11-02",
    tagline: "A CAD/BIM file becomes a walkable 3D home, furnished from a real catalog · proof of concept for a client",
    role: "Full-stack engineer · proof of concept for a client",
    category: "Next.js 15 · React Three Fiber · web-ifc",
    filter: "Web",
    industry: "real-estate",
    description:
      "Proof of concept for a client: an architect's IFC or GLB file becomes a walkable 3D home in the browser, furnished from a real product catalog. Nothing is uploaded.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/studio-1-overview.jpg",
    accent: "from-blue-400 to-sky-600",
    stats: [
      { k: "Files", v: "IFC · GLB" },
      { k: "Runs in", v: "Browser" },
      { k: "Stage", v: "Proof of concept" },
    ],
    tags: ["Next.js", "React Three Fiber", "three.js", "web-ifc", "Zustand"],
    demos: [{ label: "Live demo", url: "https://demoprojectsforclients.sameemamjad.com/projects/studio" }],
    video: {
      src: "/video/studio-v1.mp4",
      poster: "/video/studio-v1-poster.jpg",
      caption:
        "1½-minute walkthrough: the sample apartment, furnishing from the catalog, AI concepts, auto-style, a walkthrough and a real IFC file.",
      duration: "PT1M37S",
      uploadDate: "2026-11-02",
    },
    gallery: gallery(
      "CAD Interior Studio",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/studio-1-overview.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/studio-2-spotlight.jpg",
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/demos/studio-3-screens.jpg"
    ),
  },
  {
    title: "FinTech Mobile App",
    updated: "2026-10-09",
    category: "React Native · Node.js",
    filter: "Mobile",
    industry: "legal-finance",
    description:
      "Cross-platform banking app: secure APIs and real-time transaction handling on a Node.js backend. No public link.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/fintech/card_images/fintech_card_image.png",
    accent: "from-teal-400 to-emerald-400",
    stats: [
      { k: "Mobile", v: "React Native" },
      { k: "Backend", v: "Node.js" },
    ],
    tags: ["React Native", "Node.js", "Security"],
  },
  {
    title: "AI E-Commerce Ecosystem",
    updated: "2026-10-08",
    category: "Next.js · Microservices",
    filter: "AI",
    industry: "marketplaces",
    description:
      "Multi-vendor marketplace with AI-driven recommendations on Docker/K8s microservices.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/ai_ecommerce_ecosystem/card_image.png",
    accent: "from-cyan-400 to-blue-500",
    stats: [
      { k: "Engine", v: "AI recs" },
      { k: "Infra", v: "Docker/K8s" },
    ],
    tags: ["Next.js", "Docker", "Kubernetes"],
  },
  {
    title: "Barfly Risk Engine",
    updated: "2026-10-08",
    role: "Backend engineer · Zencloud",
    category: "Node.js · AI",
    filter: "AI",
    industry: "travel",
    description:
      "Flight-transfer risk check built at Zencloud: Duffel API flight data plus heuristics that flag risky connections before booking. Live in got2.travel.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780689308066-rn493il9vek.png",
    accent: "from-sky-400 to-blue-500",
    stats: [
      { k: "Data", v: "Duffel API" },
      { k: "Live in", v: "got2.travel" },
    ],
    tags: ["React", "Node.js", "AI"],
    web: "https://got2.travel/",
  },
  {
    title: "Coffee Shop Web App",
    updated: "2026-10-09",
    role: "Full-stack engineer · Fleact Tech",
    category: "Next.js · Firebase",
    filter: "Web",
    industry: "food-hospitality",
    description:
      "Café website with server rendering, an interactive menu and ordering, built while I was at Fleact Tech. Scores 95 on Lighthouse.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780685783771-wjgtujionwd.png",
    accent: "from-orange-400 to-red-500",
    stats: [
      { k: "Lighthouse", v: "95" },
      { k: "Built at", v: "Fleact Tech" },
    ],
    tags: ["Next.js", "React", "Firebase"],
    web: "https://coffee-shop-original.vercel.app/",
  },
  {
    title: "Augment Fit",
    updated: "2026-10-09",
    category: "React · TypeScript · Supabase",
    filter: "Web",
    industry: "fitness",
    description:
      "Fitness-management admin panel connecting trainers and users, with BMI tracking and workout plans.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780686023549-17rflwl4eoy.png",
    accent: "from-teal-400 to-emerald-400",
    stats: [
      { k: "Type", v: "Admin panel" },
      { k: "Data", v: "Supabase" },
    ],
    tags: ["React", "TypeScript", "Supabase"],
    // The Vercel demo now serves a blank page (2026-10-08), so no link.
  },
  {
    title: "Bondly Pet Care",
    updated: "2026-10-08",
    role: "Backend lead · Webrange Solutions",
    category: "Node.js · Firebase · Stripe",
    filter: "Mobile",
    industry: "marketplaces",
    description:
      "Backend for a subscription pet-care marketplace behind a Flutter app, built at Webrange: credit management, Stripe subscriptions, push notifications and AWS deployment.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/bondly/bondly.png",
    accent: "from-pink-400 to-rose-500",
    stats: [
      { k: "Payments", v: "Stripe" },
      { k: "Deploy", v: "AWS" },
    ],
    tags: ["Node.js", "Firebase", "Stripe", "AWS"],
    web: "https://www.bondlypets.com/",
  },
  {
    title: "Outstride / Ginger",
    updated: "2026-10-08",
    role: "Frontend engineer · Webrange Solutions",
    category: "React.js Frontend",
    filter: "E-Commerce",
    industry: "marketplaces",
    description:
      "React e-commerce storefront and admin, built at Webrange with modular components and React Hook Form + Zod for product management.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/outstride/outstride_card.png",
    accent: "from-lime-400 to-green-500",
    stats: [
      { k: "Frontend", v: "React" },
      { k: "Forms", v: "RHF + Zod" },
    ],
    tags: ["React", "Frontend"],
    // out-stride.com is now a Shopify store, not this build, and both store
    // listings 404 (2026-09-21), so no links.
  },
  {
    title: "Food Magnet",
    updated: "2026-10-09",
    role: "Full-stack engineer · Zencloud",
    category: "Flutter · React · AWS Lambda",
    filter: "Mobile",
    industry: "food-hospitality",
    description:
      "Food-truck discovery with live location tracking, vendor profiles and a React admin dashboard. I worked on the existing customer and vendor apps at Zencloud.",
    image: "",
    accent: "from-purple-400 to-indigo-500",
    stats: [
      { k: "Backend", v: "AWS Lambda" },
      { k: "Tracking", v: "Live GPS" },
    ],
    tags: ["Flutter", "React", "AWS Lambda", "Firebase"],
    web: "https://www.foodmagnet.app/",
    android:
      "https://play.google.com/store/apps/details?id=com.foodmagnet.foodTruck&hl=en",
    ios: "https://apps.apple.com/us/app/food-magnet-vendor/id6444549450",
  },
  {
    title: "CEDMAT Roller Shutter",
    updated: "2026-10-08",
    category: "React Native · AWS",
    filter: "Mobile",
    industry: "workforce",
    description:
      "Field app for roller-shutter installers: motor calibration, compliance documents and search.",
    image:
      "https://arqdtyoiwvhpxkuyettb.supabase.co/storage/v1/object/public/DevoraX/projects/1780682841099-7f50fzfk6sy.png",
    accent: "from-blue-500 to-indigo-500",
    stats: [
      { k: "Platform", v: "Android" },
      { k: "Users", v: "Installers" },
    ],
    tags: ["React Native", "NestJS", "AWS"],
    android: "https://play.google.com/store/apps/details?id=com.cedmat_app",
  },
  {
    title: "AI Art Stylization",
    updated: "2026-10-09",
    category: "FastAPI · Stable Diffusion",
    filter: "AI",
    industry: "media",
    description:
      "AI image-stylization system using Stable Diffusion and SAM with real-time segmentation.",
    image: "",
    accent: "from-fuchsia-400 to-purple-500",
    stats: [
      { k: "Models", v: "SD + SAM" },
      { k: "Processing", v: "Real-time" },
    ],
    tags: ["FastAPI", "Stable Diffusion", "SAM"],
  },
  {
    title: "Predictive Analytics",
    updated: "2026-10-09",
    category: "MERN · Machine Learning",
    filter: "AI",
    industry: "legal-finance",
    description:
      "Analytics dashboard visualizing large datasets, with ML models for market prediction.",
    image: "",
    accent: "from-emerald-400 to-cyan-400",
    stats: [
      { k: "Data", v: "Real-time" },
      { k: "Models", v: "ML-based" },
    ],
    tags: ["MERN", "Machine Learning"],
  },
  {
    title: "AgroBridge",
    updated: "2026-10-08",
    category: "React Native · Firebase",
    filter: "Mobile",
    industry: "marketplaces",
    description:
      "Agricultural marketplace with real-time data sync, file uploads and swipe-based interactions.",
    image: "",
    accent: "from-green-400 to-emerald-500",
    stats: [
      { k: "Realtime", v: "Firebase" },
      { k: "Platform", v: "Mobile" },
    ],
    tags: ["React Native", "Firebase"],
  },
];

// Industries, so a visitor can find work in their own field. Every project
// carries one as `industry` (a slug below); the cards, the /work filter and
// the case study's spec panel show its label. Same list as thedevorax.tech.
export const industries = [
  { slug: "real-estate", label: "Real Estate & Construction" },
  { slug: "marketplaces", label: "Marketplaces & E-Commerce" },
  { slug: "food-hospitality", label: "Food & Hospitality" },
  { slug: "education", label: "Education" },
  { slug: "media", label: "Media, Marketing & Creators" },
  { slug: "legal-finance", label: "Legal, Finance & Web3" },
  { slug: "health", label: "Health & Wellbeing" },
  { slug: "fitness", label: "Fitness & Sport" },
  { slug: "local-services", label: "Local & Pet Services" },
  { slug: "workforce", label: "Field & Workforce" },
  { slug: "travel", label: "Travel" },
];

export const industryLabel = (slug) => industries.find((i) => i.slug === slug)?.label;

export const projectFilters = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "E-Commerce",
  "Platforms",
];

export const processSteps = [
  {
    no: "01",
    title: "Discovery",
    blurb:
      "We pin down scope, goals and the metrics that define success — no ambiguity before a line of code.",
  },
  {
    no: "02",
    title: "Design & Architecture",
    blurb:
      "UX flows plus a scalable system design: data models, services and infrastructure mapped up front.",
  },
  {
    no: "03",
    title: "Build",
    blurb:
      "Sprints with a weekly video demo, so you see working software and can steer it.",
  },
  {
    no: "04",
    title: "Ship",
    blurb:
      "Hardened QA, then launch — App Store, Google Play or production web with CI/CD in place.",
  },
  {
    no: "05",
    title: "Scale",
    blurb:
      "Monitoring, iteration and growth engineering so the product keeps performing as usage climbs.",
  },
];

// ── Project detail lookup ───────────────────────────────────────
// URL-safe slug from a project title. "Dooz Inspected Cars" → "dooz-inspected-cars"
export const slugify = (s = "") =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Single ordered list backing the /work/:slug detail pages + prev/next nav.
export const allProjects = [...featuredProjects, ...moreProjects];

// Apps in the portfolio with a live App Store or Google Play listing.
// Counted from the data, so the headline number can't drift from the cards.
export const storeAppCount = allProjects.filter((p) => p.ios || p.android).length;

// Trust chips shown in the hero. Each one is checkable: the Fiverr profile
// for the first two, the store badges on the project cards for the third.
// (Replaced 2.4M users / 120k orders / 99.9% uptime on 2026-10-08: the
// store listings contradicted them.)
export const heroStats = [
  { value: "5.0", label: "Fiverr rating" },
  { value: "50+", label: "Fiverr projects" },
  { value: String(storeAppCount), label: "apps live on the stores" },
];

// Animated counters in the impact bar
export const impactStats = [
  { value: 50, decimals: 0, suffix: "+", label: "Fiverr projects" },
  { value: storeAppCount, decimals: 0, suffix: "", label: "Apps live on the stores" },
  { value: 4, decimals: 0, suffix: "+", label: "Years shipping (since 2022)" },
  // Countries the Fiverr clients are in: US, UK, Canada, Hong Kong.
  { value: 4, decimals: 0, suffix: "", label: "Client countries" },
  { value: 21, decimals: 0, suffix: "", label: "Client reviews, verbatim" },
  { value: 5, decimals: 1, suffix: "", label: "Fiverr rating", isRating: true },
];

// Base project merged with its rich case-study content (if any).
export const getProjectBySlug = (slug) => {
  const base = allProjects.find((p) => slugify(p.title) === slug);
  if (!base) return null;
  return { ...base, ...(caseStudies[slug] || {}) };
};

// Previous / next project (wraps around) for the detail-page footer nav.
export const getAdjacentProjects = (slug) => {
  const i = allProjects.findIndex((p) => slugify(p.title) === slug);
  if (i === -1) return { prev: null, next: null };
  const n = allProjects.length;
  return {
    prev: allProjects[(i - 1 + n) % n],
    next: allProjects[(i + 1) % n],
  };
};

// Kept so any legacy imports don't break the build.
export const technologies = [];
export const projects = featuredProjects;

// ── Tech stack, grouped by layer ────────────────────────────────
// `names` must match the `name` field in techStack.js so the logo resolves.
// Anything without a logo still renders as a text chip.
export const stackGroups = [
  // AI leads the list deliberately. It used to be four names tacked onto the
  // end of "Cloud & AI", which reads as a side interest — while agentic and
  // LLM work is the thing people are actively searching for.
  {
    label: "AI & Agents",
    hint: "Systems that decide and act, not chat wrappers",
    names: [
      "OpenAI",
      "LangChain",
      "Python",
      "Vector DBs",
      "RAG",
      "Whisper",
      "Stable Diffusion",
    ],
  },
  {
    label: "Frontend",
    hint: "Interfaces people actually enjoy using",
    names: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux Toolkit"],
  },
  {
    label: "Mobile",
    hint: "Shipped to the App Store and Google Play",
    names: ["React Native", "Flutter", "Expo", "Swift", "Kotlin"],
  },
  {
    label: "Backend & Data",
    hint: "The part that has to stay up at 3am",
    names: [
      "Node.js",
      "NestJS",
      "Python",
      "FastAPI",
      "PHP",
      "Laravel",
      "PostgreSQL",
      "Redis",
      "Supabase",
      "Firebase",
      "Elasticsearch",
    ],
  },
  {
    label: "Cloud & Architecture",
    hint: "Infrastructure, and the design decisions above it",
    names: [
      "AWS",
      "Docker",
      "Kubernetes",
      "System Design",
      "Microservices",
      "Event-Driven",
      "Stripe",
    ],
  },
];

// ── FAQ ─────────────────────────────────────────────────────────
export const faqs = [
  {
    q: "What exactly do you do?",
    a: "I'm the founder and lead architect engineer at DevoraX. I take products from an idea to something live that real people use — web platforms, mobile apps on both stores, and AI features on top of them. On most projects I'm doing the architecture and the hard parts myself, not handing it off.",
  },
  {
    q: "Do I hire you, or an agency?",
    a: "Both, and you choose. For a focused build it's me. For a larger product I bring in the DevoraX team — currently two senior engineers plus specialists as the scope needs them. Either way I stay the person you talk to, and I stay accountable for what ships.",
  },
  {
    q: "What does a project usually cost, and how long does it take?",
    a: "Most work starts with the $400 audit, credited to the fix if you go ahead. A finish sprint usually takes 1–2 weeks. New builds start from $2,900 (MVP Starter) and from $7,500 (Growth & Scale), and get a fixed-price proposal. New-build timing is set in the proposal. Prices and terms are on thedevorax.tech/pricing.",
    link: { href: devoraxPages.pricing, label: "Prices and terms on thedevorax.tech/pricing" },
  },
  {
    q: "My app was built with Lovable, Bolt or Cursor and it's broken. Can you fix it?",
    a: "Yes. A lot of my Fiverr work is fixing and finishing other people's apps — deploys, payments, restructuring and UI bugs — and AI-built apps break in the same places. I audit the app first, then fix login, database security, payments and deploys in your codebase.",
    link: { href: doors.audit.url, label: "Vibe code audit and fix, on thedevorax.tech" },
  },
  {
    q: "What happens after launch?",
    a: "Launch is where most builds get abandoned. Every DevoraX project ships with monitoring and CI/CD. Defects in the work we delivered are fixed free for 35 days after handover. New features are quoted separately, and ongoing support is an option rather than an obligation. The code is yours, documented, and handed over properly. The terms are on thedevorax.tech/pricing.",
    link: { href: `${devoraxPages.pricing}#terms`, label: "Terms on thedevorax.tech/pricing" },
  },
  {
    q: "Which stack do you work in?",
    a: "Next.js and React on the frontend, React Native or Flutter for mobile, Node/NestJS on the backend, Postgres or Supabase for data, and AWS for infrastructure. I pick the boring, well-supported option unless the problem genuinely needs something else — you shouldn't inherit a stack nobody else can hire for.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes, and a fair share of my work is exactly that: a project that stalled, a contractor who disappeared, a system that got slow as it grew. I start with an audit and tell you honestly whether it's worth fixing or worth replacing, before you spend anything on the build.",
  },
  {
    q: "Where are you based, and will our hours overlap?",
    a: "I'm based in Pakistan (PKT, UTC+5) and work with clients in the US, UK, Canada and Hong Kong. Calls are booked through the scheduler in your own time zone, and work updates are written so nothing waits on a meeting.",
  },
  {
    q: "Can I message you on WhatsApp?",
    a: "Yes. WhatsApp +92 371 1285190 is the fastest way to reach me: send your app link and what's going wrong, and I'll reply with next steps. You can also book a free 30-minute call or use the form below.",
  },
  {
    q: "How do we start?",
    a: "Book a call. Thirty minutes, no pitch deck. Tell me what you're building and what success looks like. You'll leave knowing whether an audit makes sense, what it costs, and the published price range for the work. Prices and terms are on thedevorax.tech/pricing.",
    link: { href: devoraxPages.pricing, label: "Prices and terms on thedevorax.tech/pricing" },
  },
];

// ── Client testimonials ─────────────────────────────────────────
// Real Fiverr reviews, scraped 24 -> 21 after removing exact
// duplicates (the same review posted twice). All 5 stars, newest first.
// Nothing here is written by me; `quote` is the client's text verbatim.
// `tags` say what a review is evidence of; the service pages pick their
// reviews by tag, so a quote is never retyped anywhere.
export const testimonials = [
  {
    quote:
      "very quick turn around",
    name: "fabeice",
    country: "United Kingdom",
    rating: 5,
    when: "1 month ago",
    source: "Fiverr",
  },
  {
    quote:
      "I had an absolute pleasure working with Sameem and his team, they are very reliable, respectful, and professional. They provided an exceptional result, and I can't recommend them enough. Will definitely continue working with them for all my future projects. Thank you Sameem and team!",
    name: "roychid",
    country: "Canada",
    rating: 5,
    when: "3 months ago",
    source: "Fiverr",
    tags: ["team"],
  },
  {
    quote:
      "Excellent work, definitely recommended! The seller was great to work with, very professional and paid close attention to every detail. Everything was handled smoothly and delivered exactly as expected. I'm really happy with the result and would gladly work together again.",
    name: "monica7o9",
    country: "United States",
    rating: 5,
    when: "4 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Excellent seller! Delivered outstanding quality with great attention to detail. Very professional, responsive, and reliable. Will definitely work again!",
    name: "airo001",
    country: "United States",
    rating: 5,
    when: "4 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Amazingly friendly person. Operates with great skill, expertise and knowhow. Genuine person who communicates openly and honestly. Thank your brother.",
    name: "stevieowen",
    country: "Hong Kong",
    rating: 5,
    when: "5 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Seller delivered a high Quality work. Highly recommended",
    name: "johnniedrtu",
    country: "United States",
    rating: 5,
    when: "5 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Sameem did an excellent job deploying my React application on AWS EC2 and connecting it to my domain. Everything was configured perfectly, including Nginx and SSL. The website is fast, secure, and running smoothly. Communication was clear throughout the process, and he delivered on time. Highly recommended for server deployment and AWS work!",
    name: "monica_lisa",
    country: "United States",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
    tags: ["rescue", "deploy", "fullstack"],
  },
  {
    quote:
      "Working with Sameem was an amazing experience! He integrated Stripe payment API, and built a user dashboard in my Next.js 15 app - all delivered one day early! What impressed me most was his attention to detail and the bonus features he added without extra charge, including email notifications and an... See more",
    name: "matthew4l2",
    country: "United States",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
    tags: ["rescue", "fullstack", "nextjs"],
  },
  {
    quote:
      "I had a great experience working with Sameem. He delivered exactly what I needed for my Doctor & Patient Appointment app landing page. The design is modern, clean, and very professional, and it works perfectly on mobile, tablet, and desktop. Sameem built the page using Next.js with great performance... See more",
    name: "irmairvin",
    country: "United States",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
    tags: ["fullstack", "nextjs"],
  },
  {
    quote:
      "Sameem did an excellent job optimizing and restructuring our Next.js app. The codebase is now clean, scalable, and production-ready with noticeable performance improvements. Professional, efficient, and highly recommended.",
    name: "irmairvin",
    country: "United States",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
    tags: ["rescue", "fullstack", "nextjs"],
  },
  {
    quote:
      "Amazing work! The website looks professional, works perfectly, and the order system is smooth. Seller was responsive and delivered on time. Will definitely work again.",
    name: "cedric_coleman",
    country: "United States",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
    tags: ["fullstack", "marketplace"],
  },
  {
    quote:
      "Sameem and his team are skilled and know their stuff. They do solid work and are a pleasure to work with.",
    name: "samuelfmdan",
    country: "United States",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
    tags: ["team"],
  },
  {
    quote:
      "He was delivered on time and the communication was clear throughout the project.",
    name: "amybrown31",
    country: "United Kingdom",
    rating: 5,
    when: "6 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Sameem successfully completed the full OneSignal integration for both iOS and Android apps, including push notifications, in-app notifications, and email notifications using OneSignal APIs. The implementation was done properly, worked as expected, and followed the required setup and configuration steps... See more",
    name: "cedric_coleman",
    country: "United States",
    rating: 5,
    when: "7 months ago",
    source: "Fiverr",
    tags: ["mobile"],
  },
  {
    quote:
      "Great experience working with this Sameem! They improved my existing Figma website design by fixing alignment issues, spacing, typography, and responsiveness. The final design looks much cleaner, more professional, and well-organized. Communication was smooth, and delivery was on time. Highly recommended!",
    name: "smith3131",
    country: "United Kingdom",
    rating: 5,
    when: "7 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Very quick delivery and great communication. Fixed my issue perfectly. The developer understood the problem immediately, provided timely updates, and ensured everything was fully responsive and bug-free. Highly recommend for anyone needing fast and efficient solutions.",
    name: "irmairvin",
    country: "United States",
    rating: 5,
    when: "7 months ago",
    source: "Fiverr",
    tags: ["rescue"],
  },
  {
    quote:
      "Amazing experience working with him! He was professional, responsive, and delivered exactly what I needed. I'm very satisfied with the results and will definitely hire him again in the future. Highly recommended!",
    name: "lilyadam2",
    country: "Canada",
    rating: 5,
    when: "7 months ago",
    source: "Fiverr",
  },
  {
    quote:
      "Excellent Sameem! He fixed all the UI issues in my mobile app and made it look very professional and clean. Communication was smooth and delivery was on time. Highly recommended!",
    name: "robertfelt0n",
    country: "United Kingdom",
    rating: 5,
    when: "7 months ago",
    source: "Fiverr",
    tags: ["mobile", "rescue"],
  },
  {
    quote:
      "Great work, beat my expectations",
    name: "juldany4",
    country: "United States",
    rating: 5,
    when: "1 year ago",
    source: "Fiverr",
  },
  {
    quote:
      "Did exactly what i asked for",
    name: "juldany4",
    country: "United States",
    rating: 5,
    when: "1 year ago",
    source: "Fiverr",
  },
  {
    quote:
      "Well he was a professional in his work. he deliver more than my expectation. I highly recommend him and he deliver before the due date and he always give explanation more for the project. Well done for the great work",
    name: "tidem06",
    country: "United States",
    rating: 5,
    when: "2 years ago",
    source: "Fiverr",
  },
];

export const testimonialStats = {
  total: 21, // unique reviews shown; the raw Fiverr scrape had 24 with 3 exact dupes
  average: 5.0,
  countries: 4,
};

// ── Experience ──────────────────────────────────────────────────
// `current: true` roles render as concurrent branches off HEAD; the rest fall
// into the merged history below, newest first.
// DevoraX was founded in 2022 (confirmed by Sameem, 2026-10-09).
export const experiences = [
  {
    role: "Founder & Lead Architect Engineer",
    org: "DevoraX",
    logo: "/logos/devorax.png",
    kind: "Founder",
    period: "2022 — Present",
    from: 2022,
    location: "Remote · worldwide",
    current: true,
    summary: devoraxStatement,
    bullets: [
      "Lead the design, engineering and launch of web, mobile and AI products for clients in the US, UK, Canada and Hong Kong.",
      "Own architecture and the hard parts personally; every build ships with CI/CD and monitoring. Defects in the work we delivered are fixed free for 35 days after handover.",
      "A two-person studio: me and Usman (co-founder). Client work so far has come through Fiverr, at a 5.0 rating across 50+ projects since 2022.",
    ],
    tags: ["Next.js", "React Native", "Node.js", "AWS", "AI"],
  },
  {
    role: "Software Engineer (Full Stack)",
    org: "Pastel",
    logo: "/logos/pastel.png",
    kind: "Full-time",
    period: "Apr 2026 — Present",
    from: 2026,
    location: "Dover, Delaware, US · Remote",
    current: true,
    summary: "Building the iOS marketplace app for Pastel.",
    bullets: [
      "Building the iOS marketplace app for Pastel's antiques and vintage platform.",
    ],
    tags: ["iOS", "React Native", "Marketplace"],
    href: "https://mypastel.com/",
  },
  {
    role: "Software Engineer (Full Stack)",
    org: "ivector",
    logo: "/logos/ivector.png",
    kind: "Full-time",
    period: "Apr 2026 — Present",
    from: 2026,
    location: "Sacramento, California, US · Remote",
    current: true,
    summary: "Live bidding marketplace, iOS.",
    bullets: [
      "Developing and maintaining iOS features for a live bidding marketplace app: real-time bidding, authentication, listings and backend API integration.",
      "Contributed to UI/UX improvements, database management and deployment, plus performance work to keep the real-time experience smooth.",
    ],
    tags: ["iOS", "Real-time", "Auth", "APIs"],
    href: "https://www.ivector.co/",
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "Fiverr",
    logo: "/logos/fiverr.png",
    kind: "Freelance",
    period: "Jan 2022 — Present",
    from: 2022,
    location: "Pakistan · Remote",
    current: true,
    summary: "50+ projects, 5.0 rating, still taking work.",
    bullets: [
      "50+ projects completed with a 5.0 rating across 30+ reviews from clients in the US, UK, Canada and Hong Kong.",
      "MERN stack, React Native and Flutter builds, plus AWS deployment, Docker, Kubernetes and CI/CD.",
    ],
    tags: ["MERN", "React Native", "Flutter", "AWS", "Docker", "CI/CD"],
    href: "https://www.fiverr.com/sameemamjad",
  },
  {
    role: "Full Stack Engineer",
    org: "Climaxcode Technology",
    logo: "/logos/climaxcode.png",
    kind: "Full-time",
    period: "Mar 2026 — May 2026",
    from: 2026,
    location: "Islamabad, Pakistan · On-site",
    summary: "CRM, AI notes and AI image generation.",
    bullets: [
      "Shipped a CRM system, an AI notes application and an AI image generation platform.",
      "Handled both ends: APIs, database design, authentication and deployment workflows.",
      "Managed DigitalOcean servers end to end — setup, environment configuration and production deploys.",
    ],
    tags: ["Next.js", "Node.js", "DigitalOcean", "AI"],
    href: "https://climaxcode.com/",
  },
  {
    role: "Software Engineer",
    org: "Zencloud Technologies",
    logo: "/logos/zencloud.png",
    kind: "Full-time",
    period: "Oct 2024 — Mar 2026",
    from: 2024,
    location: "Islamabad, Pakistan · On-site",
    summary: "Backend architecture for enterprise, data-heavy platforms.",
    bullets: [
      "Led backend work across the full lifecycle — system design, API development, AWS deployment, performance tuning and monitoring.",
      "e-fuldmagt, a Danish digital authorization platform: secure authentication flows, document management and GDPR-compliant REST APIs.",
      "Barfly's flight transfer risk module: Duffel API plus custom heuristics to predict disruption in real time, over resilient pipelines and background jobs.",
    ],
    tags: ["Node.js", "NestJS", "MongoDB", "AWS", "Swagger", "GitHub Actions"],
    href: "https://www.zencloudtechnologies.com/",
  },
  {
    role: "Full Stack Developer",
    org: "Webrange Solutions",
    logo: "/logos/webrange.png",
    kind: "Full-time",
    period: "Jan 2024 — Oct 2024",
    from: 2024,
    location: "Islamabad, Pakistan · On-site",
    summary: "E-commerce and subscription platforms.",
    bullets: [
      "Led backend for Bondly, a Node.js + Firebase pet-care ecosystem behind a Flutter app: subscription billing, credit logic, real-time notifications and Stripe.",
      "Worked on Ginger, a React e-commerce app, focused on component architecture and state management.",
    ],
    tags: ["Next.js", "React", "Supabase", "Firebase", "Stripe", "AWS"],
    href: "https://www.webrangesolutions.com/",
  },
];
