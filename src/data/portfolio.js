export const profile = {
  name: 'Ritika Marotha',
  firstName: 'Ritika',
  roles: [
    'Software Engineer',
    'Full-Stack Developer',
    'AI/ML & LLM Integration',
  ],
  tagline:
    'B.Tech CSE student building and deploying full-stack MERN and Python applications, integrating AI features, and solving 600+ DSA problems.',
  bio: "I'm Ritika Marotha, a B.Tech Computer Science student at DCRUST with a CGPA of 8.16. I build and deploy full-stack MERN and Python applications with REST APIs, role-based access, database design, CI/CD, and Docker, and integrate LLM APIs into practical products.",
  location: 'Sonipat, Delhi NCR, Haryana, India',
  email: 'ritikamarotha9@gmail.com',
  phone: '+91 80039 45643',
  resumeUrl: '/Ritika_Marotha_Resume_2026.pdf',
  image: '/portfolio ritika/rituimage.png',
  socials: {
    github: 'https://github.com/Ritu-7',
    linkedin: 'https://www.linkedin.com/in/ritika-marotha-891b6426a',
    whatsapp: 'https://wa.me/918003945643?text=Hello%20Ritika%2C%20I%20saw%20your%20portfolio!',
  },
}

export const about = {
  objectives:
    'B.Tech Computer Science student at DCRUST (CGPA 8.16/10) who builds and deploys full-stack MERN and Python applications. Experienced with REST APIs, role-based access, database design, CI/CD, Docker, and Gemini-powered AI features, with 600+ DSA problems solved.',
  interests: [
    'AI/ML & LLM Integration',
    'Full-Stack Development',
    'Data Structures & Algorithms',
    'Machine Learning',
    'System Design',
    'Developer Tools',
  ],
  technologies: [
    'C++', 'Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3',
    'Node.js', 'Express.js', 'React.js', 'Next.js', 'Redux', 'Tailwind CSS',
    'MongoDB', 'Supabase', 'Database Design & Indexing',
    'Gemini API', 'OpenAI API', 'Claude API', 'Machine Learning Fundamentals',
    'Docker', 'GitHub Actions CI/CD', 'Vercel', 'Render',
    'REST APIs', 'Git', 'GitHub', 'Agile/Scrum',
  ],
}

export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Deenbandhu Chhotu Ram University of Science & Technology (DCRUST), Murthal',
    period: '2023 — 2027 (Expected)',
    cgpa: '8.16',
    coursework: ['DSA', 'OS', 'DBMS', 'Computer Networks', 'Discrete Mathematics'],
  },
]

