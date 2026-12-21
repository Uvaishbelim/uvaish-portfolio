# Uvaish Belim — Portfolio 2.0

An upgraded React + Vite portfolio built from the supplied original project. The original profile, photo, résumé, MERN skills, ShopNest, Urban Service, education and social links are retained. The ShopNest source link has been populated; Urban Service still links to the GitHub profile until its repository URL is supplied.

## Run locally

Use Node.js compatible with Vite 8 (Node 22.12+ recommended).

```bash
npm install
npm run dev
```

Open the local URL Vite prints. To build for deployment:

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Vercel, Netlify or another static host. If deploying under a subpath, set Vite's `base` appropriately. Set an absolute canonical URL and absolute Open Graph image URL in `index.html` after choosing the deployment domain. The supplied social card is at `public/social-card.png`.

## Features

- Interactive 3D torus-knot particle field (native Canvas perspective projection); mouse response, mobile density and pixel-ratio limits, pauses off-screen/in hidden tabs, respects reduced motion.
- Editorial hero, floating tech labels, glass navigation, dark/light themes persisted in local storage, staggered entrance motion, animated text and technology marquee.
- Native smooth anchor scrolling, progress indicator, CSS scroll-driven parallax and visual reveal where supported, sticky stacked project storytelling on desktop, regular flow on phones and reduced-motion devices.
- Pointer halo, magnetic buttons, perspective-tilting concept project mockups, filters and keyboard-accessible case-study dialogs.
- GitHub public REST API profile and recent repositories loaded when visible; graceful failure state, contributions link to GitHub (no fabricated statistics or contribution graph).
- Ctrl/Cmd+K command palette, developer terminal, résumé preview/download, contact form with browser validation and copy-to-clipboard fallback.
- Original profile image and résumé, responsive design, semantic content, visible keyboard focus, metadata and social card.

## Configure

Edit `src/data/portfolioData.js` to change content, public email, repository links and live-demo URLs. No public email was provided in the source. The contact form copies a message for sending on LinkedIn; if you configure a public email it opens an email draft instead. It does not deliver mail or store contact information on a server. Real project screenshots and live URLs were not included; the design uses clearly labeled illustrative previews. Case-study summaries use only the supplied project descriptions, not verified backend source code.

## Code map

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Page composition and global keyboard shortcut |
| `src/components/Hero.jsx` | Hero layout and lazy-loads the 3D scene |
| `src/components/Orb.jsx` | 3D coordinates, rotation, perspective projection, adaptive canvas render loop |
| `src/components/ExperienceUI.jsx` | Theme, dialog, terminal, command search, GitHub, contact, scroll and pointer interactions |
| `src/components/Projects.jsx` | Project data filtering, sticky cards, concept visuals, case studies |
| `src/components/Reveal.jsx` | IntersectionObserver reveal effect |
| `src/upgrade.css` | New design tokens, layout, responsive and motion styling |
| `src/data/portfolioData.js` | Profile, project, education and skills data |

## Verification / limitations

The environment could not resolve the npm registry, so no new animation packages were installed. The requested visual effects are implemented using React, JavaScript, Canvas, CSS and browser APIs instead of Three.js, React Three Fiber, GSAP, Motion or Lenis. Native scrolling keeps keyboard navigation and reduced-motion behavior intact. The original dependency manifest and lockfile are retained. A full Vite production build and real GitHub API/clipboard delivery could not be verified here. JSX was transpiled and core interactions tested in Chromium using the original React runtime and an isolated test harness. The project is not yet deployed.
