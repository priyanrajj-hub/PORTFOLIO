import type { Certification, RoadmapItem, EducationItem, CodingProfile, ExperienceItem, HackathonItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Priyanraj J',
  headline: 'B.Tech CCE @ Amrita Vishwa Vidyapeetham | BS Data Science @ IIT Madras | BS DSAI @ IIT Guwahati | AI, Data Science & Embedded Systems | Open Source | IEEE',
  title: 'AI, Data Science & Embedded Systems Engineer',
  institutionPrimary: 'Amrita Vishwa Vidyapeetham',
  campus: 'Chennai Campus',
  department: 'Computer and Communication Engineering (CCE)',
  location: 'Chennai, Tamil Nadu, India',
  connections: '500+ connections',
  targetHorizon: '2025 – 2029',
  currentRole: 'Webmaster @ IEEE Amrita Chennai',
  isOpenToWork: true,
  bio: 'First-Year Engineering Undergraduate pursuing concurrent multi-degree specialization across Amrita Vishwa Vidyapeetham, IIT Madras, and IIT Guwahati. Systems builder bridging sensor hardware, machine learning pipelines, and cloud dashboards.',
  quote: '"Learning relentlessly. Building consistently. Growing every day."',
  links: {
    github: 'https://github.com/priyanrajj-hub',
    linkedin: 'https://www.linkedin.com/in/priyanraj',
    instagram: 'https://www.instagram.com/priyanraj.j',
    whatsapp: 'https://wa.me/917810012708',
    email: 'priyanrajj@gmail.com',
    leetcode: 'https://leetcode.com/PRIYANRAJ',
    codeforces: 'https://codeforces.com/profile/user_733863963',
    atcoder: 'https://atcoder.jp/users/priyanraj',
    hackerrank: 'https://hackerrank.com/priyanraj',
  },
  stats: [
    { label: 'Degree Programs', value: '3 Active' },
    { label: 'LinkedIn Network', value: '500+' },
    { label: 'Verified Licenses', value: '11 Licenses' },
    { label: 'Active Projects', value: '18+ Repos' },
  ],
  specs: [
    { label: 'Hardware Rig', value: 'ASUS TUF Workstation' },
    { label: 'CPU Architecture', value: 'Intel Core i7 HX Series' },
    { label: 'GPU Accelerator', value: 'NVIDIA Dedicated GPU' },
    { label: 'Node Coordinate', value: 'Chennai, Tamil Nadu (UTC +5:30)' },
  ],
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-ieee-webmaster',
    role: 'Webmaster',
    organization: 'IEEE Amrita Chennai',
    type: 'Part-time',
    duration: 'Jul 2026 – Present',
    location: 'Chennai Campus, Tamil Nadu, India',
    description: 'Directing digital architectures, portal deployments, technical infrastructure, and event management for the IEEE Student Branch at Amrita Chennai.',
    skills: ['Web Architecture', 'Technical Systems', 'Full Stack Development', 'IEEE Standards', 'Git/GitHub'],
  },
  {
    id: 'exp-codealpha',
    role: 'Python Developer Intern',
    organization: 'CodeAlpha',
    type: 'Internship',
    duration: 'Jun 2026 – Jul 2026',
    location: 'Remote',
    description: 'Engineered intent-normalized conversational rule engines, input normalization pipelines, and environment-driven configurations.',
    skills: ['Python 3', 'NLP Preprocessing', 'Rule-Based Intent Engines', 'Clean Architecture'],
  },
];

