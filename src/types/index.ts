export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string[];
  techStack: string[];
  category: 'Full Stack' | 'Frontend' | 'Real-Time / AI';
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: string;
  architectureHighlights: string[];
  imageGradient: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Internship';
  current?: boolean;
  description: string[];
  techUsed: string[];
  keyHighlight?: string;
}

export interface SkillCategory {
  name: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: 'Advanced' | 'Proficient' | 'Familiar';
    highlight?: boolean;
  }[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}
