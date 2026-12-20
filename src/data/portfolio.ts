export interface SkillGroup {
  id: string;
  label: string;
  category: 'technical' | 'strengths' | 'certifications';
  items: string[];
  note: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  status: string;
}

export interface ExperienceEntry {
  id: string;
  duration: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  focusAreas: string[];
}

export interface ShowcaseItem {
  id: string;
  category: 'Project' | 'Training' | 'Foundations';
  title: string;
  subtitle: string;
  meta: string;
  image: string;
  imageAlt: string;
  summary: string;
  details: string[];
  tools: string[];
  featured?: boolean;
  interactiveDemo?: boolean;
  repoUrl?: string;
  repoLabel?: string;
}

export const RESUME_PDF_URL =
  '/assets/aistudio/Likitha_Durgam_Resume-19__1___3___1__6461516c.pdf';

export const ASSETS = {
  heroStudio: '/src/assets/images/likitha_hero_studio_1797744070935.jpg',
  heroTalkOpen: '/src/assets/images/likitha_hero_talk_open_1797747724104.jpg',
  heroTalkMid: '/src/assets/images/likitha_hero_talk_mid_1797747724186.jpg',
  heroBlink: '/src/assets/images/likitha_hero_blink_1797747723728.jpg',
  portrait: '/assets/aistudio/likitha-photo_24dc4c8b.jpg',
  rakshakVisual: '/src/assets/images/rakshak_portal_visual_1797744072520.jpg',
  tataVisual: '/src/assets/images/tata_training_visual_1797744075034.jpg',
  promptDbmsVisual: '/src/assets/images/prompt_dbms_visual_1797744071975.jpg',
};

