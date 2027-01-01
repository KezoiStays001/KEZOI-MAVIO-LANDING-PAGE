/**
 * Renderer for the Kezoi Stays & Mavio Global Digital Brand Hub.
 * Reads all company data exclusively from window.BRAND_HUB_CONFIG (config.js).
 */
(function () {
  "use strict";

  function isLocalPreviewHost() {
    const host = window.location.hostname;
    return (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "[::1]" ||
      window.location.protocol === "file:"
    );
  }

  function shouldShowUnconfigured(config) {
    if (!config) return false;
    if (config.displayMode === "preview") return true;
    if (config.displayMode === "production") return false;
    return isLocalPreviewHost();
  }

  function getSafeUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";

    try {
      const parsed = new URL(trimmed);
      const allowed = ["https:", "http:", "mailto:", "tel:"];
      return allowed.includes(parsed.protocol) ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function createSocialTile(companyName, platform, safeUrl) {
    const li = document.createElement("li");

    const badge = document.createElement("span");
    badge.className = "social-tile__badge";

    const icon = document.createElement("img");
    icon.className = "social-tile__icon";
    icon.src = platform.icon;
    icon.alt = "";
    icon.width = 20;
    icon.height = 20;
    badge.appendChild(icon);

    const textWrap = document.createElement("span");
    textWrap.className = "social-tile__text";

    const nameEl = document.createElement("span");
    nameEl.className = "social-tile__name";
    nameEl.textContent = platform.label;
    textWrap.appendChild(nameEl);

    if (safeUrl) {
      const link = document.createElement("a");
      link.className = "social-tile";
      link.href = safeUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute(
        "aria-label",
        `${platform.verb} ${companyName} on ${platform.label} (opens in a new tab)`
      );
      link.title = `${companyName} — ${platform.label}`;
      link.appendChild(badge);
      link.appendChild(textWrap);
      li.appendChild(link);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "social-tile social-tile--unconfigured";
      placeholder.setAttribute("aria-disabled", "true");
      placeholder.setAttribute(
        "aria-label",
        `${companyName} ${platform.label} account not yet configured`
      );
      placeholder.title = `${companyName} ${platform.label} URL pending`;

      const statusEl = document.createElement("span");
      statusEl.className = "social-tile__status";
      statusEl.textContent = "Pending";
      textWrap.appendChild(statusEl);

      placeholder.appendChild(badge);
      placeholder.appendChild(textWrap);
      li.appendChild(placeholder);
    }

    return li;
  }

  function renderCompany(sectionEl, company, platforms, showUnconfigured) {
    if (!sectionEl || !company) return;

    // Metadata
    const metaEl = sectionEl.querySelector('[data-role="meta"]');
    if (metaEl) {
      const idx = metaEl.querySelector(".brand-meta__index");
      const text = metaEl.querySelector(".brand-meta__text");
      const loc = metaEl.querySelector(".brand-meta__location");
      if (idx && company.index) idx.textContent = company.index;
      if (text && company.category) text.textContent = company.category;
      if (loc && company.location) loc.textContent = company.location;
    }

    // Logo
    const logoImg = sectionEl.querySelector('[data-role="logo"]');
    if (logoImg && company.logo && company.logo.src) {
      logoImg.src = company.logo.src;
      logoImg.alt = company.logo.alt || `${company.name} logo`;
      if (company.logo.width) logoImg.width = company.logo.width;
      if (company.logo.height) logoImg.height = company.logo.height;
    }

    // Hero Photography
    const heroImg = sectionEl.querySelector('[data-role="hero-img"]');
    if (heroImg && company.heroImage && company.heroImage.src) {
      heroImg.src = company.heroImage.src;
      heroImg.alt = company.heroImage.alt || "";
      if (company.heroImage.width) heroImg.width = company.heroImage.width;
      if (company.heroImage.height) heroImg.height = company.heroImage.height;
    }
    const captionEl = sectionEl.querySelector('[data-role="hero-caption"]');
    if (captionEl && company.heroImage && company.heroImage.caption) {
      captionEl.textContent = company.heroImage.caption;
    }

    // Description
    const descEl = sectionEl.querySelector('[data-role="description"]');
    if (descEl && typeof company.description === "string") {
      descEl.textContent = company.description;
    }

    // Round Highlight / Certificate Badges
    const highlightsBlock = sectionEl.querySelector('[data-role="highlights-block"]');
    const highlightsLabel = sectionEl.querySelector('[data-role="highlights-label"]');
    const highlightsEl = sectionEl.querySelector('[data-role="highlights"]');
    if (highlightsLabel && company.highlightsLabel) {
      highlightsLabel.textContent = company.highlightsLabel;
    }
    if (highlightsEl && Array.isArray(company.highlights)) {
      const frag = document.createDocumentFragment();
      for (const item of company.highlights) {
        if (!item) continue;
        const li = document.createElement("li");
        li.className = "badge-item";

        if (typeof item === "string") {
          const labelSpan = document.createElement("span");
          labelSpan.className = "badge-item__label";
          labelSpan.textContent = item;
          li.appendChild(labelSpan);
        } else {
          if (item.title) li.title = item.title;

          if (item.icon) {
            const circle = document.createElement("span");
            circle.className = "badge-item__circle";

            const icon = document.createElement("img");
            icon.className = "badge-item__icon";
            icon.src = item.icon;
            icon.alt = item.title || item.label || "";
            icon.width = 40;
            icon.height = 40;
            circle.appendChild(icon);
            li.appendChild(circle);
          }

          if (item.label) {
            const labelSpan = document.createElement("span");
            labelSpan.className = "badge-item__label";
            labelSpan.textContent = item.label;
            li.appendChild(labelSpan);
          }

          if (item.sublabel) {
            const subSpan = document.createElement("span");
            subSpan.className = "badge-item__sub";
            subSpan.textContent = item.sublabel;
            li.appendChild(subSpan);
          }
        }

        frag.appendChild(li);
      }
      highlightsEl.replaceChildren(frag);
      if (highlightsBlock) {
        highlightsBlock.hidden = highlightsEl.childElementCount === 0;
      } else {
        highlightsEl.hidden = highlightsEl.childElementCount === 0;
      }
    }

    // Website Link
    const websiteLink = sectionEl.querySelector('[data-role="website-link"]');
    const websiteLabel = sectionEl.querySelector('[data-role="website-label"]');
    const safeWebsite = getSafeUrl(company.websiteUrl);
    if (websiteLink) {
      if (safeWebsite) {
        websiteLink.href = safeWebsite;
        websiteLink.hidden = false;
        const label = company.websiteLabel || "Visit Website";
        websiteLink.setAttribute("aria-label", `${label} — ${company.name} (opens in a new tab)`);
        if (websiteLabel) websiteLabel.textContent = label;
      } else {
        websiteLink.hidden = true;
      }
    }

    // Google Review Button + Development Pending Marker
    const reviewLink = sectionEl.querySelector('[data-role="review-link"]');
    const reviewLabel = sectionEl.querySelector('[data-role="review-label"]');
    const reviewPending = sectionEl.querySelector('[data-role="review-pending"]');
    const safeReview = getSafeUrl(company.googleReviewUrl);

    if (reviewLink) {
      if (safeReview) {
        reviewLink.href = safeReview;
        reviewLink.hidden = false;
        const label = company.googleReviewLabel || "Review on Google";
        reviewLink.setAttribute("aria-label", `${label} for ${company.name} (opens in a new tab)`);
        if (reviewLabel) reviewLabel.textContent = label;
      } else {
        reviewLink.hidden = true;
      }
    }
    if (reviewPending) {
      reviewPending.hidden = Boolean(safeReview) || !showUnconfigured;
    }

    // Social Tiles
    const socialsBlock = sectionEl.querySelector('[data-role="socials-block"]');
    const socialList = sectionEl.querySelector('[data-role="social-list"]');
    if (socialList) {
      const socials = company.socials || {};
      const frag = document.createDocumentFragment();

      for (const platform of platforms) {
        const safeUrl = getSafeUrl(socials[platform.key]);
        if (!safeUrl && !showUnconfigured) continue;
        frag.appendChild(createSocialTile(company.name, platform, safeUrl));
      }

      socialList.replaceChildren(frag);
      if (socialsBlock) {
        socialsBlock.hidden = socialList.childElementCount === 0;
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const config = window.BRAND_HUB_CONFIG;
    if (!config || !config.companies) return;

    const showUnconfigured = shouldShowUnconfigured(config);
    const platforms = Array.isArray(config.socialPlatforms) ? config.socialPlatforms : [];

    const sections = document.querySelectorAll("[data-company]");
    for (const section of sections) {
      const key = section.getAttribute("data-company");
      if (key && config.companies[key]) {
        renderCompany(section, config.companies[key], platforms, showUnconfigured);
      }
    }

    const navLogos = document.querySelectorAll("[data-nav-logo]");
    for (const img of navLogos) {
      const key = img.getAttribute("data-nav-logo");
      const logo = key && config.companies[key] && config.companies[key].logo;
      if (logo && logo.src) {
        img.src = logo.src;
        if (logo.width) img.width = logo.width;
        if (logo.height) img.height = logo.height;
      }
    }

    // Bottom Google Form button
    const formSection = document.querySelector('[data-role="google-form-section"]');
    const formLink = document.querySelector('[data-role="google-form-link"]');
    const formLabel = document.querySelector('[data-role="google-form-label"]');
    const safeFormUrl = config.googleForm ? getSafeUrl(config.googleForm.url) : "";
    if (formSection && formLink) {
      if (safeFormUrl) {
        formSection.hidden = false;
        formLink.href = safeFormUrl;
        const label = (config.googleForm && config.googleForm.label) || "Open Google Form";
        formLink.setAttribute("aria-label", `${label} (opens in a new tab)`);
        if (formLabel) formLabel.textContent = label;
      } else {
        formSection.hidden = true;
      }
    }

    initSampleReviews();

    const previewNotice = document.getElementById("preview-notice");
    if (previewNotice) {
      previewNotice.hidden = !showUnconfigured;
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });

  const REVIEW_CATEGORIES = [
    { key: "main", label: "Main Reviews" },
    { key: "experience", label: "Experience Reviews" },
    { key: "normal", label: "Normal Reviews" },
    { key: "partners", label: "Partners Reviews" }
  ];

  function countMemberReviews(member) {
    if (!member || !member.categories) return 0;
    return REVIEW_CATEGORIES.reduce((total, cat) => {
      const list = member.categories[cat.key];
      return total + (Array.isArray(list) ? list.length : 0);
    }, 0);
  }

  function copyText(text, btn) {
    const finish = () => {
      btn.textContent = "Copied";
      btn.classList.add("is-copied");
      window.setTimeout(() => {
        btn.textContent = "Copy";
        btn.classList.remove("is-copied");
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(() => fallbackCopy(text, finish));
    } else {
      fallbackCopy(text, finish);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch {
      // ignore if clipboard blocked
    }
    document.body.removeChild(ta);
  }

  function initSampleReviews() {
    const section = document.querySelector('[data-role="sample-reviews-section"]');
    const selector = document.querySelector('[data-role="member-selector"]');
    const emptyEl = document.querySelector('[data-role="reviews-empty"]');
    const panel = document.querySelector('[data-role="reviews-panel"]');
    const members = Array.isArray(window.SAMPLE_REVIEWS) ? window.SAMPLE_REVIEWS : [];

    if (!section || !selector || !panel) return;
    if (members.length === 0) {
      section.hidden = true;
      return;
    }

    let activeName = "";

    function setActive(name) {
      activeName = activeName === name ? "" : name;

      for (const btn of selector.querySelectorAll(".member-pill")) {
        const isSelected = btn.dataset.member === activeName;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      }

      const selected = members.find((m) => m.name === activeName);
      if (!selected) {
        panel.hidden = true;
        panel.replaceChildren();
        if (emptyEl) emptyEl.hidden = false;
        return;
      }

      if (emptyEl) emptyEl.hidden = true;
      renderMemberReviews(selected);
      panel.hidden = false;
    }

    function renderMemberReviews(member) {
      const frag = document.createDocumentFragment();
      const total = countMemberReviews(member);

      const topBar = document.createElement("div");
      topBar.className = "reviews-panel__header";

      const titleGroup = document.createElement("div");
      titleGroup.className = "reviews-panel__title-group";

      const nameEl = document.createElement("h3");
      nameEl.className = "reviews-panel__name";
      nameEl.textContent = member.name;

      const countEl = document.createElement("span");
      countEl.className = "reviews-panel__count";
      countEl.textContent = `${total} allocated ${total === 1 ? "review" : "reviews"}`;

      titleGroup.appendChild(nameEl);
      titleGroup.appendChild(countEl);

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "reviews-panel__close";
      closeBtn.textContent = "Clear";
      closeBtn.setAttribute("aria-label", `Clear ${member.name}'s reviews`);
      closeBtn.addEventListener("click", () => setActive(""));

      topBar.appendChild(titleGroup);
      topBar.appendChild(closeBtn);
      frag.appendChild(topBar);

      // Category summary chips
      const summary = document.createElement("div");
      summary.className = "reviews-summary";
      for (const cat of REVIEW_CATEGORIES) {
        const list = (member.categories && member.categories[cat.key]) || [];
        if (list.length === 0) continue;
        const chip = document.createElement("span");
        chip.className = "reviews-summary__chip";
        chip.textContent = `${cat.label.replace(" Reviews", "")}: ${list.length}`;
        summary.appendChild(chip);
      }
      frag.appendChild(summary);

      // Render only non-empty categories for this member
      for (const cat of REVIEW_CATEGORIES) {
        const list = (member.categories && member.categories[cat.key]) || [];
        if (list.length === 0) continue;

        const group = document.createElement("div");
        group.className = "review-group";

        const groupTitle = document.createElement("h4");
        groupTitle.className = "review-group__title";
        groupTitle.textContent = cat.label;
        group.appendChild(groupTitle);

        const grid = document.createElement("div");
        grid.className = "review-cards";

        for (const rev of list) {
          const card = document.createElement("article");
          card.className = "review-card";

          const cardHead = document.createElement("div");
          cardHead.className = "review-card__head";

          const badge = document.createElement("span");
          badge.className = "review-card__badge";
          badge.textContent = `Review ${rev.number}`;

          const copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "review-card__copy";
          copyBtn.textContent = "Copy";
          copyBtn.setAttribute(
            "aria-label",
            `Copy ${member.name}'s ${cat.label.replace(" Reviews", "")} review ${rev.number}`
          );
          copyBtn.addEventListener("click", () => copyText(rev.text, copyBtn));

          cardHead.appendChild(badge);
          cardHead.appendChild(copyBtn);

          const body = document.createElement("p");
          body.className = "review-card__text";
          body.textContent = rev.text;

          card.appendChild(cardHead);
          card.appendChild(body);
          grid.appendChild(card);
        }

        group.appendChild(grid);
        frag.appendChild(group);
      }

      panel.replaceChildren(frag);
    }

    const pillsFrag = document.createDocumentFragment();
    for (const member of members) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "member-pill";
      btn.dataset.member = member.name;
      btn.setAttribute("aria-pressed", "false");

      const nameSpan = document.createElement("span");
      nameSpan.className = "member-pill__name";
      nameSpan.textContent = member.name;

      const countSpan = document.createElement("span");
      countSpan.className = "member-pill__count";
      countSpan.textContent = String(countMemberReviews(member));

      btn.appendChild(nameSpan);
      btn.appendChild(countSpan);
      btn.addEventListener("click", () => setActive(member.name));
      pillsFrag.appendChild(btn);
    }

    selector.replaceChildren(pillsFrag);
  }
})();
