require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const SiteContent = require('./models/SiteContent');

const projects = [
  {
    title: 'AI-Powered Interview Platform',
    description: 'AI-powered interview preparation platform with secure authentication, AI mock interviews, resume analysis, and personalized feedback. Responsive React SPA with protected routes and REST API integration via scalable Python/FastAPI backend.',
    iconKey: 'bot',
    emoji: '🤖',
    gradient: 'linear-gradient(135deg,#0a0f2e,#1a1060,#0d1f3c)',
    stack: ['React', 'Python', 'FastAPI', 'JWT', 'OpenAI API'],
    liveUrl: 'https://smart-interview-xi.vercel.app/login',
    githubUrl: 'https://github.com/devangkshyap/Smart-Interview',
    imageUrl: '/AI Powered Interview Platform.png',
    ctaLabel: 'Live Demo ↗',
    order: 0,
    category: 'react',
  },
  {
    title: 'IndiaHomes — Real Estate Marketplace',
    description: 'Production-ready full-stack real estate platform with JWT auth, Google OAuth login, property listings, and multi-image uploads. Compound indexing on MongoDB cut average API response time to under 250ms on 1,000+ records.',
    iconKey: 'home',
    emoji: '🏠',
    gradient: 'linear-gradient(135deg,#1a0a00,#3d1f00,#1a0f0a)',
    stack: ['Angular 18', 'Node.js', 'MongoDB', 'Socket.IO', 'JWT'],
    liveUrl: 'https://india-house-kappa.vercel.app/',
    githubUrl: 'https://github.com/vrunddarji007/IndiaHouse',
    imageUrl: '/IndiaHomes Real Estate Marketplace.png',
    ctaLabel: 'Live Demo ↗',
    order: 1,
    category: 'angular',
  },
  {
    title: 'UrbanNest — Real Estate & Messaging',
    description: 'Full-stack MEAN platform with real-time one-to-one messaging via Socket.IO. Secure multi-role authentication and RBAC (Admin, Agent, User) with dual MongoDB architecture separating auth and application data.',
    iconKey: 'building',
    emoji: '🏙️',
    gradient: 'linear-gradient(135deg,#001a1a,#003d3d,#001f2e)',
    stack: ['Angular 18', 'Node.js', 'MongoDB', 'Socket.IO', 'RxJS'],
    liveUrl: 'https://urban-nest-flax.vercel.app/',
    githubUrl: 'https://github.com/naivedhP2518/UrbanNest',
    imageUrl: '/UrbanNest.png',
    ctaLabel: 'Live Demo ↗',
    order: 2,
    category: 'angular',
  },
];

