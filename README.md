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

> ⚠️ **Work in progress.** Core pages and shared infrastructure are functional; content, images, and remaining sections are still being completed.

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Markup     | HTML5 (semantic)                  |
| Styles     | CSS3 — custom properties, flexbox, grid |
| Scripts    | Vanilla JavaScript (ES6+, IIFEs)  |
| Fonts      | Google Fonts — Inter (400–800)    |
| i18n       | Custom JSON-based (ES / EN)       |
| Dev server | [Five Server](https://marketplace.visualstudio.com/items?itemName=yandeu.five-server) |

---

## Project Structure

```
business-web/
├── index.html                    # Home page
├── public/
│   └── assets/
│       ├── html/
│       │   ├── nosotros.html     # About us
│       │   ├── proyectos.html    # Portfolio
│       │   ├── proyecto-detalle.html
│       │   └── materiales.html   # Materials catalogue
│       ├── styles/
│       │   ├── style.css         # Shared styles (header, footer, buttons, hero)
│       │   ├── index.css         # Home-specific styles
│       │   ├── proyectos.css
│       │   ├── proyecto-detalle.css
│       │   ├── materiales.css
│       │   └── nosotros.css
│       ├── js/
│       │   ├── main.js           # Shared behaviour (scroll, mobile nav, fade-up, FAQ)
│       │   └── domain/
│       │       ├── navigation.js # Active link highlighting
│       │       ├── projects.js   # Portfolio data & filter system
│       │       └── materials.js  # Materials catalogue data & rendering
│       ├── i18n/
│       │   ├── i18n.js           # I18n class (async JSON loader + DOM translator)
│       │   ├── es.json           # Spanish strings
│       │   └── en.json           # English strings
│       └── images/
│           ├── branding/         # Logo, isotipo, favicons
│           ├── common/           # Shared icons and global backgrounds
│           ├── home/             # Home page images (hero, sections)
│           ├── about-us/         # Team and facility photos
│           ├── materials/        # Glass, aluminium, polycarbonate photos
│           └── projects/
│               ├── residential/
│               └── corporate/
```

---

## Pages

| File | Route | Description |
|------|-------|-------------|
| `index.html` | `/` | Home — hero, services, brands carousel, why us, materials preview, case studies |
| `html/nosotros.html` | `/nosotros` | About the company |
| `html/proyectos.html` | `/proyectos` | Portfolio with category filters |
| `html/proyecto-detalle.html` | `/proyecto-detalle` | Single project detail |
| `html/materiales.html` | `/materiales` | Full materials catalogue |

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
- CSS variables are declared in `style.css` (`--c-red`, `--c-dark`, `--c-white`, `--radius-*`, etc.) and consumed everywhere.
- i18n strings use dot-notation keys (e.g. `home.hero.title`). Mark elements with `data-i18n` or `data-i18n-placeholder`.

---

## Author

**FulLHous**
