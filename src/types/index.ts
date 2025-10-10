// Profile types
export interface Profile {
  id: string;
  name: string;
  title: string;
  photoUrl: string;
  about: string;
  location: string;
  email: string;
}

// Contact types
export interface Contact {
  id: string;
  linkedin?: string;
  github?: string;
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
  email: string;
}

// Skill types
export interface Skill {
  id: string;
  name: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

// Education types
export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  description?: string;
  location?: string;
}

// Experience types
export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  description: string;
  technologies: string[];
  location?: string;
}

// Project types
export type ProjectType = 'commercial' | 'opensource';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  type: ProjectType;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  startDate?: string;
  endDate?: string;
}

// Main data structure
export interface PortfolioData {
  profile: Profile;
  contact: Contact;
  skills: Skill[];
  education: Education[];
  experiences: Experience[];
  projects: Project[];
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Form data types for admin
export interface ProfileFormData {
  name: string;
  title: string;
  photoUrl: string;
  about: string;
  location: string;
  email: string;
}

export interface ContactFormData {
  linkedin?: string;
  github?: string;
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
  email: string;
}

export interface SkillFormData {
  name: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface EducationFormData {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  description?: string;
  location?: string;
}

export interface ExperienceFormData {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  description: string;
  technologies: string[];
  location?: string;
}

export interface ProjectFormData {
  title: string;
  description: string;
  longDescription?: string;
  type: ProjectType;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  startDate?: string;
  endDate?: string;
}