export const PROFILE = {
  firstName: 'Likitha',
  fullName: 'Likitha Durgam',
  role: 'Aspiring Software Developer',
  tagline: 'Python, DBMS & Prompt Engineering',
  location: 'India',
  availability: 'Open to opportunities',
  stage: 'B.Tech CS, 3rd Year',
  phone: '+91 9182586250',
  phoneHref: 'tel:+919182586250',
  email: 'likithadurgam90@gmail.com',
  linkedinLabel: 'linkedin.com/in/likitha-durgam-3197a93b1',
  linkedinUrl: 'https://www.linkedin.com/in/likitha-durgam-3197a93b1',
  githubLabel: 'github.com/likithadurgam90',
  githubUrl: 'https://github.com/likithadurgam90',
  heroSummary:
    'Computer Science undergraduate with a Diploma in CST and 5 months of industrial training at Tata Electronics System Solutions. Focused on Python, relational databases, and LLM-assisted applications.',
  voiceIntro:
    "Hi, I’m Likitha Durgam, an aspiring software developer and Computer Science student. I’m passionate about Python, problem-solving, and building meaningful applications. Welcome to my portfolio. Let’s explore my journey!",
  aboutParagraphs: [
    'I am currently pursuing my Bachelor of Technology in Computer Science (3rd Year) at Srinivasa Ramanujan Institute of Technology, building on a completed Diploma in Computer Science and Technology from Sir CV Raman Institute of Technology.',
    'Alongside academic coursework, I completed a 5-month industrial training program at Tata Electronics System Solutions in Bangalore, where I developed practical habits around structured workflows, documentation, and cross-team collaboration. I applied my core development and database fundamentals to build Rakshak AI, a centralized complaint management portal enhanced with prompt engineering concepts.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    category: 'technical',
    items: ['Python', 'Java (applied in Rakshak AI)', 'Software Development Fundamentals'],
    note: 'Core logic, structured problem solving, and application flow design.',
  },
  {
    id: 'databases',
    label: 'Databases',
    category: 'technical',
    items: ['Database Management Systems (DBMS)', 'SQL (basic)', 'Structured Data Modeling'],
    note: 'Organizing reliable records for tracking and retrieval.',
  },
  {
    id: 'ai-llms',
    label: 'AI & LLMs',
    category: 'technical',
    items: ['Prompt Engineering', 'Large Language Models (basic)', 'Response Automation Concepts'],
    note: 'Designing clear, structured prompts to assist application workflows.',
  },
  {
    id: 'core-focus',
    label: 'Core Focus',
    category: 'technical',
    items: ['Software Development', 'Problem Solving', 'Application Design'],
    note: 'Translating user needs into clear, maintainable software.',
  },
  {
    id: 'continuous-learning',
    label: 'Continuous Learning',
    category: 'strengths',
    items: ['Python', 'DBMS', 'LLMs'],
    note: 'Quick to pick up new tools, languages, and emerging technologies.',
  },
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    category: 'strengths',
    items: ['Logical Analysis', 'Structured Design'],
    note: 'Applies logical, structured thinking to design and build functional solutions.',
  },
  {
    id: 'adaptability',
    label: 'Adaptability',
    category: 'strengths',
    items: ['Academic Projects', 'Industrial Training'],
    note: 'Comfortable working across academic builds and real-world corporate environments.',
  },
  {
    id: 'communication',
    label: 'Communication',
    category: 'strengths',
    items: ['Technical Explanation', 'Team Collaboration'],
    note: 'Able to clearly explain technical ideas and collaborate effectively within a team.',
  },
  {
    id: 'cert-prompt',
    label: 'Prompt Engineering',
    category: 'certifications',
    items: ['Certified Coursework'],
    note: 'Structured instruction design, context framing, and LLM response quality.',
  },
  {
    id: 'cert-dbms',
    label: 'Database Management System (DBMS)',
    category: 'certifications',
    items: ['Certified Coursework'],
    note: 'Relational fundamentals, structured schema concepts, and SQL querying.',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Bachelor of Technology (B.Tech) — Computer Science',
    institution: 'Srinivasa Ramanujan Institute of Technology',
    status: 'Pursuing · 3rd Year',
  },
  {
    degree: 'Diploma in Computer Science and Technology',
    institution: 'Sir CV Raman Institute of Technology',
    status: 'Completed',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'tata-electronics',
    duration: '5 Months',
    role: 'Diploma Industrial Trainee',
    organization: 'Tata Electronics System Solutions',
    location: 'Bangalore, India',
    summary:
      'Completed a hands-on industrial training program offering direct exposure to enterprise workflows, engineering systems, and disciplined professional work practices.',
    highlights: [
      'Gained practical exposure to real-world industry workflows, systems, and day-to-day operational practices inside a corporate electronics environment.',
      'Built a strong foundational understanding of structured processes, clear documentation standards, and cross-team collaboration.',
      'Practiced adapting technical fundamentals learned in diploma coursework to structured, team-oriented engineering settings.',
    ],
    focusAreas: ['Industry Workflows', 'Structured Documentation', 'Cross-Team Collaboration', 'Systems Exposure'],
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'rakshak-ai',
    category: 'Project',
    title: 'Rakshak AI',
    subtitle: 'Centralized Complaint Management Portal',
    meta: 'Project · Java · DBMS · Prompt Engineering · LLMs',
    image: ASSETS.rakshakVisual,
    imageAlt: 'Architectural dark data visualization representing Rakshak AI complaint tracking and response flows',
    summary:
      'Designed and developed a centralized complaint management portal enabling users to raise, track, and resolve complaints with structured data storage and LLM-assisted response concepts.',
    details: [
      'Designed and developed a centralized platform so users can submit, monitor, and resolve complaints through a clear end-to-end flow.',
      'Applied Java and database management concepts to implement core application logic and maintain structured complaint records.',
      'Explored prompt engineering and Large Language Model (LLM) concepts to enhance automated response handling and triage clarity.',
    ],
    tools: ['Java', 'Database Management Systems (DBMS)', 'SQL (basic)', 'Prompt Engineering', 'LLM Concepts'],
    featured: true,
    interactiveDemo: true,
    repoUrl: 'https://github.com/likithadurgam90/Rakshak-ai',
    repoLabel: 'github.com/likithadurgam90/Rakshak-ai',
  },
  {
    id: 'tata-industrial-training',
    category: 'Training',
    title: 'Industrial Systems Training',
    subtitle: 'Tata Electronics System Solutions — Bangalore',
    meta: 'Training · 5 Months · Operations & Documentation',
    image: ASSETS.tataVisual,
    imageAlt: 'Modern electronics engineering studio workspace lit by a warm desk lamp',
    summary:
      'Five-month diploma industrial training program building familiarity with structured corporate workflows, systems practices, documentation, and team collaboration.',
    details: [
      'Worked within structured industrial environments in Bangalore over a 5-month training tenure.',
      'Observed and practiced enterprise workflow discipline, technical documentation, and clear status communication.',
      'Collaborated across teams, strengthening adaptability between academic theory and practical execution.',
    ],
    tools: ['Structured Processes', 'Technical Documentation', 'Cross-Team Collaboration', 'Systems Exposure'],
  },
  {
    id: 'prompt-dbms-foundations',
    category: 'Foundations',
    title: 'Prompt Engineering & DBMS',
    subtitle: 'Certified Technical Foundations',
    meta: 'Certifications · SQL · Structured Data · LLMs',
    image: ASSETS.promptDbmsVisual,
    imageAlt: 'Minimalist geometric illustration representing relational database structures and prompt pathways',
    summary:
      'Dual certifications in Prompt Engineering and Database Management Systems backing structured application data design and reliable LLM interaction patterns.',
    details: [
      'Completed certification in Prompt Engineering covering clear prompt formulation, role/context framing, and structured output concepts.',
      'Completed certification in Database Management Systems (DBMS) covering relational modeling, integrity concepts, and SQL basics.',
      'Directly applied both disciplines inside the Rakshak AI complaint portal design.',
    ],
    tools: ['Prompt Engineering', 'DBMS', 'SQL (basic)', 'Python Fundamentals'],
  },
];
