const PROFILE = window.PORTFOLIO_PROFILE;
const PROJECTS = window.PORTFOLIO_PROJECTS;

const MOBILE_BREAKPOINT = 768;

const elements = {
  floatingCue: document.getElementById('floatingCue'),
  galleryStage: document.getElementById('galleryStage'),
  gallerySticky: document.getElementById('gallerySticky'),
  galleryTrack: document.getElementById('galleryTrack'),
  progressBar: document.getElementById('progressBar'),
  scrollWhisper: document.getElementById('scrollWhisper'),
  profileSection: document.getElementById('profileSection'),
  landingFooter: document.getElementById('landingFooter'),
  caseOverlay: document.getElementById('caseOverlay'),
};

const state = {
  maxTranslate: 0,
  targetX: 0,
  currentX: 0,
  rafId: null,
  activeProjectId: null,
  savedScrollY: 0,
  isAnimating: false,
};

/* ==========================================================================
   1. Shared Permanent Footer Template (Landing Page + Every Case Study)
   ========================================================================== */

function renderFooterMarkup(isOverlay = false) {
  const socialsHtml = PROFILE.socials
    .map(
      (s) =>
        `<a href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`
    )
    .join('');

  return `
    <div class="site-footer__inner">
      <div class="site-footer__top">
        <div>
          <p class="site-footer__label">Direct Inquiries</p>
          <a class="site-footer__contact-link" href="mailto:${PROFILE.email}?subject=I%20looked%20at%20your%20Portfolio">${PROFILE.email}</a>
          <a class="site-footer__contact-link" href="tel:${PROFILE.phone.replace(/\s+/g, '')}">${PROFILE.phone}</a>
          <p class="site-footer__sub">${PROFILE.availability}</p>
        </div>

        <div>
          <p class="site-footer__label">Studio</p>
          <p class="site-footer__sub" style="margin-top:0; color: rgba(245,244,240,0.85);">
            ${PROFILE.location}
          </p>
          <p class="site-footer__sub">
            Available worldwide for brand identity, packaging, editorial, and art direction.
          </p>
        </div>

        <div>
          <p class="site-footer__label">Elsewhere</p>
          <nav class="site-footer__nav" aria-label="Social links">
            ${socialsHtml}
          </nav>
        </div>

        <div>
          <button type="button" class="site-footer__backtop" data-backtop="${isOverlay ? 'overlay' : 'page'}">
            Top ↑
          </button>
        </div>
      </div>

      <div class="site-footer__meta-bar">
        <span>© ${new Date().getFullYear()} ${PROFILE.firstName} ${PROFILE.lastName}</span>
        <span>${PROFILE.role}</span>
      </div>

      <div class="site-footer__wordmark" aria-hidden="true">
        ${PROFILE.firstName} <em>${PROFILE.lastName}</em>
      </div>
    </div>
  `;
}

/* ==========================================================================
   2. Render Horizontal Gallery Columns + "David Orji" Two-Line Signature
   ========================================================================== */

function renderGallery() {
  const projectColsHtml = PROJECTS.map(
    (project) => `
      <article
        class="project-col"
        tabindex="0"
        role="button"
        aria-label="Open ${project.title} case study — ${project.category}"
        data-project-id="${project.id}"
      >
        <div class="project-col__media">
          <img
            class="project-col__img"
            src="${project.image}"
            alt="${project.title} — ${project.subtitle}"
            loading="eager"
            decoding="async"
          />
          <div class="project-col__scrim"></div>
        </div>

        <div class="project-col__top">
          <span>${project.index} / ${String(PROJECTS.length).padStart(2, '0')}</span>
          <span class="project-col__open-hint">View Case ↗</span>
        </div>

        <div class="project-col__meta">
          <h2 class="project-col__title">${project.title}</h2>
          <p class="project-col__cat">${project.category} · ${project.year}</p>
        </div>
      </article>
    `
  ).join('');

  const signatureHtml = `
    <div class="signature-col" id="signatureCol">
      <div class="signature-col__header">
        <span>${PROFILE.role}</span>
        <span>Selected Works 2024 — 2026</span>
      </div>

      <div class="signature-col__name-wrap">
        <h1 class="signature-col__name">
          <span class="signature-col__line">${PROFILE.firstName}</span>
          <span class="signature-col__line signature-col__line--second">${PROFILE.lastName}</span>
        </h1>
      </div>

      <div class="signature-col__footer">
        <p class="signature-col__tagline">${PROFILE.tagline}</p>
        <button type="button" class="signature-col__continue" data-jump="profile">
          <span>Profile &amp; Contact</span>
          <span>↓</span>
        </button>
      </div>
    </div>
  `;

  elements.galleryTrack.innerHTML = projectColsHtml + signatureHtml;
}

