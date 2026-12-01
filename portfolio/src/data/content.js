// All resume content lives here so copy edits never touch layout code.
import portrait from '../assets/deepanshu-portrait.webp'

export const PAGES = [
  { id: 'home', path: '/', label: 'Home', title: 'Home' },
  { id: 'skills', path: '/skills', label: 'Skills', title: 'Skills & Expertise' },
  { id: 'journey', path: '/journey', label: 'Journey', title: 'Developer Journey' },
  { id: 'projects', path: '/projects', label: 'Projects', title: 'Featured Projects' },
  { id: 'contact', path: '/contact', label: 'Contact', title: "Let's Connect" },
]

export const PROFILE = {
  first: 'Deepanshu',
  last: 'Baghel',
  role: 'Full Stack Web Developer',
  intro:
    'Detail-oriented Full Stack Developer who builds and deploys real-world web platforms, focused on creating scalable, user-friendly, and impactful solutions.',
  badges: ['Full Stack Developer', 'Freelancer', '3 Major Projects'],
  // Optimised copy of "Orange-Halo JavaScript Developer Portrait.png" (1000px WebP).
  photo: portrait,
  resumeUrl: '/resume/Deepanshu_Baghel_Resume.pdf',
}

export const STATS = [
  { value: 150, suffix: '+', label: 'DSA Problems', context: 'Solved' },
  { value: 3, suffix: '', label: 'Major Projects', context: 'Built & deployed' },
  { value: 2000, suffix: '+', label: 'Active Users', context: 'Platform experience' },
  { value: 1, suffix: '+', label: 'Years', context: 'Hands-on experience' },
]

