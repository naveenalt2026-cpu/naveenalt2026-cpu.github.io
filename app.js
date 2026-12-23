(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

  const state = {
    category: "All",
    query: "",
    sort: "featured",
  };

  // Custom inline SVG cover artwork per project style
  const ARTWORK = {
    splendor: () => `
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract faceted gems illustration for Splendor">
        <defs>
          <radialGradient id="spBg" cx="50%" cy="42%" r="72%">
            <stop offset="0%" stop-color="#282044"/>
            <stop offset="52%" stop-color="#141826"/>
            <stop offset="100%" stop-color="#0b0d14"/>
          </radialGradient>
          <linearGradient id="goldGem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="55%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
          <linearGradient id="sapphireGem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="55%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
          <linearGradient id="rubyGem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fecdd3"/>
            <stop offset="55%" stop-color="#f43f5e"/>
            <stop offset="100%" stop-color="#881337"/>
          </linearGradient>
          <linearGradient id="emeraldGem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#a7f3d0"/>
            <stop offset="55%" stop-color="#10b981"/>
            <stop offset="100%" stop-color="#065f46"/>
          </linearGradient>
          <linearGradient id="onyxGem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#cbd5e1"/>
            <stop offset="55%" stop-color="#475569"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#spBg)"/>
        <g opacity="0.14" stroke="#f59e0b" stroke-width="1" fill="none">
          <circle cx="300" cy="200" r="145"/>
          <circle cx="300" cy="200" r="195" stroke-dasharray="4 8"/>
          <path d="M120 200H480M300 40V360"/>
        </g>

        <!-- Tilted Renaissance dev cards -->
        <g transform="translate(155 128) rotate(-14)">
          <rect width="92" height="130" rx="12" fill="#181f30" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.5"/>
          <circle cx="72" cy="20" r="8" fill="url(#sapphireGem)"/>
          <text x="14" y="27" fill="#f8fafc" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18">2</text>
          <rect x="14" y="96" width="24" height="16" rx="4" fill="#10b981" fill-opacity="0.3" stroke="#10b981"/>
          <rect x="44" y="96" width="24" height="16" rx="4" fill="#f43f5e" fill-opacity="0.3" stroke="#f43f5e"/>
        </g>
        <g transform="translate(362 106) rotate(13)">
          <rect width="92" height="130" rx="12" fill="#1f1b2e" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.5"/>
          <circle cx="72" cy="20" r="8" fill="url(#goldGem)"/>
          <text x="14" y="27" fill="#fef3c7" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18">4</text>
          <rect x="14" y="96" width="24" height="16" rx="4" fill="#38bdf8" fill-opacity="0.3" stroke="#38bdf8"/>
          <rect x="44" y="96" width="24" height="16" rx="4" fill="#cbd5e1" fill-opacity="0.25" stroke="#94a3b8"/>
        </g>

        <!-- Center hero gold faceted gem -->
        <g transform="translate(300 198)">
          <circle r="76" fill="#f59e0b" opacity="0.12"/>
          <polygon points="0,-68 58,-22 36,56 -36,56 -58,-22" fill="url(#goldGem)" stroke="#fef3c7" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="0,-68 24,-10 0,56 -24,-10" fill="#fffbeb" opacity="0.24"/>
          <polygon points="-58,-22 -24,-10 0,-68" fill="#ffffff" opacity="0.32"/>
          <polygon points="58,-22 24,-10 36,56" fill="#78350f" opacity="0.35"/>
        </g>

        <!-- Orbiting gem tokens -->
        <g transform="translate(115 275)">
          <circle r="28" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <polygon points="0,-16 14,0 0,16 -14,0" fill="url(#emeraldGem)"/>
        </g>
        <g transform="translate(215 318)">
          <circle r="24" fill="#0f172a" stroke="#f43f5e" stroke-width="2"/>
          <polygon points="0,-13 13,-3 8,12 -8,12 -13,-3" fill="url(#rubyGem)"/>
        </g>
        <g transform="translate(390 315)">
          <circle r="26" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <polygon points="0,-15 14,-4 9,13 -9,13 -14,-4" fill="url(#sapphireGem)"/>
        </g>
        <g transform="translate(485 268)">
          <circle r="22" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
          <polygon points="0,-12 11,0 0,12 -11,0" fill="url(#onyxGem)"/>
        </g>

        <!-- Subtle badge -->
        <g transform="translate(24 344)">
          <rect width="194" height="32" rx="16" fill="rgba(10,12,17,0.72)" stroke="rgba(255,255,255,0.16)"/>
          <text x="16" y="21" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11.5">PARTY QR + SOLO AI</text>
        </g>
      </svg>
    `,
    default: (title = "LAB") => `
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="defBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#17192b"/>
            <stop offset="100%" stop-color="#0b0d14"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#defBg)"/>
        <circle cx="470" cy="110" r="160" fill="#a78bfa" opacity="0.14"/>
        <circle cx="130" cy="310" r="140" fill="#38bdf8" opacity="0.12"/>
        <text x="40" y="215" fill="#f3f5f9" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="42" opacity="0.88">${escapeHtml(title.slice(0, 14))}</text>
      </svg>
    `,
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function formatDate(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length !== 2) return dateStr;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const m = Number(parts[1]) - 1;
    return months[m] ? `${months[m]} ${parts[0]}` : dateStr;
  }

  function renderArtwork(project) {
    if (project.artwork && ARTWORK[project.artwork]) return ARTWORK[project.artwork](project.title);
    return ARTWORK.default(project.title);
  }

  // Hydrate header / hero / about from config
  function initConfig() {
    if (config.brandName) {
      document.getElementById("brand-name").textContent = config.brandName;
      document.title = `${config.brandName} — Hobby Vibecoded Projects`;
    }
    if (config.heroBadge) document.getElementById("hero-badge").textContent = config.heroBadge;
    if (config.heroTitleLine1) document.getElementById("hero-title-1").textContent = config.heroTitleLine1;
    if (config.heroTitleLine2) document.getElementById("hero-title-2").textContent = config.heroTitleLine2;
    if (config.heroSubtitle) document.getElementById("hero-subtitle").textContent = config.heroSubtitle;
    if (config.aboutText) document.getElementById("about-text").textContent = config.aboutText;
    if (config.handle) {
      const handleEl = document.getElementById("about-handle");
      handleEl.textContent = `@${config.handle}`;
      if (config.githubUrl) handleEl.href = config.githubUrl;
    }
    if (config.githubUrl) {
      ["header-github-link", "hero-github-link", "footer-github-link"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = config.githubUrl;
      });
    }
    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${config.brandName || "Portfolio"}`;

    const stackEl = document.getElementById("core-stack");
    const stack = Array.isArray(config.coreStack) ? config.coreStack : [];
    stackEl.innerHTML = stack.map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`).join("");

    // Stats strip
    const uniqueTech = new Set();
    const uniqueCats = new Set();
    let latestDate = "";
    projects.forEach((p) => {
      (p.tech || []).forEach((t) => uniqueTech.add(t));
      if (p.category) uniqueCats.add(p.category);
      if (p.date && p.date > latestDate) latestDate = p.date;
    });

    const stats = [
      { value: String(projects.length), label: projects.length === 1 ? "Project" : "Projects" },
      { value: String(uniqueTech.size), label: "Technologies" },
      { value: String(uniqueCats.size), label: uniqueCats.size === 1 ? "Category" : "Categories" },
      { value: latestDate ? formatDate(latestDate) : "Active", label: "Latest Build" },
    ];
    document.getElementById("stats-strip").innerHTML = stats
      .map(
        (s) => `
          <div class="stat-item">
            <div class="stat-value">${escapeHtml(s.value)}</div>
            <div class="stat-label">${escapeHtml(s.label)}</div>
          </div>
        `
      )
      .join("");
  }

  function renderFilterChips() {
    const cats = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
    const container = document.getElementById("filter-chips");
    container.innerHTML = cats
      .map(
        (cat) => `
          <button
            type="button"
            class="chip ${state.category === cat ? "is-active" : ""}"
            role="tab"
            aria-selected="${state.category === cat}"
            data-category="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join("");

    container.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        renderFilterChips();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (state.category !== "All" && p.category !== state.category) return false;
      if (!q) return true;
      const haystack = [p.title, p.tagline, p.description, p.category, ...(p.tech || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      if (state.sort === "newest") return (b.date || "").localeCompare(a.date || "");
      if (state.sort === "title") return (a.title || "").localeCompare(b.title || "");
      // featured
      if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
      return (b.date || "").localeCompare(a.date || "");
    });
    return list;
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const list = getFilteredProjects();

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>No projects matched your search.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset filters</button>
        </div>
      `;
      document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
        state.query = "";
        state.category = "All";
        document.getElementById("search-input").value = "";
        renderFilterChips();
        renderProjects();
      });
      return;
    }

    const cardsHtml = list
      .map((p) => {
        const tone = escapeHtml(p.statusTone || "cyan");
        const tags = (p.tech || []).slice(0, 6);
        const extraCount = (p.tech || []).length - tags.length;
        return `
          <article class="project-card ${p.featured ? "is-featured" : ""}" data-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="Open details for ${escapeHtml(p.title)}">
            <div class="card-art">
              ${p.featured ? '<span class="featured-ribbon">★ Featured</span>' : ""}
              ${renderArtwork(p)}
            </div>
            <div class="card-body">
              <div class="card-top-row">
                <span class="status-pill status-${tone}">${escapeHtml(p.status || "Project")}</span>
                <span class="card-date">${escapeHtml(formatDate(p.date))}</span>
              </div>
              <h3 class="card-title">${escapeHtml(p.title)}</h3>
              <p class="card-tagline">${escapeHtml(p.tagline || "")}</p>
              <p class="card-desc">${escapeHtml(p.description || "")}</p>
              <div class="tech-cloud">
                ${tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                ${extraCount > 0 ? `<span class="tech-tag">+${extraCount} more</span>` : ""}
              </div>
              <div class="card-footer">
                <button type="button" class="card-link-btn" data-open="${escapeHtml(p.id)}">
                  View Details →
                </button>
                ${
                  p.repoUrl
                    ? `<a class="card-repo-link" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" data-stop-prop="true">GitHub Repo ↗</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const showSlot = state.query === "" && state.category === "All";
    const slotHtml = showSlot
      ? `
        <a href="#add-project" class="slot-card">
          <div class="slot-icon">+</div>
          <h3>Next Experiment Slot</h3>
          <p>Got another weekend vibecoded build? Drop a single entry into <code>data/projects.js</code> and it appears right here automatically.</p>
        </a>
      `
      : "";

    grid.innerHTML = cardsHtml + slotHtml;

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-prop]")) return;
        openModal(card.dataset.id);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card.dataset.id);
        }
      });
    });
  }

  // Modal handling
  const modal = document.getElementById("project-modal");
  let activeQuickStart = "";

  function openModal(id, updateHash = true) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;

    document.getElementById("modal-banner").innerHTML = renderArtwork(project);

    const tone = escapeHtml(project.statusTone || "cyan");
    document.getElementById("modal-meta").innerHTML = `
      <span class="status-pill status-${tone}">${escapeHtml(project.status || "Project")}</span>
      ${project.category ? `<span class="tech-tag">${escapeHtml(project.category)}</span>` : ""}
      ${project.date ? `<span class="card-date">${escapeHtml(formatDate(project.date))}</span>` : ""}
    `;

    document.getElementById("modal-title").textContent = project.title || "";
    document.getElementById("modal-tagline").textContent = project.tagline || "";
    document.getElementById("modal-description").textContent = project.description || "";

    const actionButtons = [];
    if (project.liveUrl) {
      actionButtons.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Launch Live Demo ↗</a>`
      );
    }
    if (project.repoUrl) {
      actionButtons.push(
        `<a class="btn ${project.liveUrl ? "btn-secondary" : "btn-primary"} btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>`
      );
    }
    document.getElementById("modal-actions").innerHTML = actionButtons.join("");

    const vibeSection = document.getElementById("modal-vibe-section");
    if (project.vibeNotes) {
      vibeSection.hidden = false;
      document.getElementById("modal-vibe-notes").textContent = project.vibeNotes;
    } else {
      vibeSection.hidden = true;
    }

    const highlightsSection = document.getElementById("modal-highlights-section");
    if (Array.isArray(project.highlights) && project.highlights.length > 0) {
      highlightsSection.hidden = false;
      document.getElementById("modal-highlights").innerHTML = project.highlights
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join("");
    } else {
      highlightsSection.hidden = true;
    }

    document.getElementById("modal-tech").innerHTML = (project.tech || [])
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    const qsSection = document.getElementById("modal-quickstart-section");
    if (project.quickStart) {
      qsSection.hidden = false;
      activeQuickStart = project.quickStart;
      document.getElementById("modal-quickstart").textContent = project.quickStart;
    } else {
      qsSection.hidden = true;
      activeQuickStart = "";
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (updateHash) history.replaceState(null, "", `#project/${encodeURIComponent(project.id)}`);
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (location.hash.startsWith("#project/")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.getElementById("copy-quickstart-btn").addEventListener("click", async () => {
    if (!activeQuickStart) return;
    try {
      await navigator.clipboard.writeText(activeQuickStart);
      showToast("Quick start copied!");
    } catch {
      showToast("Copy failed — select text manually.");
    }
  });

  // Template snippet
  const TEMPLATE_SNIPPET = `{
  id: "my-new-project",
  title: "My New Experiment",
  tagline: "Short punchy one-liner",
  description: "What it does, why I built it, and what makes it fun.",
  category: "Web Apps", // Games | Web Apps | Tools | AI & Experiments
  status: "Live Demo",
  statusTone: "emerald", // emerald | amber | cyan | violet
  date: "2026-12",
  featured: false,
  repoUrl: "https://github.com/naveenalt2026-cpu/my-new-project",
  liveUrl: "https://naveenalt2026-cpu.github.io/my-new-project/",
  tech: ["HTML", "CSS", "JavaScript"],
  vibeNotes: "How the idea came together...",
  highlights: ["Cool feature #1", "Cool feature #2"],
  quickStart: "git clone ...\\nnpm install\\nnpm run dev"
}`;

  document.getElementById("project-template-code").textContent = TEMPLATE_SNIPPET;
  document.getElementById("copy-template-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(TEMPLATE_SNIPPET);
      showToast("Project template copied!");
    } catch {
      showToast("Copy failed — select text manually.");
    }
  });

  // Theme toggle
  const THEME_KEY = "naveen-lab-theme";
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
  });

  // Search & sort
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProjects();
  });
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProjects();
  });

  // Init
  initConfig();
  renderFilterChips();
  renderProjects();

  // Deep-link support
  if (location.hash.startsWith("#project/")) {
    const id = decodeURIComponent(location.hash.slice("#project/".length));
    openModal(id, false);
  }
})();
