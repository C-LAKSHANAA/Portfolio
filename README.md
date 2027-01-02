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

## Add your details

Personal and academic content is centralized in [`src/data/portfolio.ts`](./src/data/portfolio.ts). Replace the bracketed prompts with details you are comfortable sharing. The project cards, activity entries, and achievement entries are intentionally blank prompts, not claims about your work.

### Profile and academics

Update `fullName`, `preferredName`, `title`, `intro`, `location`, `email`, and `academics` with your name, degree and branch, college, university, current year, expected graduation, coursework, and interests. Add social profile URLs, personal interests, a short bio in your own words, skills and tools you have actually used, and things you are learning now. Set `explorationUpdated` when you refresh your learning notes.

The page title and share description are editable in `index.html`. Search indexing is disabled while the profile contains prompts; enable it and add a sitemap with your real domain when the site is ready to publish.

### Projects

Each expandable project presentation has fields for the original idea, problem, approach, your contribution, context, tools, challenges, result, and what you learned, plus images and optional links or a video demonstration. Replace the placeholder titles and prompts with work you have actually done. Remove any entry that does not apply.

Project image paths and captions are also in `src/data/portfolio.ts`. The project covers and gallery photos are marked as samples; replace them and their captions before sharing a case study. If an image cannot load, the site uses its editorial fallback. For local images, put files in `public/assets/projects/` and use paths such as:

```ts
coverImage: '/assets/projects/my-project-cover.webp',
```

Optional demo or repository links can be set with `externalUrl`. Optional videos can be placed in `public/assets/videos/` and referenced by `videoUrl`.

### Campus life and milestones

Use `journey` for the opening moments of your college story; those moments appear alongside your activities and milestones in the interactive timeline. Use `activities` for clubs, student communities, events, hackathons, workshops, volunteering, leadership, or internships. Use `achievements` for awards, certifications, participation, publications, and personal or academic milestones. `experiments` and `nextBuilds` keep the learning section easy to refresh. These entries are prompts, not claims; only keep details that are true for you.

The campus gallery contains clearly labeled image slots rather than invented event photographs. Add an optional `image` path and descriptive `imageAlt` to an activity when you have a photograph to share:

```ts
{
  category: '[CLUB / STUDENT COMMUNITY]',
  title: '[YOUR ROLE OR CONTRIBUTION]',
  period: '[TERM / YEAR]',
  detail: '[What did you take part in, help with, or learn?]',
  image: '/assets/campus/club-evening.webp',
  imageAlt: '[DESCRIBE YOUR PHOTO]',
}
```

### Portrait and character artwork

The hero uses one illustrated portrait. One separate laptop-study crop appears on the personal-project cover; the character is not repeated in About or the hero project rail. The multi-pose source sheet is not shipped with the site, so no additional poses are implied or fabricated.

- `student-portrait.webp` — hero portrait
- `student-study-laptop.webp` — single project-cover image

Replace these files or update their paths in `src/data/portfolio.ts`. The hero portrait works best as a wide image with the subject toward the right and darker negative space on the left.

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
