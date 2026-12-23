(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

  const state = {
    filter: "All",
    query: "",
    sort: "featured",
  };

  // Custom inline SVG cover artwork per experiment style
  const ARTWORK = {
    charger: () => `
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Laptop lightning power-up illustration for Anime Charger Overlay">
        <defs>
          <radialGradient id="chBg" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stop-color="#172440"/>
            <stop offset="55%" stop-color="#0d1323"/>
            <stop offset="100%" stop-color="#070910"/>
          </radialGradient>
          <linearGradient id="boltGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="45%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#6366f1"/>
          </linearGradient>
          <linearGradient id="arcBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
            <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="arcOrange" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f97316" stop-opacity="0"/>
            <stop offset="50%" stop-color="#f97316" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#chBg)"/>

        <!-- Dual aura rings (Goku blue + Naruto orange) -->
        <circle cx="245" cy="195" r="128" fill="#38bdf8" opacity="0.11"/>
        <circle cx="355" cy="195" r="128" fill="#f97316" opacity="0.09"/>
        <ellipse cx="300" cy="200" rx="205" ry="96" transform="rotate(-18 300 200)" fill="none" stroke="url(#arcBlue)" stroke-width="2.5"/>
        <ellipse cx="300" cy="200" rx="195" ry="88" transform="rotate(20 300 200)" fill="none" stroke="url(#arcOrange)" stroke-width="2.5"/>
        <circle cx="300" cy="200" r="158" fill="none" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 8"/>

        <!-- Stylized laptop mockup -->
        <g transform="translate(158 118)">
          <rect x="0" y="0" width="284" height="176" rx="14" fill="#101626" stroke="#33415c" stroke-width="2"/>
          <rect x="10" y="10" width="264" height="152" rx="8" fill="#090e1a" stroke="rgba(56,189,248,0.28)" stroke-width="1"/>
          <rect x="-18" y="176" width="320" height="12" rx="6" fill="#232c42"/>
          <rect x="106" y="176" width="72" height="4" rx="2" fill="#0a0e18"/>
          <!-- Glowing energy lightning bolt inside screen -->
          <polygon points="154,28 108,94 140,94 128,144 178,76 144,76" fill="url(#boltGrad)" stroke="#fef9c3" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Corner status dots -->
          <circle cx="24" cy="24" r="3" fill="#38bdf8" opacity="0.8"/>
          <circle cx="36" cy="24" r="3" fill="#f97316" opacity="0.8"/>
          <rect x="206" y="18" width="56" height="14" rx="7" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-opacity="0.6"/>
          <text x="234" y="28.5" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5">⚡ AC ON</text>
        </g>

        <!-- Spark particles -->
        <circle cx="118" cy="148" r="4" fill="#38bdf8" opacity="0.85"/>
        <circle cx="480" cy="134" r="3.5" fill="#f97316" opacity="0.85"/>
        <circle cx="468" cy="252" r="3" fill="#fde68a" opacity="0.8"/>
        <circle cx="136" cy="264" r="2.5" fill="#a78bfa" opacity="0.8"/>
      </svg>
    `,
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
      </svg>
    `,
    default: (title = "BZ") => `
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
        <text x="44" y="215" fill="#f3f5f9" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="40" opacity="0.88">${escapeHtml(title.slice(0, 14))}</text>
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

  function getProjectDeepLink(id) {
    return `${window.location.origin}${window.location.pathname}#project/${encodeURIComponent(id)}`;
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      showToast("Copy failed — copy the link from your browser.");
    }
  }

  // Hydrate header / hero / about / footer from config
  function initConfig() {
    const brandName = config.brandName || "BeyondZenith";
    const igHandle = config.instagramHandle || "beyoundzenith";
    const igUrl = config.instagramUrl || "https://www.instagram.com/beyoundzenith/";
    const ghHandle = config.githubHandle || "naveenalt2026-cpu";
    const ghUrl = config.githubUrl || "https://github.com/naveenalt2026-cpu";

    document.getElementById("brand-name").textContent = brandName;
    document.title = `${brandName} — Experimental Projects & Playable Builds`;

    if (config.heroBadge) document.getElementById("hero-badge").textContent = config.heroBadge;
    if (config.heroTitleLine1) document.getElementById("hero-title-1").textContent = config.heroTitleLine1;
    if (config.heroTitleLine2) document.getElementById("hero-title-2").textContent = config.heroTitleLine2;
    if (config.heroSubtitle) document.getElementById("hero-subtitle").textContent = config.heroSubtitle;
    if (config.aboutHeading) document.getElementById("about-heading").textContent = config.aboutHeading;
    if (config.aboutText) document.getElementById("about-text").textContent = config.aboutText;

    // Instagram links & labels
    ["header-instagram-link", "hero-badge-link", "hero-instagram-link", "about-instagram", "footer-instagram-link"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = igUrl;
    });
    const igHeaderLabel = document.querySelector("#header-instagram-link .ig-label");
    if (igHeaderLabel) igHeaderLabel.textContent = `@${igHandle}`;
    document.getElementById("hero-instagram-label").textContent = `Follow @${igHandle}`;
    document.getElementById("about-instagram-label").textContent = `@${igHandle}`;
    document.getElementById("footer-instagram-link").textContent = `Instagram (@${igHandle})`;

    // GitHub links & labels
    ["header-github-link", "about-github", "footer-github-link"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = ghUrl;
    });
    document.getElementById("about-github-label").textContent = `@${ghHandle}`;

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${brandName}`;

    const stackEl = document.getElementById("core-stack");
    const stack = Array.isArray(config.coreStack) ? config.coreStack : [];
    stackEl.innerHTML = stack.map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`).join("");

    // Stats strip
    const uniqueTech = new Set();
    let liveCount = 0;
    let repoCount = 0;
    let latestDate = "";

    projects.forEach((p) => {
      (p.tech || []).forEach((t) => uniqueTech.add(t));
      if (p.liveUrl) liveCount += 1;
      if (p.repoUrl) repoCount += 1;
      if (p.date && p.date > latestDate) latestDate = p.date;
    });

    const stats = [
      { value: String(projects.length), label: projects.length === 1 ? "Experiment" : "Experiments" },
      liveCount > 0
        ? { value: String(liveCount), label: "Playable Live" }
        : { value: String(repoCount), label: "Open Source" },
      { value: String(uniqueTech.size), label: "Technologies" },
      { value: latestDate ? formatDate(latestDate) : "Active", label: "Latest Drop" },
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
    const hasLive = projects.some((p) => Boolean(p.liveUrl));
    const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
    const chips = ["All", ...(hasLive ? ["Playable Live"] : []), ...categories];

    const container = document.getElementById("filter-chips");
    container.innerHTML = chips
      .map(
        (label) => `
          <button
            type="button"
            class="chip ${state.filter === label ? "is-active" : ""}"
            role="tab"
            aria-selected="${state.filter === label}"
            data-filter="${escapeHtml(label)}"
          >
            ${escapeHtml(label)}
          </button>
        `
      )
      .join("");

    container.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        renderFilterChips();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (state.filter === "Playable Live" && !p.liveUrl) return false;
      if (state.filter !== "All" && state.filter !== "Playable Live" && p.category !== state.filter) return false;
      if (!q) return true;
      const haystack = [p.title, p.tagline, p.description, p.category, ...(p.tech || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      if (state.sort === "newest") return (b.date || "").localeCompare(a.date || "");
      if (state.sort === "title") return (a.title || "").localeCompare(b.title || "");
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
          <p>No experiments matched your search.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset filters</button>
        </div>
      `;
      document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
        state.query = "";
        state.filter = "All";
        document.getElementById("search-input").value = "";
        renderFilterChips();
        renderProjects();
      });
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const tone = escapeHtml(p.statusTone || "cyan");
        const tags = (p.tech || []).slice(0, 6);
        const extraCount = (p.tech || []).length - tags.length;
        const isLocalLive = Boolean(p.liveUrl && p.hostedHere);
        return `
          <article class="project-card ${p.featured ? "is-featured" : ""}" data-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="Open details for ${escapeHtml(p.title)}">
            <div class="card-art">
              ${p.featured ? '<span class="featured-ribbon">★ Featured</span>' : ""}
              ${p.liveUrl ? `<span class="live-pill">${isLocalLive ? "Hosted Here" : "Live"}</span>` : ""}
              ${renderArtwork(p)}
              ${p.artBadge ? `<span class="art-badge">${escapeHtml(p.artBadge)}</span>` : ""}
            </div>
            <div class="card-body">
              <div class="card-top-row">
                <div class="status-group">
                  <span class="status-pill status-${tone}">${escapeHtml(p.status || "Experiment")}</span>
                  ${isLocalLive ? '<span class="hosted-tag">Play in Browser</span>' : ""}
                </div>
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
                <div class="card-footer-left">
                  ${
                    p.liveUrl
                      ? `<a class="card-live-link" href="${escapeHtml(p.liveUrl)}" ${isLocalLive ? "" : 'target="_blank" rel="noopener noreferrer"'} data-stop-prop="true">Try Live ↗</a>`
                      : ""
                  }
                  <button type="button" class="card-link-btn" data-open="${escapeHtml(p.id)}">
                    Explore Details →
                  </button>
                </div>
                ${
                  p.repoUrl
                    ? `<a class="card-repo-link" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" data-stop-prop="true">GitHub ↗</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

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
  let activeProjectId = "";

  function openModal(id, updateHash = true) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    activeProjectId = project.id;

    document.getElementById("modal-banner").innerHTML = renderArtwork(project);

    const tone = escapeHtml(project.statusTone || "cyan");
    const isLocalLive = Boolean(project.liveUrl && project.hostedHere);
    document.getElementById("modal-meta").innerHTML = `
      <span class="status-pill status-${tone}">${escapeHtml(project.status || "Experiment")}</span>
      ${isLocalLive ? '<span class="hosted-tag">Hosted on BeyondZenith</span>' : ""}
      ${project.category ? `<span class="tech-tag">${escapeHtml(project.category)}</span>` : ""}
      ${project.date ? `<span class="card-date">${escapeHtml(formatDate(project.date))}</span>` : ""}
    `;

    document.getElementById("modal-title").textContent = project.title || "";
    document.getElementById("modal-tagline").textContent = project.tagline || "";
    document.getElementById("modal-description").textContent = project.description || "";

    const actionButtons = [];
    if (project.liveUrl) {
      actionButtons.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.liveUrl)}" ${isLocalLive ? "" : 'target="_blank" rel="noopener noreferrer"'}>Launch Live Experiment ↗</a>`
      );
    }
    if (project.reelUrl) {
      actionButtons.push(
        `<a class="btn btn-instagram btn-sm" href="${escapeHtml(project.reelUrl)}" target="_blank" rel="noopener noreferrer">Watch on Instagram ↗</a>`
      );
    }
    if (project.repoUrl) {
      actionButtons.push(
        `<a class="btn ${project.liveUrl ? "btn-secondary" : "btn-primary"} btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>`
      );
    }
    actionButtons.push(
      `<button type="button" class="btn btn-secondary btn-sm" id="modal-copy-link-btn">Copy Link</button>`
    );
    document.getElementById("modal-actions").innerHTML = actionButtons.join("");

    document.getElementById("modal-copy-link-btn")?.addEventListener("click", () => {
      copyText(getProjectDeepLink(activeProjectId), "Direct link copied!");
    });

    const vibeSection = document.getElementById("modal-vibe-section");
    const storyText = project.story || project.vibeNotes;
    if (storyText) {
      vibeSection.hidden = false;
      document.getElementById("modal-vibe-notes").textContent = storyText;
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

  document.getElementById("copy-quickstart-btn").addEventListener("click", () => {
    if (!activeQuickStart) return;
    copyText(activeQuickStart, "Commands copied!");
  });

  // Theme toggle
  const THEME_KEY = "beyondzenith-theme";
  const savedTheme = localStorage.getItem(THEME_KEY) || localStorage.getItem("naveen-lab-theme");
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

  // Deep-link support (for sharing direct links in Instagram Reels/Stories)
  if (location.hash.startsWith("#project/")) {
    const id = decodeURIComponent(location.hash.slice("#project/".length));
    openModal(id, false);
  }
})();