/* ==========================================================================
   3. Render Profile & Personal Details Section (Below the Fold)
   ========================================================================== */

function renderProfile() {
  const capabilitiesHtml = PROFILE.capabilities
    .map(
      (cap) => `
        <div class="capability-card">
          <span class="capability-card__num">${cap.index}</span>
          <h3 class="capability-card__title">${cap.title}</h3>
          <p class="capability-card__desc">${cap.description}</p>
        </div>
      `
    )
    .join('');

  const clientsHtml = PROJECTS.map(
    (project) => `
      <div
        class="client-row"
        role="button"
        tabindex="0"
        data-open-project="${project.id}"
        aria-label="Open ${project.title} case study"
      >
        <span class="client-row__name">${project.title}</span>
        <span class="client-row__sector">${project.category}</span>
        <span class="client-row__year">${project.year} ↗</span>
      </div>
    `
  ).join('');

  elements.profileSection.innerHTML = `
    <div class="profile-inner">
      <div class="profile-intro">
        <p class="section-kicker">Behind the Practice</p>
        <div>
          <div class="profile-head-row">
            <h2 class="profile-lead">${PROFILE.bioLead}</h2>
            <figure class="profile-portrait">
              <div class="profile-portrait__ring">
                <img
                  class="profile-portrait__img"
                  src="${PROFILE.portrait}"
                  alt="${PROFILE.firstName} ${PROFILE.lastName}"
                  loading="lazy"
                />
              </div>
            </figure>
          </div>
          <div class="profile-body-row">
            <div>
              <p class="profile-body">${PROFILE.bioBody}</p>
              <a class="pill-cta" href="mailto:${PROFILE.email}?subject=I%20looked%20at%20your%20Portfolio">
                <span>Let's Connect</span>
                <span>↗</span>
              </a>
            </div>
            <div class="profile-facts">
              <div class="profile-fact">
                <span class="profile-fact__label">Designer</span>
                <span class="profile-fact__value">${PROFILE.firstName} ${PROFILE.lastName}</span>
              </div>
              <div class="profile-fact">
                <span class="profile-fact__label">Discipline</span>
                <span class="profile-fact__value">${PROFILE.role}</span>
              </div>
              <div class="profile-fact">
                <span class="profile-fact__label">Base</span>
                <span class="profile-fact__value">${PROFILE.location}</span>
              </div>
              <div class="profile-fact">
                <span class="profile-fact__label">Availability</span>
                <span class="profile-fact__value">${PROFILE.availability}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="capabilities-block">
        <div class="capabilities-header">
          <p class="section-kicker">Capabilities</p>
          <p class="section-kicker">01 — 04</p>
        </div>
        <div class="capabilities-grid">
          ${capabilitiesHtml}
        </div>
      </div>

      <div class="clients-block">
        <p class="section-kicker">Selected Index</p>
        <div class="clients-list">
          ${clientsHtml}
        </div>
      </div>
    </div>
  `;

  elements.landingFooter.innerHTML = renderFooterMarkup(false);
}

/* ==========================================================================
   4. Sticky Horizontal Scroll Physics (Native Vertical Scroll -> Smooth X)
   ========================================================================== */

function isDesktop() {
  return window.innerWidth >= MOBILE_BREAKPOINT;
}

function measureGallery() {
  if (!isDesktop()) {
    state.maxTranslate = 0;
    elements.galleryStage.style.height = 'auto';
    elements.galleryTrack.style.transform = 'none';
    return;
  }

  const trackWidth = elements.galleryTrack.scrollWidth;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  state.maxTranslate = Math.max(0, trackWidth - viewportWidth);
  elements.galleryStage.style.height = `${viewportHeight + state.maxTranslate}px`;
  updateScrollTarget();
}

function updateScrollTarget() {
  if (!isDesktop() || state.activeProjectId) return;

  const stageTop = elements.galleryStage.offsetTop;
  const scrolled = window.scrollY - stageTop;
  state.targetX = Math.min(Math.max(scrolled, 0), state.maxTranslate);

  if (scrolled > 40) {
    elements.scrollWhisper.classList.add('is-faded');
  } else {
    elements.scrollWhisper.classList.remove('is-faded');
  }
}

