// =============================================================================
//  data.js — all the words and links on the site. Edit here, not in components.
// =============================================================================
import { asset } from './config.js'

export const PROFILE = {
  name: 'Haris Jamal',
  email: 'jamalharis282001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harisjamalkhan/',
  github: 'https://github.com/HarisJamal28',
  cv: asset('docs/Haris-Jamal-CV.pdf'),
}

// Order = order on the page. `side` is where the AVATAR stands in that section.
export const SECTIONS = [
  { id: 'hero',         label: 'Home',         side: 1 },
  { id: 'experience',   label: 'Experience',   side: -1 },
  { id: 'projects',     label: 'Projects',     side: 1 },
  { id: 'stack',        label: 'Stack',        side: -1 },
  { id: 'certificates', label: 'Certificates', side: 1 },
  { id: 'contact',      label: 'Contact',      side: -1 },
]

export const HERO_FACTS = [
  { value: 250, suffix: '+', label: 'faculty and staff trained' },
  { value: 30,  suffix: '+', label: 'training sessions delivered' },
]

export const EXPERIENCE = [
  {
    id: 'tmc',
    role: 'Associate Consultant, LMS (Application)',
    org: 'Tally Marks Consulting',
    period: 'Jul 2026 – Present',
    stat: { value: 3, label: 'LMS platforms managed', suffix: '' },
    bullets: [
      'Manage and support Blackboard Learn, Moodle and UniTime for universities, including Khyber Medical University, UET Peshawar & SBBWU Larama.',
      'Supported faculty and student trainings and Go Live; created training manuals and videos and tracked adoption.',
      'Responsible for University HCM and SLCM data appropriation.',
      'Serving HEC courses on Blackboard for NAHE and AKU; deployed onsite at the HEC R&D Building.',
    ],
    tags: ['Blackboard', 'Moodle', 'UniTime'],
  },
  {
    id: 'hedp',
    role: 'LMS Specialized Trainer',
    org: 'Higher Education Development Project (HEDP)',
    period: 'Jul 2025 – Jul 2026',
    stat: { value: 250, label: 'faculty and staff trained', suffix: '+' },
    bullets: [
      'Delivered 30+ training sessions on the LMS for 250+ faculty and administrative staff.',
      'Scheduled sessions with university stakeholders so rollouts stayed on time.',
      'Supported teams after training at UET Peshawar and Shaheed Benazir Women’s University, Larama.',
    ],
    tags: ['Training', 'Blackboard', 'Stakeholders'],
  },
  {
    id: 'dfdi',
    role: 'Brand Ambassador',
    org: 'Digital Foreign Direct Investment (DFDI)',
    period: 'Apr 2025 – May 2025',
    stat: { value: 2, label: 'months, mostly night shifts', suffix: '' },
    bullets: [
      'Received and assisted international VIP guests at the airport, mainly on night shifts.',
      'Handled official correspondence, guest schedules and travel documents for visiting delegates.',
    ],
    tags: ['Communication', 'Operations'],
  },
  {
    id: 'itsolera',
    role: 'Web Development Intern (Team Lead)',
    org: 'ITSOLERA',
    period: 'Jul 2024 – Oct 2024',
    stat: { value: 4, label: 'person team led', suffix: '' },
    bullets: [
      'Led a four-person team building a full Learning Management System from a client-approved specification.',
      'Added JWT authentication, REST APIs and role-based access for students, teachers and admins.',
      'Built the frontend in React, stored data in MongoDB Atlas, hosted on GitHub Pages and Vercel.',
    ],
    tags: ['React', 'MongoDB', 'JWT', 'Vercel'],
  },
]

// Fallback numbers if the GitHub API can’t be reached. The page replaces `repos`
// and `languages` with live values on load.
export const GITHUB_FALLBACK = { repos: 6, languages: 3, live: false }

