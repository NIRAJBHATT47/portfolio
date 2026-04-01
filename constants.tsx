
import React from 'react';
import { 
  Code2, 
  Layout, 
  Database, 
  Terminal, 
  Cpu, 
  Github, 
  Globe, 
  Smartphone,
  BrainCircuit,
  Users
} from 'lucide-react';
import { Project, Skill, Experience, Education, Saying } from './types';

export const SKILLS: Skill[] = [
  { name: 'HTML', icon: 'Code2' },
  { name: 'CSS', icon: 'Layout' },
  { name: 'JavaScript', icon: 'Terminal' },
  { name: 'Python (Basics)', icon: 'Cpu' },
  { name: 'MERN Stack', icon: 'Database' },
  { name: 'MySQL', icon: 'Database' },
  { name: 'MongoDB', icon: 'Database' },
  { name: 'Git & GitHub', icon: 'Github' },
  { name: 'Responsive Design', icon: 'Smartphone' },
  { name: 'Google AI Studio', icon: 'BrainCircuit' },
  { name: 'AI Tools', icon: 'BrainCircuit' },
  { name: 'Team Collaboration', icon: 'Users' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Second-Hand Bike Price Valuation',
    description: 'A machine learning-based academic system developed to estimate fair market prices for used motorcycles based on usage and condition.',
    tech: ['Python', 'Scikit-Learn', 'Flask'],
    image: 'https://picsum.photos/seed/bike/600/400',
  },
  {
    title: 'Smart Interview Preparation System',
    description: 'An AI-powered platform designed for technical interview practice, utilizing LLMs to provide real-time feedback and grading.',
    tech: ['React', 'Node.js', 'Google AI Studio', 'MongoDB'],
    image: 'https://picsum.photos/seed/interview/600/400',
  },
  {
    title: 'Dynamic Hotel Website',
    description: 'Full-featured responsive hotel booking and management website developed during my On-the-Job training at G & D Developers.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    image: 'https://picsum.photos/seed/hotel/600/400',
  },
  {
    title: 'Kankali Secondary School Website',
    description: 'Complete UI/UX redesign and front-end development featuring sections for staff, students, and institutional history.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://picsum.photos/seed/school/600/400',
  },
  {
    title: 'Mobile Shop UI Design',
    description: 'An interactive and highly responsive user interface designed specifically for a modern mobile retail store.',
    tech: ['Figma', 'React', 'Tailwind'],
    image: 'https://picsum.photos/seed/mobile/600/400',
  },
  {
    title: 'Google AI Studio Showcase',
    description: 'A collection of 5+ experimental web applications exploring the capabilities of Gemini and Generative AI models.',
    tech: ['Google AI Studio', 'Gemini API', 'Next.js'],
    image: 'https://picsum.photos/seed/ai/600/400',
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'G & D Developers',
    role: 'Practical Trainee (OJT)',
    period: '1 Year',
    bullets: [
      'Engineered responsive front-end components using HTML, CSS, and JavaScript.',
      'Collaborated closely with senior developers on production-grade client-server applications.',
      'Gained deep understanding of team dynamics and version control in a professional environment.',
      'Successfully delivered a dynamic hotel management platform project.'
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: 'Bachelors in Computer Engineering',
    institution: 'Kantipur Engineering College',
    period: '2022 - Present'
  },
  {
    degree: '+2 Science (Sub-Computer Engineering)',
    institution: 'Kankali Secondary School',
    period: '2019 - 2021'
  }
];

export const SAYINGS: Saying[] = [
  { text: "I love building real-world solutions through clean code." },
  { text: "Learning new technologies excites me more than comfort." },
  { text: "Turning ideas into responsive, user-friendly web experiences." },
  { text: "Exploring AI tools and modern web development every day." }
];