export const skills = [
  {
    category: 'Languages',
    icon: 'cpu',
    color: 'from-brand-400 to-cyan-500',
    items: [
      { name: 'C++', level: 85 },
      { name: 'Python', level: 72 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'TypeScript / SQL', level: 78 },
    ],
  },
  {
    category: 'Frameworks',
    icon: 'layout',
    color: 'from-accent-400 to-violet-500',
    items: [
      { name: 'React.js', level: 85 },
      { name: 'Next.js', level: 78 },
      { name: 'Node.js / Express.js', level: 82 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Redux', level: 75 },
    ],
  },
  {
    category: 'Data & Deployment',
    icon: 'server',
    color: 'from-emerald-400 to-teal-500',
    items: [
      { name: 'MongoDB', level: 80 },
      { name: 'Supabase / SQL', level: 78 },
      { name: 'Docker', level: 72 },
      { name: 'GitHub Actions CI/CD', level: 75 },
      { name: 'Vercel / Render', level: 78 },
    ],
  },
  {
    category: 'AI / ML',
    icon: 'wrench',
    color: 'from-rose-400 to-pink-500',
    items: [
      { name: 'LLM APIs (Gemini, OpenAI, Claude)', level: 78 },
      { name: 'Machine Learning Fundamentals', level: 68 },
      { name: 'AI Code Review', level: 72 },
    ],
  },
  {
    category: 'Core CS & Tools',
    icon: 'database',
    color: 'from-amber-400 to-orange-500',
    items: [
      { name: 'Data Structures & Algorithms', level: 88 },
      { name: 'OOP / System Design', level: 78 },
      { name: 'OS / DBMS / Networks', level: 78 },
      { name: 'REST APIs / Agile', level: 82 },
    ],
  },
]

export const experience = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'Amaanitvam Foundation',
    period: 'Jun 2026 — Sep 2026',
    location: 'Remote',
    description:
      'Built core product features end-to-end for a donor, admin, and educator platform, collaborating with senior mentors in an Agile team.',
    achievements: [
      'Owned authentication, the Courses section, and Admin and Educator dashboards across frontend and backend',
      'Built the Digital Library page and improved platform UI/UX',
      'Optimized live features for performance and reliability, incorporating code-review feedback',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
  },
  {
    role: 'AI & Cloud Intern',
    company: 'Edunet Foundation (IBM SkillsBuild & Microsoft Azure)',
    period: 'May 2025 — Aug 2025',
    location: 'Remote',
    description:
      'Trained in cloud architecture, deployment pipelines, and AI model integration using IBM Cloud and Microsoft Azure.',
    achievements: [
      'Studied cloud architecture and deployment pipelines',
      'Practiced AI model integration on IBM Cloud and Microsoft Azure',
    ],
    tags: ['IBM Cloud', 'Microsoft Azure', 'AI Model Integration', 'Cloud Architecture'],
  },
  {
    role: 'Web Development Intern',
    company: 'ApexPlanet Software Pvt. Ltd.',
    period: 'Apr 2025 — May 2025',
    location: 'Remote',
    description:
      'Built responsive web pages using HTML, CSS, and JavaScript. Focused on mobile-first design and UI responsiveness.',
    achievements: [
      'Built responsive web pages using HTML, CSS, and JavaScript',
      'Focused on mobile-first design and UI responsiveness',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
]

export const projects = [
  {
    title: 'LearnSphere AI',
    category: 'Full Stack',
    status: 'Deployed',
    timeline: 'Full-stack LMS',
    difficulty: 'Advanced',
    gallery: [
      { label: 'LearnSphere AI home', src: '/project-images/learnsphere-ai.png' },
    ],
    description:
      'A full-stack learning management system for students, educators, and admins, with role-based access, AI-powered learning tools, and integrated payments.',
    features: [
      'Role-based access for Student, Educator, and Admin roles with Zod validation and rate limiting',
      'Seven Gemini-powered modules, including AI Tutor, Coding Assistant, risk detection, analytics, and course generation',
      'Razorpay and Stripe payments, plus certificates',
      '19 MongoDB models with 31 indexes, unit tests, and Playwright E2E tests',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Clerk', 'Gemini API', 'Razorpay', 'Stripe', 'Zod', 'Playwright', 'Vercel'],
    featured: true,
  },
  {
    title: 'Heisenbug',
    category: 'Full Stack',
    status: 'Deployed',
    timeline: 'Assessment platform',
    difficulty: 'Advanced',
    gallery: [
      { label: 'Heisenbug home', src: '/project-images/heisenbug.png' },
    ],
    description:
      'A technical assessment platform where candidates debug realistic engineering issues and have solutions graded by hidden tests in isolated Docker containers.',
    features: [
      'Real-world bug scenarios, including race conditions, XSS, and N+1 queries',
      'Hidden Jest and pytest tests run in isolated Docker containers',
      'Four-stage GitHub Actions validation pipeline with Playwright E2E tests',
      'Gemini-powered problem authoring and a Socratic AI mentor that withholds solutions',
      'Clerk role-based access with execution timeouts and a tuned Prisma connection pool',
    ],
    tech: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'Clerk', 'Gemini API', 'GitHub Actions', 'Playwright', 'Vercel', 'Render'],
    featured: true,
  },
  {
    title: 'Amaanitvam Foundation',
    category: 'Full Stack',
    status: 'Deployed',
    timeline: 'Internship project',
    difficulty: 'Advanced',
    gallery: [
      { label: 'Amaanitvam Foundation home', src: '/project-images/amaanitvam-foundation.png' },
    ],
    description:
      'A donor, admin, and educator platform for Amaanitvam Foundation. Built authentication, courses, dashboards, and a digital library across the frontend and backend.',
    features: [
      'Authentication and Courses section',
      'Admin and Educator dashboards built end-to-end',
      'Digital Library page',
      'UI/UX and reliability improvements across the platform',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    featured: true,
  },
]

export const certifications = [
  {
    title: 'Certificate of Completion — AI Azure Internship',
    org: 'Edunet Foundation + AICTE',
    date: 'May–Jun 2025',
    credentialId: 'AICTE-AI-AZURE-2025',
    verifyUrl: 'https://edunetfoundation.org/',
  },
  {
    title: 'Certificate of Completion',
    org: 'Unknown',
    date: 'Unknown',
    pdfUrl: '/certificate_(3).pdf',
  },
  {
    title: 'Future Bytes',
    org: 'Unknown',
    date: 'Unknown',
    pdfUrl: '/Future_Bytes.pdf',
  },
  {
    title: 'Student Certificate',
    org: 'Unknown',
    date: 'Unknown',
    pdfUrl: '/STU67ebf5261fc411743516966_(1).pdf',
  },
  {
    title: 'Tata Crucible Prelims — Level 1',
    org: 'Tata Group',
    date: 'Unknown',
    pdfUrl: '/Tata_Cruible_Prelims_Level1.pdf',
  },
]

export const achievements = {
  codingProfiles: [
    {
      name: 'LeetCode & GeeksforGeeks',
      handle: '600+ DSA problems across both platforms',
      url: 'https://leetcode.com/',
      metric: '600+',
      metricLabel: 'problems',
      icon: 'code',
    },
    {
      name: 'CodeChef',
      handle: 'Competitive programming',
      url: 'https://www.codechef.com/',
      metric: '2-star',
      metricLabel: 'rated',
      icon: 'award',
    },
  ],
  awards: [
    {
      title: 'Smart India Hackathon 2024',
      org: 'Government of India',
      year: '2024',
      desc: 'Participated in Smart India Hackathon 2024, demonstrating Team Collaboration & Rapid Prototyping skills.',
    },
    {
      title: 'Tata Crucible Campus Quiz 2025',
      org: 'Tata Crucible',
      year: '2025',
      desc: 'Qualified for the national-level prelims.',
    },
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
