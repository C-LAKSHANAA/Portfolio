export interface ProjectGalleryImage {
  src: string;
  caption: string;
  placeholderLabel: string;
  fit?: 'cover' | 'contain';
}

export interface ProjectItem {
  number: string;
  slug: string;
  code: string;
  title: string;
  year: string;
  category: string;
  shortDescription: string;
  fullDescription: string[];
  role: string;
  client: string;
  tools: string[];
  coverImage: string;
  galleryImages: ProjectGalleryImage[];
  videoUrl: string;
  outcomes: string[];
  externalUrl: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

/**
 * ============================================================================
 * PERSONAL PROFILE & SITE CONTENT
 * Edit the values below to personalize your portfolio.
 * ============================================================================
 */
export const PORTFOLIO_PROFILE = {
  // 1. Identity & Hero
  name: '[YOUR NAME]',
  title: '[FIELD OF STUDY] STUDENT',
  intro:
    'A growing collection of class projects, personal studies, and ideas in progress.',

  // 2. Location, Availability & Contact
  location: '[CITY, COUNTRY]',
  timezone: 'UTC+0',
  availability: 'OPEN TO INTERNSHIPS & COLLABORATION',
  email: 'email@yourdomain.com',

  // 3. Profile Image & Resume (place files in public/assets/...)
  profileImage: '/assets/profile/student-portrait.webp',
  studyImage: '/assets/profile/student-portrait-study.webp',
  resumeUrl: '/assets/resume/your-name-resume.pdf',

  // 4. Social Links (replace '#' with your real https:// URLs)
  socials: [
    { label: 'X / Twitter', url: '#' },
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
  ] as SocialLinkItem[],

  // 5. About Section Copy
  pullQuote:
    'Stay curious, keep making, and let each project teach you something new.',
  bioParagraphs: [
    'I am a student exploring visual communication through image-making, thoughtful typography, and digital experiments.',
    'This portfolio brings together coursework and self-initiated projects. The sample details are here to make it easy to picture your own story in their place.',
  ],

  // 6. Skills & Capabilities
  skills: [
    '01 · Visual research',
    '02 · Image-making',
    '03 · Typography',
    '04 · Editorial design',
    '05 · Digital design',
    '06 · Motion studies',
  ],

  // 7. Experience & Activities
  experience: [
    {
      role: 'Sample · Student exhibition',
      organization: '[SCHOOL / EVENT]',
      period: '2025',
    },
    {
      role: 'Sample · Design club',
      organization: '[STUDENT GROUP]',
      period: '2024—25',
    },
  ] as ExperienceItem[],

  // 8. Education
  education: [
    {
      degree: '[PROGRAM / DEGREE]',
      institution: '[SCHOOL / UNIVERSITY]',
      period: '[YEAR—YEAR]',
    },
  ] as EducationItem[],
};

/**
 * ============================================================================
 * SELECTED WORKS / PROJECTS
 * Add, reorder, or edit projects here. Every change updates the index,
 * hover previews, and case-study modals automatically.
 * ============================================================================
 */
export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'project-one',
    code: 'STUDY // 01',
    title: 'A Place to Pause',
    year: '2026',
    category: 'Photography · Personal study',
    shortDescription:
      'A visual diary of quiet landscapes, changing light, and the places that invite you to slow down.',
    fullDescription: [
      'This self-initiated photography study follows small moments of stillness across open landscapes.',
      'The images are sequenced as a simple visual journal, with room to add your process, research, and reflections.',
    ],
    role: 'Photographer & editor',
    client: 'Self-initiated study',
    tools: ['Photography', 'Visual research', 'Editorial'],
    coverImage: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 01A — The changing light across an open landscape',
        placeholderLabel: '[ADD A PROCESS IMAGE OR DETAIL]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 01B — Shoreline study at the end of day',
        placeholderLabel: '[ADD A SECOND STUDY IMAGE]',
      },
    ],
    videoUrl: '/assets/videos/project-01-reel.mp4',
    outcomes: [
      'Practiced building a consistent mood across a photo series.',
      'Explored sequencing, crop, and natural light.',
    ],
    externalUrl: '',
  },
  {
    number: '02',
    slug: 'project-two',
    code: 'STUDY // 02',
    title: 'Portraits in Progress',
    year: '2025',
    category: 'Character studies · Illustration',
    shortDescription:
      'An illustrated student character explored through different poses, study moments, and warm afternoon light.',
    fullDescription: [
      'A character study about the everyday rhythms of student life, from finding a quiet place to read to settling in for a late study session.',
      'The pose sheet gathers a range of expressions and settings. Replace these sample illustrations and notes with the story behind your own work.',
    ],
    role: 'Illustration & art direction',
    client: 'Self-initiated study',
    tools: ['Character design', 'Digital illustration', 'Image-making'],
    coverImage: '/assets/profile/student-portrait-study.webp',
    galleryImages: [
      {
        src: '/assets/profile/student-study-notebook.webp',
        caption: 'FIG. 02A — A quiet moment with a notebook',
        placeholderLabel: '[CHARACTER STUDY]',
        fit: 'contain',
      },
      {
        src: '/assets/profile/student-study-laptop.webp',
        caption: 'FIG. 02B — Settling in for a study session',
        placeholderLabel: '[CHARACTER STUDY]',
        fit: 'contain',
      },
      {
        src: '/assets/profile/student-study-reading.webp',
        caption: 'FIG. 02C — Reading in the afternoon light',
        placeholderLabel: '[CHARACTER STUDY]',
        fit: 'contain',
      },
    ],
    videoUrl: '/assets/videos/project-02-reel.mp4',
    outcomes: [
      'Explored one character across a series of poses.',
      'Practiced expression, lighting, and visual continuity.',
    ],
    externalUrl: '',
  },
  {
    number: '03',
    slug: 'project-three',
    code: 'STUDY // 03',
    title: 'Small Things, Seen Again',
    year: '2025',
    category: 'Still life · Image-making',
    shortDescription:
      'A still-life exercise looking for shape, texture, and new compositions in familiar everyday objects.',
    fullDescription: [
      'This study began with close observation of objects and natural textures found at home.',
      'The compositions test how light, framing, and a restrained palette can make ordinary details feel newly considered.',
    ],
    role: 'Image-making & layout',
    client: 'Coursework sample',
    tools: ['Photography', 'Composition', 'Layout'],
    coverImage: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 03A — Shape, shadow, and the natural world',
        placeholderLabel: '[IMAGE PLACEHOLDER 03A // SPATIAL VIEWPORT]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 03B — A still-life study in dappled light',
        placeholderLabel: '[IMAGE PLACEHOLDER 03B // WIREFRAME]',
      },
    ],
    videoUrl: '/assets/videos/project-03-reel.mp4',
    outcomes: [
      'Practiced composing images with a consistent palette.',
      'Recorded references and iterations during the process.',
    ],
    externalUrl: '',
  },
  {
    number: '04',
    slug: 'project-four',
    code: 'STUDY // 04',
    title: 'Where the Light Lands',
    year: '2024',
    category: 'Visual journal · Image-making',
    shortDescription:
      'A short visual journal about movement, shifting skies, and the last light of the day.',
    fullDescription: [
      'A collection of small observations gathered while walking near the water at the end of the day.',
      'Use this space to describe the brief, the experiments, and what you would do differently next time.',
    ],
    role: 'Photography & reflection',
    client: 'Personal project',
    tools: ['Photography', 'Visual research', 'Writing'],
    coverImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 04A — Kinetic ribbon composition & index',
        placeholderLabel: '[IMAGE PLACEHOLDER 04A // EXHIBITION ARCHIVE]',
      },
      {
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 04B — Slit-scan motion study',
        placeholderLabel: '[IMAGE PLACEHOLDER 04B // MOTION STUDY]',
      },
    ],
    videoUrl: '/assets/videos/project-04-reel.mp4',
    outcomes: [
      'Collected a sequence of images around one theme.',
      'Reflected on observation, timing, and place.',
    ],
    externalUrl: '',
  },
];
