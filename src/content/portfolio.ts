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
    id: 'daily-summary',
    title: 'Daily Summary',
    kind: 'Professional',
    area: 'Mobile workflow',
    summary: 'Made it possible for users to save check-in updates and edit earlier entries.',
    details: 'Connected the mobile form to the data it reads and writes, so an existing entry can be reopened and updated instead of starting over.',
    stack: ['React Native', 'Forms', 'API integration'],
  },
  {
    id: 'mobile-education',
    title: 'In-app educational content',
    kind: 'Professional',
    area: 'Mobile content',
    summary: 'Helped take a new mobile content feature from product mockups to release preparation.',
    details: 'Adapted existing content components for a new entry point and worked through integration and testing so the experience fit the rest of the app.',
    stack: ['React Native', 'Component reuse', 'API integration'],
  },
  {
    id: 'digital-health-dashboards',
    title: 'Digital health dashboards',
    kind: 'Professional',
    area: 'Web & APIs',
    summary: 'Translated product designs into responsive dashboard workflows backed by APIs.',
    details: 'My work spans reusable UI and data integration, with attention to what users see while data is loading, unavailable, or ready to use.',
    stack: ['React', 'TypeScript', 'Material UI', 'REST APIs'],
  },
  {
    id: 'smart-crib',
    title: 'Smart Crib',
    kind: 'Capstone',
    area: 'Connected prototype',
    summary: 'Prototyped an infant-monitoring system that combined camera, audio, and temperature inputs.',
    details: 'A Flask backend connected sensor and monitoring data to a caregiver notification flow. This was a university prototype, not a medical or safety device.',
    stack: ['Python', 'Flask', 'Computer vision', 'Sensors'],
  },
  {
    id: 'sakinah',
    title: 'SAKINAH',
    kind: 'Public code',
    area: 'Clinic workflow demo',
    summary: 'A bilingual clinic workspace for scheduling appointments and managing fictional patient records.',
    details: 'Built a responsive React frontend with Arabic right-to-left layouts, English navigation, and role-based demo workflows.',
    stack: ['React', 'JavaScript', 'Material UI'],
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/SAKINAH',
    demo: 'https://mohammad-shaikh-ibrahim.github.io/SAKINAH/',
  },
  {
    id: 'patients-management',
    title: 'Patients Management System',
    kind: 'Public code',
    area: 'React forms',
    summary: 'A React project demonstrating form-handling patterns in a patient-management interface.',
    details: 'This standalone project demonstrates form workflows and validation; it is separate from my professional digital health work.',
    stack: ['React', 'React Hook Form', 'Material UI'],
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/Patients-Mangemant-System',
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    kind: 'Public code',
    area: 'Interactive web app',
    summary: 'A browser-based task management project for organizing and tracking to-dos.',
    details: 'An example of building an interactive frontend with locally persisted state.',
    stack: ['React', 'JavaScript', 'Local Storage'],
    code: 'https://github.com/Mohammad-Shaikh-Ibrahim/TaskManger',
    demo: 'https://chimerical-scone-5a5e31.netlify.app/',
  },
] satisfies readonly Project[]
