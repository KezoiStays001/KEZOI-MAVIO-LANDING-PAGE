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

    const previewNotice = document.getElementById("preview-notice");
    if (previewNotice) {
      previewNotice.hidden = !showUnconfigured;
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
