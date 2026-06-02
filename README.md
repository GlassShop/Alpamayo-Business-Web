# Vidriería Alpamayo — Business Website

> Static corporate website for **Vidriería Alpamayo**, a Peruvian glass and aluminium company. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

---

## Table of Contents

- [Project Status](#project-status)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages](#pages)
- [Getting Started](#getting-started)
- [Asset Conventions](#asset-conventions)
- [Author](#author)

---

## Project Status

> **Work in progress.** Core pages and shared infrastructure are functional; content, images, and remaining sections are still being completed.

---

## Tech Stack

| Layer      | Technology                                             |
|------------|--------------------------------------------------------|
| Markup     | HTML5 (semantic)                                       |
| Styles     | CSS3 — custom properties, flexbox, grid                |
| Scripts    | Vanilla JavaScript (ES6+, IIFEs, JSDoc documented)     |
| Fonts      | Google Fonts — Inter (400–800)                         |
| i18n       | Custom JSON-based (ES / EN)                            |
| Dev server | [Five Server](https://marketplace.visualstudio.com/items?itemName=yandeu.five-server) |

---

## Project Structure

```
business-web/
├── index.html                        # Home page
├── README.md
└── public/
    └── assets/
        ├── html/
        │   ├── nosotros.html         # About us
        │   ├── proyectos.html        # Portfolio
        │   └── proyecto-detalle.html # Single project detail
        ├── styles/
        │   ├── shared/
        │   │   └── site.css          # Shared design system (variables, reset, layout, header, footer, buttons)
        │   └── pages/
        │       ├── index.css         # Home page styles
        │       ├── nosotros.css      # About page styles
        │       ├── proyectos.css     # Portfolio page styles
        │       └── proyecto-detalle.css # Project detail page styles
        ├── js/
        │   ├── shared/
        │   │   ├── site.js           # Shared behaviour (scroll, mobile nav, fade-up, FAQ, carousel, scroll-to-top)
        │   │   └── navigation.js     # Active link highlighting
        │   ├── features/
        │   │   ├── gallery.js        # Gallery toggle for project detail pages
        │   │   └── lightbox.js       # Reusable lightbox for project galleries
        │   └── pages/
        │       ├── nosotros.js       # About page: team reveal, sticky-scroll, counters
        │       ├── proyectos.js      # Projects page: filter tabs, backdrop, show more
        │       └── project-detail.js # Project detail pages: backdrop fade
        └── images/
            ├── branding/             # Logo, isotipo, favicons
            ├── common/               # Shared icons and global backgrounds
            ├── home/                 # Home page images (hero, sections, materials, brands)
            ├── about-us/             # Hero slideshow and FODA images
            ├── materials/            # Glass, aluminium, polycarbonate photos
            ├── payments/             # Payment method logos
            └── projects/
                ├── residential/
                └── corporate/
```

---

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home — hero slideshow, brands carousel, services, materials preview, why us, quote form, case studies |
| `html/nosotros.html` | About — hero slideshow, mission, features sticky-scroll, team grid, stats with SVG rings |
| `html/proyectos.html` | Portfolio — category filter (all / corporativo / residencial / industrial), project list |
| `html/proyecto-detalle.html` | Single project detail — specs table, image grid, materials, client voices, gallery |

---

## Getting Started

No build step required. Serve the project root with any static server.

**Recommended — Five Server (VS Code extension):**
1. Install the [Five Server](https://marketplace.visualstudio.com/items?itemName=yandeu.five-server) extension.
2. Right-click `index.html` → **Open with Five Server**.

**Alternative — Python:**
```bash
python3 -m http.server 5500
# → http://localhost:5500
```

---

## Asset Conventions

- All images live under `public/assets/images/` following the folder structure above.
- CSS custom properties are declared in `styles/shared/site.css` (`--c-wine`, `--c-red`, `--c-dark`, `--radius-*`, etc.) and consumed across page stylesheets.
- JavaScript modules are organised by responsibility under `js/shared`, `js/features`, and `js/pages`, using the IIFE pattern with JSDoc.
- Section comments in CSS use the format `/* Section Name */`. Section comments in HTML use `<!-- Section Name -->`.

---

## Author

**FulLHous**
