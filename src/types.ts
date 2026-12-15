export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Omics & Proteomics' | 'Metabolomics & Drug Discovery' | 'Computational & ML' | 'Nanotechnology' | 'Community & Data Systems';
  role: string;
  status: 'Accepted / Published' | 'Under Review' | 'Active Research' | 'Completed Thesis' | 'Completed Project';
  date: string;
  summary: string;
  abstract: string;
  methodologies: string[];
  tools: string[];
  keyOutcomes: string[];
  publicationInfo?: {
    journal?: string;
    publisher?: string;
    authorship?: string;
    award?: string;
  };
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  department?: string;
  location: string;
  period: string;
  type: 'Research' | 'Laboratory & QC' | 'Data Analytics' | 'Community & Leadership';
  description: string[];
  skillsUsed: string[];
  badge?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  honors?: string;
  thesis?: string;
  focusAreas: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    context?: string;
    type?: 'instrument' | 'software' | 'technique' | 'standard';
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Licensure' | 'Bioinformatics & Omics' | 'Data Science & Coding' | 'Laboratory Standards';
  highlight?: boolean;
}

export interface AwardItem {
  id: string;
  title: string;
  institution: string;
  date: string;
  description?: string;
  highlight?: boolean;
}
