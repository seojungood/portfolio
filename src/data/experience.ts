export type TimelineKind = 'work' | 'school' | 'certificate'

export type TimelineItem = {
  id: string
  kind: TimelineKind
  date: string
  title: string
  subtitle?: string
  body: string[]
  links?: { label: string; href: string }[]
  /** Shown as a callout under the card when set. */
  note?: string
}

/**
 * Content grounded in the uploaded résumé
 * (`uploads/Seojun-Chung-Software Engineer.pdf`, Dec 2026).
 * Wording is paraphrased for the desk UI — not copied from the résumé.
 * Items kept from the old site but missing on that résumé are flagged in
 * `resumeVsRepoNotes`.
 */
export const timeline: TimelineItem[] = [
  {
    id: 'observepoint',
    kind: 'work',
    date: 'Jan 2025 – Present',
    title: 'Software Engineer, Special Projects — ObservePoint',
    subtitle: 'Pleasant Grove, UT / Remote',
    body: [
      'Customer API keys — create, rotate, expire, keep the old ones working while you switch.',
      'Audit/data path work in Java/Kotlin (Spring Boot). Crawls and cookie checks feel snappier.',
      'Accessibility pass with axe-core / WCAG 2.1 AA on customer-facing screens, plus a process the team can rerun.',
      'Timezone cleanup across services so clocks stop arguing.',
      'Support tools for email suppressions and SES diagnostics (rate limits included).',
      'Site Census: optional custom headers and user agents for trickier crawls.',
      'Odds and ends: KMS, Secrets Manager, webhook signatures; Angular/TypeScript in admin and onboarding.',
      'Rule-builder autocomplete that used to drag — loads quick now, without pestering the backend.',
      'Hackathon 2025 (Most Impactful & People’s Choice): Journey Builder that rebuilds flows from screen recordings.',
    ],
    links: [{ label: 'ObservePoint', href: 'https://www.observepoint.com/' }],
    note: 'Heading to Backend in December 2026. Résumé still shows Special Projects (Jan 2025 – Present).',
  },
  {
    id: 'innosys',
    kind: 'work',
    date: 'Feb 2024 – Dec 2024',
    title: 'Full Stack Intern — InnoSys, Inc. (iLumens LLC)',
    subtitle: 'Salt Lake City, UT',
    body: [
      'Django APIs for building IoT data — a few hundred devices, plenty of daily events.',
      'Schemas and live pipelines so facility dashboards stay light on their feet.',
    ],
    links: [{ label: 'iLumens', href: 'https://www.ilumens.com/' }],
  },
  {
    id: 'dasoni',
    kind: 'work',
    date: 'Jun 2024 – Sep 2024',
    title: 'Android Developer — Dasoni Co., Ltd.',
    subtitle: 'Remote, South Korea',
    body: [
      'Firebase sync for MusicMate — a government-backed learning app for people with intellectual disabilities.',
      'Compose UI and Android accessibility bits so the flows stay usable.',
    ],
    links: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/l879seOVPf0LIijH7miIE3/%EB%AE%A4%EC%A7%81%EB%A9%94%EC%9D%B4%ED%8A%B8?node-id=0-1',
      },
    ],
  },
  {
    id: 'utah',
    kind: 'school',
    date: 'Aug 2020 – Dec 2024',
    title: 'University of Utah, Salt Lake City',
    subtitle: 'B.S. Computer Science',
    body: [],
  },
  {
    id: 'gemini',
    kind: 'certificate',
    date: 'August 2024',
    title: 'Google Gemini API Competition',
    subtitle: 'Automated Education Program — .NET (C#), MsSQL',
    body: [
      'Upload notes or PDFs, pull out vocab, make practice quizzes.',
      'Shared-notebook idea on top of Gemini.',
    ],
  },
  {
    id: 'gameday',
    kind: 'certificate',
    date: 'February 24, 2023',
    title: 'Super Bowl Game Day Analytics Challenge',
    subtitle: 'Certificate of Participation — Information Systems',
    body: [
      'Looked at Super Bowl ad tweets in Python for sentiment and ad spend signal.',
      'Tableau boards for the judges.',
    ],
  },
  {
    id: 'goldman',
    kind: 'certificate',
    date: 'January 8, 2023',
    title: 'Goldman Sachs Fintech Engineering Virtual Experience Program',
    subtitle: 'Certificate of Completion',
    body: ['Crypto basics and password-cracking lab work (HashCat).'],
  },
  {
    id: 'dpque',
    kind: 'work',
    date: '2021 – 2023',
    title: 'Software QC Intern — DPQUE LLC',
    subtitle: 'Orem, UT',
    body: [
      'QC on DPQUE digital signage and Crown Certificate sites.',
      'Found bugs, tested features, sat with product and engineering.',
    ],
    links: [
      { label: 'DPQUE', href: 'https://www.dpque.com/' },
      { label: 'Crown Certificate', href: 'https://www.crowncertificate.com/' },
    ],
  },
  {
    id: 'orem-hs',
    kind: 'school',
    date: '2016 – 2020',
    title: 'Orem High School, Orem, UT',
    subtitle: 'High School Diploma',
    body: [],
  },
]