export const HACKATHONS_DATA: HackathonItem[] = [
  {
    name: 'SMART INDIA HACKATHON 2026 (SIH)',
    organizer: 'Ministry of Education & AICTE',
    description: 'Team Leader (META MONKEY) on APAAR-Verify platform (Idea ID 225558) and AGRISENSE satellite/sensor capstone pitch.',
    status: 'Team Leader',
  },
  {
    name: 'RIT QUANT-A-THON 2026',
    organizer: 'RIT & Qiskit Quantum Community',
    description: 'Built Qiskit quantum entanglement simulation and correlation statistical measurement platform with web deployment.',
    status: 'Finalist & Builder',
  },
  {
    name: 'NATIONAL ROAD SAFETY HACKATHON 2026',
    organizer: 'IIT Madras (RBDI / CoE)',
    description: 'Engineered DriveLegal (traffic-law conversational AI) and RoadWatch (real-time road-quality computer vision & telemetry).',
    status: 'Verified Finalist',
  },
  {
    name: 'SYSTEM SIEGE HACKATHON (PS-005)',
    organizer: 'Competitive Technical Arena',
    description: 'Architected defacement detection platform; diagnosed CORS and auth vulnerabilities and published formal security report.',
    status: 'Security Auditor',
  },
  {
    name: 'ENGINEERING SHARK TANK',
    organizer: 'IEEE CASS & SPS Amrita Chennai',
    description: 'Pitched and demonstrated embedded edge sensing hardware prototype to faculty and industry investor jury.',
    status: 'Hardware Demonstrator',
  },
  {
    name: 'BUSINESS CASE COMPETITIONS',
    organizer: 'IIT BHU, Futurepreneurs & Sundaram',
    description: 'LEGO India market-entry strategy (IIT BHU); Futurepreneurs 2026 Rajneeti; Sundaram Pitch Fest propensity model.',
    status: 'Verified Competitor',
  },
  {
    name: 'FEDEX SMART HACKATHON',
    organizer: 'FedEx Global Logistics',
    description: 'Intelligent logistics routing, automated dispatch heuristics, and IoT telemetry validation.',
    status: 'Verified Participant',
  },
  {
    name: 'ETHOS HACKATHON',
    organizer: 'National Engineering Platform',
    description: 'Innovative software prototyping, rapid MVP building, and collaborative engineering under high-time constraints.',
    status: 'Verified Participant',
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert-google-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud Skills Boost',
    issueDate: 'Issued Jun 2026',
    credentialId: '24926260',
    skills: ['Generative AI', 'Large Language Models (LLMs)', 'Google Cloud', 'Deep Learning'],
    type: 'Cloud / AI',
  },
  {
    id: 'cert-oracle',
    title: 'Databases for Developers: Foundations',
    issuer: 'ORACLE',
    issueDate: 'Issued Aug 2026',
    skills: ['Oracle SQL', 'Relational Schema Architecture', 'Query Optimization', 'Data Integrity'],
    type: 'Database',
  },
  {
    id: 'cert-automotive',
    title: 'Basics of Automotive Electronics',
    issuer: 'Udemy',
    issueDate: 'Issued 2026',
    skills: ['Automotive Electronics', 'CAN Bus Communication', 'ECU & Sensor Interfacing'],
    type: 'Systems',
  },
  {
    id: 'cert-be10x',
    title: 'AI Tools Workshop',
    issuer: 'Be10x',
    issueDate: 'Issued May 2026',
    credentialId: '0270772f-3809-4400-b29b-1e1c61cd09971350694',
    skills: ['Generative AI Productivity', 'Prompt Engineering', 'AI Automation Pipelines'],
    type: 'Cloud / AI',
  },
  {
    id: 'cert-infosys-springboard',
    title: 'Infosys Springboard Certification in C & Problem Solving',
    issuer: 'Infosys Springboard',
    issueDate: 'Issued Mar 2026',
    skills: ['C (Programming Language)', 'Computational Problem Solving', 'Algorithmic Optimization'],
    type: 'Systems',
  },
  {
    id: 'cert-nptel-os',
    title: 'Introduction to Operating Systems',
    issuer: 'NPTEL Framework',
    issueDate: 'Validated Credential',
    skills: ['Process Scheduling', 'Virtual Memory', 'Deadlock Avoidance', 'Kernel Architecture'],
    type: 'Systems',
  },
  {
    id: 'cert-nptel-py',
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL Framework',
    issueDate: 'Validated Credential',
    skills: ['Python 3 Core', 'Algorithmic Problem Solving', 'Computational Logic'],
    type: 'Certification',
  },
  {
    id: 'cert-nptel-eng',
    title: 'English Language for Competitive Exam',
    issuer: 'NPTEL Framework',
    issueDate: 'Validated Credential',
    skills: ['Technical Documentation', 'Verbal Reasoning', 'Professional Communication'],
    type: 'Certification',
  },
  {
    id: 'cert-ieee-membership',
    title: 'IEEE Member & IEEE CAS (Circuits and Systems Society)',
    issuer: 'IEEE Global',
    issueDate: 'Active 2026',
    skills: ['IEEE Standards', 'Circuits & Systems Society (CAS)', 'Signal Processing'],
    type: 'Systems',
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'LeetCode',
    handle: 'PRIYANRAJ',
    url: 'https://leetcode.com/PRIYANRAJ',
    color: '#ffa116',
    badge: 'Algorithms & Data Structures',
  },
  {
    platform: 'Codeforces',
    handle: 'user_733863963',
    url: 'https://codeforces.com/profile/user_733863963',
    color: '#1f8acb',
    badge: 'Contest Competitor',
  },
  {
    platform: 'AtCoder',
    handle: 'priyanraj',
    url: 'https://atcoder.jp/users/priyanraj',
    color: '#38bdf8',
    badge: 'Math & Dynamic Programming',
  },
  {
    platform: 'HackerRank',
    handle: 'priyanraj',
    url: 'https://hackerrank.com/priyanraj',
    color: '#00ea64',
    badge: 'Problem Solving (C/Python)',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'B.Tech in Computer and Communication Engineering (CCE)',
    institution: 'Amrita Vishwa Vidyapeetham',
    campus: 'Chennai Campus',
    duration: 'Jul 2025 – Jul 2029',
    grade: 'II nd year @ AMRITA VISHWA VIDYAPEETHAM CHENNAI CAMPUS',
    activities: ['IEEE (Webmaster)', 'CAMHI', 'DREAM'],
    specialization: 'Computer & Communication Engineering, C Programming, Low-Level Systems, Telemetry',
    status: 'In Progress • II nd Year',
    badge: 'Primary Engineering Degree',
    highlights: [
      'Undergraduate Engineering Scholar (CCE 2025–2029)',
      'Elected Webmaster of IEEE Amrita Chennai Student Branch',
      'Active leadership in CAMHI and DREAM technical societies',
      'Competed in B.Tech Research Expo 23 (Graph-theoretic Friend Recommendation) & Capstone OS',
    ],
  },
  {
    degree: 'BS in Data Science and Applications',
    institution: 'Indian Institute of Technology, Madras',
    duration: '2025 – Present',
    specialization: 'Rigorous Mathematical Foundations, Computational Statistics, Machine Learning',
    status: 'Active Concurrent Degree',
    badge: 'IIT Madras Online Track',
    highlights: [
      'Computational Thinking & Python Numerical Computing',
      'Linear Algebra, Multivariate Calculus & Discrete Mathematical Structures',
    ],
  },
  {
    degree: 'BS in Data Science and Artificial Intelligence (DSAI)',
    institution: 'Indian Institute of Technology, Guwahati',
    duration: 'Sep 2025 – Present',
    specialization: 'Neural Network Architectures, Deep Learning Foundations, AI Ethics & Algorithmic Optimization',
    status: 'Active Concurrent Degree',
    badge: 'IIT Guwahati Core Track',
    highlights: [
      'BS DSAI Intensive Core Technical Orientation Completed',
      'Exploration of Neuromorphic Computing & TinyML Edge Hardware',
    ],
  },
];