function animateGallery() {
  if (isDesktop() && !state.activeProjectId) {
    const diff = state.targetX - state.currentX;
    if (Math.abs(diff) > 0.08) {
      state.currentX += diff * 0.12;
    } else {
      state.currentX = state.targetX;
    }

    elements.galleryTrack.style.transform = `translate3d(${-state.currentX}px, 0, 0)`;

    const progress = state.maxTranslate > 0 ? state.currentX / state.maxTranslate : 0;
    elements.progressBar.style.transform = `scaleX(${progress})`;

    // Subtle parallax inside visible project columns
    const cols = elements.galleryTrack.querySelectorAll('.project-col');
    const vw = window.innerWidth;
    cols.forEach((col) => {
      const rect = col.getBoundingClientRect();
      if (rect.right > -100 && rect.left < vw + 100) {
        const centerProgress = (rect.left + rect.width / 2 - vw / 2) / vw;
        const img = col.querySelector('.project-col__img');
        if (img) {
          img.style.objectPosition = `${50 + centerProgress * 14}% center`;
        }
      }
    });
  }

  state.rafId = requestAnimationFrame(animateGallery);
}

/* ==========================================================================
   5. Full-Page Expanding Case Study (True FLIP Shared-Element Morph)
   ========================================================================== */

function buildCaseStudyMarkup(project) {
  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const paletteHtml = project.palette
    .map(
      (swatch) => `
        <button type="button" class="swatch" data-copy-hex="${swatch.hex}" title="Copy ${swatch.hex}">
          <span class="swatch__chip" style="background: ${swatch.hex};"></span>
          <span class="swatch__name">${swatch.name}</span>
          <span class="swatch__hex">${swatch.hex}</span>
        </button>
      `
    )
    .join('');

  const deliverablesHtml = project.deliverables
    .map((item) => `<span class="deliverable-tag">${item}</span>`)
    .join('');

  const displayFontFamily =
    project.typography.display === 'Cormorant Garamond'
      ? 'var(--font-serif)'
      : 'var(--font-sans)';

  const note1 = project.galleryNotes[0] || {};
  const note2 = project.galleryNotes[1] || {};
  const note3 = project.galleryNotes[2] || {};

  const renderFigure = (note, fallbackAlt, extraFrameClass = '') => {
    const src = note.image || project.image;
    const isContain = note.fit === 'contain';
    const frameClasses = [
      'case-figure__frame',
      extraFrameClass,
      isContain ? 'case-figure__frame--contain' : '',
    ]
      .filter(Boolean)
      .join(' ');
    const frameStyle = note.bg ? ` style="background: ${note.bg};"` : '';
    const imgStyles = [];
    if (note.crop && !isContain) imgStyles.push(`object-position: ${note.crop}`);
    if (note.scale && !isContain) imgStyles.push(`transform: scale(${note.scale})`);
    const imgStyleAttr = imgStyles.length ? ` style="${imgStyles.join('; ')};"` : '';

    return `
      <figure class="case-figure">
        <div class="${frameClasses}"${frameStyle}>
          <img
            class="case-figure__img"
            src="${src}"
            alt="${fallbackAlt}"${imgStyleAttr}
          />
        </div>
        <figcaption class="case-figure__caption">${note.caption || ''}</figcaption>
      </figure>
    `;
  };

  return `
    <div class="case-topbar">
      <button type="button" class="case-pill" id="caseCloseBtn">
        <span>←</span>
        <span>All Works</span>
      </button>
      <button type="button" class="case-pill" data-switch-project="${nextProject.id}">
        <span>Next: ${nextProject.title}</span>
        <span>→</span>
      </button>
    </div>

    <header class="case-hero">
      <img class="case-hero__img" src="${project.image}" alt="${project.title} hero" />
      <div class="case-hero__scrim"></div>
      <div class="case-hero__content">
        <div>
          <p class="case-hero__kicker">${project.index} / ${String(PROJECTS.length).padStart(2, '0')} — ${project.category}</p>
          <h1 class="case-hero__title">${project.title}</h1>
          <p class="case-hero__subtitle">${project.subtitle}</p>
        </div>
        <span class="case-hero__scroll">Scroll for case study ↓</span>
      </div>
    </header>

    <div class="case-body">
      <div class="case-container">
        <section class="case-overview">
          <div class="case-meta-list">
            <div class="case-meta-item">
              <p class="case-meta-item__label">Client</p>
              <p class="case-meta-item__value">${project.client}</p>
            </div>
            <div class="case-meta-item">
              <p class="case-meta-item__label">Year</p>
              <p class="case-meta-item__value">${project.year}</p>
            </div>
            <div class="case-meta-item">
              <p class="case-meta-item__label">Scope</p>
              <p class="case-meta-item__value">${project.category}</p>
            </div>
            <div class="case-meta-item">
              <p class="case-meta-item__label">Role</p>
              <p class="case-meta-item__value">${project.role}</p>
            </div>
          </div>

          <div>
            <p class="case-summary">${project.summary}</p>
            <div class="case-narrative-grid">
              <div>
                <h2 class="case-narrative__heading">The Brief</h2>
                <p class="case-narrative__text">${project.challenge}</p>
              </div>
              <div>
                <h2 class="case-narrative__heading">The Direction</h2>
                <p class="case-narrative__text">${project.approach}</p>
              </div>
            </div>
          </div>
        </section>

        <section class="case-system">
          <div>
            <p class="section-kicker">Color Architecture</p>
            <div class="palette-grid">${paletteHtml}</div>
          </div>

          <div>
            <p class="section-kicker">Typography &amp; Deliverables</p>
            <div class="type-specimen-box">
              <p class="type-specimen__display" style="font-family: ${displayFontFamily};">
                ${project.typography.specimen}
              </p>
              <div class="type-specimen__meta">
                <span>Display: ${project.typography.display}</span>
                <span>Body: ${project.typography.body}</span>
              </div>
            </div>
            <div class="deliverables-list">${deliverablesHtml}</div>
          </div>
        </section>

        <section class="case-gallery">
          <div class="case-diptych">
            ${renderFigure(note1, `${project.title} detail 1`)}
            ${renderFigure(note2, `${project.title} detail 2`)}
          </div>

          ${
            project.quote
              ? `<blockquote class="case-quote">
            <p class="case-quote__text">“${project.quote}”</p>
          </blockquote>`
              : ''
          }

          ${renderFigure(
            {
              ...note3,
              caption:
                note3.caption ||
                `03 — Full-bleed campaign application for ${project.client}.`,
            },
            `${project.title} wide presentation`,
            'case-figure__frame--wide'
          )}
        </section>
      </div>

      <button type="button" class="case-next" data-switch-project="${nextProject.id}">
        <div>
          <p class="case-next__label">Next Case Study — ${nextProject.index}</p>
          <p class="case-next__title">${nextProject.title}</p>
        </div>
        <span class="case-next__arrow">Explore →</span>
      </button>

      <footer class="site-footer">
        ${renderFooterMarkup(true)}
      </footer>
    </div>
  `;
}

