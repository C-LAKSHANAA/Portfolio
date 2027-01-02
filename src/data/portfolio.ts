export interface ProjectGalleryImage {
  src: string;
  caption: string;
  placeholderLabel: string;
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
  problem: string;
  approach: string;
  contribution: string;
  context: string;
  tools: string[];
  challenges: string;
  result: string;
  learning: string[];
  coverImage: string;
  coverImageAlt: string;
  coverIsSample?: boolean;
  galleryImages: ProjectGalleryImage[];
  videoUrl: string;
  externalUrl: string;
  coverFit?: 'cover' | 'contain';
}

export interface StudentActivity {
  category: string;
  title: string;
  period: string;
  detail: string;
  image?: string;
  imageAlt?: string;
}

export interface StudentMilestone {
  category: string;
  title: string;
  organization: string;
  year: string;
  detail: string;
}

export interface StudentJourneyMoment {
  category: string;
  title: string;
  period: string;
  detail: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export const PORTFOLIO_PROFILE = {
  fullName: '[FULL NAME]',
  preferredName: '[PREFERRED NAME]',
  title: 'COLLEGE STUDENT · [DEGREE + BRANCH]',
  intro:
    "I'm a [CURRENT YEAR] student studying [DEGREE] in [BRANCH] at [COLLEGE] in [LOCATION]. Lately, I've been curious about [INTEREST] and learning by making.",
  location: '[CITY, COUNTRY]',
  email: '[YOUR EMAIL ADDRESS]',
  explorationUpdated: '[MONTH YEAR]',
  profileImage: '/assets/profile/student-portrait.webp',
  academics: {
    degree: '[DEGREE]',
    college: '[COLLEGE NAME]',
    university: '[UNIVERSITY NAME]',
    department: '[BRANCH / DEPARTMENT]',
    academicYear: '[CURRENT YEAR OF STUDY]',
    graduationYear: '[EXPECTED GRADUATION YEAR]',
    coursework: [
      '[A CLASS YOU KEEP THINKING ABOUT]',
      '[A COURSE THAT CHANGED YOUR PERSPECTIVE]',
      '[A SUBJECT YOU WANT TO GO DEEPER ON]',
      '[SOMETHING YOU WANT TO LEARN NEXT]',
    ],
    interests: [
      '[AN IDEA THAT KEEPS PULLING YOU IN]',
      '[A QUESTION YOU ARE FOLLOWING]',
      '[A CONNECTION YOU WANT TO UNDERSTAND]',
    ],
  },
  personalInterests: [
    '[SOMETHING YOU ENJOY OUTSIDE CLASS]',
    '[A HOBBY OR COMMUNITY THAT MATTERS TO YOU]',
    '[A SMALL THING THAT ALWAYS MAKES YOUR DAY]',
  ],
  nextCuriosities: [
    '[SOMETHING YOU WOULD LIKE TO TRY NEXT]',
    '[A QUESTION YOU ARE STILL TURNING OVER]',
  ],
  practicedSkills: [
    '[A SKILL YOU HAVE USED IN CLASS OR A PROJECT]',
    '[A SKILL YOU ARE GETTING MORE COMFORTABLE WITH]',
    '[A THING YOU CAN NOW DO THAT ONCE FELT NEW]',
  ],
  tools: [
    '[A TOOL YOU HAVE ACTUALLY USED]',
    '[ANOTHER TOOL FROM CLASS OR A PROJECT]',
    '[A TOOL YOU ARE LEARNING NOW]',
  ],
  currentlyLearning: [
    '[A TECHNOLOGY YOU ARE LEARNING]',
    '[A SUBJECT YOU WANT TO UNDERSTAND BETTER]',
    '[A SKILL YOU ARE PRACTISING THIS TERM]',
  ],
  experiments: [
    '[A SMALL THING YOU ARE TRYING OUT ON YOUR OWN]',
    '[A HALF-FINISHED IDEA ON YOUR DESK]',
  ],
  nextBuilds: [
    '[A PROJECT YOU WOULD LIKE TO TRY]',
    '[A QUESTION YOU WOULD LIKE TO MAKE SOMETHING FROM]',
  ],
  activities: [
    {
      category: '[CLUB / STUDENT COMMUNITY]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What did you do there, and what do you remember most?]',
    },
    {
      category: '[HACKATHON / COMPETITION]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What did you try, build, or learn alongside other people?]',
    },
    {
      category: '[WORKSHOP / COLLEGE EVENT]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What idea or moment did you carry home afterward?]',
    },
    {
      category: '[VOLUNTEERING / LEADERSHIP / INTERNSHIP]',
      title: '[YOUR ROLE OR CONTRIBUTION]',
      period: '[TERM / YEAR]',
      detail: '[What was your part, and what did the experience teach you?]',
    },
  ] as StudentActivity[],
  journey: [
    {
      category: 'The beginning',
      title: '[STARTING COLLEGE / FIRST TERM]',
      period: '[YEAR / TERM]',
      detail: '[Where did you begin, and what do you remember about that first term?]',
    },
    {
      category: 'A moment in class',
      title: '[ACADEMIC MILESTONE]',
      period: '[YEAR / TERM]',
      detail: '[What did you work through, notice, or understand in a new way?]',
    },
    {
      category: 'First big idea',
      title: '[FIRST MAJOR PROJECT]',
      period: '[YEAR]',
      detail: '[What did you set out to make, and what did the first version look like?]',
    },
  ] as StudentJourneyMoment[],
  achievements: [
    {
      category: '[AWARD / ACADEMIC MILESTONE]',
      title: '[WHAT YOU WORKED TOWARD]',
      organization: '[ORGANIZATION / DEPARTMENT]',
      year: '[YEAR]',
      detail: '[What did this ask of you, and what did you take away from it?]',
    },
    {
      category: '[CERTIFICATION / COURSE]',
      title: '[COURSE OR CERTIFICATE NAME]',
      organization: '[ISSUING ORGANIZATION]',
      year: '[YEAR]',
      detail: '[What did you learn or want to explore further?]',
    },
    {
      category: '[COMPETITION / PUBLICATION]',
      title: '[PARTICIPATION OR CONTRIBUTION]',
      organization: '[EVENT / PUBLICATION]',
      year: '[YEAR]',
      detail: '[What was your part, and what do you remember about the day?]',
    },
    {
      category: '[PERSONAL / ACADEMIC MILESTONE]',
      title: '[A MOMENT THAT MATTERED TO YOU]',
      organization: '[OPTIONAL CONTEXT]',
      year: '[YEAR]',
      detail: '[Why have you kept this moment with you?]',
    },
  ] as StudentMilestone[],
  bioQuote: '[A line in your own words: a question, a thought, or something you often say.]',
  bioParagraphs: [
    '[What do you find yourself noticing, collecting, or asking about?]',
    '[Tell one small story from college, or share what you hope to try next.]',
  ],
  socials: [
    { label: 'GitHub', url: '[ADD PROFILE URL]' },
    { label: 'LinkedIn', url: '[ADD PROFILE URL]' },
    { label: 'Instagram', url: '[ADD PROFILE URL]' },
  ] as SocialLinkItem[],
};

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'academic-project',
    code: 'PROJECT NOTE / 01',
    title: '[A PROJECT FROM CLASS]',
    year: '[YEAR]',
    category: 'Academic project',
    shortDescription: '[A class project that began with a question about ...]',
    idea: '[What made you choose this project?]',
    problem: '[What part of the topic needed a closer look?]',
    approach: '[What did you try first, and how did the work change as you went?]',
    contribution: '[Which parts did you take on yourself?]',
    context: '[COURSE / DEPARTMENT / CLASS]',
    tools: ['[LANGUAGE / SOFTWARE / TOOL]'],
    challenges: '[What slowed you down, and what did you try next?]',
    result: '[What did you make, show, test, or find out?]',
    learning: ['[What do you know now that you did not know before?]'],
    coverImage:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85',
    coverImageAlt: 'Sample landscape image; replace with an image from your project',
    coverIsSample: true,
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530851072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
        caption: 'SAMPLE / PROCESS',
        placeholderLabel: '[REPLACE WITH A SKETCH OR PROCESS PHOTO]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
        caption: 'SAMPLE / OUTCOME',
        placeholderLabel: '[REPLACE WITH A PHOTO OR SCREENSHOT OF THE OUTCOME]',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
  {
    number: '02',
    slug: 'personal-exploration',
    code: 'PROJECT NOTE / 02',
    title: '[A PERSONAL PROJECT]',
    year: '[YEAR]',
    category: 'Personal exploration',
    shortDescription: '[Something you started because you wanted to find out ...]',
    idea: '[Where did the first idea come from?]',
    problem: '[What small need, question, or itch did you want to explore?]',
    approach: '[How did you play with the idea before settling on a direction?]',
    contribution: '[What did you make or decide yourself?]',
    context: 'Personal project',
    tools: ['[MATERIAL / SOFTWARE / TOOL]'],
    challenges: '[What took more than one try?]',
    result: '[What exists now, even if it is still unfinished?]',
    learning: ['[What would you do differently if you picked this up tomorrow?]'],
    coverImage: '/assets/profile/student-study-laptop.webp',
    coverImageAlt: 'One cropped illustration of a student working at a laptop',
    coverFit: 'contain',
    galleryImages: [],
    videoUrl: '',
    externalUrl: '',
  },
  {
    number: '03',
    slug: 'technical-experiment',
    code: 'PROJECT NOTE / 03',
    title: '[A TECHNICAL EXPERIMENT]',
    year: '[YEAR]',
    category: 'Technical experiment',
    shortDescription: '[A small test to help you understand ...]',
    idea: '[What were you hoping to understand or make easier?]',
    problem: '[What was still unclear when you began?]',
    approach: '[What did you test, change, and try again?]',
    contribution: '[What did you build, debug, or figure out yourself?]',
    context: '[CLASS / LAB / SELF-DIRECTED]',
    tools: ['[PROGRAMMING LANGUAGE]', '[FRAMEWORK OR TOOL]'],
    challenges: '[Where did you get stuck, and what helped you get moving again?]',
    result: '[What worked, what did not, or what is your next question?]',
    learning: ['[What surprised you once you tried it for yourself?]'],
    coverImage:
      'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1800&q=85',
    coverImageAlt: 'Sample still life; replace with a screenshot or image from your experiment',
    coverIsSample: true,
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
        caption: 'SAMPLE / NOTES',
        placeholderLabel: '[REPLACE WITH A NOTE, SKETCH, OR DIAGRAM]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80',
        caption: 'SAMPLE / TEST',
        placeholderLabel: '[REPLACE WITH A SCREENSHOT OF A TEST]',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
  {
    number: '04',
    slug: 'research-and-innovation',
    code: 'PROJECT NOTE / 04',
    title: '[A TEAM PROJECT]',
    year: '[YEAR]',
    category: 'Team project / competition',
    shortDescription: '[A shared project for a class, club, or competition about ...]',
    idea: '[What was the brief, question, or challenge?]',
    problem: '[What did your team decide was worth solving?]',
    approach: '[How did the group share ideas and turn one into a first version?]',
    contribution: '[Which part was yours, and who did you work with?]',
    context: '[RESEARCH / HACKATHON / COMPETITION]',
    tools: ['[METHOD / TECHNOLOGY / TOOL]'],
    challenges: '[What got difficult, and how did the team respond?]',
    result: '[What did the team make, share, or learn?]',
    learning: ['[What did working with other people teach you?]'],
    coverImage:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85',
    coverImageAlt: 'Sample image; replace with a photo of your team or project',
    coverIsSample: true,
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530851072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
        caption: 'SAMPLE / THE BRIEF',
        placeholderLabel: '[REPLACE WITH NOTES OR SKETCHES FROM THE BRIEF]',
      },
      {
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        caption: 'SAMPLE / THE TEAM',
        placeholderLabel: '[REPLACE WITH A PHOTO OF THE TEAM OR WHAT YOU MADE]',
      },
    ],
    videoUrl: '',
    externalUrl: '',
  },
];