const repo = (name) => `https://github.com/HarisJamal28/${name}`
const site = (name) => `https://harisjamal28.github.io/${name}/`
export const PROJECTS = [
  {
    id: 'bookshop', name: 'ECommerce Bookshop', repo: repo('ECommerce_Bookshop'), site: site('ECommerce_Bookshop'), type: 'Frontend',
    image: asset('projects/ecommerce-bookshop.svg'),
    desc: 'An online bookshop that loads its catalogue from a JSON file: title, author, description, price, discount and condition for every book.',
    tech: ['SCSS', 'JavaScript', 'JSON'],
  },
  {
    id: 'restaurant', name: 'Restaurant Website', repo: repo('Restaurant_Website'), site: site('Restaurant_Website'), type: 'Frontend',
    image: asset('projects/restaurant-website.svg'),
    desc: 'A responsive restaurant site with a dynamic menu and online reservations.',
    tech: ['SCSS', 'HTML5'],
  },
  {
    id: 'gadgets', name: 'React Gadgets', repo: repo('React_Gadgets'), site: site('React_Gadgets'), type: 'Frontend',
    image: asset('projects/react-gadgets.svg'),
    desc: 'Several small projects collected into one React app, to show why they belong in React.',
    tech: ['React', 'JavaScript', 'SCSS'],
  },
  {
    id: 'hotel', name: 'Hotel Website', repo: repo('HotelWebsite'), site: site('HotelWebsite'), type: 'Frontend',
    image: asset('projects/hotelwebsite.svg'),
    desc: 'A responsive hotel site with a bold colour palette and smooth scroll animations that bring out rooms and amenities.',
    tech: ['SCSS', 'HTML5'],
  },
  {
    id: 'tourism', name: 'Tourism Website', repo: repo('Tourism_Website'), site: site('Tourism_Website'), type: 'Frontend',
    image: asset('projects/tourism-website.svg'),
    desc: 'A tourism site for destinations across Pakistan, built around large visuals and practical travel information.',
    tech: ['HTML5', 'CSS'],
  },
  {
    id: 'blog-react', name: 'Blogging Frontend (React)', repo: repo('BloggingREACTFrontend'), site: site('BloggingREACTFrontend'), type: 'Frontend',
    image: null,
    desc: 'The React frontend for a blogging platform: browse, read and write posts in a component-based interface.',
    tech: ['React', 'JavaScript'],
  },
  {
    id: 'ecom-react', name: 'Ecommerce Frontend (React)', repo: repo('EcommerceREACTFrontend'), site: site('EcommerceREACTFrontend'), type: 'Frontend',
    image: null,
    desc: 'A React storefront frontend with product browsing and a shopping flow.',
    tech: ['React', 'JavaScript'],
  },
  {
    id: 'blog', name: 'Blogging Website', repo: repo('BloggingWebsite'), site: site('BloggingWebsite'), type: 'FullStack',
    image: null,
    desc: 'A full-stack blogging website: a frontend connected to a backend that stores and serves the posts.',
    tech: ['JavaScript', 'Node.js'],
  },
  {
    id: 'workout', name: 'Workout Website', repo: repo('WorkoutWebsite'), site: site('WorkoutWebsite'), type: 'FullStack',
    image: null,
    desc: 'A full-stack workout website for browsing and managing training routines.',
    tech: ['JavaScript', 'Node.js'],
  },
  {
    id: 'login', name: 'Login Management System', repo: repo('SE-Project-LoginManagementSystem'), site: site('SE-Project-LoginManagementSystem'), type: 'FullStack',
    image: null,
    desc: 'A Software Engineering course project: a login and account management system with a frontend and backend.',
    tech: ['JavaScript', 'Node.js'],
  },
  {
    id: 'tribute', name: 'Tribute Page', repo: repo('Tribute_Page'), site: null, type: 'Frontend',
    image: asset('projects/tribute-page.svg'),
    desc: 'A tribute page to Monster Hunter World, focused entirely on design.',
    tech: ['SCSS', 'HTML5'],
  },
]

