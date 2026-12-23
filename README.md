# naveen.lab — Portfolio Site

Static GitHub Pages portfolio showcasing hobby vibecoded projects by [@naveenalt2026-cpu](https://github.com/naveenalt2026-cpu).

**Live URL:** https://naveenalt2026-cpu.github.io/

## Zero-Build Structure

- `index.html` — Page structure and project detail modal
- `styles.css` — Dark/light themes and responsive layout
- `app.js` — Filtering, search, sorting, deep links (`#project/<id>`), and rendering
- `data/projects.js` — Single file holding profile copy and the list of projects
- `favicon.svg` — Site icon
- `.nojekyll` — Tells GitHub Pages to serve the files directly without Jekyll

## Adding a New Project

Edit `data/projects.js` (directly on GitHub or locally) and add an object to `window.PROJECTS`:

```js
{
  id: "my-new-project",
  title: "My New Experiment",
  tagline: "Short punchy one-liner",
  description: "What it does, why I built it, and what makes it fun.",
  category: "Web Apps",
  status: "Live Demo",
  statusTone: "emerald", // emerald | amber | cyan | violet
  date: "2026-12",
  featured: false,
  repoUrl: "https://github.com/naveenalt2026-cpu/my-new-project",
  liveUrl: "https://naveenalt2026-cpu.github.io/my-new-project/",
  tech: ["HTML", "CSS", "JavaScript"],
  vibeNotes: "How the idea came together...",
  highlights: ["Cool feature #1", "Cool feature #2"],
  quickStart: "git clone ...\nnpm install\nnpm run dev",
}
```

Commit and push to `main` — GitHub Pages automatically updates within a minute.
