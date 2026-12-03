// All CV content lives here. Edit this file to update the site;
// components only decide how the data is displayed.

import photo from '#lib/images/profile_image.jpg';

const CAREER_START_YEAR = 2015;
const yearsOfExperience = new Date().getFullYear() - CAREER_START_YEAR;

export const profile = {
  name: 'Taras Danyliuk',
  title: 'JS Developer',
  photo,
  summary: `${yearsOfExperience} years of commercial experience in software development. Experience in leading teams, mentoring engineers and software architecture.`,
};

// Newest first.
export const experience = [
  { period: '2021 - Present', company: 'Relevant Software', role: 'Full Stack Engineer' },
  { period: '2021', company: 'Newfire Global Partners', role: 'Full Stack Engineer' },
  { period: '2019 - 2021', company: 'COAX Software', role: 'Head of JS Department' },
  { period: '2016 - 2019', company: 'COAX Software', role: 'JS developer' },
  { period: '2015 - 2016', company: 'NetLS', role: 'Front-end developer' },
];

// Newest first. Only the first few are shown until the visitor expands the list
// (see VISIBLE_PROJECTS in App.svelte). `name` is optional: leave it out when the project had no public name.
export const projects = [
  {
    period: '10.2023 - Present',
    title: 'Returns, logistics, and pickup-site software',
    company: 'Relevant Software',
    client: 'USA',
    description: 'Systems for equipment returns and logistics: job and order portals, a pickup marketplace, and a site survey.',
    name: 'OnePak / ReturnCenter',
    activities: 'Extending job, quote, and order flows in the PHP portals. Building React screens for customers, admins, and the marketplace. Building the site-survey flow and API, and syncing answers to the portal.',
    technologies: ['PHP', 'MySQL', 'jQuery', 'TS', 'React', 'Vite', 'AdonisJS', 'Python', 'FastAPI', 'PostgreSQL', 'Auth0'],
  },
  {
    period: '01.2023 - 10.2023',
    title: 'Time accounting and quality control for construction workers',
    company: 'Relevant Software',
    client: 'Norway',
    description: 'A system for time accounting and quality control for construction workers.',
    name: 'NordHMS',
    activities: 'Creating new modules, fixing bugs. Rewriting existing modules from Laravel (PHP) to Node.js.',
    technologies: ['TS', 'Nest.js', 'MySQL', 'Vue.js', 'Vuex', 'Vuetify'],
  },
  {
    period: '10.2021 - 02.2022',
    title: 'A website for selling cars usability analytics',
    company: 'Relevant Software',
    client: 'Sweden',
    description: 'A website that allows to buy or order a car usability analytics (Perceived Quality Index 500)',
    name: 'Intended Future',
    activities: 'Creating a website from scratch. Implementing PowerBI integration.',
    technologies: ['TS', 'Nest.js', 'PostgreSQL', 'React.js'],
  },
  {
    period: '02.2021 - 10.2021',
    title: 'Social platform for elderly people',
    company: 'Newfire Global Partners',
    client: 'US',
    description: 'Platform for communication between elderly people.',
    activities: 'Creating new endpoints, creating new pages, refactoring of the existing code.',
    technologies: ['TS', 'Loopback.js', 'Nest.js', 'PostgreSQL', 'React.js', 'Redux'],
  },
  {
    period: '07.2020 - 02.2021',
    title: 'Reddit like social platform',
    company: 'COAX Software',
    client: 'China',
    description: 'Platform for communication between people. Reddit like features wrapped around key concept of life simulation discussion.',
    name: 'Plotus',
    activities: 'Project setup, creating views, managing team. Creating rich text editor with Draft.js',
    technologies: ['TS', 'React.js', 'Redux', 'SWR', 'SSR', 'Draft.js', 'Carbon Components'],
  },
  {
    period: '02.2020 - 07.2020',
    title: 'Recruitment platform',
    company: 'COAX Software',
    client: 'France',
    description: 'Platform for posting jobs, communication between candidates and recruiters. Lead tracking.',
    activities: 'Creating new endpoints, database architecture. React app architecture, creating view, team management.',
    technologies: ['React.js', 'Redux', 'SSR', 'Express.js', 'Sequilize'],
  },
  {
    period: '08.2019 - 02.2020',
    title: 'Antique selling',
    company: 'COAX Software',
    client: 'UK',
    description: 'Admin platform, Online shop. Dealers platform.',
    name: 'Love Antiques',
    activities: 'Creating app structure, helping team with tech decisions, creating views. Configuring Webpack after eject, preparing scripts for CI/CD.',
    technologies: ['React.js', 'Redux', 'AntD', 'SSR', 'Stripe'],
  },
  {
    period: '03.2017 - Present',
    title: 'Tax calculation system',
    company: 'COAX Software',
    client: 'UK',
    description: 'Application for calculation and paying taxes for freelancers in UK',
    name: "TAXO'D",
    activities: 'Moving React Native application to web, fixing bugs, adding new features. Implementing draggable, lottie animation, css transitions. Adding new endpoints on server. Implementing new features in mobile app. Implementing UK tax system, deploying app, managing database.',
    technologies: ['MeteorJS', 'MongoDB', 'ReactJS', 'React Native', 'AWS KMS', 'AWS S3', 'Stripe', 'Intercom', 'HMRC', 'TrueLayer'],
  },
  {
    period: '11.2016 - 01.2017',
    title: 'Web app for providing doctor',
    company: 'COAX Software',
    client: 'UK',
    description: 'Application for providing on demand online meeting with company doctor',
    name: 'Therapy on Tap',
    activities: 'creating database structure, creating server endpoints, implementing WEBRTC calls, creating views.',
    technologies: ['Meteor', 'React.js', 'WebRTC', 'MongoDB'],
  },
  {
    period: '07.2016 - 11.2016',
    title: 'Lead generation tool',
    company: 'COAX Software',
    client: 'Israel',
    description: 'SEO optimization, trying to score 100 on page speed insights, decreasing load time on mobile. Creating new pages',
    activities: 'Decreasing page load time on mobile, creating image sprites, reusable code, configuring Jekyll build steps.',
    technologies: ['Jekyll', 'SCSS', 'HTML', 'Google Analytics', 'AWS S3', 'AWS Cloudfront'],
  },
  {
    period: '03.2016 - 07.2016',
    title: 'Social network with marketplace',
    company: 'NetLS',
    client: 'Ukraine',
    description: 'Social Platform with built in marketplace (OLX/Prom.ua like)',
    name: 'GoGoDoo',
    activities: 'Social Platform - refactoring old code, fixing ui issues, implementing "content-editable" chat input. Marketplace - creating new endpoints in ExpressJS, creating new modules in AngularJS, implementation of image lazy loading, recently viewed goods (using cookies).',
    technologies: ['HTML', 'jQuery', 'CSS', 'Razor', 'ExpressJS', 'AngularJS 1.x'],
  },
  {
    period: '01.2016 - 03.2016',
    title: 'Ticket selling website',
    company: 'NetLS',
    client: 'Ukraine',
    description: 'Tickets selling platform. Platform was targeting selling tickets for railway and buses.',
    activities: 'Creating new views, connecting app with REST API, implementing draggable features.',
    technologies: ['KnockoutJS', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    period: '10.2015 - 01.2016',
    title: 'Design to HTML/CSS',
    company: 'NetLS',
    client: 'US',
    description: 'Creating templates from pdf, psd, zeplin.',
    activities: 'Creating responsive HTML pages, modify wordpress templates. Small bits of javascript.',
    technologies: ['HTML', 'CSS', 'jQuery', 'Bootstrap'],
  },
];

// Newest first.
export const education = [
  {
    period: '2016 - 2018',
    degree: "Bachelor's Degree (Software engineering)",
    institution: 'Ivano-Frankivsk National University of Oil and Gas',
  },
  {
    period: '2012 - 2016',
    degree: 'Major of science (Software engineering)',
    institution: 'Ivano-Frankivsk National University of Oil and Gas',
  },
];

// Each item is a name, or { name, core: true } to highlight it as part of the core stack.
export const skills = [
  { group: 'Languages', items: [{ name: 'TypeScript', core: true }, 'JavaScript', 'PHP', 'Python'] },
  { group: 'Front-end', items: [{ name: 'React.js', core: true }, 'React Native', 'Next.js', 'Vue.js', 'Svelte', 'Redux'] },
  {
    group: 'Back-end',
    items: [{ name: 'Node.js', core: true }, { name: 'NestJS', core: true }, 'Express.js', 'AdonisJS', 'FastAPI', 'Meteor.js'],
  },
  { group: 'Data', items: [{ name: 'PostgreSQL', core: true }, 'MySQL', 'MongoDB'] },
  { group: 'Tools & services', items: ['AWS', 'Stripe', 'Auth0', 'Vite', 'Webpack', 'CI/CD'] },
];

// `icon` must match a key in src/components/Icon.svelte.
export const contacts = [
  { icon: 'github', label: 'taras-danyliuk', href: 'https://github.com/taras-danyliuk/' },
  { icon: 'linkedin', label: 'Taras Danyliuk', href: 'https://www.linkedin.com/in/taras-danyliuk-832178109' },
  { icon: 'email', label: 'tarik.danylyuk@gmail.com', href: 'mailto:tarik.danylyuk@gmail.com' },
];
