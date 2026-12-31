# Independent Creative Practice

A photography-led personal portfolio built with React, TypeScript, Vite, and Tailwind CSS. The opening combines a cinematic portrait, a selected-story rail, and an editorial image strip. The Work, About, and Contact sections continue the same warm visual direction.

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`). Create and type-check a production build with:

```bash
npm run build
```

## Personalize the portfolio

Edit `src/data/portfolio.ts` to update the name, role, location, contact details, biography, skills, experience, education, and project case studies.

### Replace the hero portrait

The hero and About section share the image referenced by `PORTFOLIO_PROFILE.profileImage`.

1. Add your generated portrait to `public/assets/profile/`. For example, use `hero-portrait.webp`.
2. In `src/data/portfolio.ts`, set:

   ```ts
   profileImage: '/assets/profile/hero-portrait.webp',
   ```

3. Use an illustrated or animated-film-style image if you don't want a realistic likeness. A wide image around 3:2 works well; place the character toward the right and leave clear, darker space on the left for the headline.
4. Prefer an optimized WebP or JPEG for quick loading. The current remote image is only a placeholder.

### Update projects and photography

Project details and image URLs are in the `PROJECTS` array in `src/data/portfolio.ts`. Replace each `coverImage` and `galleryImages` URL with local paths such as:

```ts
coverImage: '/assets/projects/project-01-cover.webp',
```

Place those files in `public/assets/projects/`. Each project appears in the staggered Work gallery and can be opened as a case study. The first three projects also appear in the opening story rail, so their category, cover image, and order shape that first impression.

To add a project, copy a project object and give it a unique `number` and `slug`. Update its title, category, descriptions, role, client, tools, year, gallery images, outcomes, and optional `externalUrl`.

Optional project videos can be placed in `public/assets/videos/`; set the project's `videoUrl` to the matching public path.

### Contact, resume, and social links

- Update `email` and `socials` in `PORTFOLIO_PROFILE`. Replace `#` social URLs with real links.
- Add a PDF to `public/assets/resume/` and set `resumeUrl` to its public path.
- Update the experience and education arrays with your own details, or remove entries you don't need.

## Project structure

```text
public/assets/
  profile/    Hero and About images
  projects/   Project covers and gallery images
  videos/     Optional project reels
  resume/     Optional PDF résumé
src/
  components/ Portfolio sections and case-study modal
  data/       Personal details and project content
  hooks/      Reduced-motion and interaction helpers
```

The bundled image paths use Vite's `public/` convention: reference a file inside `public/assets/` as `/assets/...` in the content data.
