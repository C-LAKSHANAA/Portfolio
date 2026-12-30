# Independent Creative Practice — Personal Portfolio

An editorial, photography-led personal portfolio built with **Vite, React, TypeScript, and Tailwind CSS v4**. Its visual direction uses warm, cinematic photography, expressive serif typography, and restrained motion.

All personal details, projects, and media paths are managed from **one single file** (`src/data/portfolio.ts`) and **one organized folder** (`public/assets/`).

---

## Folder Structure

```text
Portfolio/
├── public/
│   └── assets/
│       ├── profile/    # Your portrait photo (e.g. profile-portrait.jpg)
│       ├── projects/   # Project cover & gallery images
│       ├── videos/     # Project demo videos (.mp4)
│       ├── textures/   # Optional background textures
│       ├── icons/      # Optional custom icons / favicons
│       └── resume/     # Your CV / Resume PDF
├── src/
│   ├── data/
│   │   └── portfolio.ts  <-- EDIT ALL YOUR CONTENT HERE
│   ├── components/       # Portfolio sections, navigation & case studies
│   └── hooks/            # Motion, audio & scroll hooks
└── index.html            # Browser tab title & SEO meta tags
```

---

## How to Personalize Your Portfolio

### 1. Where to Change Your Name
Open `src/data/portfolio.ts` and find `PORTFOLIO_PROFILE` at the top:
```ts
name: '[YOUR NAME]',
title: '[CREATIVE DIRECTION & DIGITAL DESIGN]',
```
Replace the placeholders with your own name and title. Also update the `<title>` tag in `index.html` so your name appears in the browser tab.

---

### 2. Where to Change Your Profile Picture
1. Save your portrait photo inside `public/assets/profile/` (for example, `profile-portrait.jpg`).
2. In `src/data/portfolio.ts`, make sure `profileImage` matches your filename:
   ```ts
   profileImage: '/assets/profile/profile-portrait.jpg',
   ```
The current portrait is a remote placeholder image. Replace `profileImage` with your own local path or image URL.

---

### 3. How to Add a New Project
Open `src/data/portfolio.ts` and scroll down to `PROJECTS`. Copy one of the existing `{ ... }` project blocks, paste it into the array, and update its fields:
- `number`: `'05'`
- `slug`: `'project-five'` (must be unique, no spaces)
- `code`: `'ARTIFACT // 05'`
- `title`, `year`, `category`, `shortDescription`, `fullDescription`, `role`, `client`, `tools`, `outcomes`, `externalUrl`

Saving the file automatically adds the project to the staggered Selected Work gallery and Case Study modal.

---

### 4. How to Replace Project Images (and Videos)
1. Place your project images inside `public/assets/projects/` (e.g., `project-01-cover.jpg`, `project-01-gallery-1.jpg`).
2. Place any short looping `.mp4` demo videos inside `public/assets/videos/` (e.g., `project-01-reel.mp4`).
3. Update `coverImage`, `galleryImages`, and `videoUrl` for that project in `src/data/portfolio.ts`.

4. Use local paths such as `/assets/projects/project-01-cover.jpg` in `coverImage` and `galleryImages`. The current portfolio uses remote Unsplash image URLs as visual placeholders. Missing images display a warm-toned fallback.

---

### 5. How to Update Your Experience, Education & Skills
In `src/data/portfolio.ts`, edit these three lists inside `PORTFOLIO_PROFILE`:
- `skills`: List of your core skills and capabilities.
- `experience`: Array of `{ role, organization, period }` entries.
- `education`: Array of `{ degree, institution, period }` entries.

---

### 6. How to Add Your Resume
1. Place your PDF resume inside `public/assets/resume/` (for example, `your-name-resume.pdf`).
2. In `src/data/portfolio.ts`, set:
   ```ts
   resumeUrl: '/assets/resume/your-name-resume.pdf',
   ```
Clicking **DOWNLOAD CV / RESUME ↗** in the About section will open/download your PDF automatically.

---

### 7. How to Change Social Links & Email
In `src/data/portfolio.ts`, update `email` and `socials`:
```ts
email: 'you@yourdomain.com',
socials: [
  { label: 'X / Twitter', url: 'https://x.com/yourhandle' },
  { label: 'GitHub', url: 'https://github.com/yourhandle' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/yourhandle' },
],
```

---

### 8. How to Run the Website Locally
1. Open a terminal in the project folder.
2. Install dependencies (first time only):
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the terminal (usually `http://localhost:5173/`) in your browser.
5. To create a production build for deployment:
   ```bash
   npm run build
   ```