export { PROJECTS_DATA } from './projects';

export const ROADMAP_DATA: RoadmapItem[] = [
  {
    quarter: 'Q2 2026',
    title: 'Master Python + Advanced DSA Grind',
    details: 'Mastering advanced graph algorithms, segment trees, trie structures, and competitive problem solving across LeetCode & Codeforces.',
    progress: 85,
    tags: ['Competitive Programming', 'LeetCode Grind', 'Graphs & DP'],
  },
  {
    quarter: 'Q3 2026',
    title: 'Build & Deploy First AI/ML Production Project',
    details: 'Deploying neural predictive models and TinyML edge microcontrollers for real-world telemetry analysis (Canopy AGRISENSE).',
    progress: 60,
    tags: ['TinyML', 'Edge AI', 'Canopy AGRISENSE', 'TensorFlow Lite'],
  },
  {
    quarter: 'Q4 2026',
    title: 'Publish Open-Source Systems & Research Portfolio',
    details: 'Architecting fault-resistant cryptographic primitives for embedded microcontrollers and IoT secure element interfaces.',
    progress: 35,
    tags: ['Applied Cryptography', 'Rust for Embedded', 'Post-Quantum Primitives'],
  },
  {
    quarter: 'CY 2027',
    title: 'GATE CSE Preparation & Publish Technical Work',
    details: 'Mastery across Computer Architecture, Operating Systems, Theory of Computation, and publishing peer-reviewed IEEE papers.',
    progress: 15,
    tags: ['GATE CSE Target', 'Core Systems', 'IEEE Research Paper'],
  },
];
