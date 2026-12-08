/**
 * Calm Minimalist Portfolio — Interactive Engine
 * Handles bilingual i18n (AR/EN), Dark/Light themes, cursor spotlight,
 * 3D tilt, magnetic buttons, click ripples, scroll progress, filters, and modal.
 */

(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchPointer = window.matchMedia("(pointer: coarse)").matches;

  const state = {
    lang: localStorage.getItem("portfolio_lang") || "ar",
    theme: localStorage.getItem("portfolio_theme") || "dark",
    activeFilter: "all",
    selectedSkillId: null,
    roleIndex: 0,
    roleTimer: null,
    activeModalId: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    html: document.documentElement,
    header: document.getElementById("site-header"),
    scrollBar: document.getElementById("scroll-progress-bar"),
    langToggle: document.getElementById("lang-toggle"),
    langLabel: document.getElementById("lang-label"),
    themeToggle: document.getElementById("theme-toggle"),
    mobileMenuBtn: document.getElementById("mobile-menu-toggle"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    brandMark: document.getElementById("brand-mark"),
    availabilityText: document.getElementById("availability-text"),
    heroName: document.getElementById("hero-name"),
    heroRoleText: document.getElementById("hero-role-text"),
    heroStats: document.getElementById("hero-stats"),
    codeName: document.getElementById("code-name"),
    codeLocation: document.getElementById("code-location"),
    aboutParagraphs: document.getElementById("about-paragraphs"),
    aboutHighlights: document.getElementById("about-highlights"),
    skillLevel: document.getElementById("skill-inspector-level"),
    skillName: document.getElementById("skill-inspector-name"),
    skillNote: document.getElementById("skill-inspector-note"),
    skillsGrid: document.getElementById("skills-grid"),
    projectFilters: document.getElementById("project-filters"),
    projectsGrid: document.getElementById("projects-grid"),
    timelineProgress: document.getElementById("timeline-progress"),
    timelineItems: document.getElementById("timeline-items"),
    timelineWrap: document.getElementById("experience-timeline"),
    emailDisplay: document.getElementById("email-display"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    socialLinks: document.getElementById("social-links"),
    contactForm: document.getElementById("contact-form"),
    formFields: document.getElementById("form-fields"),
    formSuccess: document.getElementById("form-success"),
    resetFormBtn: document.getElementById("reset-form-btn"),
    submitBtn: document.getElementById("submit-btn"),
    submitBtnText: document.getElementById("submit-btn-text"),
    inputName: document.getElementById("input-name"),
    inputEmail: document.getElementById("input-email"),
    inputMessage: document.getElementById("input-message"),
    footerYear: document.getElementById("footer-year"),
    footerName: document.getElementById("footer-name"),
    modal: document.getElementById("project-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalFooterClose: document.getElementById("modal-footer-close"),
    modalMeta: document.getElementById("modal-meta"),
    modalTitle: document.getElementById("modal-title"),
    modalPreview: document.getElementById("modal-preview"),
    modalDesc: document.getElementById("modal-desc"),
    modalFeatures: document.getElementById("modal-features"),
    modalStack: document.getElementById("modal-stack"),
    modalPlatform: document.getElementById("modal-platform"),
    modalRepoLink: document.getElementById("modal-repo-link"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  function socialSvg(icon) {
    if (icon === "github") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`;
    }
    if (icon === "linkedin") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`;
    }
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16M20 4L4 20"></path></svg>`;
  }

  /* Bespoke calm vector artwork for project cards & modal */
  function projectIllustration(type, accent) {
    const stroke = accent || "#34d399";
    if (type === "3d") {
      return `
        <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g3d" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="${stroke}" stop-opacity="0.18"/>
              <stop offset="100%" stop-color="${stroke}" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <rect width="400" height="200" fill="url(#g3d)"/>
          <path d="M40 175 L155 65 L245 65 L360 175" stroke="${stroke}" stroke-opacity="0.35" stroke-width="1.5"/>
          <line x1="200" y1="65" x2="200" y2="175" stroke="${stroke}" stroke-opacity="0.4" stroke-dasharray="8 8" stroke-width="1.5"/>
          <ellipse cx="200" cy="128" rx="74" ry="18" stroke="${stroke}" stroke-opacity="0.28" stroke-width="1.2"/>
          <path d="M148 124 L172 98 L228 98 L252 124 L246 138 L154 138 Z" fill="${stroke}" fill-opacity="0.14" stroke="${stroke}" stroke-width="1.6"/>
          <circle cx="172" cy="138" r="8" fill="${stroke}" fill-opacity="0.45"/>
          <circle cx="228" cy="138" r="8" fill="${stroke}" fill-opacity="0.45"/>
        </svg>`;
    }
    if (type === "pwa") {
      return `
        <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="95" y="34" width="210" height="132" rx="12" fill="${stroke}" fill-opacity="0.06" stroke="${stroke}" stroke-opacity="0.38" stroke-width="1.5"/>
          <path d="M135 120 H185 V88 H230 V106 H265" stroke="${stroke}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="265" cy="106" r="5" fill="${stroke}"/>
          <circle cx="135" cy="120" r="3.5" fill="${stroke}" fill-opacity="0.5"/>
          <circle cx="250" cy="64" r="3" fill="${stroke}" fill-opacity="0.65"/>
          <circle cx="160" cy="66" r="2" fill="${stroke}" fill-opacity="0.4"/>
        </svg>`;
    }
    if (type === "mobile") {
      return `
        <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="148" y="24" width="104" height="152" rx="18" fill="${stroke}" fill-opacity="0.06" stroke="${stroke}" stroke-opacity="0.45" stroke-width="1.6"/>
          <rect x="184" y="33" width="32" height="4" rx="2" fill="${stroke}" fill-opacity="0.4"/>
          <rect x="164" y="54" width="72" height="34" rx="8" fill="${stroke}" fill-opacity="0.16" stroke="${stroke}" stroke-opacity="0.35"/>
          <rect x="164" y="98" width="33" height="32" rx="7" fill="${stroke}" fill-opacity="0.1"/>
          <rect x="203" y="98" width="33" height="32" rx="7" fill="${stroke}" fill-opacity="0.1"/>
          <rect x="164" y="140" width="72" height="14" rx="7" fill="${stroke}" fill-opacity="0.22"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="64" y="32" width="272" height="136" rx="12" fill="${stroke}" fill-opacity="0.05" stroke="${stroke}" stroke-opacity="0.38" stroke-width="1.5"/>
        <line x1="64" y1="60" x2="336" y2="60" stroke="${stroke}" stroke-opacity="0.25"/>
        <rect x="82" y="76" width="78" height="72" rx="8" fill="${stroke}" fill-opacity="0.12"/>
        <rect x="174" y="76" width="144" height="30" rx="8" fill="${stroke}" fill-opacity="0.09"/>
        <path d="M180 138 Q210 116 242 130 T310 114" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
  }

  /* ------------------------------------------------------------------------
     Language & Content Rendering
     ------------------------------------------------------------------------ */
  function renderStaticI18n(dict) {
    document.title = dict.metaTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getByPath(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    els.inputName.placeholder = dict.contact.form.namePlaceholder;
    els.inputEmail.placeholder = dict.contact.form.emailPlaceholder;
    els.inputMessage.placeholder = dict.contact.form.messagePlaceholder;
  }

  function renderProfileAndHero(dict) {
    const lang = state.lang;
    els.brandMark.textContent = DATA.profile.brandMark;
    els.availabilityText.textContent = DATA.profile.availability[lang];
    els.heroName.textContent = dict.hero.name;
    els.footerName.textContent = dict.hero.name;
    els.codeName.textContent = `"${DATA.i18n.en.hero.name}"`;
    els.codeLocation.textContent = `"${DATA.profile.location.en}"`;
    els.emailDisplay.textContent = DATA.profile.email;
    els.footerYear.textContent = new Date().getFullYear();

    // Hero stats
    els.heroStats.innerHTML = dict.hero.stats
      .map(
        (stat) => `
      <div class="stat-box">
        <span class="stat-box__val mono">${stat.value}</span>
        <span class="stat-box__lbl">${stat.label}</span>
      </div>`
      )
      .join("");

    // Role rotator reset
    clearInterval(state.roleTimer);
    state.roleIndex = 0;
    const roles = dict.hero.roles;
    els.heroRoleText.textContent = roles[0];

    if (!prefersReducedMotion && roles.length > 1) {
      state.roleTimer = setInterval(() => {
        els.heroRoleText.classList.add("is-switching");
        setTimeout(() => {
          state.roleIndex = (state.roleIndex + 1) % roles.length;
          els.heroRoleText.textContent = roles[state.roleIndex];
          els.heroRoleText.classList.remove("is-switching");
        }, 280);
      }, 3600);
    }
  }

  function renderAbout(dict) {
    els.aboutParagraphs.innerHTML = dict.about.paragraphs.map((p) => `<p>${p}</p>`).join("");
    els.aboutHighlights.innerHTML = dict.about.highlights
      .map(
        (item) => `
      <div class="highlight-card spotlight-card">
        <h3 class="highlight-card__title">${item.title}</h3>
        <p class="highlight-card__desc">${item.desc}</p>
      </div>`
      )
      .join("");
  }

  function updateSkillInspector(item) {
    if (!item) return;
    els.skillLevel.textContent = item.level;
    els.skillName.textContent = item.name;
    els.skillNote.textContent = item.note;
  }

  function renderSkills(dict) {
    const groups = dict.skills.groups;
    let firstItem = null;

    els.skillsGrid.innerHTML = groups
      .map((group) => {
        const pills = group.items
          .map((item, idx) => {
            const id = `${group.id}-${idx}`;
            if (!firstItem) firstItem = { id, item };
            const isSelected = state.selectedSkillId ? state.selectedSkillId === id : id === firstItem.id;
            if (isSelected) updateSkillInspector(item);
            return `<button type="button" class="skill-pill interactive-press ${isSelected ? "is-selected" : ""}" data-skill-id="${id}" data-group="${group.id}" data-index="${idx}">${item.name}</button>`;
          })
          .join("");

        return `
        <div class="skill-group spotlight-card">
          <h3 class="skill-group__title">${group.title}</h3>
          <div class="skill-pills">${pills}</div>
        </div>`;
      })
      .join("");

    els.skillsGrid.querySelectorAll(".skill-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gId = btn.dataset.group;
        const idx = Number(btn.dataset.index);
        const group = dict.skills.groups.find((g) => g.id === gId);
        if (!group) return;
        state.selectedSkillId = btn.dataset.skillId;
        els.skillsGrid.querySelectorAll(".skill-pill").forEach((p) => p.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        updateSkillInspector(group.items[idx]);
      });
    });
  }

  function renderProjects(dict) {
    const lang = state.lang;

    // Filter tabs
    els.projectFilters.innerHTML = dict.projects.filters
      .map(
        (f) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeFilter === f.id}"
        class="filter-btn interactive-press ${state.activeFilter === f.id ? "is-active" : ""}"
        data-filter="${f.id}"
      >${f.label}</button>`
      )
      .join("");

    els.projectFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter;
        els.projectFilters.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b.dataset.filter === state.activeFilter;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        applyProjectFilter();
      });
    });

    // Project cards
    els.projectsGrid.innerHTML = DATA.projects
      .map((proj) => {
        const content = proj[lang];
        const visibleTags = proj.stack.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("");
        return `
        <article
          class="project-card spotlight-card interactive-press"
          tabindex="0"
          role="button"
          data-project-id="${proj.id}"
          data-categories="${proj.categories.join(",")}"
        >
          <div class="project-thumb">
            ${proj.coverImage ? `<img class="project-cover" src="${proj.coverImage}" alt="${content.title}" loading="lazy" />` : projectIllustration(proj.themeType, proj.accent)}
            <span class="project-year mono">${proj.year}</span>
          </div>
          <div class="project-body">
            <span class="project-cat">${content.categoryLabel}</span>
            <h3 class="project-title">${content.title}</h3>
            <p class="project-desc">${content.shortDesc}</p>
            <div class="project-footer">
              <div class="project-tags">${visibleTags}</div>
              ${
                proj.repoUrl
                  ? `<a class="project-live" href="${proj.repoUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${lang === "ar" ? "افتح المشروع" : "Open live"}<span aria-hidden="true">${lang === "ar" ? "↖" : "↗"}</span></a>`
                  : `<span class="project-more"><span>${dict.projects.viewDetails}</span><span aria-hidden="true">${lang === "ar" ? "←" : "→"}</span></span>`
              }
            </div>
          </div>
        </article>`;
      })
      .join("");

    els.projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    applyProjectFilter(false);
    bindSpotlightCards();
  }

  function applyProjectFilter(animate = true) {
    const cards = els.projectsGrid.querySelectorAll(".project-card");
    cards.forEach((card, idx) => {
      const cats = card.dataset.categories.split(",");
      const match = state.activeFilter === "all" || cats.includes(state.activeFilter);
      card.classList.toggle("is-hidden", !match);
      card.classList.remove("is-filtering-in");
      if (match && animate) {
        void card.offsetWidth; // trigger reflow for replay
        card.style.animationDelay = `${idx * 45}ms`;
        card.classList.add("is-filtering-in");
      }
    });
  }

  function renderExperience(dict) {
    els.timelineItems.innerHTML = dict.experience.items
      .map(
        (item) => `
      <div class="timeline-item spotlight-card">
        <span class="timeline-item__period mono">${item.period}</span>
        <h3 class="timeline-item__role">${item.role}</h3>
        <p class="timeline-item__place">${item.place}</p>
        <p class="timeline-item__summary">${item.summary}</p>
      </div>`
      )
      .join("");
  }

  function renderSocials() {
    els.socialLinks.innerHTML = DATA.profile.socials
      .map(
        (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-link interactive-press">
        ${socialSvg(s.icon)}
        <span>${s.name}</span>
      </a>`
      )
      .join("");
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("portfolio_lang", lang);

    els.html.lang = lang;
    els.html.dir = lang === "ar" ? "rtl" : "ltr";
    els.langLabel.textContent = lang === "ar" ? "EN" : "AR";

    const dict = DATA.i18n[lang];
    renderStaticI18n(dict);
    renderProfileAndHero(dict);
    renderAbout(dict);
    renderSkills(dict);
    renderProjects(dict);
    renderExperience(dict);
    renderSocials();
    bindSpotlightCards();

    if (state.activeModalId) {
      populateModal(state.activeModalId);
    }
  }

  /* ------------------------------------------------------------------------
     Project Modal
     ------------------------------------------------------------------------ */
  function populateModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return;
    const content = proj[state.lang];

    els.modalMeta.textContent = `${content.categoryLabel} • ${proj.year}`;
    els.modalTitle.textContent = content.title;
    els.modalPreview.innerHTML = proj.coverImage
      ? `<img class="project-cover" src="${proj.coverImage}" alt="" />`
      : projectIllustration(proj.themeType, proj.accent);
    els.modalDesc.textContent = content.longDesc;
    els.modalFeatures.innerHTML = content.features.map((f) => `<li>${f}</li>`).join("");
    els.modalStack.innerHTML = proj.stack.map((t) => `<span class="tag">${t}</span>`).join("");
    els.modalPlatform.textContent = proj.platform || "";
    if (proj.repoUrl) {
      els.modalRepoLink.href = proj.repoUrl;
      els.modalRepoLink.hidden = false;
    } else {
      els.modalRepoLink.hidden = true;
    }
  }

  function openProjectModal(projectId) {
    state.activeModalId = projectId;
    populateModal(projectId);
    els.modal.classList.add("is-open");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.modalCloseBtn.focus();
  }

  function closeProjectModal() {
    state.activeModalId = null;
    els.modal.classList.remove("is-open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     Mouse & Click Micro-Interactions
     ------------------------------------------------------------------------ */
  function bindSpotlightCards() {
    if (isTouchPointer || prefersReducedMotion) return;
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initCursorAmbientAndTilt() {
    if (isTouchPointer || prefersReducedMotion) return;

    // Ambient page spotlight
    window.addEventListener(
      "pointermove",
      (e) => {
        document.body.style.setProperty("--cursor-x", `${e.clientX}px`);
        document.body.style.setProperty("--cursor-y", `${e.clientY}px`);
      },
      { passive: true }
    );

    // Subtle 3D tilt on Hero profile card
    const tiltCard = document.getElementById("hero-tilt-card");
    if (tiltCard) {
      tiltCard.addEventListener("pointermove", (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `perspective(1000px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
      });
      tiltCard.addEventListener("pointerleave", () => {
        tiltCard.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      });
    }

    // Subtle magnetic pull on primary buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function initClickRipples() {
    if (prefersReducedMotion) return;
    document.addEventListener("pointerdown", (e) => {
      const host = e.target.closest(".ripple-host");
      if (!host) return;

      const rect = host.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement("span");
      wave.className = "ripple-wave";
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;

      host.appendChild(wave);
      wave.addEventListener("animationend", () => wave.remove(), { once: true });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Observers (Reveal, Header, Progress, Active Section, Timeline)
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const reveals = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = Number(entry.target.dataset.delay || 0);
              setTimeout(() => {
                entry.target.classList.add("is-visible");
              }, delay);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }

    // Active nav link observer
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((s) => navObserver.observe(s));
    }

    // Scroll progress & timeline fill
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      els.scrollBar.style.width = `${pct}%`;
      els.header.classList.toggle("is-scrolled", scrollTop > 16);

      if (els.timelineWrap && els.timelineProgress) {
        const rect = els.timelineWrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / Math.max(1, rect.height)));
        els.timelineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.langToggle.addEventListener("click", () => {
      applyLanguage(state.lang === "ar" ? "en" : "ar");
    });

    // Mobile drawer
    els.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = els.mobileDrawer.classList.toggle("is-open");
      els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      els.mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    els.mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileDrawer.classList.remove("is-open");
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        els.mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });

    // Modal closing
    els.modalCloseBtn.addEventListener("click", closeProjectModal);
    els.modalFooterClose.addEventListener("click", closeProjectModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeProjectModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeModalId) {
        closeProjectModal();
      }
    });

    // Copy email
    els.copyEmailBtn.addEventListener("click", async () => {
      const email = DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      showToast(DATA.i18n[state.lang].contact.copied);
    });

    // Contact form interaction
    els.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = [els.inputName, els.inputEmail, els.inputMessage];
      let valid = true;

      fields.forEach((input) => {
        const wrap = input.closest(".field");
        const isEmail = input.type === "email";
        const ok =
          input.value.trim().length > 0 &&
          (!isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
        wrap.classList.toggle("has-error", !ok);
        if (!ok) valid = false;
      });

      if (!valid) return;

      const formDict = DATA.i18n[state.lang].contact.form;
      els.submitBtn.disabled = true;
      els.submitBtnText.textContent = formDict.sending;

      const name = els.inputName.value.trim();
      const email = els.inputEmail.value.trim();
      const message = els.inputMessage.value.trim();
      const subject = encodeURIComponent("Portfolio — " + name);
      const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
      window.location.href =
        "mailto:" + DATA.profile.email + "?subject=" + subject + "&body=" + body;

      setTimeout(() => {
        els.formFields.hidden = true;
        els.formSuccess.hidden = false;
        els.submitBtn.disabled = false;
        els.submitBtnText.textContent = formDict.submit;
      }, 650);
    });

    els.resetFormBtn.addEventListener("click", () => {
      els.contactForm.reset();
      els.formSuccess.hidden = true;
      els.formFields.hidden = false;
    });
  }

  function init() {
    applyTheme(state.theme);
    applyLanguage(state.lang);
    bindEvents();
    initCursorAmbientAndTilt();
    initClickRipples();
    initScrollEffects();
  }

  init();
})();
