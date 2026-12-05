(() => {
const {
  PROFILE,
  HIGHLIGHTS,
  PROJECTS,
  SKILL_GROUPS,
  SOFT_SKILLS,
  EDUCATION,
  ACHIEVEMENTS,
  CERTIFICATIONS
} = window.PORTFOLIO_DATA;

const state = {
  category: "All",
  activeSkill: null,
  theme: localStorage.getItem("mv-theme") || "dark"
};

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("mv-theme", theme);
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    toggleBtn.querySelector(".theme-label").textContent = theme === "dark" ? "Light" : "Dark";
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  } catch {
    showToast(text);
  }
}

function renderProjectVisual(type, accent) {
  const visuals = {
    "ai-assistant": `
      <svg viewBox="0 0 320 120" width="270" aria-hidden="true">
        <rect x="14" y="14" width="136" height="92" rx="12" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>
        <text x="26" y="36" fill="currentColor" font-family="monospace" font-size="10" opacity="0.7">GPA PLANNER</text>
        <text x="26" y="64" fill="${accent}" font-family="monospace" font-size="22" font-weight="700">3.40</text>
        <rect x="26" y="78" width="96" height="6" rx="3" fill="currentColor" opacity="0.14"/>
        <rect x="26" y="78" width="82" height="6" rx="3" fill="${accent}"/>
        <rect x="166" y="14" width="140" height="42" rx="10" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-opacity="0.4"/>
        <circle cx="186" cy="35" r="7" fill="${accent}"/>
        <rect x="200" y="29" width="84" height="5" rx="2.5" fill="currentColor" opacity="0.7"/>
        <rect x="200" y="38" width="60" height="4" rx="2" fill="currentColor" opacity="0.35"/>
        <rect x="166" y="64" width="140" height="42" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.18"/>
        <text x="180" y="83" fill="currentColor" font-family="monospace" font-size="9" opacity="0.7">PINECONE + GROQ</text>
        <text x="180" y="96" fill="${accent}" font-family="monospace" font-size="9">Intent · Voice · Feedback</text>
      </svg>`,
    "mobile-cinema": `
      <svg viewBox="0 0 320 120" width="270" aria-hidden="true">
        <rect x="40" y="10" width="76" height="100" rx="12" fill="none" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.6"/>
        <rect x="50" y="24" width="56" height="44" rx="6" fill="${accent}" fill-opacity="0.16"/>
        <polygon points="74,38 74,54 88,46" fill="${accent}"/>
        <rect x="50" y="76" width="56" height="5" rx="2.5" fill="currentColor" opacity="0.65"/>
        <text x="50" y="96" fill="${accent}" font-family="monospace" font-size="10">★★★★★ 5.0</text>
        <rect x="134" y="20" width="150" height="80" rx="12" fill="none" stroke="currentColor" stroke-opacity="0.16"/>
        <text x="148" y="42" fill="currentColor" font-family="monospace" font-size="10" opacity="0.75">EXPO ROUTER · LOTTIE</text>
        <rect x="148" y="54" width="54" height="16" rx="8" fill="${accent}" fill-opacity="0.18"/>
        <text x="157" y="65" fill="${accent}" font-family="monospace" font-size="8.5">DARK/LIGHT</text>
        <rect x="208" y="54" width="60" height="16" rx="8" fill="currentColor" fill-opacity="0.08"/>
        <text x="215" y="65" fill="currentColor" font-family="monospace" font-size="8.5" opacity="0.75">MULTILINGUAL</text>
        <text x="148" y="88" fill="currentColor" font-family="monospace" font-size="9" opacity="0.55">Firebase Auth + AsyncStorage</text>
      </svg>`,
    "web-analytics": `
      <svg viewBox="0 0 320 120" width="270" aria-hidden="true">
        <rect x="18" y="14" width="284" height="92" rx="10" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="18" y1="34" x2="302" y2="34" stroke="currentColor" stroke-opacity="0.12"/>
        <circle cx="32" cy="24" r="3" fill="${accent}"/>
        <text x="44" y="27" fill="currentColor" font-family="monospace" font-size="9" opacity="0.7">MIS APPROVAL &amp; ANALYTICS</text>
        <rect x="34" y="74" width="18" height="22" rx="3" fill="${accent}" fill-opacity="0.35"/>
        <rect x="60" y="58" width="18" height="38" rx="3" fill="${accent}" fill-opacity="0.6"/>
        <rect x="86" y="46" width="18" height="50" rx="3" fill="${accent}"/>
        <rect x="112" y="64" width="18" height="32" rx="3" fill="${accent}" fill-opacity="0.5"/>
        <rect x="150" y="46" width="136" height="14" rx="4" fill="currentColor" fill-opacity="0.08"/>
        <text x="158" y="56" fill="${accent}" font-family="monospace" font-size="8.5">✓ Enrollment Approved</text>
        <rect x="150" y="66" width="136" height="14" rx="4" fill="currentColor" fill-opacity="0.08"/>
        <text x="158" y="76" fill="currentColor" font-family="monospace" font-size="8.5" opacity="0.7">Audit Log · JWT Auth</text>
        <text x="150" y="95" fill="currentColor" font-family="monospace" font-size="8.5" opacity="0.55">React · Node · MongoDB · Chart.js</text>
      </svg>`,
    "arcade-game": `
      <svg viewBox="0 0 320 120" width="270" aria-hidden="true">
        <rect x="18" y="14" width="284" height="92" rx="10" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.5"/>
        <circle cx="52" cy="34" r="1.5" fill="currentColor" opacity="0.5"/>
        <circle cx="110" cy="28" r="1.5" fill="currentColor" opacity="0.35"/>
        <circle cx="240" cy="40" r="1.5" fill="currentColor" opacity="0.5"/>
        <circle cx="272" cy="78" r="1.5" fill="currentColor" opacity="0.4"/>
        <polygon points="56,60 40,51 44,60 40,69" fill="${accent}"/>
        <line x1="66" y1="60" x2="112" y2="60" stroke="${accent}" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="148" y="42" width="18" height="14" rx="3" fill="currentColor" opacity="0.7"/>
        <rect x="188" y="66" width="18" height="14" rx="3" fill="${accent}" fill-opacity="0.75"/>
        <rect x="228" y="46" width="18" height="14" rx="3" fill="currentColor" opacity="0.5"/>
        <text x="30" y="94" fill="currentColor" font-family="monospace" font-size="9" opacity="0.65">C# WINFORMS · SQL SERVER · SFX</text>
      </svg>`
  };
  return visuals[type] || "";
}

