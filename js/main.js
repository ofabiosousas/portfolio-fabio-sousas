/**
 * =========================================================================
 * FÁBIO SOUSA — PÁGINA DE VENDAS, UTM/RASTREAMENTO, FILTROS & MODAL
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
  const portfolioMoreWrap = document.getElementById("portfolioMoreWrap");
  const portfolioMoreBtn = document.getElementById("portfolioMoreBtn");
  const creditPreviewBtn = document.getElementById("creditPreviewBtn");
  const creditPreviewImg = document.getElementById("creditPreviewImg");
  const creditPreviewCredit = document.getElementById("creditPreviewCredit");
  const creditPreviewTitle = document.getElementById("creditPreviewTitle");
  const mobileStickyCta = document.getElementById("mobileStickyCta");
  const heroActions = document.getElementById("heroActions");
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
  const modalDeliverablesBlock = document.getElementById("modalDeliverablesBlock");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalSpecsBlock = document.getElementById("modalSpecsBlock");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalExternalLink = document.getElementById("modalExternalLink");
  const modalExternalLabel = document.getElementById("modalExternalLabel");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");
  const modalCounter = document.getElementById("modalCounter");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  const modalClose = document.getElementById("modalClose");

  // Em "Todos", exibe inicialmente os 5 trabalhos de Marcas pessoais e Empresas locais (não Sites/IA)
  const INITIAL_ALL_LIMIT = 5;
  let activeFilter = "all";
  let showAllProjects = false;
  let filteredProjects = [...projects];
  let previewProjectIndex = 0;
  let currentModalIndex = 0;
  let lastFocusedElement = null;
  let pushedModalHistory = false;

  /* -----------------------------------------------------------------------
     1. Leitura de UTMs & Rastreamento de Cliques
  ----------------------------------------------------------------------- */
  function readUtmParams() {
    const params = new URLSearchParams(window.location.search || "");
    const clean = (key) => (params.get(key) || "").trim();
    return {
      source: clean("utm_source"),
      medium: clean("utm_medium"),
      campaign: clean("utm_campaign"),
    };
  }

  const utm = readUtmParams();

  function appendOriginToMessage(baseMessage) {
    const msg = String(baseMessage || "").trim();
    if (!utm.source) return msg;
    if (/Vim pelo/i.test(msg) || /\(Origem:/i.test(msg)) return msg;

    if (utm.source.toLowerCase() === "instagram") {
      return `${msg} (Vim pelo Instagram)`;
    }
    return `${msg} (Origem: ${utm.source})`;
  }

  function buildWhatsAppUrl(customMessage) {
    const phone = (config.whatsappNumber || "5562992172744").replace(/\D/g, "");
    const base = customMessage || config.whatsappDefaultMessage || "";
    const finalMessage = appendOriginToMessage(base);
    return `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;
  }

  /**
   * Despacha eventos de clique para ferramentas de analytics já presentes na página.
   * TODO: Nenhuma ferramenta de analytics está instalada neste projeto estático.
   * Para ativar em produção, conecte no <head> do index.html:
   *  - GA4 (gtag.js) ou Google Tag Manager (dataLayer); e/ou
   *  - Vercel Web Analytics (/_vercel/insights/script.js — expõe window.va;
   *    em projetos com bundler usando `@vercel/analytics`, chamar `track(eventName, payload)`).
   */
  function dispatchAnalyticsEvent(eventName, payload) {
    // Google Analytics 4 (gtag)
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }

    // Google Tag Manager (dataLayer)
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...payload,
      });
    }

    // Vercel Analytics (script estático window.va ou track exposto em window.vercelAnalyticsTrack)
    if (typeof window.va === "function") {
      window.va("event", {
        name: eventName,
        data: payload,
      });
    } else if (typeof window.vercelAnalyticsTrack === "function") {
      window.vercelAnalyticsTrack(eventName, payload);
    }
  }

  function trackWhatsAppClick(ctaPosition, pacote) {
    const payload = {
      posicao_botao: ctaPosition || "desconhecido",
      origem: utm.source || "direto",
    };

    if (pacote) payload.pacote = pacote;
    if (utm.medium) payload.utm_medium = utm.medium;
    if (utm.campaign) payload.utm_campaign = utm.campaign;

    dispatchAnalyticsEvent("clique_whatsapp", payload);
  }

  function trackInstagramClick(ctaPosition) {
    const payload = {
      posicao_botao: ctaPosition || "instagram",
      origem: utm.source || "direto",
    };

    if (utm.medium) payload.utm_medium = utm.medium;
    if (utm.campaign) payload.utm_campaign = utm.campaign;

    dispatchAnalyticsEvent("clique_instagram", payload);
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
     2. Inicialização dos CTAs de WhatsApp, Oferta Editável e Contatos
  ----------------------------------------------------------------------- */
  function initOfferAndContactLinks() {
    const messages = config.whatsappMessages || {};

    document.querySelectorAll(".js-wa-cta").forEach((link) => {
      const initialCta = link.getAttribute("data-cta") || "";
      const initialPacote = link.getAttribute("data-pacote") || "";

      // O botão dentro do modal ("projeto") é atualizado dinamicamente por projeto
      if (initialCta !== "projeto") {
        const msg = messages[initialPacote] || config.whatsappDefaultMessage;
        link.setAttribute("href", buildWhatsAppUrl(msg));
      }

      // Lê data-cta e data-pacote no momento do clique (suporta atualização dinâmica do modal)
      link.addEventListener("click", () => {
        const currentCta = link.getAttribute("data-cta") || "";
        const currentPacote = link.getAttribute("data-pacote") || "";
        trackWhatsAppClick(currentCta, currentPacote);
      });
    });

    // Sincroniza preços editáveis a partir de SITE_CONFIG.oferta
    const oferta = config.oferta || {};
    if (oferta.precoDiaConteudo) {
      document.querySelectorAll(".js-price-dia").forEach((el) => {
        el.textContent = oferta.precoDiaConteudo;
      });
    }
    if (oferta.precoMensal) {
      document.querySelectorAll(".js-price-mensal").forEach((el) => {
        el.textContent = oferta.precoMensal;
      });
    }
    if (oferta.precoLandingPage) {
      document.querySelectorAll(".js-price-lp").forEach((el) => {
        el.textContent = oferta.precoLandingPage;
      });
    }

    document.querySelectorAll(".js-instagram-link").forEach((link) => {
      if (config.instagramUrl) {
        link.setAttribute("href", config.instagramUrl);
      }
      link.addEventListener("click", () => {
        const ctaPosition = link.getAttribute("data-cta") || "instagram";
        trackInstagramClick(ctaPosition);
      });
    });

    if (config.instagramHandle) {
      document.querySelectorAll(".js-instagram-handle").forEach((el) => {
        el.textContent = config.instagramHandle;
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* -----------------------------------------------------------------------
     3. Navbar Scroll State & Active Section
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

    const sections = ["como-funciona", "pacotes", "projetos", "duvidas"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle(
                  "is-active",
                  link.getAttribute("href") === `#${id}`
                );
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // Exibe a barra fixa mobile somente após o visitante passar pelo CTA do Hero
    if (mobileStickyCta) {
      if ("IntersectionObserver" in window && heroActions) {
        const heroObserver = new IntersectionObserver(
          (entries) => {
            const heroVisible = entries[0]?.isIntersecting ?? true;
            mobileStickyCta.classList.toggle("is-visible", !heroVisible);
          },
          { threshold: 0.1 }
        );
        heroObserver.observe(heroActions);
      } else {
        mobileStickyCta.classList.add("is-visible");
      }
    }
  }

  /* -----------------------------------------------------------------------
     4. Portfólio — Contadores & Filtros por Segmento do Comprador
  ----------------------------------------------------------------------- */
  function updateCategoryCounts() {
    const counts = {
      all: projects.length,
      "marcas-pessoais": projects.filter((p) => p.category === "marcas-pessoais").length,
      "empresas-locais": projects.filter((p) => p.category === "empresas-locais").length,
      "eventos-igrejas": projects.filter((p) => p.category === "eventos-igrejas").length,
      "sites-ia": projects.filter((p) => p.category === "sites-ia").length,
    };

    Object.entries(counts).forEach(([key, value]) => {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (el) el.textContent = String(value);
    });
  }

  function updateCreditPreview(index) {
    const project = filteredProjects[index];
    if (!project) return;
    previewProjectIndex = index;
    if (creditPreviewImg) {
      creditPreviewImg.src = project.thumbnail;
      creditPreviewImg.alt = `${project.title} — ${project.categoryLabel}`;
    }
    if (creditPreviewCredit) {
      creditPreviewCredit.textContent =
        project.creditLabel || `${project.categoryLabel} • ${project.year}`;
    }
    if (creditPreviewTitle) {
      creditPreviewTitle.textContent = project.title;
    }
    if (portfolioGrid) {
      portfolioGrid.querySelectorAll(".credit-row").forEach((row) => {
        row.classList.toggle(
          "is-previewed",
          Number(row.getAttribute("data-project-index")) === index
        );
      });
    }
  }

  function renderPortfolio(filter) {
    if (!portfolioGrid) return;

    activeFilter = filter;
    filteredProjects =
      filter === "all"
        ? [...projects]
        : projects.filter((project) => project.category === filter);

    const shouldCollapseAll =
      filter === "all" &&
      !showAllProjects &&
      filteredProjects.length > INITIAL_ALL_LIMIT;

    const visibleProjects = shouldCollapseAll
      ? filteredProjects.slice(0, INITIAL_ALL_LIMIT)
      : filteredProjects;

    portfolioGrid.innerHTML = visibleProjects
      .map((project, index) => {
        const hasVideo = (project.media || []).some(
          (m) => m.type === "video" || m.type === "embed" || m.type === "teaser"
        );
        const creditText =
          project.creditLabel || `${project.categoryLabel} • ${project.year}`;
        const rowNum = String(index + 1).padStart(2, "0");
        return `
          <article
            class="credit-row${index === 0 ? " is-previewed" : ""}"
            tabindex="0"
            role="button"
            aria-label="Abrir detalhes do trabalho ${escapeHtml(project.title)}"
            data-project-index="${index}"
          >
            <div class="credit-row__mobile-still">
              <img
                src="${escapeHtml(project.thumbnail)}"
                alt="${escapeHtml(project.title)} — ${escapeHtml(project.categoryLabel)}"
                loading="lazy"
                width="640"
                height="400"
              />
            </div>

            <div class="credit-row__main">
              <div class="credit-row__meta">
                <span class="credit-row__num">${rowNum}</span>
                <span class="credit-row__credit">${escapeHtml(creditText)}</span>
                <span class="credit-row__year">${hasVideo ? "REEL · " : ""}${escapeHtml(project.year)}</span>
              </div>
              <h3 class="credit-row__title">${escapeHtml(project.title)}</h3>
              ${project.excerpt ? `<p class="credit-row__excerpt">${escapeHtml(project.excerpt)}</p>` : ""}
            </div>

            <span class="credit-row__arrow" aria-hidden="true">↗</span>
          </article>
        `;
      })
      .join("");

    if (visibleProjects.length) {
      updateCreditPreview(0);
    }

    if (portfolioMoreWrap && portfolioMoreBtn) {
      if (filter === "all" && filteredProjects.length > INITIAL_ALL_LIMIT) {
        const remaining = filteredProjects.length - INITIAL_ALL_LIMIT;
        portfolioMoreWrap.hidden = false;
        portfolioMoreBtn.textContent = showAllProjects
          ? "Mostrar apenas marcas e empresas"
          : `Ver todos os ${filteredProjects.length} trabalhos (+${remaining})`;
      } else {
        portfolioMoreWrap.hidden = true;
      }
    }

    portfolioGrid.querySelectorAll(".credit-row").forEach((row) => {
      const idx = Number(row.getAttribute("data-project-index"));
      const openHandler = () => openProjectModal(idx);
      row.addEventListener("mouseenter", () => updateCreditPreview(idx));
      row.addEventListener("focus", () => updateCreditPreview(idx));
      row.addEventListener("click", openHandler);
      row.addEventListener("keydown", (event) => {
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
     5. Modal Interativo (Prévia 5s, Galeria, Entregáveis e WhatsApp + UTM)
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
              <button type="button" class="modal__thumb ${i === 0 ? "is-active" : ""}" data-media-idx="${i}" aria-label="Visualizar mídia ${i + 1}">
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

    const hasDeliverables =
      Array.isArray(project.deliverables) && project.deliverables.length > 0;
    if (modalDeliverablesBlock) modalDeliverablesBlock.hidden = !hasDeliverables;
    if (modalDeliverables) {
      modalDeliverables.innerHTML = hasDeliverables
        ? project.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
        : "";
    }

    const hasSpecs = Array.isArray(project.specs) && project.specs.length > 0;
    if (modalSpecsBlock) modalSpecsBlock.hidden = !hasSpecs;
    if (modalSpecs) {
      modalSpecs.innerHTML = hasSpecs
        ? project.specs.map((spec) => `<span class="modal__spec">${escapeHtml(spec)}</span>`).join("")
        : "";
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
      const msg = `Olá, Fábio! Vi o projeto "${project.title}" no seu portfólio e gostaria de conversar sobre um trabalho nesse padrão.`;
      modalWhatsappBtn.setAttribute("href", buildWhatsAppUrl(msg));
      modalWhatsappBtn.setAttribute("data-pacote", project.id || "projeto");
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

  function initPortfolioMoreToggle() {
    if (portfolioMoreBtn) {
      portfolioMoreBtn.addEventListener("click", () => {
        showAllProjects = !showAllProjects;
        renderPortfolio("all");
      });
    }
    if (creditPreviewBtn) {
      creditPreviewBtn.addEventListener("click", () => {
        openProjectModal(previewProjectIndex);
      });
    }
  }

  function initSectionReveal() {
    const targets = document.querySelectorAll(".reveal-section");
    if (!targets.length) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    targets.forEach((el) => revealObserver.observe(el));
  }

  initOfferAndContactLinks();
  initNavigation();
  updateCategoryCounts();
  initFilterTabs();
  initPortfolioMoreToggle();
  renderPortfolio("all");
  initModalEvents();
  initSectionReveal();
})();
