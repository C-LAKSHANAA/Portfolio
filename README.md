# The Mercurial Monograph — Personal Portfolio

An editorial, experimental personal portfolio built with **Vite, React, TypeScript, Tailwind CSS v4, and custom WebGL GLSL shaders**.

## Features

- **Full-Screen Cinematic Hero:** Real-time WebGL raymarched Liquid Mercury centerpiece interwoven with editorial serif typography (`Instrument Serif`, `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`) and a scroll-linked hero-to-index transition.
- **4-Corner Architectural HUD:** Fixed navigation with active chapter tracking, live cursor coordinates, procedural Web Audio tactile soundscape toggle (`AUDIO: OFF/ON`), and Swiss grid X-Ray toggle (`GRID: SUBTLE/X-RAY`).
- **Selected Works & Director's Cut Case Studies:** Hairline-ruled project index with floating liquid-chrome hover previews on desktop, inline generative previews on mobile, and deep-linked (`#work/<slug>`) case study modals with a `FINAL OUTPUT / BLUEPRINT X-RAY` toggle.
- **Editorial About & Contact:** Two-column magazine-style profile spread, experience timeline, one-click email copy-to-clipboard, and reduced-motion (`prefers-reduced-motion`) support.

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Customizing Placeholders

- **Personal Info, Projects, Experience & Socials:** Edit `src/data/portfolio.ts`.
- **SEO & Metadata:** Update `<title>` and `<meta>` tags in `index.html`.