// icon: simple-icons export name (real logos) or a lucide icon name (concepts)
export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layers',
    items: [
      { name: 'HTML5', logo: 'siHtml5' },
      { name: 'CSS3', logo: 'siCss' },
      { name: 'JavaScript', logo: 'siJavascript' },
      { name: 'React.js', logo: 'siReact' },
      { name: 'Responsive Design', icon: 'Smartphone' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    items: [
      { name: 'Node.js', logo: 'siNodedotjs' },
      { name: 'Express.js', logo: 'siExpress' },
      { name: 'REST APIs', icon: 'Braces' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    items: [{ name: 'MongoDB', logo: 'siMongodb' }],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'CodeXml',
    items: [
      { name: 'Java', logo: 'siOpenjdk' },
      { name: 'JavaScript', logo: 'siJavascript' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    items: [
      { name: 'Git', logo: 'siGit' },
      { name: 'GitHub', logo: 'siGithub' },
      { name: 'Web Performance Optimization', icon: 'Gauge' },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations & Features',
    icon: 'Plug',
    items: [
      { name: 'Razorpay Payment Gateway', logo: 'siRazorpay' },
      { name: 'OTP Verification', icon: 'KeyRound' },
      { name: 'KYC Verification Systems', icon: 'Fingerprint' },
      { name: 'Real-time Chat Systems', icon: 'MessageSquare' },
      { name: 'Admin Panel Development', icon: 'LayoutDashboard' },
      { name: 'End-to-End Deployment', icon: 'Rocket' },
      { name: 'Domain Configuration', icon: 'Globe' },
    ],
  },
]

export const JOURNEY = [
  {
    kind: 'Education',
    icon: 'GraduationCap',
    title: 'Bachelor of Technology in Computer Science',
    org: 'GLA University, Uttar Pradesh',
    period: 'Aug 2022 – Jun 2026',
    points: [],
  },
  {
    kind: 'Internship',
    icon: 'Briefcase',
    title: 'Full Stack Developer Intern',
    org: 'Coding Panda',
    period: 'Aug 2025 – Jan 2026',
    metrics: [
      { value: '~20%', label: 'faster average API response time' },
      { value: '~30%', label: 'fewer user-reported issues' },
      { value: '2,000+', label: 'active users served' },
      { value: '15%', label: 'lift in engagement metrics' },
    ],
    points: [
      'Optimized backend APIs and database queries, reducing average response time by approximately 20%.',
      'Implemented features and resolved critical bugs, reducing user-reported issues by approximately 30%.',
      'Delivered features to 2,000+ active users.',
      'Contributed to a 15% improvement in platform engagement metrics.',
    ],
  },
  {
    kind: 'Freelance — Completed',
    icon: 'CodeXml',
    title: 'Full Stack Developer',
    org: 'KaamSetHai',
    period: 'Jun 2026 – Sep 2026',
    points: [
      'Service marketplace MVP',
      'Customer booking flow',
      'Worker panel',
      'Real-time job tracking',
      'Razorpay payment integration',
      'OTP verification',
      'Worker KYC',
      'Real-time chat',
      'Admin panel',
      'Deployment & domain configuration',
    ],
    tags: true,
  },
  {
    kind: 'Freelance — Ongoing',
    icon: 'Layers',
    title: 'Full Stack Developer',
    org: 'Zorvex Global Exim',
    period: '2026 – Present',
    live: true,
    points: [
      'B2B export & sourcing platform',
      'Supplier & product catalogs',
      'RFQ system',
      'Quotation & order management',
      'Payment & shipment tracking',
      'Buyer portal',
      'CMS',
      'Notifications',
      'SEO & internationalization',
      'Analytics',
    ],
    tags: true,
  },
]

// Exactly three projects. Never add a fourth.
export const PROJECTS = [
  {
    id: 'kaamsethai',
    name: 'KaamSetHai',
    url: 'https://kaamsethai.com', // live site, from Deepanshu_Resume_2026.pdf
    category: 'Service Marketplace Platform',
    description:
      'A full-stack service marketplace MVP covering customer booking, worker management, real-time job tracking, payments, verification, chat, and administration.',
    features: [
      'Customer booking',
      'Worker panel',
      'Job tracking',
      'Razorpay integration',
      'OTP verification',
      'Worker KYC',
      'Real-time chat',
      'Admin management',
    ],
    stack: ['siReact', 'siNodedotjs', 'siExpress', 'siMongodb', 'siRazorpay'],
  },
  {
    id: 'zorvex',
    name: 'Zorvex Global Exim',
    url: 'https://zorvexglobalexim.com', // live site, from Deepanshu_Resume_2026.pdf
    category: 'B2B Export & Sourcing Platform',
    description:
      'A B2B platform connecting international buyers with Indian manufacturers of locks, padlocks, and architectural hardware.',
    features: [
      'Product catalogs',
      'Supplier catalogs',
      'RFQ',
      'Quotations',
      'Order management',
      'Payment/shipment tracking',
      'Buyer portal',
      'Admin panel',
      'CMS',
      'SEO',
      'Internationalization',
      'Analytics',
    ],
    stack: ['siReact', 'siNodedotjs', 'siExpress', 'siMongodb'],
  },
  {
    id: 'resume-analyzer',
    name: 'AI Resume Analyzer',
    url: 'https://www.webresume.tech/', // live site, from Deepanshu_Resume_2026.pdf
    category: 'AI Resume Evaluation Platform',
    description:
      'An AI-powered resume evaluation platform that uses NLP techniques to match resumes against job descriptions, with a scoring algorithm that improved resume–job match accuracy by 35%.',
    features: [
      'AI-powered resume evaluation',
      'NLP job-description matching',
      'Resume–job match scoring',
      '35% better match accuracy',
      'OpenAI API integration',
    ],
    // OpenAI has no simple-icons mark, so it's a concept icon with a label
    stack: ['siReact', 'siNodedotjs', 'siExpress', { icon: 'Sparkles', name: 'OpenAI API' }, 'siMongodb'],
  },
]

export const CONTACT = {
  email: 'bagheldeepanshu7451@gmail.com',
  phone: '+91-7451878291',
  phoneHref: 'tel:+917451878291',
  location: 'Aligarh, Uttar Pradesh, India',
  // From the links embedded in Deepanshu_Resume_2026.pdf
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/deepanshu-baghel-sde/' },
    { name: 'GitHub', url: 'https://github.com/Deepanshu-Baghel' },
    { name: 'LeetCode', url: 'https://leetcode.com/u/bagheldeepanshu7451/' },
  ],
}
