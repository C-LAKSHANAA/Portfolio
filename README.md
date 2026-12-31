# Student Portfolio

A cinematic, warm-toned student portfolio built with React, TypeScript, Vite, and Tailwind CSS. The opening pairs an illustrated portrait with a selected-project rail and an editorial image strip. The Work, About, and Contact sections continue the same visual direction.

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

Edit `src/data/portfolio.ts` to update the name, field of study, location, contact details, biography, skills, activities, education, and project case studies. The current profile and project copy is sample content; replace it with your own details.

### Replace the portrait and study images

The hero portrait and About pose sheet have separate image paths in `PORTFOLIO_PROFILE`.

- Hero: `/assets/profile/student-portrait.webp`
- About pose sheet: `/assets/profile/student-portrait-study.webp`
- Character-study gallery: `/assets/profile/student-study-*.webp`

Replace these files in `public/assets/profile/` or update their paths in `src/data/portfolio.ts`. A wide 3:2 hero image works well, with the subject toward the right and darker negative space on the left for the headline. The About image is also displayed as a full 3:2 image.

### Update projects and images

Project details and image paths are in the `PROJECTS` array in `src/data/portfolio.ts`. Replace each `coverImage` and `galleryImages` source with your own local files or image URLs. For local images, add files to `public/assets/projects/` and use paths such as:

```ts
coverImage: '/assets/projects/project-01-cover.webp',
```

Each project appears in the staggered Work gallery and can be opened as a case study. The first three projects also appear in the opening story rail, so their category, cover image, and order shape that first impression.

To add a project, copy a project object and give it a unique `number` and `slug`. Update its title, category, descriptions, role, client, tools, year, gallery images, outcomes, and optional `externalUrl`.

Optional project videos can be placed in `public/assets/videos/`; set the project's `videoUrl` to the matching public path.

### Contact, résumé, and social links

- Update `email` and `socials` in `PORTFOLIO_PROFILE`. Replace `#` social URLs with real links.
- Add a PDF to `public/assets/resume/` and set `resumeUrl` to its public path.
- Update the experience and education arrays with your own details, or remove entries you don't need.

## Project structure

```text
public/assets/
  profile/    Hero portrait and character-study images
  projects/   Project covers and gallery images
  videos/     Optional project reels
  resume/     Optional PDF résumé
src/
  components/ Portfolio sections and case-study modal
  data/       Personal details and project content
  hooks/      Reduced-motion and interaction helpers
```

The bundled image paths use Vite's `public/` convention: reference a file inside `public/assets/` as `/assets/...` in the content data.
