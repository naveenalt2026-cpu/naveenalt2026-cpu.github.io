/**
 * Portfolio configuration and project catalog.
 *
 * To add a new hobby project:
 * 1. Copy one of the project objects inside `window.PROJECTS`.
 * 2. Update its `id`, `title`, `tagline`, `description`, `tech`, links, etc.
 * 3. Commit & push to GitHub — your GitHub Pages site updates automatically!
 */

window.PORTFOLIO_CONFIG = {
  brandName: "naveen.lab",
  ownerName: "Naveen",
  handle: "naveenalt2026-cpu",
  githubUrl: "https://github.com/naveenalt2026-cpu",
  heroBadge: "Hobby Lab • Vibecoded & Playable",
  heroTitleLine1: "Weekend builds,",
  heroTitleLine2: "crafted to be played.",
  heroSubtitle:
    "A living shelf for my hobby experiments, interactive web apps, tabletop adaptations, and late-night vibecoded projects—documented with what went in and how to run them.",
  aboutText:
    "Most projects here start as a spark of curiosity—a board game that deserves a smooth living-room party mode, a small tool to scratch an itch, or an experiment with new web APIs. Every build lives openly on GitHub so I can revisit the details, share playable links, and keep iterating.",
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
    status: "Playable Locally",
    statusTone: "emerald",
    date: "2026-10",
    featured: true,
    artwork: "splendor",
    artBadge: "Party QR + Solo AI",
    repoUrl: "https://github.com/naveenalt2026-cpu/splendor-mod",
    liveUrl: "",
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
    links: [
      {
        label: "View Repository",
        url: "https://github.com/naveenalt2026-cpu/splendor-mod",
        primary: true,
      },
    ],
  },
];
