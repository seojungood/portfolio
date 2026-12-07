export type ProjectLink = { label: string; href: string }

export type Project = {
  id: string
  name: string
  summary: string
  skills: string
  image: string
  featured: boolean
  links: ProjectLink[]
  /** Exact tab label for the Old School file box (optional for featured). */
  tabLabel?: string
}

/** Featured past projects (AegisGate lives on Home as current personal project). */
export const featuredProjects: Project[] = [
  {
    id: 'pantry-helper',
    name: 'Pantry Helper',
    summary: 'Capstone full-stack app for pantry planning and groceries.',
    skills: 'JavaScript, React.js, Node.js, MySQL, AWS EC2 / RDS',
    image: '/projects/pantry-helper.webp',
    featured: true,
    links: [
      { label: 'Demo', href: 'https://www.pantry-helper.com/about' },
      { label: 'Design doc', href: '/docs/PantryHelperDesignDoc.pdf' },
    ],
  },
  {
    id: 'musicmate',
    name: 'MusicMate by Dasoni',
    summary:
      'Android learning app (gov-backed) for people with intellectual disabilities — music discovery and practice.',
    skills: 'Java, Kotlin, Android Studio, Firebase',
    image: '/projects/musicmate.webp',
    featured: true,
    links: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/l879seOVPf0LIijH7miIE3/%EB%AE%A4%EC%A7%81%EB%A9%94%EC%9D%B4%ED%8A%B8?node-id=0-1',
      },
      { label: 'Demo', href: 'https://youtu.be/sn2otse0ado' },
    ],
  },
  {
    id: 'pixel-drawer',
    name: 'Pixel Drawer',
    summary: 'Desktop pixel-art editor built with Qt and C++.',
    skills: 'Qt Creator, C++',
    image: '/projects/pixel-drawer.webp',
    featured: true,
    links: [
      {
        label: 'Code',
        href: 'https://gitfront.io/r/seojungood/7d5LC6SfnN65/pixel-drawer/',
      },
      { label: 'Demo', href: 'https://youtu.be/o6MAB7HMz7c' },
    ],
  },
  {
    id: 'vr-firestrike',
    name: 'VR FireStrike',
    summary: 'Unity VR experience with dual controllers.',
    skills: 'C#, Unity',
    image: '/projects/vr-firestrike.webp',
    featured: true,
    links: [
      { label: 'GitHub', href: 'https://github.com/seojungood/VR-Firestrike' },
      { label: 'Demo', href: 'https://youtu.be/dsrShgEOhGo' },
    ],
  },
]

/**
 * Old School file-box order (front/left → back/right).
 * 11 filled slots on a 12-column tab grid; slot 12 is empty/spare.
 * Dropped from the box (not on Seojun’s list): Android Drawing App.
 */