function renderHighlights() {
  const container = document.getElementById("highlight-grid");
  if (!container) return;
  container.innerHTML = HIGHLIGHTS.map(
    (item) => `
      <div class="stat-tile">
        <div class="stat-value">${item.value}</div>
        <div class="stat-label">${item.label}</div>
        <div class="stat-detail">${item.detail}</div>
      </div>`
  ).join("");
}

function renderProjectPreview(project) {
  if (project.screenshot) {
    return `<img class="project-screenshot" src="${project.screenshot}" alt="${project.title} screenshot" loading="lazy" />`;
  }
  return renderProjectVisual(project.visualType, project.accent);
}

function renderProjectLinks(project) {
  const links = [];
  if (project.repoUrl) {
    links.push(`<a class="icon-btn" href="${project.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>`);
  }
  if (project.demoUrl) {
    links.push(`<a class="icon-btn" href="${project.demoUrl}" target="_blank" rel="noopener">Live ↗</a>`);
  }
  return links.join("");
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const banner = document.getElementById("active-skill-banner");
  const bannerText = document.getElementById("active-skill-text");
  if (!grid) return;

  const filtered = PROJECTS.filter((project) => {
    const matchesCategory = state.category === "All" || project.category === state.category;
    const matchesSkill =
      !state.activeSkill ||
      project.technologies.some((t) => t.toLowerCase() === state.activeSkill.toLowerCase());
    return matchesCategory && matchesSkill;
  });

  if (banner && bannerText) {
    if (state.activeSkill) {
      banner.classList.add("visible");
      bannerText.innerHTML = `Filtering projects using <strong>${state.activeSkill}</strong> (${filtered.length} match${filtered.length === 1 ? "" : "es"})`;
    } else {
      banner.classList.remove("visible");
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="skill-card" style="grid-column: 1 / -1; text-align: center; padding: 2.5rem;">
        <p style="margin: 0 0 1rem; color: var(--text-muted);">No projects match the combined filter right now.</p>
        <button class="btn btn-secondary" id="reset-filters-inline" type="button">Reset Filters</button>
      </div>`;
    document.getElementById("reset-filters-inline")?.addEventListener("click", clearAllFilters);
    return;
  }

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" data-project-id="${project.id}">
        <div class="project-visual ${project.screenshot ? "has-screenshot" : ""}">
          <span class="project-code-badge">${project.code}</span>
          <span class="project-type-badge">${project.type}</span>
          ${renderProjectPreview(project)}
        </div>
        <div class="project-body">
          <div class="project-period">${project.period} · ${project.category}</div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="tech-tags">
            ${project.technologies
              .map((tech) => {
                const isMatch =
                  state.activeSkill && tech.toLowerCase() === state.activeSkill.toLowerCase();
                return `<span class="tech-tag ${isMatch ? "matched" : ""}">${tech}</span>`;
              })
              .join("")}
          </div>
          <div class="project-footer">
            <button class="text-link-btn" type="button" data-open-project="${project.id}">
              Inspect Case Study →
            </button>
            <div class="project-links">
              ${renderProjectLinks(project)}
              ${!project.repoUrl && !project.demoUrl ? `<span style="font-family: var(--font-mono); font-size: 0.76rem; color: var(--text-dim);">${project.features.length} key features</span>` : ""}
            </div>
          </div>
        </div>
      </article>`
    )
    .join("");

  grid.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });
}

