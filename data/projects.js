/**
 * BeyondZenith — site configuration & experiments catalog.
 *
 * Add new experiments to `window.PROJECTS`. To ship a standalone playable
 * web experiment directly on this site, place its files under
 * `experiments/<slug>/` and set:
 *   liveUrl: "./experiments/<slug>/",
 *   hostedHere: true,
 */

window.PORTFOLIO_CONFIG = {
  brandName: "BeyondZenith",
  instagramHandle: "beyoundzenith",
  instagramUrl: "https://www.instagram.com/beyoundzenith/",
  githubHandle: "naveenalt2026-cpu",
  githubUrl: "https://github.com/naveenalt2026-cpu",
  heroBadge: "Official Hub • @beyoundzenith on Instagram",
  heroTitleLine1: "Experimental builds,",
  heroTitleLine2: "try them yourself.",
  heroSubtitle:
    "Every experiment featured on @beyoundzenith lives here—dive into how each build works, run the code locally, or launch playable web experiments right in your browser.",
  aboutHeading: "Behind BeyondZenith",
  aboutText:
    "BeyondZenith is where curiosity turns into working experiments—from cross-device tabletop games to playful web apps and interactive prototypes. When you spot a build on Instagram, come here for the full breakdown, source code, and live playable drops.",
  coreStack: [
    "TypeScript",
    "React 19",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "WebSockets",
    "HTML / CSS / JS",
    "Web Audio API",
  ],
};

window.PROJECTS = [
  {
    id: "splendor-mod",
    title: "Splendor — Renaissance Tabletop",
    tagline: "Cross-device party board game & Solo vs AI edition",
    description:
      "A digital adaptation of the board game Splendor supporting both TV + smartphone party play (instant QR code join, mobile controllers, auto-reconnect) and standalone single-device matches against heuristic AI opponents.",
    category: "Games",
    status: "Run Locally",
    statusTone: "emerald",
    date: "2026-10",
    featured: true,
    artwork: "splendor",
    artBadge: "Party QR + Solo AI",
    repoUrl: "https://github.com/naveenalt2026-cpu/splendor-mod",
    liveUrl: "",
    hostedHere: false,
    reelUrl: "",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite 8",
      "Node.js",
      "Express",
      "WebSockets",
      "qrcode.react",
    ],
    vibeNotes:
      "Built for game nights where one laptop or TV acts as the shared Renaissance board and everyone scans a QR code to play from their phone—no apps or accounts needed. Includes Screen WakeLock so phones don't dim mid-round, automatic session reconnection, custom SVG historical noble portraits, and synthesized Web Audio sound effects.",
    highlights: [
      "Cross-device Party Tabletop Mode with shared host screen and personal mobile controllers",
      "Instant QR code lobby join over LAN with WakeLock and seamless socket reconnection",
      "Solo Practice vs AI mode with Easy, Medium, and Hard heuristic opponents",
      "Unified buying power badges combining gem tokens and permanent card discounts",
      "10-token discard limit enforcement, blind tier reservations (+1 Gold joker), and turn action pop-ups",
      "Custom SVG portraits for historical nobles and tactile Web Audio API sound effects",
      "Authoritative rules engine covered by Node.js native test runner suites (node:test + tsx)",
    ],
    quickStart: `git clone https://github.com/naveenalt2026-cpu/splendor-mod.git
cd splendor-mod
npm install
npm start`,
  },
];
