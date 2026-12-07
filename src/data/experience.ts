export type TimelineKind = 'work' | 'school' | 'certificate'

export type TimelineItem = {
  id: string
  kind: TimelineKind
  date: string
  title: string
  subtitle?: string
  body: string[]
  links?: { label: string; href: string }[]
}

/** Reused from the previous About page — no invented employers or dates. */
export const timeline: TimelineItem[] = [
  {
    id: 'observepoint',
    kind: 'work',
    date: 'Jan 2025 – Current',
    title: 'Software Engineer, Special Projects — ObservePoint',
    subtitle: 'Pleasant Grove, UT',
    body: [
      'ObservePoint — data governance for websites.',
      'Help users govern their websites.',
    ],
    links: [{ label: 'ObservePoint', href: 'https://www.observepoint.com/' }],
  },
  {
    id: 'innosys',
    kind: 'work',
    date: 'Feb 2024 – Dec 2024',
    title: 'Full-Stack Intern — InnoSys, Inc',
    subtitle: 'Salt Lake City, UT',
    body: [
      'iLumens, LLC — IoT sensor and controls company.',
      'Developed and managed cloud-based IoT applications with React, TypeScript, Python, and Django.',
      'Built communication with the Astarte database and RESTful APIs for ESP devices for real-time monitoring and control.',
      'Managed real-time data streams and visualization tools.',
      'Worked in an Agile start-up environment with iterative development, CI, and sprint reviews.',
    ],
    links: [{ label: 'iLumens', href: 'https://www.ilumens.com/' }],
  },
  {
    id: 'dasoni',
    kind: 'work',
    date: 'June 2024 – September 2024',
    title: 'Android Developer — Dasoni Co, Ltd',
    subtitle: 'Remote, Republic of Korea',
    body: [
      'Developed and enhanced UI/UX for MusicMate, a government-supported Android app that helps individuals with intellectual disabilities discover and train musical abilities through game-like interactions.',
      'Implemented accessible features using Firebase.',
    ],
    links: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/l879seOVPf0LIijH7miIE3/%EB%AE%A4%EC%A7%81%EB%A9%94%EC%9D%B4%ED%8A%B8?node-id=0-1',
      },
    ],
  },
  {
    id: 'gemini',
    kind: 'certificate',
    date: 'August 2024',
    title: 'Google Gemini API Competition',
    subtitle: 'Automated Education Program — .NET (C#), MsSQL',
    body: [
      'Built a program that accepts PDFs or text, analyzes key vocabulary, provides definitions, and generates practice exams.',
      'Integrated Gemini into a notebook concept for social note sharing and independent study.',
    ],
  },
  {
    id: 'utah',
    kind: 'school',
    date: 'August 2020 – December 2024',
    title: 'University of Utah, Salt Lake City, UT',
    subtitle: "Bachelor's Degree — B.S. in Computer Science",
    body: ["Dean's List for all semesters."],
  },
  {
    id: 'gameday',
    kind: 'certificate',
    date: 'February 24, 2023',
    title: 'Super Bowl Game Day Analytics Challenge',
    subtitle: 'Certificate of Participation — Information Systems',
    body: [
      'Analyzed Super Bowl commercial tweets from the Twitter API with Python for sentiment and return on ad spend.',
      'Designed visualizations and dashboards in Tableau and Tableau Prep for a panel of judges.',
    ],
  },
  {
    id: 'goldman',
    kind: 'certificate',
    date: 'January 8, 2023',
    title: 'Goldman Sachs Fintech Engineering Virtual Experience Program',
    subtitle: 'Certificate of Completion',
    body: [
      'Covered basic cryptography, password cracking, and engineering skills (HashCat).',
    ],
  },
  {
    id: 'dpque',
    kind: 'work',
    date: '2021 – 2023',
    title: 'Software QC Intern — DPQUE LLC',
    subtitle: 'Orem, UT',
    body: [
      'DPQUE.com — cloud-based digital signage platform.',
      'CrownCertificate.com — protection plan for crown treatment.',
      'Collaborated with product and engineering to understand web app features and architecture.',
      'Identified and analyzed defects and carried out testing.',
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

export const skills = {
  languages:
    'JavaScript, TypeScript, C/C++, C#, Python, Java, Kotlin, SQL, HTML/CSS',
  frameworks: 'React.js, Angular, Node.js, Django, Spring, TailwindCSS',
  dataCloud:
    'MySQL, MsSQL, PostgreSQL, Amazon Web Services (AWS), Google Cloud Platform (GCP), Firebase',
  tools:
    'VS Code, Android Studio, Docker, CI/CD, CircleCI, Swagger Hub, OpenAPI, Postman, Unity',
}

export type Course = { course: string; description: string }

export const courses: Course[] = [
  {
    course: 'CS 5360 - Virtual Reality',
    description:
      'C#, Unity, VSCode — Human interfaces; position tracking; hardware/software for virtual environments; networking; telerobotics; applications.',
  },
  {
    course: 'CS 4530 - Mobile App Programming',
    description:
      'Kotlin, Android Studio — Native apps, UI layout, persistence, networking, REST, OpenGL, architecture patterns.',
  },
  {
    course: 'CS 4500 - Senior Capstone Project',
    description:
      'Team software systems with disciplined engineering practice, demos, and documentation.',
  },
  {
    course: 'CS 4440 - Computer Security',
    description:
      'Security mindset; crypto, protocols, threats and defenses for software, systems, and networks.',
  },
  {
    course: 'CS 4400 - Computer Systems',
    description:
      'C, Assembly — Machine-level programs, performance, memory hierarchy, concurrency, networking.',
  },
  {
    course: 'CS 4150 - Algorithms',
    description:
      'Trees, heaps, graphs, DP, complexity, NP-completeness beyond CS 2420.',
  },
  {
    course: 'CS 4000 - Senior Capstone Design',
    description:
      'Team formation, project planning, UI/architecture, prototype ahead of CS 4500.',
  },
  {
    course: 'CS 3810 - Computer Organization',
    description:
      'MIPS assembly, MARS — ISA, pipelining, memory, I/O, parallel machines.',
  },
  {
    course: 'CS 3540 - Designing Human-Centered Systems',
    description:
      'Iterative design, prototyping, visual design, evaluation, accessibility, input/output.',
  },
  {
    course: 'CS 3520 - Programming Languages',
    description:
      'Shplait, DrRacket — Grammars, interpreters, scope, evaluation order, type systems.',
  },
  {
    course: 'CS 3505 - Software Practices 2',
    description: 'C++, Qt Creator — UML, team agile project.',
  },
  {
    course: 'CS 3500 - Software Practice',
    description:
      'C#, MAUI — Large systems, testing, process, tools, team development.',
  },
  {
    course: 'CS 3390 - Ethics in Data Science',
    description:
      'Ethical issues across the data analysis pipeline; case studies.',
  },
  {
    course: 'CS 3100 - Models of Computation',
    description:
      'Turing machines, PDAs, finite automata, boolean satisfiability.',
  },
  {
    course: 'CS 3130 - Engineering Probability and Statistics',
    description: 'Probability and statistics for engineering applications.',
  },
  {
    course: 'CS 3020 - Research Forum',
    description: 'Faculty and guest talks on unsolved problems in CS.',
  },
  {
    course: 'CS 3011 - Industry Forum',
    description:
      'Industry speakers on professionalism, ethics, careers, contemporary issues.',
  },
  {
    course: 'CS 2420 - Algorithms & Data Structures',
    description:
      'Java — Classical algorithms and data structures with space/time analysis.',
  },
  {
    course: 'CS 2100 - Discrete Structures',
    description:
      'Logic, sets, functions, relations, induction, graphs, probability for CS.',
  },
  {
    course: 'CS 1410 - Object-Oriented Programming',
    description: 'Java — OOP beyond CS 1400.',
  },
  {
    course: 'CS 1030 - Foundation of CS',
    description: 'Gentle introduction to how computers and programs work.',
  },
  {
    course: 'MATH 1210 - Calculus 1',
    description: 'Limits, derivatives, integrals, Fundamental Theorem.',
  },
  {
    course: 'MATH 1220 - Calculus 2',
    description: 'Techniques of integration, series, differential equations.',
  },
  {
    course: 'MATH 2270 - Linear Algebra',
    description:
      'Linear systems, vector spaces, eigenvalues, least squares — theory and lab.',
  },
]

/** Content gaps for Seojun to fill — not invented. */
export const contentGaps = [
  'Richer ObservePoint bullet points (impact, systems, stack) beyond the current one-liner.',
  'Direct GitHub or design-doc URLs for Pantry Helper (old site pointed at a local PDF).',
  'Confirm whether Game Day white paper / infographic should be re-hosted or linked elsewhere.',
  'Updated résumé PDF if the copy in public/docs/Resume.pdf is stale.',
  'Optional headshot or desk photo assets if a photographic sticky is desired later.',
]