function projectUsesSkill(skill) {
  return PROJECTS.some((p) =>
    p.technologies.some((t) => t.toLowerCase() === skill.toLowerCase())
  );
}

function renderSkills() {
  const groupsEl = document.getElementById("skill-groups");
  const softEl = document.getElementById("soft-skill-list");

  if (groupsEl) {
    groupsEl.innerHTML = SKILL_GROUPS.map(
      (group) => `
      <div class="skill-card">
        <h3 class="skill-group-title">${group.group}</h3>
        <div class="skill-pills">
          ${group.items
            .map((skill) => {
              const linked = projectUsesSkill(skill);
              const isActive =
                state.activeSkill && state.activeSkill.toLowerCase() === skill.toLowerCase();
              return `<button
                type="button"
                class="skill-pill ${isActive ? "active" : ""}"
                data-skill="${skill}"
                data-interactive="${linked}"
                title="${linked ? `Filter projects using ${skill}` : skill}"
              >${skill}${linked ? " ↗" : ""}</button>`;
            })
            .join("")}
        </div>
      </div>`
    ).join("");

    groupsEl.querySelectorAll('[data-interactive="true"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.skill;
        state.activeSkill =
          state.activeSkill && state.activeSkill.toLowerCase() === chosen.toLowerCase()
            ? null
            : chosen;
        state.category = "All";
        syncFilterChips();
        renderSkills();
        renderProjects();
        if (state.activeSkill) {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  if (softEl) {
    softEl.innerHTML = SOFT_SKILLS.map((s) => `<li>${s}</li>`).join("");
  }
}

function renderCredentials() {
  const eduEl = document.getElementById("education-timeline");
  const achEl = document.getElementById("achievements-list");
  const certEl = document.getElementById("certifications-list");

  if (eduEl) {
    eduEl.innerHTML = EDUCATION.map(
      (edu) => `
      <article class="edu-card">
        <div class="edu-top">
          <div>
            <h3 class="edu-title">${edu.credential}</h3>
            <div style="color: var(--text-muted); font-size: 0.92rem;">${edu.institution}</div>
          </div>
          <span class="edu-period">${edu.period}</span>
        </div>
        <span class="edu-badge">${edu.badge}</span>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">${edu.details}</p>
        ${
          edu.modules
            ? `<div class="module-chips">${edu.modules.map((m) => `<span class="module-chip">${m}</span>`).join("")}</div>`
            : ""
        }
      </article>`
    ).join("");
  }

  if (achEl) {
    achEl.innerHTML = ACHIEVEMENTS.map(
      (a) => `
      <div class="cert-group">
        <div class="cert-issuer">${a.year} · ${a.role}</div>
        <strong style="display:block; font-size:0.95rem; margin-bottom:0.25rem;">${a.title}</strong>
        <p style="margin:0; font-size:0.86rem; color:var(--text-muted);">${a.description}</p>
      </div>`
    ).join("");
  }

  if (certEl) {
    certEl.innerHTML = CERTIFICATIONS.map(
      (c) => `
      <div class="cert-group">
        <div class="cert-issuer">${c.issuer}</div>
        <ul class="cert-list">
          ${c.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>`
    ).join("");
  }
}

function syncFilterChips() {
  document.querySelectorAll("[data-category]").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === state.category);
  });
}