/** Skills from the uploaded résumé, grouped for sticky notes. */
export const skills = {
  languages: 'Java, Kotlin, TypeScript, JavaScript, Python, SQL, C/C++, C#',
  frameworks: 'Spring Boot, Angular, React, Node.js, Django, Jetpack Compose',
  dataCloud:
    'AWS, Docker, CircleCI, GCP, PostgreSQL, MySQL, MSSQL, Firebase, REST, OpenAPI/Swagger, CI/CD',
  tools: 'axe-core, WCAG 2.1 AA, New Relic, encryption, webhook security',
}

export type Course = { course: string; description: string }

export const courses: Course[] = [
  {
    course: 'CS 5360 - Virtual Reality',
    description:
      'C#, Unity — VR interfaces, tracking, networking, telerobotics.',
  },
  {
    course: 'CS 4530 - Mobile App Programming',
    description:
      'Kotlin, Android Studio — layouts, persistence, networking, OpenGL.',
  },
  {
    course: 'CS 4500 - Senior Capstone Project',
    description: 'Team project, demos, and write-ups.',
  },
  {
    course: 'CS 4440 - Computer Security',
    description: 'Crypto, protocols, threats and defenses.',
  },
  {
    course: 'CS 4400 - Computer Systems',
    description: 'C, Assembly — performance, memory, concurrency, networking.',
  },
  {
    course: 'CS 4150 - Algorithms',
    description: 'Graphs, heaps, DP, complexity past CS 2420.',
  },
  {
    course: 'CS 4000 - Senior Capstone Design',
    description: 'Planning and prototype ahead of CS 4500.',
  },
  {
    course: 'CS 3810 - Computer Organization',
    description: 'MIPS, pipelining, memory, I/O.',
  },
  {
    course: 'CS 3540 - Designing Human-Centered Systems',
    description: 'Prototyping, evaluation, accessibility.',
  },
  {
    course: 'CS 3520 - Programming Languages',
    description: 'Interpreters, scope, types (Shplait / DrRacket).',
  },
  {
    course: 'CS 3505 - Software Practices 2',
    description: 'C++, Qt — team agile project.',
  },
  {
    course: 'CS 3500 - Software Practice',
    description: 'C#, MAUI — bigger systems and team process.',
  },
  {
    course: 'CS 3390 - Ethics in Data Science',
    description: 'Ethics along the data pipeline.',
  },
  {
    course: 'CS 3100 - Models of Computation',
    description: 'Automata, Turing machines, SAT.',
  },
  {
    course: 'CS 3130 - Engineering Probability and Statistics',
    description: 'Probability and stats for engineering.',
  },
  {
    course: 'CS 3020 - Research Forum',
    description: 'Talks on open problems in CS.',
  },
  {
    course: 'CS 3011 - Industry Forum',
    description: 'Industry guests on careers and practice.',
  },
  {
    course: 'CS 2420 - Algorithms & Data Structures',
    description: 'Java — classic algorithms and structures.',
  },
  {
    course: 'CS 2100 - Discrete Structures',
    description: 'Logic, sets, graphs, induction.',
  },
  {
    course: 'CS 1410 - Object-Oriented Programming',
    description: 'Java OOP.',
  },
  {
    course: 'CS 1030 - Foundation of CS',
    description: 'How computers and programs fit together.',
  },
  {
    course: 'MATH 1210 - Calculus 1',
    description: 'Derivatives and integrals.',
  },
  {
    course: 'MATH 1220 - Calculus 2',
    description: 'Integration techniques and series.',
  },
  {
    course: 'MATH 2270 - Linear Algebra',
    description: 'Linear systems, eigenvalues, least squares.',
  },
]

export const contentGaps = [
  'Backend title / start date after the December 2026 move (résumé still says Special Projects).',
  'Whether Dean’s List should return (removed — not on the uploaded résumé).',
  'Whether DPQUE, Goldman, Gemini, Game Day, and Orem High School stay on About (kept from the old site; not on the uploaded résumé).',
  'Optional phone number on the public site (on résumé; not shown unless asked).',
]

export const resumeVsRepoNotes = [
  'Title: résumé still says Special Projects (Jan 2025 – Present). Seojun asked to note a Backend move in December 2026 — both appear (résumé title + transition note).',
  'ObservePoint location: résumé = Pleasant Grove, UT / Remote. Old About = Pleasant Grove only. Site follows the résumé.',
  'Dasoni: résumé = Jun 2024 – Sep 2024, “Dasoni Co., Ltd.” Old About used longer month names and “Co, Ltd.” Site follows the résumé.',
  'InnoSys title: résumé = Full Stack Intern. Old About = Full-Stack Intern. Site follows the résumé.',
  'Education: résumé has no Dean’s List. Old About claimed it for all semesters — removed until confirmed.',
  'DPQUE, Goldman virtual program, Gemini competition, Game Day certificate, and Orem High School are on the old portfolio but not the uploaded résumé — kept and flagged here.',
  'Contact: résumé lists Bayonne, NJ and +1 541-704-8894. Location shown lightly on About; phone not published.',
]

/** Short sticky blurbs for the home ObservePoint note — not résumé copy. */
export const observepointStickyLines = [
  'Keys, audits, accessibility, and a few platform/security projects.',
  'Moving to Backend in December 2026.',
]
