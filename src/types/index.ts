export interface ProjectCaseFile {
  id: string;
  fileRefNumber: string;
  title: string;
  tagline: string;
  category: 'Full Stack' | 'Frontend' | 'Real-Time / AI' | 'Enterprise System';
  status: 'PRODUCTION DEPLOYED' | 'LIVE SAAS' | 'OPEN SOURCE' | 'ENTERPRISE MODULE';
  problem: string;
  solution: string;
  architecture: string;
  contribution: string;
  result: string;
  techStack: string[];
  imagePath: string;
  liveUrl?: string;
  githubUrl?: string;
  metrics?: string;
  architectureHighlights: string[];
}

export interface ExperienceRecord {
  id: string;
  fileCode: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Internship';
  current?: boolean;
  keyHighlight: string;
  responsibilities: string[];
  techUsed: string[];
  verificationStamp: string;
}

export interface SkillItem {
  name: string;
  level: 'Advanced' | 'Proficient' | 'Familiar';
  highlight?: boolean;
  categoryTag: string;
  iconSlug?: string;
}

export interface SkillCategoryGroup {
  name: string;
  code: string;
  iconName: string;
  description: string;
  skills: SkillItem[];
}

export interface BlueprintNode {
  id: string;
  name: string;
  type: string;
  protocol: string;
  iconName: string;
  tech: string;
  role: string;
  latency: string;
  details: string[];
}

export interface JourneyMilestone {
  id: string;
  code: string;
  phase: string;
  title: string;
  timeline: string;
  iconName: string;
  keyFocus: string;
  skillsAcquired: string[];
  statusBadge: string;
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
  fileRef: string;
}

// Backwards compatibility types for legacy components
export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Full Stack' | 'Frontend' | 'Real-Time / AI' | 'Enterprise System';
  techStack: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  imagePath: string;
  featured: boolean;
  status: string;
  highlights?: string[];
  architectureDetails?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Internship';
  current?: boolean;
  highlights: string[];
  techStack: string[];
  metrics?: string;
}

export interface SkillItemLegacy {
  name: string;
  level?: number;
  highlight?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: SkillItemLegacy[] | SkillItem[];
}

export interface ArchitecturePrinciple {
  title: string;
  description: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

