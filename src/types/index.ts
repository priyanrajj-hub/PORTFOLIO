export interface Project {
  id: string;
  tag: string;
  title: string;
  outcome?: string;
  category: 'All' | 'Web' | 'AI / ML' | 'Systems' | 'Embedded / Hardware' | 'Embedded / IoT' | 'Software Systems' | 'Data Structures';
  description: string;
  technologies: string[];
  metrics: string[];
  role?: string;
  status: 'Production' | 'Prototype' | 'Research';
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  duration: string;
  location: string;
  description: string;
  skills: string[];
}

export interface HackathonItem {
  name: string;
  organizer: string;
  description: string;
  status: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  credentialId?: string;
  issueDate?: string;
  skills: string[];
  type: 'Cloud / AI' | 'Database' | 'Systems' | 'Hackathon' | 'Certification';
}

export interface RoadmapItem {
  quarter: string;
  title: string;
  details: string;
  progress: number;
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  campus?: string;
  specialization: string;
  duration: string;
  grade?: string;
  activities?: string[];
  status: string;
  badge: string;
  highlights: string[];
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
  color: string;
  badge: string;
}
