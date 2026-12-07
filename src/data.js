// Edit everything about you here — the components read from this file.

export const profile = {
  name: 'Dave',
  logo: 'dabi', // shown as dabi.dev in the navbar and footer
  role: 'Web Developer & UI/UX Designer',
  tagline: 'I build clean, responsive, and user-friendly web apps.',
  available: true,
  photo: '', // e.g. '/me.jpg' (put the file in /public)
  email: 'daveespinosaw25@email.com',
  github: 'https://github.com/dabiCode',
  linkedin: 'https://linkedin.com/in/yourname',
  
  
  formspreeUrl: '',
}

export const about = {
  text: "I'm an IS student building web apps, from community safety tools to Web3 storefronts. Also on customer support for Mochi, a 30,700+ member Web3 community.",
  interests: ['Web Development', 'UI/UX Design', 'Problem Solving'],
  cols: [
    { title: 'My Journey', text: 'Started with ICT in senior high, now taking BSIS at CTU.' },
    { title: 'What I Do', text: 'Build web apps and support a Web3 community.' },
    { title: "What I'm Learning", text: 'JavaScript, React and Django' },
  ],
}

export const skills = [
  { name: 'Frontend', note: 'Interfaces & interaction', items: ['HTML', 'CSS'] },
  { name: 'Backend', note: 'Server-side logic', items: ['Python'] },
  { name: 'Database', note: 'Data storage', items: ['MySQL'] },
  { name: 'Tools', note: 'Workflow & design', items: ['GitHub', 'VS Code'] },
]

export const projects = [
  {
    name: 'GeoAlert',
    desc: 'Hazard mapping and emergency information system for Talisay City.',
    tags: ['React', 'Django', 'Leaflet', 'PostgreSQL'],
    image: '/geoalert.png',
    demo: 'https://geoalert-olive.vercel.app/',
    code: 'https://github.com/Geoalert-team/Geoalert',
  },

  {
    name: 'NEGAS',
    desc: 'Storefront website for crypto gas-fee services.',
    tags: ['React', 'Vite', 'Django'],
    image: '/negas.png',
    demo: 'https://negasfee.vercel.app/',
    code: 'https://github.com/dabiCode/NEGAS',
  },
]

export const background = [
  {
    name: 'Education',
    items: [
      { label: '2023 — Present', title: 'BS Information Systems', text: 'Cebu Technological University (CTU)' },
      { label: '2021 — 2023', title: 'Senior High School · ICT', text: 'Labogon National High School' },
    ],
  },
  {
    name: 'Experience',
    items: [
      { label: 'Ongoing', title: 'Personal Web Projects', text: 'Practice apps and sites built to sharpen real-world skills.' },
      { label: 'School Project', title: 'GeoAlert Talisay', text: 'Community hazard map for Talisay City, built with classmates.' },
      { label: 'Web3 Community', title: 'Customer Support · Mochi', text: 'Help members of a 30,700+ Web3 community through support tickets.' },
    ],
  },
  {
    name: 'Achievements',
    items: [
      { label: 'Certifications', title: '[Certification name]', text: '[Issuer and year]' },
      { label: 'Online learning', title: 'Completed Courses', text: '[Courses you finished]' },
      { label: 'Recognition', title: 'Awards & Honors', text: "[Hackathons, competitions, dean's list]" },
    ],
  },
]
