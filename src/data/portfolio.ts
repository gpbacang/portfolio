export interface Project {
  name: string
  description: string
  tech: string[]
  url: string
  status: 'in progress' | 'live' | 'archived'
}

export interface Job {
  company: string
  role: string
  period: string
  highlights: string[]
}

export const bio = {
  name: 'Geraldine Bacang',
  tagline: 'Frontend Engineer with 10+ years in healthcare and aviation — building interfaces that have to work every time.',
  about: `I build frontends for high-stakes domains — clinical software and aviation platforms where getting it wrong isn't an option. My focus is Vue.js and TypeScript, with end-to-end ownership of component libraries, design systems, and WCAG accessibility. I reach into Django/Python when the feature calls for it.`,
  email: 'geraldine.bacang@gmail.com',
  github: 'https://github.com/gpbacang',
  linkedin: 'https://www.linkedin.com/in/geraldinebacang',
} as const

export const projects: Project[] = [
  {
    name: 'Roam',
    description: 'A collaborative travel app for planning trips with a group — coordinate destinations, vote on ideas, and stay organised from first idea to final itinerary.',
    tech: ['React Native', 'Expo', 'TypeScript'],
    url: 'https://github.com/gpbacang/roam',
    status: 'in progress',
  },
]

export const jobs: Job[] = [
  {
    company: 'Prorenata AB',
    role: 'Frontend Developer',
    period: '2020 – Present',
    highlights: [
      'Worked across 5 modern Vue.js apps and a legacy Backbone.js system, collaborating with backend engineers, QA, and product owners across squads.',
      'Co-created the design system and foundation UI component library adopted across all 5 modern apps, establishing visual consistency and accelerating development team-wide.',
      'Played a key role in migrating the gallring (thinning) module from the legacy Backbone.js codebase to modern Vue.js, TypeScript, and Tailwind.',
      'Defined frontend architecture for the modern stack — folder and component structure, build tooling configuration — adopted as the standard across new apps.',
      'Built deep domain expertise across 6 years, serving as a key technical reference for both legacy and modern systems when the team needs context or guidance.',
    ],
  },
  {
    company: 'Click Aviation Network',
    role: 'Senior Software Engineer',
    period: '2018 – 2020',
    highlights: [
      'Frontend architect, designer, and developer on a catering app for passengers and crew to pre-order in-flight meals, delivered across web and mobile.',
      'Contributed to a charter flight mobile app enabling passengers to search, book, and request chartered flights.',
      'Contributed to a hotel booking web app for travel agents to search and manage accommodation on behalf of clients.',
      'Designed wireframes and user flows in Adobe XD, establishing visual consistency across the product.',
    ],
  },
  {
    company: 'G-Angle Entertainment Cebu',
    role: 'Robot Application / Frontend Developer',
    period: '2015 – 2017',
    highlights: [
      'Developed interactive applications for the Pepper humanoid robot, combining frontend technologies with robot-specific SDKs.',
      'Created engaging user interfaces in JavaScript, HTML, and CSS, tailored to Pepper\'s tablet and speech interactions.',
      'Integrated robot behaviors, speech recognition, and gestures using NAOqi SDK and Choregraphe.',
    ],
  },
]