const siteContentData = {
  heroStats: [
    { label: 'Projects Built', value: '4+' },
    { label: 'Tech Stacks', value: 'MERN + MEAN' },
    { label: 'Availability', value: 'Open' },
    { label: 'Coffee/Day', value: '∞' },
  ],
  about: {
    heading: 'Building things that actually work.',
    p1: "Final-year B.Tech IT student (Batch 2027) at Parul University, Vadodara. I've built 4+ full-stack web applications using the MERN and MEAN stacks — real-time systems with Socket.IO, secure auth with JWT and Google OAuth, and production APIs deployed on Vercel and Render.",
    p2: "Strong CS fundamentals in DSA, OOP, DBMS, and C++. Currently exploring AWS Cloud Practitioner, Docker, and Firebase. Recognized as ⭐ Star Performer at Oasis Infobyte (certified). Actively seeking an SDE internship or entry-level role to build reliable, scalable software.",
    avatarUrl: '',
    facts: [
      { label: 'Location', value: 'Vadodara, Gujarat' },
      { label: 'Role', value: 'Full-Stack Developer' },
      { label: 'Availability', value: '✅ Open to Internship' },
      { label: 'Graduation', value: 'B.Tech IT — 2027' },
      { label: 'CGPA', value: '7.35 (Upto 4th Sem)' },
    ],
  },
  skills: {
    cards: [
      {
        iconName: 'IconFrontend',
        bg: 'rgba(108,99,255,0.12)',
        name: 'Frontend',
        desc: 'Building reactive, responsive interfaces with modern frameworks and meticulous attention to UX and performance.',
        tags: ['React.js', 'Next.js', 'Angular 18', 'Tailwind CSS', 'RxJS'],
        order: 0,
      },
      {
        iconName: 'IconBackend',
        bg: 'rgba(67,232,184,0.1)',
        name: 'Backend & APIs',
        desc: 'Designing robust REST APIs, real-time systems with Socket.IO, and secure JWT/RBAC authentication flows.',
        tags: ['Node.js', 'Express.js', 'Socket.IO', 'JWT', 'Flask/FastAPI'],
        order: 1,
      },
      {
        iconName: 'IconDatabase',
        bg: 'rgba(255,101,132,0.1)',
        name: 'Databases',
        desc: 'Modeling data with MongoDB and MySQL, optimizing query performance with indexing and aggregations.',
        tags: ['MongoDB', 'MySQL', 'Mongoose', 'Aggregations'],
        order: 2,
      },
      {
        iconName: 'IconCloud',
        bg: 'rgba(247,201,72,0.1)',
        name: 'Tools & Platforms',
        desc: 'End-to-end development workflow from local dev to production deployment using modern DevOps tooling.',
        tags: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'VS Code'],
        order: 3,
      },
    ],
    techPills: [
      { iconName: 'IconJS', label: 'JavaScript' },
      { iconName: 'IconTS', label: 'TypeScript' },
      { iconName: 'IconJava', label: 'Java' },
      { iconName: 'IconPython', label: 'Python' },
      { iconName: 'IconReact', label: 'React.js' },
      { iconName: 'IconAngular', label: 'Angular 18' },
      { iconName: 'IconNextJS', label: 'Next.js' },
      { iconName: 'IconNode', label: 'Node.js' },
      { iconName: 'IconMongo', label: 'MongoDB' },
    ],
  },
  miniProjects: [
    {
      title: 'E-commerce Website',
      desc: 'A responsive e-commerce web application with modern UI/UX principles, product showcasing, and clean navigation.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      icon: '🛒',
      bgGradient: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
      liveUrl: 'https://vrunddarji007.github.io/E-commerce-Website/',
      githubUrl: 'https://github.com/vrunddarji007/E-commerce-Website',
      imageUrl: '/E-commerce Website.png',
      order: 0
    },
    {
      title: 'OIBSIP Temperature Converter',
      desc: 'An intuitive temperature conversion tool supporting Celsius, Fahrenheit, and Kelvin with real-time dynamic UI updates.',
      tags: ['JavaScript', 'HTML5', 'CSS3'],
      icon: '🌡️',
      bgGradient: 'linear-gradient(135deg, #FF4B2B, #FF416C)',
      liveUrl: 'https://vrunddarji007.github.io/OIBSIP-Temperature-Converter/',
      githubUrl: 'https://github.com/vrunddarji007/OIBSIP-Temperature-Converter/tree/main',
      imageUrl: '/OIBSIP Temperature Converter.png',
      order: 1
    },
    {
      title: 'Mack EV Conversions',
      desc: 'A sleek, modern landing page for an Electric Vehicle conversion business, focusing on sustainability and high performance.',
      tags: ['Web Design', 'UI/UX', 'CSS'],
      icon: '⚡',
      bgGradient: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
      liveUrl: 'https://vrunddarji007.github.io/Mack-EV-Conversions/',
      githubUrl: 'https://github.com/vrunddarji007/Mack-EV-Conversions/tree/main',
      imageUrl: '/Mack EV Conversions.png',
      order: 2
    }
  ],
  contact: {
    email: 'vrunddarji2005@gmail.com',
    socials: [
      { platform: 'LinkedIn', url: 'https://linkedin.com/in/vrund-darji' },
      { platform: 'GitHub', url: 'https://github.com/vrunddarji' },
    ],
  },
};

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Seed Projects
    await Project.deleteMany({});
    console.log('Cleared existing projects');
    await Project.insertMany(projects);
    console.log(`✅ Seeded ${projects.length} projects`);

    // Seed SiteContent
    await SiteContent.deleteMany({});
    console.log('Cleared existing site content');
    await SiteContent.create(siteContentData);
    console.log('✅ Seeded site content (about, skills, contact, heroStats)');

    await mongoose.disconnect();
    console.log('Done!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
