# College Student Portfolio

A cinematic personal journal for a college student, built with React, TypeScript, Vite, and Tailwind CSS. It keeps the warm editorial art direction while making space for studies, projects, campus life, skills in progress, and the things still being figured out.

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

## Make it yours

Personal and academic content is centralized in [`src/data/portfolio.ts`](./src/data/portfolio.ts). Replace the bracketed prompts with your own details. The project cards, activity entries, and achievement entries are intentionally blank templates; they do not describe real projects or accomplishments.

### Profile and academics

Update `name`, `title`, `intro`, and `academics` with your degree, college, university, department, current year, graduation year, coursework, and academic interests. Add personal interests, a short bio, skills you have practiced, tools you have used, and things you are currently learning.

### Projects

Each project entry has fields for its idea or problem, your contribution, context, tools, what you learned, images, and optional links or a video demonstration. Replace the placeholder titles and prompts with work you have actually done. Remove any entry that does not apply.

Project image paths and captions are also in `src/data/portfolio.ts`. For local images, put files in `public/assets/projects/` and use paths such as:

```ts
coverImage: '/assets/projects/my-project-cover.webp',
```

Optional demo or repository links can be set with `externalUrl`. Optional videos can be placed in `public/assets/videos/` and referenced by `videoUrl`.

### Campus life and milestones

Use `activities` for clubs, student communities, events, hackathons, workshops, volunteering, leadership, or internships. Use `achievements` for awards, certifications, participation, publications, and personal or academic milestones. These entries are prompts, not claims; only keep details that are true for you.

### Portrait and character artwork

The hero portrait, About pose sheet, and individual pose crops live in `public/assets/profile/`. Replace the files or change their paths in the profile data:

- `student-portrait.webp` — hero illustration
- `student-portrait-study.webp` — full pose sheet
- `student-study-notebook.webp`, `student-study-laptop.webp`, `student-study-reading.webp` — individual poses

The pose sheet uses a 3:2 aspect ratio. The hero portrait works best as a wide image with the subject toward the right and darker negative space on the left.

## Project structure

```text
public/assets/
  profile/    Hero portrait and character-study images
  projects/   Project covers and gallery images
  videos/     Optional project demonstrations
src/
  components/ Portfolio sections and project modal
  data/       Personal, academic, and project content
  hooks/      Reduced-motion and interaction helpers
```

Vite serves files from `public/` at the site root. For example, `public/assets/projects/example.webp` is referenced as `/assets/projects/example.webp`.