export const oldSchoolProjects: Project[] = [
  {
    id: 'gemini-edu',
    name: 'Automated Education Program',
    tabLabel: 'Automated Education',
    summary: 'Gemini API competition entry — notes, vocab, practice exams.',
    skills: '.NET (C#), SQL, Gemini API',
    image: '/projects/gemini-edu.webp',
    featured: false,
    links: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/eyv73ksw87mLXSwI2laqyC/%EA%B5%AC%EA%B8%80-Gemini-API-%ED%95%B4%EC%BB%A4%ED%86%A4-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8?node-id=0-1',
      },
    ],
  },
  {
    id: 'unity-dof',
    name: 'Unity — Depth of Perception',
    tabLabel: 'Depth of Perception',
    summary: 'Course assignment on transformations and depth cues.',
    skills: 'C#, Unity',
    image: '/projects/unity-dof.webp',
    featured: false,
    links: [
      {
        label: 'Code',
        href: 'https://gitfront.io/r/seojungood/7UwQWBQzPkKN/assignment-2-transformations-and-depth-perception-seojungood/',
      },
      { label: 'Demo', href: 'https://youtu.be/-NoYFAVE6hQ' },
    ],
  },
  {
    id: 'unity-ffr',
    name: 'Unity — Fixed Foveated Rendering',
    tabLabel: 'Fixed Fove',
    summary: 'Foveated rendering and bloom shader work.',
    skills: 'C#, Shader, Unity',
    image: '/projects/unity-ffr.webp',
    featured: false,
    links: [
      {
        label: 'Code',
        href: 'https://gitfront.io/r/tjwnsgood/UAAmvwMyKoYN/assignment-3-foveated-rendering-seojungood/',
      },
      { label: 'Demo', href: 'https://youtu.be/C26XB8kTuMw' },
    ],
  },
  {
    id: 'gameday',
    name: 'Super Bowl Twitter Analysis',
    tabLabel: 'Super bowl',
    summary: 'Game Day Analytics Challenge — sentiment and ROAS insights.',
    skills: 'Python, Tableau, Tableau Prep',
    image: '/projects/gameday.webp',
    featured: false,
    links: [
      { label: 'White paper', href: '/docs/GameDayWhitePaper.pdf' },
      { label: 'Infographic', href: '/docs/GameDayInfographic.pdf' },
    ],
  },
  {
    id: 'marble',
    name: 'Android Marble Game',
    tabLabel: 'Marble game',
    summary: 'Sensor-driven marble maze.',
    skills: 'Android Studio, Kotlin',
    image: '/projects/marble.webp',
    featured: false,
    links: [{ label: 'Demo', href: 'https://youtu.be/qaz4TH9BXXE' }],
  },
  {
    id: 'icecream',
    name: 'Icecream Making Tutorial',
    tabLabel: 'ice cream maker',
    summary: 'Physics tutorial game with Box2D.',
    skills: 'Qt Creator, C++, Box2D',
    image: '/projects/icecream.webp',
    featured: false,
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/seojungood/Icecream-make-tutorial',
      },
      { label: 'Demo', href: 'https://youtu.be/ymb5l3xP8Z4' },
    ],
  },
  {
    id: 'spreadsheet',
    name: 'Spreadsheet',
    tabLabel: 'spreadsheet',
    summary: 'C# / MAUI spreadsheet engine.',
    skills: 'C#, MAUI, XAML',
    image: '/projects/spreadsheet.webp',
    featured: false,
    links: [
      {
        label: 'Code',
        href: 'https://gitfront.io/r/seojungood/aNVx1mgykFWj/spreadsheet/',
      },
      { label: 'Demo', href: 'https://youtu.be/qKMoC4Z3LO0' },
    ],
  },
  {
    id: 'simon',
    name: 'Simon Game',
    tabLabel: 'simon game',
    summary: 'Classic memory game in Qt/C++.',
    skills: 'Qt Creator, C++',
    image: '/projects/simon.webp',
    featured: false,
    links: [{ label: 'Demo', href: 'https://youtu.be/xqcWQGgMkao' }],
  },
  {
    id: 'social',
    name: 'Social Media App',
    tabLabel: 'social media',
    summary: 'Learning project with Firebase.',
    skills: 'TypeScript, React, HTML/CSS, Firebase',
    image: '/projects/social.webp',
    featured: false,
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/seojungood/Social-Media-Project',
      },
      { label: 'Demo', href: 'https://youtube.com/shorts/cqZWYH93yJg' },
    ],
  },
  {
    id: 'todolist',
    name: 'Todo List (Next.js)',
    tabLabel: 'todo list',
    summary: 'Next.js + Prisma learning app.',
    skills: 'Next.js, TypeScript, Prisma, Tailwind CSS',
    image: '/projects/todolist.webp',
    featured: false,
    links: [
      { label: 'GitHub', href: 'https://github.com/seojungood/TodoList-nextjs' },
      { label: 'Demo', href: 'https://youtu.be/Ulvz1D29GDA' },
    ],
  },
]

/** Mini-game tab label for the Old School box (fashion show). */
export const MINI_GAME_TAB_LABEL = 'mini game'

/** 12-column hanging-tab grid; last slot is empty/spare. */
export const FILE_BOX_TAB_COLUMNS = 12