function clearAllFilters() {
  state.category = "All";
  state.activeSkill = null;
  syncFilterChips();
  renderSkills();
  renderProjects();
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const backdrop = document.getElementById("project-modal");
  const content = document.getElementById("project-modal-content");
  if (!project || !backdrop || !content) return;

  content.innerHTML = `
    <div class="modal-header">
      <div>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); margin-bottom: 0.35rem;">
          ${project.code} · ${project.type} · ${project.period}
        </div>
        <h2 style="margin: 0; font-size: 1.55rem;">${project.title}</h2>
        <p style="margin: 0.3rem 0 0; color: var(--text-muted);">${project.subtitle}</p>
      </div>
      <button class="icon-btn" type="button" id="close-project-modal" aria-label="Close modal">✕</button>
    </div>
    ${project.screenshot ? `<img class="modal-screenshot" src="${project.screenshot}" alt="${project.title} screenshot" />` : ""}
    <p style="margin-top: 0; color: var(--text);">${project.summary}</p>
    ${(project.repoUrl || project.demoUrl) ? `<div class="project-links" style="margin: 1rem 0;">${renderProjectLinks(project)}</div>` : ""}
    <h3 style="font-size: 0.92rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-dim); margin: 1.4rem 0 0.5rem;">
      Implemented Capabilities
    </h3>
    <ul class="feature-list">
      ${project.features.map((f) => `<li>${f}</li>`).join("")}
    </ul>
    <h3 style="font-size: 0.92rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-dim); margin: 1.2rem 0 0.6rem;">
      Technology Stack
    </h3>
    <div class="tech-tags" style="margin-bottom: 0;">
      ${project.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
    </div>
  `;

  backdrop.classList.add("open");
  document.getElementById("close-project-modal")?.addEventListener("click", closeProjectModal);
}

function closeProjectModal() {
  document.getElementById("project-modal")?.classList.remove("open");
}

/* Command Palette */
const COMMANDS = [
  { label: "Go to Projects", hint: "#projects", action: () => navigateTo("#projects") },
  { label: "Go to Technical Skills Matrix", hint: "#skills", action: () => navigateTo("#skills") },
  { label: "Go to Education & Certifications", hint: "#credentials", action: () => navigateTo("#credentials") },
  { label: "Go to Contact", hint: "#contact", action: () => navigateTo("#contact") },
  { label: "Open Printable CV (PDF)", hint: "PDF", action: () => window.open("assets/Manimegalai_Vijayarasa_CV.pdf", "_blank", "noopener") },
  { label: "Copy Email (megala0902@gmail.com)", hint: "Clipboard", action: () => copyText(PROFILE.email, "Email") },
  { label: "Copy Phone (+94 77 663 9949)", hint: "Clipboard", action: () => copyText(PROFILE.phoneRaw, "Phone number") },
  { label: "Open LinkedIn Profile", hint: "External", action: () => window.open(PROFILE.linkedin, "_blank", "noopener") },
  {
    label: "Toggle Dark / Light Theme",
    hint: "Theme",
    action: () => applyTheme(state.theme === "dark" ? "light" : "dark")
  },
  ...PROJECTS.map((p) => ({
    label: `Inspect Project: ${p.title}`,
    hint: p.code,
    action: () => openProjectModal(p.id)
  }))
];

