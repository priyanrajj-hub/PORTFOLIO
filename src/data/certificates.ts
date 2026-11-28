// Verified Certificates, Competitions, and Technical Licenses
// Categories: 'Hackathons' | 'Cloud / AI' | 'Database' | 'Systems' | 'Certification'

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
  verifyUrl?: string;
  skills: string[];
  status: 'Verified' | 'Completed';
  category: 'Hackathons' | 'Cloud / AI' | 'Database' | 'Systems' | 'Certification';
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026 - Team Leader (Team META MONKEY)',
    issuer: 'Ministry of Education & AICTE',
    year: '2026',
    credentialId: 'SIH Idea ID 225558',
    verifyUrl: 'https://www.sih.gov.in',
    skills: ['APAAR-Verify Platform', 'AI/ML & Cloud Bucket', 'System Architecture', 'Team Leadership'],
    status: 'Verified',
    category: 'Hackathons',
  },
  {
    id: 'quant-a-thon-2026',
    title: 'RIT Quant-A-Thon 2026 - Quantum Entanglement Simulation',
    issuer: 'RIT & Qiskit Community',
    year: '2026',
    credentialId: 'QT-1.6 Track',
    verifyUrl: 'https://github.com/priyanrajj-hub/PORTFOLIO',
    skills: ['Qiskit Quantum Computing', 'Entanglement Statistics', 'Correlation Analysis', 'Python'],
    status: 'Verified',
    category: 'Hackathons',
  },
  {
    id: 'road-safety-2026',
    title: 'National Road Safety Hackathon 2026 - DriveLegal & RoadWatch',
    issuer: 'IIT Madras (RBDI / CoE)',
    year: '2026',
    verifyUrl: 'https://www.iitm.ac.in',
    skills: ['DriveLegal AI Chatbot', 'RoadWatch Quality Vision', 'Traffic Law AI', 'Embedded Sensors'],
    status: 'Verified',
    category: 'Hackathons',
  },
  {
    id: 'system-siege-2026',
    title: 'System Siege Hackathon (PS-005) - Defacement Detection Platform',
    issuer: 'Competitive Cyber Arena',
    year: '2026',
    credentialId: 'PS-005 Track',
    verifyUrl: 'https://github.com/priyanrajj-hub/PORTFOLIO',
    skills: ['Website Defacement Detection', 'CORS & Auth Diagnostics', 'Vulnerability Reporting', 'Systems Security'],
    status: 'Verified',
    category: 'Hackathons',
  },
  {
    id: 'shark-tank-2026',
    title: 'Engineering Shark Tank 2026 - Hardware Demonstrator',
    issuer: 'IEEE CASS & SPS Amrita Chennai',
    year: '2026',
    verifyUrl: 'https://www.ieee.org',
    skills: ['Hardware Prototyping', 'Jury Technical Pitch', 'Sensor Telemetry', 'Venture Feasibility'],
    status: 'Verified',
    category: 'Hackathons',
  },
  {
    id: 'cert-google-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud Skills Boost',
    year: '2026',
    credentialId: '24926260',
    verifyUrl: 'https://www.cloudskillsboost.google',
    skills: ['Generative AI', 'Large Language Models (LLMs)', 'Google Cloud', 'Deep Learning'],
    status: 'Verified',
    category: 'Cloud / AI',
  },
  {
    id: 'cert-oracle',
    title: 'Databases for Developers: Foundations',
    issuer: 'Oracle',
    year: '2026',
    verifyUrl: 'https://devgym.oracle.com',
    skills: ['Oracle SQL', 'Relational Schema Architecture', 'Query Optimization', 'Data Integrity'],
    status: 'Completed',
    category: 'Database',
  },
  {
    id: 'cert-automotive',
    title: 'Basics of Automotive Electronics & Telemetry',
    issuer: 'Udemy',
    year: '2026',
    verifyUrl: 'https://www.udemy.com',
    skills: ['Automotive Electronics', 'CAN Bus Communication', 'ECU & Sensor Interfacing'],
    status: 'Completed',
    category: 'Systems',
  },
  {
    id: 'cert-be10x',
    title: 'AI Tools & Productivity Engineering Workshop',
    issuer: 'Be10x',
    year: '2026',
    credentialId: '0270772f-3809-4400-b29b-1e1c61cd09971350694',
    skills: ['Generative AI Productivity', 'Prompt Engineering', 'AI Automation Pipelines'],
    status: 'Verified',
    category: 'Cloud / AI',
  },
  {
    id: 'cert-infosys-springboard',
    title: 'Infosys Springboard: C Programming & Computational Thinking',
    issuer: 'Infosys Springboard',
    year: '2026',
    verifyUrl: 'https://infyspringboard.onwingspan.com',
    skills: ['C (Programming Language)', 'Computational Problem Solving', 'Algorithmic Optimization'],
    status: 'Completed',
    category: 'Systems',
  },
  {
    id: 'cert-nptel-os',
    title: 'Introduction to Operating Systems',
    issuer: 'NPTEL (IIT Kharagpur)',
    year: '2026',
    verifyUrl: 'https://nptel.ac.in',
    skills: ['Process Scheduling', 'Virtual Memory', 'Deadlock Avoidance', 'Kernel Architecture'],
    status: 'Completed',
    category: 'Systems',
  },
  {
    id: 'cert-nptel-py',
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL (IIT Ropar)',
    year: '2026',
    verifyUrl: 'https://nptel.ac.in',
    skills: ['Python 3 Core', 'Algorithmic Problem Solving', 'Computational Logic'],
    status: 'Completed',
    category: 'Certification',
  },
  {
    id: 'cert-ieee-membership',
    title: 'IEEE Member & Circuits and Systems Society (CAS)',
    issuer: 'IEEE Global',
    year: '2026',
    verifyUrl: 'https://www.ieee.org',
    skills: ['IEEE Standards', 'CAS Society', 'Signal Processing', 'Systems Architecture'],
    status: 'Verified',
    category: 'Systems',
  },
];
