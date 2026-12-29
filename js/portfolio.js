/**
 * =========================================================================
 * FÁBIO SOUSA — PORTFÓLIO (VERSÃO PARA ENTREVISTA & PDF)
 * Consome window.SITE_CONFIG e window.PORTFOLIO_PROJECTS de js/projects.js
 * sem mensagens de venda, preços ou sufixos de UTM.
 * =========================================================================
 */

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];

  const isPrint = new URLSearchParams(window.location.search || "").has("print");
  if (isPrint) {
    document.documentElement.classList.add("is-print");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function dispatchPortfolioEvent(ctaPosition) {
    const payload = {
      posicao_botao: ctaPosition || "portfolio",
    };

    if (typeof window.gtag === "function") {
      window.gtag("event", "clique_portfolio", payload);
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "clique_portfolio",
        ...payload,
      });
    }

    if (typeof window.va === "function") {
      window.va("event", {
        name: "clique_portfolio",
        data: payload,
      });
    }
  }

  function initContactsAndYear() {
    const phone = String(cfg.whatsappNumber || "5562992172744").replace(/\D/g, "");
    const neutralMessage =
      "Olá, Fábio! Vi seu portfólio e gostaria de conversar com você.";
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(neutralMessage)}`;

    document.querySelectorAll(".js-pf-wa").forEach((link) => {
      link.setAttribute("href", waUrl);
    });

    document.querySelectorAll("[data-cta]").forEach((el) => {
      el.addEventListener("click", () => {
        dispatchPortfolioEvent(el.getAttribute("data-cta") || "portfolio");
      });
    });

    const yearEl = document.getElementById("pfYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function getProjectArea(project) {
    if (project.category === "sites-ia") return "web";
    const hasTeaser = (project.media || []).some((m) => m.type === "teaser");
    return hasTeaser ? "audiovisual" : "fotografia";
  }

  function renderWorkCard(project, area, globalIndex) {
    const loadingAttr = isPrint || globalIndex < 3 ? "eager" : "lazy";
    const mediaClass =
      area === "web" ? "pf-work__media pf-work__media--screen" : "pf-work__media";
    const altText = `${project.title} — ${project.client || project.categoryLabel || ""}`.trim();
    const creditText =
      project.creditLabel || `${project.categoryLabel || ""} • ${project.year || ""}`;

    const deliverables = Array.isArray(project.deliverables)
      ? project.deliverables.filter(Boolean)
      : [];
    const deliverablesHtml = deliverables.length
      ? `
        <p class="pf-work__deliv-label">O que foi entregue:</p>
        <ul class="pf-work__deliv">
          ${deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      `
      : "";

    const firstTeaser = (project.media || []).find((m) => m.type === "teaser");
    const hasLink = Boolean(project.externalUrl);
    const linkLabel = project.externalLabel || "Ver projeto";

    const linkHtml = hasLink
      ? `<a class="pf-link" href="${escapeHtml(project.externalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkLabel)} ↗</a>`
      : "";

    const previewBtnHtml = firstTeaser
      ? `<button type="button" class="pf-preview-btn" data-teaser-src="${escapeHtml(firstTeaser.src)}" data-teaser-poster="${escapeHtml(firstTeaser.poster || project.thumbnail || "")}">▶ Prévia de 5s</button>`
      : "";

    const actionsHtml =
      linkHtml || previewBtnHtml
        ? `<div class="pf-work__actions">${linkHtml}${previewBtnHtml}</div>`
        : "";

    return `
      <article class="pf-work" data-work-id="${escapeHtml(project.id)}">
        <div class="${mediaClass}">
          <img
            src="${escapeHtml(project.thumbnail)}"
            alt="${escapeHtml(altText)}"
            width="640"
            height="400"
            loading="${loadingAttr}"
          />
        </div>
        <p class="pf-work__credit">${escapeHtml(creditText)}</p>
        <h4 class="pf-work__title">${escapeHtml(project.title)}</h4>
        ${project.client ? `<p class="pf-work__client">${escapeHtml(project.client)}</p>` : ""}
        ${project.excerpt ? `<p class="pf-work__excerpt">${escapeHtml(project.excerpt)}</p>` : ""}
        ${deliverablesHtml}
        ${actionsHtml}
      </article>
    `;
  }

  function renderWorks() {
    const root = document.getElementById("pfWorks");
    if (!root) return;

    const groups = {
      audiovisual: [],
      fotografia: [],
      web: [],
    };

    projects.forEach((project) => {
      const area = getProjectArea(project);
      groups[area].push(project);
    });

    if (
      groups.audiovisual.length !== 3 ||
      groups.fotografia.length !== 6 ||
      groups.web.length !== 7
    ) {
      console.warn("Contagem inesperada de trabalhos por área:", {
        audiovisual: groups.audiovisual.length,
        fotografia: groups.fotografia.length,
        web: groups.web.length,
      });
    }

    const groupDefs = [
      { key: "audiovisual", id: "pf-audiovisual", label: "Audiovisual" },
      { key: "fotografia", id: "pf-fotografia", label: "Fotografia" },
      { key: "web", id: "pf-web", label: "Web & IA" },
    ];

    let globalIndex = 0;
    root.innerHTML = groupDefs
      .map((def) => {
        const items = groups[def.key];
        const cards = items
          .map((project) => renderWorkCard(project, def.key, globalIndex++))
          .join("");
        return `
          <div class="pf-group" id="${def.id}">
            <div class="pf-group__head">
              <h3 class="pf-group__title">
                ${escapeHtml(def.label)}
                <span class="pf-group__count">(${items.length})</span>
              </h3>
            </div>
            <div class="pf-works-grid">
              ${cards}
            </div>
          </div>
        `;
      })
      .join("");

    root.querySelectorAll(".pf-preview-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".pf-work");
        const media = card ? card.querySelector(".pf-work__media") : null;
        if (!media) return;

        const src = btn.getAttribute("data-teaser-src") || "";
        const poster = btn.getAttribute("data-teaser-poster") || "";
        if (!src) return;

        const video = document.createElement("video");
        video.src = src;
        if (poster) video.poster = poster;
        video.muted = true;
        video.playsInline = true;
        video.autoplay = true;
        video.controls = true;
        video.preload = "metadata";

        media.innerHTML = "";
        media.appendChild(video);

        btn.disabled = true;
        btn.textContent = "Prévia ativa";

        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      });
    });
  }

  function initBeforePrint() {
    window.addEventListener("beforeprint", () => {
      document.querySelectorAll("img").forEach((img) => {
        img.loading = "eager";
      });
    });
  }

  initContactsAndYear();
  renderWorks();
  initBeforePrint();
})();