function navigateTo(hash) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
}

function openPalette() {
  const modal = document.getElementById("palette-modal");
  const input = document.getElementById("palette-input");
  if (!modal || !input) return;
  modal.classList.add("open");
  input.value = "";
  renderPaletteResults("");
  setTimeout(() => input.focus(), 20);
}

function closePalette() {
  document.getElementById("palette-modal")?.classList.remove("open");
}

function renderPaletteResults(query) {
  const container = document.getElementById("palette-results");
  if (!container) return;
  const q = query.trim().toLowerCase();
  const matches = COMMANDS.filter(
    (cmd) => cmd.label.toLowerCase().includes(q) || cmd.hint.toLowerCase().includes(q)
  );

  container.innerHTML = matches.length
    ? matches
        .map(
          (cmd, idx) => `
          <button type="button" class="palette-item" data-cmd-idx="${idx}">
            <span>${cmd.label}</span>
            <small>${cmd.hint}</small>
          </button>`
        )
        .join("")
    : `<div style="padding: 1rem; color: var(--text-dim); text-align: center;">No matching command.</div>`;

  container.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = matches[Number(btn.dataset.cmdIdx)];
      closePalette();
      cmd?.action();
    });
  });
}

function initScrollSpyAndReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => observer.observe(el));

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => spy.observe(sec));
}

function initEvents() {
  if (PROFILE.github) {
    COMMANDS.splice(8, 0, {
      label: "Open GitHub Profile",
      hint: "External",
      action: () => window.open(PROFILE.github, "_blank", "noopener")
    });
  }

  const avatarEl = document.getElementById("hero-avatar");
  if (avatarEl && PROFILE.avatar) {
    avatarEl.innerHTML = `<img src="${PROFILE.avatar}" alt="${PROFILE.name}" />`;
  }

  const githubSlot = document.getElementById("github-contact-slot");
  if (githubSlot && PROFILE.github) {
    githubSlot.innerHTML = `
      <div class="contact-row">
        <div>
          <small>GITHUB</small>
          <span>${PROFILE.githubLabel || PROFILE.github}</span>
        </div>
        <a class="icon-btn" href="${PROFILE.github}" target="_blank" rel="noopener">Visit ↗</a>
      </div>`;
  }

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  document.getElementById("palette-trigger")?.addEventListener("click", openPalette);

  document.getElementById("palette-input")?.addEventListener("input", (e) => {
    renderPaletteResults(e.target.value);
  });

  document.getElementById("palette-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "palette-modal") closePalette();
  });

  document.getElementById("project-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openPalette();
    } else if (e.key === "Escape") {
      closePalette();
      closeProjectModal();
    }
  });

  document.querySelectorAll("[data-category]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      syncFilterChips();
      renderProjects();
    });
  });

  document.getElementById("clear-skill-filter")?.addEventListener("click", clearAllFilters);

  document.getElementById("copy-email-btn")?.addEventListener("click", () => {
    copyText(PROFILE.email, "Email address");
  });

  document.getElementById("copy-phone-btn")?.addEventListener("click", () => {
    copyText(PROFILE.phoneRaw, "Phone number");
  });

  document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
    document.getElementById("nav-links")?.classList.toggle("open");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("nav-links")?.classList.remove("open");
    });
  });

  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const sender = document.getElementById("sender-name").value.trim();
    const org = document.getElementById("sender-org").value.trim();
    const msg = document.getElementById("sender-message").value.trim();
    const subject = encodeURIComponent(
      `Internship / Engineering Opportunity${org ? ` — ${org}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Manimegalai,\n\n${msg}\n\nBest regards,\n${sender}${org ? `\n${org}` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  renderHighlights();
  renderProjects();
  renderSkills();
  renderCredentials();
  initScrollSpyAndReveal();
  initEvents();
});
})();
