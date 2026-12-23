# BeyondZenith — Experimental Projects Hub

Official companion website for [@beyoundzenith](https://www.instagram.com/beyoundzenith/) on Instagram — hosting project breakdowns, quick-start instructions, source links, and standalone playable web experiments.

**Live URL:** https://naveenalt2026-cpu.github.io/

## Structure

- `index.html` — Public landing page, experiments showcase, and detail modal
- `styles.css` — Dark/light themes and mobile-first responsive styling
- `app.js` — Search, filter chips, sorting, deep links (`#project/<id>`), and modal controls
- `data/projects.js` — Site configuration and experiments catalog
- `experiments/` — *(optional)* Place standalone playable web builds here to ship them directly on this site
- `favicon.svg` — BeyondZenith icon
- `.nojekyll` — Serves files directly on GitHub Pages without Jekyll

## Adding a New Experiment

Append an object to `window.PROJECTS` in `data/projects.js`:

```js
{
  id: "my-experiment",
  title: "My Experiment",
  tagline: "Short punchy one-liner",
  description: "What it does and what makes it fun to try.",
  category: "Web Apps",
  status: "Live Demo",
  statusTone: "emerald", // emerald | amber | cyan | violet
  date: "2026-12",
  featured: false,
  artBadge: "Playable Web",
  repoUrl: "https://github.com/naveenalt2026-cpu/my-experiment",
  liveUrl: "./experiments/my-experiment/", // or external URL
  hostedHere: true, // shows "Hosted Here" badge when served from this repo
  reelUrl: "https://www.instagram.com/reel/...", // optional link back to Instagram
  tech: ["HTML", "CSS", "JavaScript"],
  vibeNotes: "Behind-the-scenes story of the build...",
  highlights: ["Feature #1", "Feature #2"],
  quickStart: "git clone ...\nnpm install\nnpm run dev",
}
```

## Shipping a Playable Project on This Site

1. Put the static build (with an `index.html`) inside `experiments/<project-slug>/`.
2. Set `liveUrl: "./experiments/<project-slug>/"` and `hostedHere: true` in `data/projects.js`.
3. Commit and push to `main` — GitHub Pages automatically deploys within a minute.
4. Use the **Copy Link** button in the experiment modal to grab the direct link (`https://naveenalt2026-cpu.github.io/#project/<id>`) for Instagram Stories or Reels.
