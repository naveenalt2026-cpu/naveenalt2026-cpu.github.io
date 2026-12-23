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
    "BeyondZenith is where curiosity turns into working experiments—from custom desktop overlays to playful web apps and interactive prototypes. When you spot a build on Instagram, come here for the full breakdown, source code, and live playable drops.",
  coreStack: [
    "PowerShell",
    "C# / Win32",
    "WPF",
    "TypeScript",
    "React 19",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "HTML / CSS / JS",
    "Web Audio API",
  ],
};

window.PROJECTS = [
  {
    id: "charger-anime-overlay",
    title: "Anime Charger Overlay",
    tagline: "Full-screen Goku Blue & Naruto Rasengan power-up on charger plug-in",
    description:
      "Turns plugging in your Windows laptop charger into a full-screen, transparent, audio-synced anime power-up moment. Features a reworked dark-glass WPF Control Panel, System Tray icon, instant Preview, and one-click Start with Windows.",
    category: "Desktop Apps",
    status: "Web Demo + Download",
    statusTone: "cyan",
    date: "2026-12",
    featured: true,
    artwork: "charger",
    artBadge: "Windows 10/11 + Live Demo",
    repoUrl: "https://github.com/naveenalt2026-cpu/charger-anime-overlay",
    liveUrl: "./experiments/charger-overlay/",
    hostedHere: true,
    reelUrl: "",
    tech: [
      "PowerShell",
      "C# / Win32",
      "WPF",
      "waveOut Audio",
      "CoreAudio",
      "Transparent Overlay",
    ],
    vibeNotes:
      "Built to make plugging in a laptop feel like powering up—without installing Python, Node, or bloated runtimes. Both HD transparent frame packs and audio stay preloaded in RAM and lock directly to the Windows audio hardware clock for zero-lag sync.",
    highlights: [
      "1-line PowerShell Quick Installer with live download progress (%, MB, MB/s) & Desktop/Start Menu shortcuts",
      "Interactive browser demo hosted right here on BeyondZenith + portable Windows 10/11 v1.1 release ZIP",
      "Reworked dark-glass WPF Control Panel with dedicated Global Settings card, hover tooltips, live AC / battery status, and instant Preview",
      "System Tray icon with custom app icon, mode switching, Pause / Resume trigger, and one-click Start with Windows",
      "Goku Super Saiyan Blue (5.0s remastered bass drop + blue aura) and Naruto Rasengan (3.25s chakra burst)",
      "Click-through & always-on-top Win32 layered overlay — never steals focus from games or apps",
      "Zero external dependencies — runs natively on Windows 10/11",
    ],
    quickStart: `# Recommended (Windows PowerShell):
irm https://naveenalt2026-cpu.github.io/install-charger.ps1 | iex`,
  },
];
