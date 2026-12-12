// Featured projects. The home "Featured Projects" section shows the first
// HOME_COUNT of these in its sticky-stacking scroll; the full list is shown on
// the /work page via the "View All Projects" button.
//
// Two kinds of entry, and the UI labels them differently so a visitor knows
// what a click does:
//   • `live: "https://…"` — a deployed site. Clicking opens it in a new tab;
//     there is no /projects/[slug] page for it.
//   • no `live`           — a case study. Clicking opens /projects/[slug], so
//     `slug` must match a key in projects/data.js.
export const FEATURED_PROJECTS = [
  {
    title: "Geeta Wholesale Mart",
    slug: "geeta-wholesale-mart",
    live: "https://resham-saree.vercel.app/",
    desc: "A wedding-season storefront for an eight-store saree and lehenga house — a Try-the-Look styling flow, a curated rail of Banarasi and bridal wear, and shopping with cash on delivery.",
    stack: ["Next.js", "GSAP", "Lenis", "Tailwind"],
    tint: "from-rose-700/25 to-amber-600/15",
    screen: "url('/asset/geeta-saree/hero.webp')",
    video: "/asset/geeta-saree/video.mp4",
    videoMobile: "/asset/geeta-saree/mobile.mp4",
    screenMobile: "/asset/geeta-saree/poster-mobile.webp",
  },
  {
    title: "Faizan Shah",
    slug: "faizan-shah",
    live: "https://faizan-portfolio-lime.vercel.app/",
    desc: "A singer-songwriter's site staged as his studio — a 3D listening room where records slide onto a gramophone and play, release countdowns and pre-save links for every upcoming single.",
    stack: ["Next.js", "Three.js", "GSAP", "Tailwind"],
    tint: "from-amber-700/25 to-stone-800/15",
    screen: "url('/asset/faizan-shah/hero.webp')",
    video: "/asset/faizan-shah/video.mp4",
    videoMobile: "/asset/faizan-shah/mobile.mp4",
    screenMobile: "/asset/faizan-shah/poster-mobile.webp",
  },
  {
    title: "Shilajit Energy",
    slug: "shilajit-energy",
    live: "https://shilajeet-energy-drink.vercel.app/",
    desc: "A launch site for a Himalayan Shilajit pre-workout drink — 3D cans tumbling through smoke, a scroll-driven pour from can to glass, and a five-flavour shop.",
    stack: ["Next.js", "GSAP", "Three.js", "Tailwind"],
    tint: "from-emerald-600/25 to-lime-500/15",
    screen: "url('/asset/shilajit-energy/hero.webp')",
    video: "/asset/shilajit-energy/video.mp4",
    videoMobile: "/asset/shilajit-energy/mobile.mp4",
    screenMobile: "/asset/shilajit-energy/poster-mobile.webp",
  },
  {
    title: "Villa Aurelia",
    slug: "villa-aurelia",
    desc: "A real-estate site for a private Palm Jumeirah villa — a cinematic room-by-room walkthrough, an interactive floor plan and a private-viewing funnel.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-amber-500/25 to-yellow-800/15",
    screen: "url('/asset/Real%20Estate/hero.webp')",
    video: "/asset/Real%20Estate/video.mp4",
    videoMobile: "/asset/Real%20Estate/mobile.mp4",
    screenMobile: "/asset/Real%20Estate/poster-mobile.webp",
  },
  {
    title: "VYN Interior",
    slug: "vyn-interior",
    desc: "An interior-design studio site where every service is its own cinematic room — floors, shading, furniture, acoustics and installation, one scroll at a time.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-stone-500/25 to-amber-900/15",
    screen: "url('/asset/Interior%20Design/hero.webp')",
    video: "/asset/Interior%20Design/video.mp4",
    videoMobile: "/asset/Interior%20Design/mobile.mp4",
    screenMobile: "/asset/Interior%20Design/poster-mobile.webp",
  },
  {
    title: "Sam Automobiles",
    slug: "sam-automobiles",
    desc: "An immersive car-showroom experience — walk into the dealership, then explore the engine, interior and rear of a Mercedes-Benz through interactive hotspots.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-blue-600/25 to-sky-500/15",
    screen: "url('/asset/Showroom/hero.webp')",
    video: "/asset/Showroom/video.mp4",
    videoMobile: "/asset/Showroom/mobile.mp4",
    screenMobile: "/asset/Showroom/poster-mobile.webp",
  },
  {
    title: "TCS",
    slug: "tcs",
    desc: "Pakistan's largest courier network, reimagined with a cleaner, tracking-first experience and a modern, trustworthy interface.",
    stack: ["Next.js", "React", "GSAP", "Tailwind"],
    tint: "from-sky-500/25 to-emerald-500/15",
    screen: "url('/asset/TCS/hero.webp')",

    video: "/asset/TCS/lv_0_20260703185935.mp4",


    videoMobile: "/asset/TCS/tcs%20mobile.mp4",


    screenMobile: "/asset/TCS/poster-mobile.webp",
  },
  {
    title: "PIA",
    slug: "pia",
    desc: "A concept revamp of Pakistan International Airlines — a booking-first experience with flight search, cabin classes, a modern fleet and a global route map.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-emerald-700/25 to-yellow-600/15",
    screen: "url('/asset/PIA/Hero.webp')",

    video: "/asset/PIA/Screen%20Recording%202026-08-11%20140016.mp4",
  },
  {
    title: "Samurae Punk",
    slug: "samurae-punk",
    desc: "A cinematic landing page for a fictional open-world action-RPG — neon-samurai art direction, feature reveals and a bold red-on-black identity.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-red-600/25 to-neutral-800/20",
    screen: "url('/asset/Samurae%20punk/hero.webp')",

    video: "/asset/Samurae%20punk/Screen%20Recording%202026-08-11%20173941.mp4",


    videoMobile: "/asset/Samurae%20punk/Samurae%20Mobile.mp4",


    screenMobile: "/asset/Samurae%20punk/poster-mobile.webp",
  },
  {
    title: "Highfy",
    slug: "highfy",
    desc: "A beauty & cosmetics e-commerce concept — category-rich navigation, animated product showcases and a bright, trustworthy shopping experience.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-fuchsia-600/25 to-purple-600/15",
    screen: "url('/asset/highfy/hero.webp')",

    video: "/asset/highfy/video.mp4",


    videoMobile: "/asset/highfy/Highdy%20Mobile.mp4",


    screenMobile: "/asset/highfy/poster-mobile.webp",
  },
  {
    title: "Boss Leaf",
    slug: "boss-leaf",
    desc: "A dark, premium site for a natural leaf-wraps brand — cinematic product staging, a flavour-led shop and a wholesale funnel. (18+)",
    stack: ["Next.js", "GSAP", "Framer Motion", "Tailwind"],
    tint: "from-red-700/20 to-zinc-800/20",
    screen: "url('/asset/boss-leaf/Screenshot%202026-08-11%20180230.webp')",

    video: "/asset/boss-leaf/Screen%20Recording%202026-08-11%20180539.mp4",


    videoMobile: "/asset/boss-leaf/boss%20leaf%20mobile.mp4",


    screenMobile: "/asset/boss-leaf/poster-mobile.webp",
  },
];

// How many featured projects roll onto the home sticky stack before the rest
// are pushed to the "View All Projects" (/work) page — the three live sites
// plus the first three case studies.
export const HOME_COUNT = 6;
