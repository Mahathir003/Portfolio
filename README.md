<div align="center">

# Mahathir Mahmud Mahi — Portfolio

**A classy, monochrome editorial developer portfolio built with pure HTML, CSS, and JavaScript — zero frameworks, zero build step.**

<p>
  <a href="https://mahathir003.github.io/Portfolio/"><strong>Live Site</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/Mahathir003"><strong>GitHub</strong></a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/mahathirmahmudmahi/"><strong>LinkedIn</strong></a> &nbsp;·&nbsp;
  <a href="mailto:mahathirmahi03@gmail.com"><strong>Gmail</strong></a> &nbsp;·&nbsp;
  <a href="https://api.whatsapp.com/send?phone=8801779326282"><strong>WhatsApp</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-080808?style=flat-square&logo=html5&logoColor=F4F2EE" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-080808?style=flat-square&logo=css3&logoColor=F4F2EE" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-080808?style=flat-square&logo=javascript&logoColor=F4F2EE" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Zero_Dependencies-F4F2EE?style=flat-square&labelColor=080808" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Media-ImgBB-080808?style=flat-square" alt="Hosted on ImgBB" />
</p>

</div>

---

## Overview

A minimalist black-and-white portfolio website for **Mahathir Mahmud Mahi** (`Mahathir003`) — **Musafir Tech**, CSE undergraduate at **IUB**, and full-stack developer based in Bangladesh. Inspired by editorial print and 35mm monochrome photography, it ships as three clean static files with images served permanently from ImgBB.

---

## Key Features

- **Noir & Ivory Themes:** Pure monochrome dark (`Noir`) and light (`Ivory`) modes toggled smoothly and persisted via `localStorage`.
- **Editorial Hero & Film Grain:** Left-fading monochrome portrait framed seamlessly behind the hero typography, paired with a subtle analog grain overlay and live **Dhaka (`BST`)** clock.
- **Flagship Projects Showcase:** Interactive category filter tabs (`All`, `Payments`, `AI`, `Media`, `Auth & Security`) with preloaded CSS cross-fade screenshot switchers (monochrome at rest, full color on hover).
- **Interactive Case-Study Modal:** Detailed project overview covering architecture highlights, API/data surface, stack tags, screenshot gallery, and direct live/repo links.
- **Selected Archive & Build Log:** Clean editorial ledger of additional live projects and a 2025–2026 development timeline.
- **Zero-Build & Responsive:** Pure semantic HTML, modern CSS (Grid/Flexbox/custom properties), and vanilla JS—responsive across desktop, tablet, and mobile with scroll-reveal animations and `prefers-reduced-motion` support.
- **One-Click Email Copy:** Direct `mailto:` CTA paired with clipboard copy and toast feedback.

---

## Featured Projects

### Flagship Full-Stack Platforms

|   #    | Project         | Focus                                                                                           | Live Demo                                                | Repositories                                                                                                              |
| :----: | :-------------- | :---------------------------------------------------------------------------------------------- | :------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| **01** | **GreenLoop**   | 3-role smart waste collection & recycling platform with Stripe, Cloudinary & Gemini AI          | [Live Demo](https://greenloop-client.vercel.app)         | [Client](https://github.com/Mahathir003/Greenloop-client) · [Server](https://github.com/Mahathir003/Greenloop-server)     |
| **02** | **SalonBook**   | Salon booking platform with conflict-free slots, Stripe webhooks & Demo Customer mode           | [Live Demo](https://salonbook-client-mauve.vercel.app)   | [Client](https://github.com/Mahathir003/salonbook-client) · [Server](https://github.com/Mahathir003/salonbook-server)     |
| **03** | **StudioSpace** | Peer-to-peer creative studio marketplace with Express 5, TypeScript 6 & first-party OAuth proxy | [Live Demo](https://studiospace-client-blush.vercel.app) | [Client](https://github.com/Mahathir003/studiospace-client) · [Server](https://github.com/Mahathir003/studiospace-server) |

### Additional Archive

|   #    | Project          | Stack                                | Link                                                       |
| :----: | :--------------- | :----------------------------------- | :--------------------------------------------------------- |
| **04** | **Healthycise**  | Next.js · Tailwind CSS               | [Live Demo](https://healthycise.vercel.app/)               |
| **05** | **Bazardor**     | Next.js 16 · TypeScript · BetterAuth | [Live Demo](https://bazardor-iota.vercel.app)              |
| **06** | **DEVstack**     | React · Vite · DaisyUI               | [Live Demo](https://mahathir003.github.io/DEVstack/)       |
| **07** | **CV Generator** | JavaScript · HTML5 · CSS3            | [Source Code](https://github.com/Mahathir003/CV_Generator) |

---

## Featured Assets

All media assets are hosted externally via direct **ImgBB** URLs, keeping this repository ultra-lightweight with no local `images/` directory needed:

- **GreenLoop Services:** `https://i.ibb.co/C5FmGcgW/greenloop-services.jpg`
- **SalonBook Services:** `https://i.ibb.co/rR3KWwhs/salonbook-services.jpg`
- **SalonBook Admin:** `https://i.ibb.co/chtxhnsF/salonbook-admin.jpg`
- **StudioSpace Hero:** `https://i.ibb.co/Jj9W5RQq/studiospace-hero.jpg`
- **StudioSpace Explore:** `https://i.ibb.co/fz40JzTr/studiospace-explore.jpg`

---

## Project Structure

```text
Portfolio/
├── index.html   # Page markup, SEO metadata, inline SVG favicon & project content
├── README.md    # Project documentation
├── script.js    # Theme toggle, live clock, filters, cross-fade tabs, modal & toast
└── styles.css   # Noir/Ivory CSS variables, responsive layout, grain & animations
```

---

## Running Locally

No `npm install` or bundler is required.

### Option 1 — VS Code Live Server (Recommended)

1. Clone this repository and open the `Portfolio` folder in **VS Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` and select **Open with Live Server** (or click **Go Live**).

### Option 2 — Direct Browser / Python Server

- Double-click `index.html` to open it directly in any browser, or run:
  ```bash
  python -m http.server 5500
  ```
  Then visit `http://localhost:5500`.

---

## Deployment

Because this is a pure static site, it deploys in seconds with zero configuration:

- **GitHub Pages:** Push to `main` → **Settings → Pages** → Deploy from branch (`main` / `/ (root)`).
- **Vercel / Netlify:** Import the repository with **no build command** and output directory set to `.` (root).

---

## Contact

- **Gmail:** [mahathirmahi03@gmail.com](mailto:mahathirmahi03@gmail.com)
- **LinkedIn:** [linkedin.com/in/mahathirmahmudmahi](https://www.linkedin.com/in/mahathirmahmudmahi/)
- **WhatsApp:** [Chat on WhatsApp](https://api.whatsapp.com/send?phone=8801779326282)
- **GitHub:** [github.com/Mahathir003](https://github.com/Mahathir003)
- **Company:** Musafir Tech *(website link coming soon)*

---

<div align="center">
  <sub>Built by <a href="https://github.com/Mahathir003">Mahathir Mahmud Mahi</a> · Musafir Tech</sub>
</div>
