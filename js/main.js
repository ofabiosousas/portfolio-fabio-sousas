/**
 * =========================================================================
 * FÁBIO SOUSAS — HUB INTERATIVO, FILTROS DE PORTFÓLIO E MODAL
 * =========================================================================
 */

(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];

  const navbar = document.getElementById("navbar");
  const portfolioGrid = document.getElementById("portfolioGrid");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  // Modal Elements
  const modal = document.getElementById("projectModal");
  const modalMediaStage = document.getElementById("modalMediaStage");
  const modalThumbs = document.getElementById("modalThumbs");
  const modalCategory = document.getElementById("modalCategory");
  const modalYear = document.getElementById("modalYear");
  const modalTitle = document.getElementById("modalTitle");
  const modalClient = document.getElementById("modalClient");
  const modalDescription = document.getElementById("modalDescription");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalExternalLink = document.getElementById("modalExternalLink");
  const modalExternalLabel = document.getElementById("modalExternalLabel");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");
  const modalCounter = document.getElementById("modalCounter");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  const modalClose = document.getElementById("modalClose");

  let activeFilter = "all";
  let filteredProjects = [...projects];
  let currentModalIndex = 0;
  let lastFocusedElement = null;
  let pushedModalHistory = false;

  function buildWhatsAppUrl(customMessage) {
    const phone = (config.whatsappNumber || "5562992172744").replace(/\D/g, "");
    const message = customMessage || config.whatsappDefaultMessage || "";
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* -----------------------------------------------------------------------
     1. Contact Links & Year
  ----------------------------------------------------------------------- */
  function initContactLinks() {
    const waUrl = buildWhatsAppUrl();
    document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
      link.setAttribute("href", waUrl);
    });

    if (config.instagramUrl) {
      document.querySelectorAll(".js-instagram-link").forEach((link) => {
        link.setAttribute("href", config.instagramUrl);
      });
    }

    if (config.instagramHandle) {
      document.querySelectorAll(".js-instagram-handle").forEach((el) => {
        el.textContent = config.instagramHandle;
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* -----------------------------------------------------------------------
     2. Navbar Scroll State & Active Section
  ----------------------------------------------------------------------- */
  function initNavigation() {
    const onScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle("is-scrolled", window.scrollY > 18);
      if (window.scrollY < 180) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = ["especialidades", "bastidores", "projetos", "contato"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* -----------------------------------------------------------------------
     3. Portfolio Counters, Filtering & Compact Visual Grid
  ----------------------------------------------------------------------- */
  function updateCategoryCounts() {
    const counts = {
      all: projects.length,
      audiovisual: projects.filter((p) => p.category === "audiovisual").length,
      fotografia: projects.filter((p) => p.category === "fotografia").length,
      "web-ia": projects.filter((p) => p.category === "web-ia").length,
    };

    Object.entries(counts).forEach(([key, value]) => {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (el) el.textContent = String(value);
    });
  }

  function renderPortfolio(filter) {
    if (!portfolioGrid) return;

    activeFilter = filter;
    filteredProjects =
      filter === "all"
        ? [...projects]
        : projects.filter((project) => project.category === filter);

    portfolioGrid.innerHTML = filteredProjects
      .map((project, index) => {
        const hasVideo = (project.media || []).some(
          (m) => m.type === "video" || m.type === "embed" || m.type === "teaser"
        );
        const fallbackAttr = project.fallbackThumbnail
          ? `onerror="this.onerror=null;this.src='${escapeHtml(project.fallbackThumbnail)}';"`
          : "";
        return `
          <article
            class="project-card"
            tabindex="0"
            role="button"
            aria-label="Abrir projeto ${escapeHtml(project.title)}"
            data-project-index="${index}"
            style="animation-delay: ${index * 45}ms"
          >
            <div class="project-card__media">
              <img
                class="project-card__img"
                src="${escapeHtml(project.thumbnail)}"
                ${fallbackAttr}
                alt="${escapeHtml(project.title)}"
                loading="lazy"
                width="640"
                height="400"
              />
              <div class="project-card__scrim">
                <div class="project-card__top">
                  <span class="badge badge--accent">${hasVideo ? "▶ " : ""}${escapeHtml(project.mediaBadge || project.categoryLabel)}</span>
                  <span class="project-card__open" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <div class="project-card__info">
              <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
              <p class="project-card__sub">${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.year)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    portfolioGrid.querySelectorAll(".project-card").forEach((card) => {
      const openHandler = () => {
        const idx = Number(card.getAttribute("data-project-index"));
        openProjectModal(idx);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openHandler();
        }
      });
    });
  }

  function initFilterTabs() {
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const selectedFilter = tab.getAttribute("data-filter") || "all";
        if (selectedFilter === activeFilter) return;

        filterTabs.forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle("is-active", isActive);
          btn.setAttribute("aria-selected", String(isActive));
        });

        renderPortfolio(selectedFilter);
      });
    });
  }

  /* -----------------------------------------------------------------------
     4. Interactive Project Modal (Images & Videos from ./assets)
  ----------------------------------------------------------------------- */
  function renderMediaItem(item, projectTitle) {
    if (!modalMediaStage) return;

    const captionHtml = item.caption
      ? `<span class="modal__media-caption">${escapeHtml(item.caption)}</span>`
      : "";

    if (item.type === "teaser") {
      const driveHref = item.driveUrl || "#";
      modalMediaStage.innerHTML = `
        <div class="teaser-player">
          <video
            playsinline
            webkit-playsinline
            muted
            autoplay
            preload="auto"
            ${item.poster ? `poster="${escapeHtml(item.poster)}"` : ""}
          >
            <source src="${escapeHtml(item.src)}" type="video/mp4" />
          </video>

          <div class="teaser-hud">
            <span class="teaser-hud__pill" data-teaser-timer>Prévia · 5s</span>
            <button type="button" class="teaser-hud__btn" data-teaser-mute aria-label="Ativar ou silenciar som">
              🔇 Som
            </button>
          </div>

          <div class="teaser-progress" aria-hidden="true">
            <div class="teaser-progress__bar" data-teaser-bar></div>
          </div>

          <div class="teaser-gate" data-teaser-gate>
            <span class="teaser-gate__tag">Prévia de 5 segundos</span>
            <p class="teaser-gate__title">Quer assistir ao vídeo completo em alta qualidade?</p>
            <div class="teaser-gate__actions">
              <a href="${escapeHtml(driveHref)}" target="_blank" rel="noopener noreferrer" class="teaser-gate__primary">
                <span>Assistir no Google Drive</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
              <button type="button" class="teaser-gate__replay" data-teaser-replay>
                ↻ Rever prévia
              </button>
            </div>
          </div>
        </div>
      `;

      const vid = modalMediaStage.querySelector("video");
      const bar = modalMediaStage.querySelector("[data-teaser-bar]");
      const timerEl = modalMediaStage.querySelector("[data-teaser-timer]");
      const gate = modalMediaStage.querySelector("[data-teaser-gate]");
      const muteBtn = modalMediaStage.querySelector("[data-teaser-mute]");
      const replayBtn = modalMediaStage.querySelector("[data-teaser-replay]");
      const PREVIEW_LIMIT = 5;

      if (vid) {
        const showGate = () => {
          vid.pause();
          if (bar) bar.style.width = "100%";
          if (timerEl) timerEl.textContent = "Prévia concluída";
          if (gate) gate.classList.add("is-visible");
        };

        vid.addEventListener("timeupdate", () => {
          const maxDur = Math.min(PREVIEW_LIMIT, vid.duration || PREVIEW_LIMIT);
          const pct = Math.min(100, (vid.currentTime / maxDur) * 100);
          if (bar) bar.style.width = `${pct}%`;
          const remaining = Math.max(0, Math.ceil(maxDur - vid.currentTime));
          if (timerEl && remaining > 0) timerEl.textContent = `Prévia · ${remaining}s`;
          if (vid.currentTime >= PREVIEW_LIMIT) showGate();
        });

        vid.addEventListener("ended", showGate);

        // Tap video directly to open full Drive link if gate isn't open yet
        vid.addEventListener("click", () => {
          if (vid.paused && gate && !gate.classList.contains("is-visible")) {
            vid.play().catch(() => {});
          }
        });

        if (muteBtn) {
          muteBtn.addEventListener("click", () => {
            vid.muted = !vid.muted;
            muteBtn.textContent = vid.muted ? "🔇 Som" : "🔊 Som";
          });
        }

        if (replayBtn) {
          replayBtn.addEventListener("click", () => {
            if (gate) gate.classList.remove("is-visible");
            if (bar) bar.style.width = "0%";
            vid.currentTime = 0;
            vid.play().catch(() => {});
          });
        }

        vid.play().catch(() => {
          // If mobile blocks autoplay, show clean play/Drive gate gracefully
          if (gate) gate.classList.add("is-visible");
        });
      }
      return;
    }

    if (item.type === "embed") {
      modalMediaStage.innerHTML = `
        <iframe
          src="${escapeHtml(item.src)}"
          title="${escapeHtml(projectTitle)}"
          allow="autoplay; fullscreen"
          allowfullscreen
          loading="lazy"
        ></iframe>
      `;
      return;
    }

    if (item.type === "video") {
      modalMediaStage.innerHTML = `
        <video controls playsinline preload="metadata" ${item.poster ? `poster="${escapeHtml(item.poster)}"` : ""}>
          <source src="${escapeHtml(item.src)}" type="video/mp4" />
        </video>
        ${captionHtml}
      `;
      const videoEl = modalMediaStage.querySelector("video");
      if (videoEl && item.poster) {
        videoEl.addEventListener(
          "error",
          () => {
            modalMediaStage.innerHTML = `<img src="${escapeHtml(item.poster)}" alt="${escapeHtml(projectTitle)}" />${captionHtml}`;
          },
          { once: true }
        );
      }
      return;
    }

    modalMediaStage.innerHTML = `
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(projectTitle)}" />
      ${captionHtml}
    `;
  }

  function populateModal(index) {
    if (!filteredProjects.length) return;

    currentModalIndex =
      ((index % filteredProjects.length) + filteredProjects.length) %
      filteredProjects.length;

    const project = filteredProjects[currentModalIndex];
    const mediaList =
      Array.isArray(project.media) && project.media.length
        ? project.media
        : [{ type: "image", src: project.thumbnail, caption: "" }];

    renderMediaItem(mediaList[0], project.title);

    if (modalThumbs) {
      if (mediaList.length > 1) {
        modalThumbs.hidden = false;
        modalThumbs.innerHTML = mediaList
          .map(
            (m, i) => `
              <button type="button" class="modal__thumb ${i === 0 ? "is-active" : ""}" data-media-idx="${i}" aria-label="Mídia ${i + 1}">
                <img src="${escapeHtml(m.poster || m.src)}" alt="" />
              </button>
            `
          )
          .join("");

        modalThumbs.querySelectorAll(".modal__thumb").forEach((thumbBtn) => {
          thumbBtn.addEventListener("click", () => {
            const mediaIdx = Number(thumbBtn.getAttribute("data-media-idx"));
            modalThumbs.querySelectorAll(".modal__thumb").forEach((b) => {
              b.classList.toggle("is-active", b === thumbBtn);
            });
            renderMediaItem(mediaList[mediaIdx], project.title);
          });
        });
      } else {
        modalThumbs.hidden = true;
        modalThumbs.innerHTML = "";
      }
    }

    if (modalCategory) modalCategory.textContent = project.categoryLabel;
    if (modalYear) modalYear.textContent = project.year;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalClient) modalClient.textContent = project.client;
    if (modalDescription) modalDescription.textContent = project.description;

    if (modalDeliverables) {
      modalDeliverables.innerHTML = (project.deliverables || [])
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
    }

    if (modalSpecs) {
      modalSpecs.innerHTML = (project.specs || [])
        .map((spec) => `<span class="modal__spec">${escapeHtml(spec)}</span>`)
        .join("");
    }

    if (modalCounter) {
      modalCounter.textContent = `${String(currentModalIndex + 1).padStart(2, "0")} / ${String(filteredProjects.length).padStart(2, "0")}`;
    }

    if (modalExternalLink) {
      if (project.externalUrl && project.externalUrl.trim() !== "") {
        modalExternalLink.hidden = false;
        modalExternalLink.setAttribute("href", project.externalUrl);
        if (modalExternalLabel) {
          modalExternalLabel.textContent = project.externalLabel || "Ver Projeto";
        }
      } else {
        modalExternalLink.hidden = true;
        modalExternalLink.setAttribute("href", "#");
      }
    }

    if (modalWhatsappBtn) {
      const msg = `Olá Fábio! Vi o projeto "${project.title}" no seu portfólio e gostaria de conversar sobre um trabalho nesse padrão.`;
      modalWhatsappBtn.setAttribute("href", buildWhatsAppUrl(msg));
    }
  }

  function openProjectModal(index) {
    if (!modal) return;
    const wasOpen = modal.classList.contains("is-open");
    if (!wasOpen) {
      lastFocusedElement = document.activeElement;
      if (window.history && typeof window.history.pushState === "function") {
        window.history.pushState({ fabioProjectModal: true }, "");
        pushedModalHistory = true;
      }
    }
    populateModal(index);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    const bodyEl = modal.querySelector(".modal__body");
    if (bodyEl) bodyEl.scrollTop = 0;
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal(fromPopState) {
    if (!modal || !modal.classList.contains("is-open")) return;
    const activeVideo = modalMediaStage ? modalMediaStage.querySelector("video") : null;
    if (activeVideo) activeVideo.pause();
    const activeIframe = modalMediaStage ? modalMediaStage.querySelector("iframe") : null;
    if (activeIframe) modalMediaStage.innerHTML = "";
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (!fromPopState && pushedModalHistory) {
      pushedModalHistory = false;
      window.history.back();
    } else {
      pushedModalHistory = false;
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function initModalEvents() {
    if (!modal) return;
    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", () => closeProjectModal(false));
    });
    if (modalPrev) modalPrev.addEventListener("click", () => populateModal(currentModalIndex - 1));
    if (modalNext) modalNext.addEventListener("click", () => populateModal(currentModalIndex + 1));

    window.addEventListener("popstate", () => {
      if (modal.classList.contains("is-open")) {
        closeProjectModal(true);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeProjectModal(false);
      else if (event.key === "ArrowLeft") populateModal(currentModalIndex - 1);
      else if (event.key === "ArrowRight") populateModal(currentModalIndex + 1);
    });
  }

  initContactLinks();
  initNavigation();
  updateCategoryCounts();
  initFilterTabs();
  renderPortfolio("all");
  initModalEvents();
})();