export const STACK = [
  { group: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS', 'Sass'] },
  { group: 'Backend and data', items: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Python', 'C++', 'Java'] },
  { group: 'LMS and enterprise', items: ['Blackboard', 'Moodle', 'SAP', 'n8n', 'Postman'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Figma', 'Canva', 'WordPress'] },
]

export const EDUCATION = [
  { school: 'University of Engineering and Technology Peshawar', degree: 'Bachelor’s, Computer Science & Information Technology', when: 'Sept 2025', note: '' },
  { school: 'Aziz Bhatti Army Public School and College, Mardan', degree: 'FSC Pre-Engineering', when: 'July 2021', note: 'Federal Board' },
  { school: 'The City School, Nowshera Campus and Mardan Campus', degree: 'O Levels', when: '2018 – 2020', note: '' },
]

// `url` = public credential/verification link. Leave '' until you have one; the button only shows when set.
// `file` = the original certificate file in public/certs/ (always shown as "View original").
export const CERT_GROUPS = [
  { id: 'ai', title: 'AI, SAP & Enterprise Tech' },
  { id: 'web', title: 'Web, Low-Code & Design' },
  { id: 'fac', title: 'Facilitation & Freelancing' },
]

export const CERTS = [
  { id: 'joule-dev', group: 'ai', title: 'SAP Certified – Joule Studio Developer', issuer: 'SAP', date: 'Dec 2026', issued: 'Dec 10, 2026', expires: 'Dec 11, 2027', credId: 'ad626476-4285-43a9-801c-2bc7a48089ba', scope: 'Fundamental and core Joule Studio Developer knowledge and technical skills on SAP Business Technology Platform.', skills: ['AI Assisted Development', 'Artificial Intelligence (AI)', '+2 more'], url: '', thumb: 'certs/sap-joule-developer-thumb.jpg', file: 'certs/sap-joule-developer.pdf' },
  { id: 'joule-intro', group: 'ai', title: 'Introducing Joule Studio (Beginner Level)', issuer: 'SAP (SAP Learning)', date: 'Nov 2026', issued: 'Nov 19, 2026', credId: 'xiles-monol-micic-fifyb-vyguc', scope: 'Positioning of Joule Studio within the SAP Business AI Platform, and using Joule Studio, Joule Work Agents, and n8n automations.', skills: ['Joule Studio', 'Artificial Intelligence (AI)', '+2 more'], url: '', thumb: 'certs/intro-joule-studio-thumb.jpg', file: 'certs/intro-joule-studio.pdf' },
  { id: 'yellow', group: 'ai', title: 'Yellow Belt Mastery – Project Matrix · AI Enablement Program', issuer: 'TMC (TallyMarks Consulting) & L&OD', date: 'Jul 2026', issued: 'Jul 2026', scope: 'Yellow Belt certification under the Project Matrix AI Enablement Program.', skills: ['Prompt Engineering', 'Workflow Automation', '+3 more'], url: '', thumb: 'certs/yellow-belt-thumb.jpg', file: 'certs/yellow-belt.pdf' },
  { id: 'abap', group: 'ai', title: '8-Week SAP ABAP Program', issuer: 'Knowledge Streams (in partnership with TMC, an SAP Gold Partner)', date: 'Apr 2026', issued: 'Apr 28, 2026', scope: '8-week SAP ABAP Development Program.', skills: ['ABAP', 'SAP Products', '+1 more'], url: '', thumb: 'certs/sap-abap-thumb.jpg', file: 'certs/sap-abap.pdf' },
  { id: 'aiml', group: 'ai', title: 'AI & Machine Learning ECourse', issuer: 'DevQuest PK', date: 'Sep 2024', issued: 'Sep 2024', skills: ['Machine Learning', 'Artificial Intelligence (AI)', '+6 more'], url: '', thumb: 'certs/ai-ml-devquest.jpg', file: 'certs/ai-ml-devquest.jpg' },
  { id: 'graphic', group: 'web', title: 'Digi Skills Certified Graphic Designer', issuer: 'DigiSkills.pk', date: 'Jul 2024', issued: 'Jul 2024', credId: 'X42YBYYMK', skills: ['Graphic Design'], url: '', thumb: 'certs/graphic-designer.jpg', file: 'certs/graphic-designer.jpg' },
  { id: 'flutterflow', group: 'web', title: 'UET Certified Flutter Flow Developer', issuer: 'University of Engineering & Technology Peshawar', date: 'Nov 2023', issued: 'Nov 2023', scope: 'FlutterFlow training.', skills: ['FlutterFlow'], url: '', thumb: 'certs/flutterflow.jpg', file: 'certs/flutterflow.jpg' },
  { id: 'wp', group: 'web', title: 'Digi Skills Certified WordPress Developer', issuer: 'DigiSkills.pk', date: 'Feb 2024', issued: 'Feb 2024', credId: '5XJMUDMMK', scope: 'Training in WordPress.', skills: ['WordPress'], url: '', thumb: 'certs/wordpress.jpg', file: 'certs/wordpress.jpg' },
  { id: 'bb-dfe', group: 'fac', title: 'Channel Services Enablement: Digital Facilitation Essentials', issuer: 'Blackboard', date: 'Nov 2026', issued: 'Nov 18, 2026 (October 2026 cohort)', scope: 'Blackboard Channel Services Enablement certification in digital facilitation.', skills: ['Digital Facilitation', 'Virtual Training', '+1 more'], url: '', thumb: 'certs/digital-facilitation-badge.jpg', file: 'certs/digital-facilitation.pdf' },
  { id: 'google', group: 'fac', title: 'Google Certifications (Soft Skills Training)', issuer: 'PAFLA – Pakistan Freelancers Association', date: 'Jul 2024', issued: 'Jul 2024', expires: 'Jul 2027', credId: '9713845115429411', scope: 'Google Soft Skills Training.', skills: ['Soft Skills Training', 'Soft Skills'], url: '', thumb: 'certs/google-soft-skills.jpg', file: 'certs/google-soft-skills.jpg' },
  { id: 'freelancer', group: 'fac', title: 'Digi Skills Certified Freelancer', issuer: 'DigiSkills.pk', date: 'Feb 2024', issued: 'Feb 2024', credId: 'YJNQM3YMK', scope: 'Freelancing training.', skills: ['Freelancer'], url: '', thumb: 'certs/freelancer.jpg', file: 'certs/freelancer.jpg' },
]

// Floating badges in the Certificates section (files in public/badges/).
// Small badges parked in a narrow column on the far right edge, clear of the avatar's face.
export const BADGES = [
  { id: 'b1', title: 'SAP Certified – Joule Studio Developer', src: 'badges/sap-joule-developer.png', size: 96, x: 7,  y: 17, depth: 6, dur: 9,   delay: 0 },
  { id: 'b2', title: 'Introducing Joule Studio', src: 'badges/intro-joule-studio.png', size: 84, x: 12, y: 36, depth: 8, dur: 10,  delay: -2 },
  { id: 'b3', title: 'Yellow Belt Mastery', src: 'badges/yellow-belt.png', size: 84, x: 8,  y: 55, depth: 6, dur: 9.5, delay: -4 },
  { id: 'b4', title: 'White Belt', src: 'badges/white-belt.png', size: 76, x: 12, y: 74, depth: 8, dur: 11,  delay: -1 },
]
