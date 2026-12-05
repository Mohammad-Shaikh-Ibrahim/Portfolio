export const profile = {
  name: 'Mohammad Shaikh Ibrahim',
  role: 'Software Engineer',
  location: 'Jenin, Palestine',
  email: 'mohammadshaikhibrahim2002@gmail.com',
  github: 'https://github.com/Mohammad-Shaikh-Ibrahim',
  url: 'https://mohammad-shaikh-ibrahim.github.io/Portfolio/',
  summary: 'I build React dashboards and React Native mobile experiences, and connect them to the backend APIs that make them work.',
  experience: 'About two years of hands-on experience across engineering work and internships.',
} as const

export const experience = [
  {
    company: 'Alpha Omega Engineering',
    role: 'Software Engineer',
    period: 'Jul 2025 – Present',
    points: [
      'Develop features for a digital health product across React Native mobile experiences, web dashboards, and backend APIs.',
      'Take features from product mockups through implementation, API integration, testing, and release preparation.',
      'Built daily check-in flows for saving and editing updates, adapted educational content for a new mobile entry point, and integrated responsive web dashboards with APIs.',
      'Work with React, TypeScript, Material UI, Python APIs, and PostgreSQL across the product.',
    ],
  },
  {
    company: 'Alpha Omega',
    role: 'Front-End Engineering Intern',
    period: 'Apr – Jun 2025',
    points: [
      'Built responsive React and TypeScript interfaces with Material UI.',
      'Worked on reusable components, form workflows, and API-backed data.',
    ],
  },
  {
    company: 'ASAL Technology',
    role: 'Front-End Development Intern',
    period: 'Jul – Oct 2024',
    points: [
      'Built responsive web interfaces with React, HTML, CSS, and JavaScript and integrated APIs for dynamic content.',
      'Collaborated in an Agile team and contributed to sprint work.',
    ],
  },
] as const

export const skillGroups = [
  { name: 'Web', tools: ['React', 'TypeScript', 'JavaScript', 'Material UI', 'React Router', 'React Hook Form'] },
  { name: 'Mobile', tools: ['React Native', 'Redux Toolkit', 'TanStack Query', 'Axios'] },
  { name: 'Backend', tools: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'REST APIs'] },
  { name: 'Workflow', tools: ['Git & GitHub', 'Figma to UI', 'monday.com'] },
] as const

export type Project = {
  id: string
  title: string
  kind: 'Professional' | 'Capstone' | 'Public code'
  area: string
  summary: string
  details: string
  stack: readonly string[]
  code?: string
  demo?: string
}

export const projects = [
  {
    id: 'sakinah',
    title: 'Sakinah',
    kind: 'Public code',
    area: 'Clinic workflow demo',
    summary: 'A bilingual clinic workspace for scheduling appointments and managing fictional patient records.',
    details: 'Built a responsive React frontend with Arabic right-to-left layouts, English navigation, and role-based demo workflows.',
    stack: ['React', 'JavaScript', 'Material UI'],
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/SAKINAH',
    demo: 'https://mohammad-shaikh-ibrahim.github.io/SAKINAH/',
  },
  {
    id: 'task-manager',
    title: 'Khutwa',
    kind: 'Public code',
    area: 'Interactive web app',
    summary: 'A local-first task board for organizing work into stages, checking off steps, and tracking deadlines.',
    details: 'Reorder cards with touch, mouse or keyboard, track checklist progress, and switch between light and dark themes.',
    stack: ['React', 'TypeScript', 'Local Storage'],
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/Khutwa',
    demo: 'https://mohammad-shaikh-ibrahim.github.io/Khutwa/',
  },
  {
    id: 'lamma',
    title: 'Lamma',
    kind: 'Public code',
    area: 'Community journal',
    summary: 'A responsive community feed for writing posts, sharing photos, and running polls. Posts and drafts stay on this device.',
    details: 'Try it: add a photo and alt text, refresh the page, then reopen the photo composer to find your draft.',
    stack: ['React', 'TypeScript', 'Local Storage'],
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/Lamma',
    demo: 'https://mohammad-shaikh-ibrahim.github.io/Lamma/',
  },
  {
    id: 'smart-crib',
    title: 'Smart Crib',
    kind: 'Capstone',
    area: 'Connected prototype',
    summary: 'Prototyped an infant-monitoring system that combined camera, audio, and temperature inputs.',
    details: 'A Flask backend connected sensor and monitoring data to a caregiver notification flow. This was a university prototype, not a medical or safety device.',
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/SeniorProject-Smart_Crib_For_Infants',
    stack: ['Python', 'Flask', 'Computer vision', 'Sensors'],
  },
] satisfies readonly Project[]
