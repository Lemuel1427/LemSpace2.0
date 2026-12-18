export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Omics' | 'Metabolomics & Drug Discovery' | 'Computational & ML' | 'Nanotechnology & Materials' | 'Community & Data Systems';
  role: string;
  status: 'Published' | 'Under Review' | 'Active Research' | 'Proposed' | 'Completed' | 'Completed Thesis' | 'Completed Project';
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
    doi?: string;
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

export interface TrainingItem {
  id: string;
  title: string;
  institution: string;
  location: string;
  period: string;
  summary?: string;
}

export interface MembershipItem {
  name: string;
  role: string;
  period: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    context?: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Licensure' | 'Bioinformatics & Omics' | 'Data Science & Coding' | 'Laboratory Standards' | 'Professional Development';
}

export interface AwardItem {
  id: string;
  title: string;
  institution: string;
  date: string;
  description?: string;
}
