export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link?: string;
  githubBackend?: string;
  githubFrontend?: string;
  longDescription?: string;
  problemStatement?: string;
  solution?: string;
  techStack?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  imageUrl?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  EXPERIENCE = 'experience',
  PROJECTS = 'projects',
  CV = 'cv-download',
  CERTIFICATES = 'certificates',
  CONTACT = 'contact',
}