function openProject(projectId, sourceEl = null, updateHash = true) {
  if (state.isAnimating) return;
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  state.isAnimating = true;
  state.activeProjectId = projectId;
  state.savedScrollY = window.scrollY;

  if (updateHash && window.location.hash !== `#project/${projectId}`) {
    try {
      history.pushState({ projectId }, '', `#project/${projectId}`);
    } catch (_) {
      window.location.hash = `project/${projectId}`;
    }
  }

  elements.floatingCue.classList.add('is-hidden');
  elements.caseOverlay.innerHTML = buildCaseStudyMarkup(project);
  elements.caseOverlay.scrollTop = 0;

  if (sourceEl) {
    const rect = sourceEl.getBoundingClientRect();
    const clone = document.createElement('div');
    clone.className = 'flip-clone';
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.innerHTML = `<img src="${project.image}" alt="" />`;
    document.body.appendChild(clone);

    // Force layout before animating to full screen
    clone.getBoundingClientRect();

    const animation = clone.animate(
      [
        {
          left: `${rect.left}px`,
          top: `${rect.top}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
        },
        {
          left: '0px',
          top: '0px',
          width: `${window.innerWidth}px`,
          height: `${window.innerHeight}px`,
        },
      ],
      {
        duration: 680,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'forwards',
      }
    );

    animation.onfinish = () => {
      document.body.classList.add('case-open');
      elements.caseOverlay.classList.add('is-active');
      elements.caseOverlay.setAttribute('aria-hidden', 'false');

      requestAnimationFrame(() => {
        elements.caseOverlay.classList.add('is-revealed');
        clone.remove();
        state.isAnimating = false;
      });
    };
  } else {
    document.body.classList.add('case-open');
    elements.caseOverlay.classList.add('is-active');
    elements.caseOverlay.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      elements.caseOverlay.classList.add('is-revealed');
      state.isAnimating = false;
    });
  }
}

function closeProject(updateHash = true) {
  if (!state.activeProjectId || state.isAnimating) return;
  state.isAnimating = true;

  elements.caseOverlay.classList.remove('is-revealed');

  const fadeOut = elements.caseOverlay.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 320,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  });

  fadeOut.onfinish = () => {
    elements.caseOverlay.classList.remove('is-active');
    elements.caseOverlay.setAttribute('aria-hidden', 'true');
    elements.caseOverlay.innerHTML = '';
    document.body.classList.remove('case-open');
    elements.floatingCue.classList.remove('is-hidden');

    state.activeProjectId = null;
    state.isAnimating = false;

    window.scrollTo({ top: state.savedScrollY, behavior: 'instant' });
    updateScrollTarget();

    if (updateHash && window.location.hash.startsWith('#project/')) {
      try {
        history.pushState({}, '', window.location.pathname + window.location.search);
      } catch (_) {
        window.location.hash = '';
      }
    }
  };
}

function switchProject(nextProjectId) {
  const project = PROJECTS.find((p) => p.id === nextProjectId);
  if (!project || state.isAnimating) return;

  state.activeProjectId = nextProjectId;
  try {
    history.replaceState({ projectId: nextProjectId }, '', `#project/${nextProjectId}`);
  } catch (_) {
    window.location.hash = `project/${nextProjectId}`;
  }

  elements.caseOverlay.classList.remove('is-revealed');
  setTimeout(() => {
    elements.caseOverlay.innerHTML = buildCaseStudyMarkup(project);
    elements.caseOverlay.scrollTop = 0;
    requestAnimationFrame(() => {
      elements.caseOverlay.classList.add('is-revealed');
    });
  }, 180);
}

/* ==========================================================================
   6. Navigation Helpers & Event Wiring
   ========================================================================== */

function jumpToSection(target) {
  if (state.activeProjectId) {
    closeProject(true);
  }

  if (target === 'works') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (target === 'profile') {
    elements.profileSection.scrollIntoView({ behavior: 'smooth' });
  } else if (target === 'contact') {
    elements.landingFooter.scrollIntoView({ behavior: 'smooth' });
  }
}

function bindEvents() {
  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', measureGallery);

  // Column click & keyboard activation
  elements.galleryTrack.addEventListener('click', (e) => {
    const col = e.target.closest('.project-col');
    if (col) {
      openProject(col.dataset.projectId, col);
      return;
    }

    const jumpBtn = e.target.closest('[data-jump]');
    if (jumpBtn) {
      jumpToSection(jumpBtn.dataset.jump);
    }
  });

  elements.galleryTrack.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const col = e.target.closest('.project-col');
      if (col) {
        e.preventDefault();
        openProject(col.dataset.projectId, col);
      }
    }
  });

  // Floating pill navigation
  elements.floatingCue.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump]');
    if (btn) jumpToSection(btn.dataset.jump);
  });

  // Profile Selected Index click -> open case study
  elements.profileSection.addEventListener('click', (e) => {
    const row = e.target.closest('[data-open-project]');
    if (row) openProject(row.dataset.openProject, null);
  });

  elements.profileSection.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const row = e.target.closest('[data-open-project]');
      if (row) {
        e.preventDefault();
        openProject(row.dataset.openProject, null);
      }
    }
  });

  // Landing footer back-to-top
  elements.landingFooter.addEventListener('click', (e) => {
    if (e.target.closest('[data-backtop="page"]')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Case study overlay interactions
  elements.caseOverlay.addEventListener('click', (e) => {
    if (e.target.closest('#caseCloseBtn')) {
      closeProject(true);
      return;
    }

    const switchBtn = e.target.closest('[data-switch-project]');
    if (switchBtn) {
      switchProject(switchBtn.dataset.switchProject);
      return;
    }

    if (e.target.closest('[data-backtop="overlay"]')) {
      elements.caseOverlay.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const swatchBtn = e.target.closest('[data-copy-hex]');
    if (swatchBtn) {
      const hex = swatchBtn.dataset.copyHex;
      const hexLabel = swatchBtn.querySelector('.swatch__hex');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      if (hexLabel) {
        hexLabel.textContent = 'COPIED';
        setTimeout(() => {
          hexLabel.textContent = hex;
        }, 1100);
      }
    }
  });

  // Keyboard Escape closes active case study
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeProjectId) {
      closeProject(true);
    }
  });

  // Browser back/forward hash support
  window.addEventListener('popstate', () => {
    const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
    if (match) {
      if (state.activeProjectId !== match[1]) {
        openProject(match[1], null, false);
      }
    } else if (state.activeProjectId) {
      closeProject(false);
    }
  });
}

/* ==========================================================================
   7. Init
   ========================================================================== */

function init() {
  renderGallery();
  renderProfile();
  bindEvents();
  measureGallery();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureGallery);
  }

  animateGallery();

  // Support direct deep-linking to #project/<id>
  const initialMatch = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
  if (initialMatch) {
    openProject(initialMatch[1], null, false);
  }
}

init();
