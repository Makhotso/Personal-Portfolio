import React from 'react';
import { Project, Certificate, Experience } from './types';
import { Layout, Database, Wrench } from 'lucide-react';

export const PROFILE = {
  name: "Thato Mphahlele",
  title: "Java Developer",
  email: "thato.makhotso@gmail.com",
  location: "Johannesburg, South Africa",
  github: "github.com/Makhotso",
  linkedin: "linkedin.com/in/thato-mphahlele",
  summary: "A dedicated self-taught Java Developer with a strong focus on building high-performance applications. My expertise lies in architecting robust backends using Spring Boot and ensuring seamless data management with MySQL. Beyond the server, I enjoy crafting dynamic user interfaces with ReactJS, bridging the gap between complex logic and user experience."
};

export const EXPERIENCE: Experience[] = [
  {
    id: '3',
    company: 'CAPACITI',
    role: 'Digital Associate',
    period: '01 October 2025 – Present',
    responsibilities: [
      'Completed AI Boot Camp',
      'AI & Machine Learning',
      'Web Development',
      'Professional Skills',
      'Data Engineering and Analysis',
      'Tools & Platforms'
    ]
  },
  {
    id: '2',
    company: 'FNB APP Academy',
    role: 'Certificate in Full Stack Development',
    period: '06 May 2025 – 14 July 2025',
    responsibilities: [
      'App Strategies',
      'GitHub and Collaboration',
      'Build an App with HTML',
      'Principles of UX Design',
      'Design Thinking',
      'APIs',
      'Data Management',
      'Backend Development'
    ]
  },
  {
    id: '1',
    company: 'JumpCo Software Labs',
    role: 'IT Software Development Internship',
    period: '03 July 2023 – 30 June 2024 (Contract)',
    responsibilities: [
      'Coding and development in Java SE 8.',
      'Proficient in Frameworks and libraries: React and Spring Boot',
      'Knowledgeable in database management: MySQL and MSSQL',
      'Consistent application of the Software Development Life Cycle (SDLC)'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Staff Management System',
    description: 'A comprehensive staff management platform featuring employee tracking, payroll processing, and attendance monitoring built with Spring Boot and React.',
    tags: ['Spring Boot', 'Java', 'React', 'MySQL'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    link: 'https://staff-ebon.vercel.app/',
    githubBackend: 'https://github.com/Makhotso/EmployeeManagementSystem',
    githubFrontend: 'https://github.com/Makhotso/ReactEmployeeManagementSystem',
    longDescription: 'The Staff Management System is a centralized digital platform designed to oversee the complete lifecycle of employees within an organization. It moves beyond simple record-keeping to offer dynamic tools for attendance tracking, leave management, and automated payroll generation, serving as a single source of truth for HR operations.',
    problemStatement: 'Organizations often struggle with fragmented HR data, relying on disjointed spreadsheets or legacy systems that do not communicate with one another. This manual approach leads to significant errors in payroll calculations, difficulty in tracking real-time attendance, and a lack of transparency in leave management, ultimately resulting in administrative inefficiencies and employee dissatisfaction.',
    solution: 'We engineered a robust, full-stack solution to address these point points. By leveraging Spring Boot for the backend, we ensured a secure and scalable architecture capable of handling complex business logic for payroll and data processing. The React-based frontend provides an intuitive, responsive dashboard that empowers managers to track attendance in real-time and employees to view their status transparently. The integration of MySQL ensures data integrity, while the automated payroll engine reduces calculation errors by 99%.',
    techStack: ['Java', 'Spring Boot', 'React', 'MySQL', 'Git', 'GitHub', 'Vercel']
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: '1',
    title: 'Oracle Certified Associate, Java SE 8 Programmer',
    issuer: 'Oracle',
    date: 'Aug 2024',
    imageUrl: 'https://images.unsplash.com/photo-1611647832580-37726e795167?auto=format&fit=crop&q=80&w=200',
    credentialUrl: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=2DDD94B5D9DAE6256749C87CD8A26571D13799BBAC2F4E7A14E3F83F980D0E0E',
  },
  {
    id: '2',
    title: 'Certificate in Full Stack Development',
    issuer: 'FNB APP Academy',
    date: '14 July 2025',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=200',
    credentialUrl: 'https://github.com/Makhotso/Pine-Zoo-City/blob/main/ThatoMphahlele_FNBAppAcademy.pdf',
  },
  {
    id: '3',
    title: 'National Diploma Information Technology(Support Services)',
    issuer: 'Tshwane University of Technology',
    date: '2016-12-15',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=200',
    credentialUrl: 'https://github.com/Makhotso/Qualification-/blob/main/MphahleleThato_NationalDiploma.pdf',
  }
];

export const SKILLS = [
  { name: 'Frontend', icon: <Layout className="w-6 h-6" />, items: ['React', 'Next.js', 'Tailwind', 'TypeScript', 'HTML5', 'CSS', 'UX/UI'] },
  { name: 'Backend', icon: <Database className="w-6 h-6" />, items: ['Java SE 8', 'JDK 8', 'Spring Boot', 'MySQL', 'Hibernate', 'Kafka', 'H2(in-memory)', 'Java 8 Date And Time API', 'Java Application Development', 'Lambda Expressions', 'RESTful API', 'SQL', 'Microsoft SQL Server'] },
  { name: 'Tools', icon: <Wrench className="w-6 h-6" />, items: ['Git', 'GitHub', 'Maven', 'Vercel', 'Visual Studio Code', 'IntelliJ IDEA', 'MySQL Workbench', 'Postman'] },
];