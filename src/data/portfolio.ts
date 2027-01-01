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
  idea: string;
  contribution: string;
  context: string;
  tools: string[];
  learning: string[];
  coverImage: string;
  coverImageAlt: string;
  galleryImages: ProjectGalleryImage[];
  videoUrl: string;
  externalUrl: string;
}

export interface StudentActivity {
  category: string;
  title: string;
  period: string;
  detail: string;
}

export interface StudentMilestone {
  category: string;
  title: string;
  organization: string;
  year: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Your Name',
  title: 'COLLEGE STUDENT · [FIELD OF STUDY]',
  intro:
    "I'm studying [FIELD OF STUDY] at [COLLEGE], curious about [INTEREST] and learning by making.",
  email: 'email@yourdomain.com',
  profileImage: '/assets/profile/student-portrait.webp',
  studyImage: '/assets/profile/student-portrait-study.webp',
  studyPoses: [
    {
      src: '/assets/profile/student-study-notebook.webp',
      caption: 'A moment to write things down',
    },
    {
      src: '/assets/profile/student-study-laptop.webp',
      caption: 'Making room to experiment',
    },
    {
      src: '/assets/profile/student-study-reading.webp',
      caption: 'A little time to read',
    },
  ],
  academics: {
    degree: '[DEGREE / PROGRAM]',
    college: '[COLLEGE NAME]',
    university: '[UNIVERSITY NAME]',
    department: '[DEPARTMENT]',
    academicYear: '[YEAR OF STUDY]',
    graduationYear: '[GRADUATION YEAR]',
    coursework: [
      '[RELEVANT COURSE 01]',
      '[RELEVANT COURSE 02]',
      '[RELEVANT COURSE 03]',
      '[RELEVANT COURSE 04]',
    ],
    interests: [
      '[ACADEMIC INTEREST 01]',
      '[ACADEMIC INTEREST 02]',
      '[QUESTION YOU KEEP COMING BACK TO]',
    ],
  },
  personalInterests: [
    '[INTEREST OUTSIDE CLASS 01]',
    '[INTEREST OUTSIDE CLASS 02]',
    '[A SMALL THING YOU LOVE]',
  ],
  nextCuriosities: [
    '[SOMETHING YOU WANT TO TRY]',
    '[A QUESTION YOU WANT TO FOLLOW]',
  ],
  practicedSkills: [
    '[PROGRAMMING LANGUAGE OR TECHNICAL SKILL]',
    '[ANOTHER SKILL YOU HAVE PRACTICED]',
    '[A TOOL YOU CAN DESCRIBE USING]',
  ],
  tools: [
    '[SOFTWARE / TOOL 01]',
    '[SOFTWARE / TOOL 02]',
    '[SOFTWARE / TOOL 03]',
  ],
  currentlyLearning: [
    '[TECHNOLOGY OR IDEA YOU ARE LEARNING]',
    '[A SUBJECT YOU WANT TO EXPLORE]',
    '[A SKILL YOU ARE WORKING ON]',
  ],
  activities: [
    {
      category: '[CLUB / STUDENT COMMUNITY]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What did you take part in, help with, or learn?]',
    },
    {
      category: '[HACKATHON / COMPETITION]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What did you try, build, or discover?]',
    },
    {
      category: '[WORKSHOP / COLLEGE EVENT]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What stayed with you afterward?]',
    },
    {
      category: '[VOLUNTEERING / LEADERSHIP / INTERNSHIP]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[Add a small detail that makes this experience yours.]',
    },
  ] as StudentActivity[],
  achievements: [
    {
      category: '[AWARD / ACADEMIC RECOGNITION]',
      title: '[MILESTONE OR RECOGNITION]',
      organization: '[ORGANIZATION / DEPARTMENT]',
      year: '[YEAR]',
    },
    {
      category: '[CERTIFICATION / COURSE]',
      title: '[CERTIFICATE OR COURSE NAME]',
      organization: '[ISSUING ORGANIZATION]',
      year: '[YEAR]',
    },
    {
      category: '[COMPETITION / PUBLICATION]',
      title: '[PARTICIPATION OR CONTRIBUTION]',
      organization: '[EVENT / PUBLICATION]',
      year: '[YEAR]',
    },
    {
      category: '[PERSONAL OR ACADEMIC MILESTONE]',
      title: '[A MOMENT YOU ARE PROUD OF]',
      organization: '[OPTIONAL CONTEXT]',
      year: '[YEAR]',
    },
  ] as StudentMilestone[],
  bioQuote: '[A thought, question, or phrase that feels like you.]',
  bioParagraphs: [
    '[What kinds of questions, materials, or ideas pull you into a project?]',
    '[Share a moment from your college journey, what motivates you, or what you hope to explore next.]',
  ],
  socials: [
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Instagram', url: '#' },
  ] as SocialLinkItem[],
};

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'academic-project',
    code: 'IMAGE SLOT // 01',
    title: '[ACADEMIC PROJECT TITLE]',
    year: '[YEAR]',
    category: 'Academic project',
    shortDescription: '[In one sentence, describe the idea or problem you explored.]',
    idea: '[What question, brief, or problem started this project?]',
    contribution: '[What did you personally research, design, build, or present?]',
    context: '[COURSE / DEPARTMENT / CLASS]',
    tools: ['[LANGUAGE / SOFTWARE / TOOL]'],
    learning: ['[A skill, idea, or lesson you took away from this project.]'],
    coverImage:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85',
    coverImageAlt: 'Sample landscape image; replace with your academic project',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sample image — replace with a process or research image',
        placeholderLabel: '[ADD A PROCESS OR RESEARCH IMAGE]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sample image — replace with an outcome or detail',
        placeholderLabel: '[ADD AN OUTCOME OR DETAIL IMAGE]',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
  {
    number: '02',
    slug: 'personal-exploration',
    code: 'ARTWORK SLOT // 02',
    title: '[PERSONAL PROJECT TITLE]',
    year: '[YEAR]',
    category: 'Personal exploration',
    shortDescription: '[Introduce a personal idea, experiment, or piece of artwork.]',
    idea: '[What made you curious enough to start this on your own?]',
    contribution: '[Describe the parts you made, explored, or decided for yourself.]',
    context: 'Personal project',
    tools: ['[MATERIAL / SOFTWARE / TOOL]'],
    learning: ['[What would you like to try differently next time?]'],
    coverImage: '/assets/profile/student-portrait-study.webp',
    coverImageAlt: 'Illustrated student character study supplied as artwork',
    galleryImages: [
      {
        src: '/assets/profile/student-study-notebook.webp',
        caption: 'Character study — notebook pose',
        placeholderLabel: '[ADD A PROCESS IMAGE OR DETAIL]',
        fit: 'contain',
      },
      {
        src: '/assets/profile/student-study-laptop.webp',
        caption: 'Character study — working pose',
        placeholderLabel: '[ADD A PROCESS IMAGE OR DETAIL]',
        fit: 'contain',
      },
      {
        src: '/assets/profile/student-study-reading.webp',
        caption: 'Character study — reading pose',
        placeholderLabel: '[ADD A PROCESS IMAGE OR DETAIL]',
        fit: 'contain',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
  {
    number: '03',
    slug: 'technical-experiment',
    code: 'IMAGE SLOT // 03',
    title: '[TECHNICAL EXPERIMENT TITLE]',
    year: '[YEAR]',
    category: 'Technical experiment',
    shortDescription: '[Describe a small thing you wanted to test, automate, or understand.]',
    idea: '[What did you want to find out or make easier?]',
    contribution: '[What did you implement, test, or troubleshoot yourself?]',
    context: '[CLASS / LAB / SELF-DIRECTED]',
    tools: ['[PROGRAMMING LANGUAGE]', '[FRAMEWORK OR TOOL]'],
    learning: ['[What worked, what did not, and what did you learn?]'],
    coverImage:
      'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1800&q=85',
    coverImageAlt: 'Sample still-life image; replace with your technical project',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sample image — replace with a screenshot or diagram',
        placeholderLabel: '[ADD A SCREENSHOT OR DIAGRAM]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sample image — replace with another project detail',
        placeholderLabel: '[ADD ANOTHER PROJECT DETAIL]',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
  {
    number: '04',
    slug: 'research-and-innovation',
    code: 'IMAGE SLOT // 04',
    title: '[RESEARCH / HACKATHON PROJECT]',
    year: '[YEAR]',
    category: 'Research & innovation',
    shortDescription: '[Share a research question, team challenge, or early-stage idea.]',
    idea: '[What question or opportunity did your team explore?]',
    contribution: '[What was your role, and which part did you take ownership of?]',
    context: '[RESEARCH / HACKATHON / COMPETITION]',
    tools: ['[METHOD / TECHNOLOGY / TOOL]'],
    learning: ['[What did collaboration or research teach you?]'],
    coverImage:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85',
    coverImageAlt: 'Sample image; replace with an image from your research or event',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sample image — replace with notes, sketches, or research',
        placeholderLabel: '[ADD NOTES, SKETCHES, OR RESEARCH]',
      },
      {
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sample image — replace with a result or team moment',
        placeholderLabel: '[ADD A RESULT OR TEAM IMAGE]',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
];
