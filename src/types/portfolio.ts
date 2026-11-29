export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary?: string;
  points: string[];
}

export interface Project {
  id: string;
  title: string;
  label: 'CareDoct' | 'Client project' | 'Personal project';
  problem?: string;
  description: string;
  role?: string;
  tech: string[];
  repoUrl?: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Cloud' | 'Tools';
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}