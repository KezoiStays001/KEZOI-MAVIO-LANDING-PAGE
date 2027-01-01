# Kezoi Stays & Mavio Global — Official Brand Hub

A standalone, static, editorial digital brand hub showcasing **Kezoi Stays** (`#103E35`) above **Mavio Global** (`#0B1625`), built with **HTML5**, **CSS3**, and minimal **Vanilla JavaScript**. No backend, database, login, dashboard, API, or external CDN dependencies.

## Project Structure

```text
Kezoi-Mavio-Company-Landing/
├── index.html                      # Editorial two-band semantic markup
├── style.css                       # Responsive CSS with design tokens & cascade layers
├── config.js                       # Single configuration file for all links, copy & assets
├── script.js                       # Minimal DOM renderer reading window.BRAND_HUB_CONFIG
├── README.md                       # Setup, asset attribution & verification notes
└── assets/
    ├── favicon.svg
    ├── logos/
    │   ├── kezoi-stays-logo.svg    # Official vector logo retrieved from kezoistays.com
    │   └── mavio-global-logo.svg   # Official metallic-gold vector logo from mavioglobal.com
    ├── images/
    │   ├── kezoi-stays-hero.webp   # Optimized WebP from kezoistays.com hero photography
    │   └── mavio-global-hero.webp  # Optimized WebP from mavioglobal.com logistics hero
    └── icons/                      # Locally stored official brand-color SVG icons
        ├── external-arrow.svg
        ├── facebook.svg
        ├── google-business.svg
        ├── google-g.svg
        ├── instagram.svg
        ├── linkedin.svg
        ├── pinterest.svg
        ├── reddit.svg
        ├── star.svg
        ├── threads.svg
        ├── whatsapp.svg
        ├── x.svg
        └── youtube.svg
```

## Single Configuration File (`config.js`)

Edit only [`config.js`](config.js) to manage:
- `displayMode`:
  - `"auto"` (default): shows dashed **Pending** markers for unconfigured items on `localhost`/`127.0.0.1`, and hides them automatically in production.
  - `"preview"`: always marks unconfigured items as Pending.
  - `"production"`: always hides unconfigured items.
- Official logos, hero photography, descriptions, highlight tags, website URLs, Google Review URLs, and social media links.

## Verified Assets & Pending Items

| Brand | Item | Status |
| :--- | :--- | :--- |
| **Kezoi Stays** | Official logo (`kezoi-stays-logo.svg`) | Retrieved from `kezoistays.com` header vector |
| **Kezoi Stays** | Hero photo (`kezoi-stays-hero.webp`) | Manikonda Home Stay cover photo from `kezoistays.com` (WebP) |
| **Kezoi Stays** | Google Review URL | Configured (`https://g.page/r/CexVw-9H9AZyEBM/review`) |
| **Kezoi Stays** | Instagram, LinkedIn, YouTube, WhatsApp, X, Google, Reddit | Verified from `kezoistays.com` |
| **Kezoi Stays** | Facebook URL | **Pending** (not listed on `kezoistays.com`) |
| **Mavio Global** | Official logo (`mavio-global-logo.svg`) | Retrieved from `mavioglobal.com/assets/logo-mavio-C3ezoLze.svg` |
| **Mavio Global** | Hero photo (`mavio-global-hero.webp`) | Retrieved & WebP-optimized from `mavioglobal.com` S3 |
| **Mavio Global** | Certificates (`assets/certs/*.webp`) | 6 original emblems retrieved from `mavioglobal.com` (APEDA, MPEDA, Spices Board, FSSAI, IEC·DGFT, GST) |
| **Mavio Global** | Google Review URL | Configured (`https://g.page/r/CXb3mBI1g4dcEBM/review`) |
| **Mavio Global** | Instagram, Facebook, LinkedIn, YouTube, WhatsApp, X, Google Maps | Verified from `mavioglobal.com` |
| **Mavio Global** | Reddit URL | **Pending** (not listed on `mavioglobal.com`) |
| **Shared** | Google Form button | Configured (`https://docs.google.com/forms/d/e/1FAIpQLSfjBJOYo0EnGxcJ4R4rpjwO9NC8O3TGG5DHN6Qu2IGlMaJwJQ/viewform`) |
| **Kezoi Stays** | Sample Reviews (`reviews-data.js`) | 51 segregated reviews across 9 team members with click-to-filter & copy buttons |

## Local Preview (Port 8125)

```powershell
python -m http.server 8125
```

Or open `http://localhost:8125/` using the active Node.js static preview server.

## Notes

- Zero external font/icon CDN calls; all brand icons, logos, and WebP photography are served locally.
- Existing employee profile projects are untouched, and no deployment is initialized.
