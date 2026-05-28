import { SiScikitlearn, SiFlask, SiSupabase, SiJavascript, SiMysql } from 'react-icons/si';
import { FaPython, FaReact } from 'react-icons/fa';
import { Database, Network, BrainCircuit, Bot } from 'lucide-react';

export const projectsData = [
  {
    id: 'disease-checker',
    title: 'AI Disease Symptom Checker & Hospital Recommendation',
    description: 'AI-based healthcare system predicting diseases from user symptoms and suggesting nearby facilities.',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask', 'Supabase'],
    techStack: [
      { name: 'Python', icon: FaPython, color: 'text-yellow-400' },
      { name: 'Scikit-Learn', icon: SiScikitlearn, color: 'text-orange-500' },
      { name: 'Pandas', icon: Database, color: 'text-blue-500' },
      { name: 'NumPy', icon: Network, color: 'text-cyan-500' },
      { name: 'Flask', icon: SiFlask, color: 'text-slate-100' },
      { name: 'Supabase', icon: SiSupabase, color: 'text-green-500' },
    ],
    bullets: [
      'Developed an AI-based system to predict possible diseases based on user-input symptoms',
      'Implemented machine learning models using Scikit-Learn for accurate disease classification',
      'Designed a web interface for user-friendly symptom input and result visualization',
      'Integrated hospital recommendation feature to suggest nearby healthcare facilities based on predicted conditions'
    ],
    github: 'https://github.com/kishore-1130',
    isFullWidth: true,
    color: 'from-blue-500/20 to-purple-500/20',
    borderColor: 'border-blue-500/50'
  },
  {
    id: 'cyber-chatbot',
    title: 'AI Chatbot for Cybersecurity',
    description: 'Intelligent chatbot providing real-time cybersecurity awareness and guidance to users.',
    tags: ['Python', 'NLP', 'Machine Learning', 'Flask'],
    techStack: [
      { name: 'Python', icon: FaPython, color: 'text-yellow-400' },
      { name: 'NLP', icon: Bot, color: 'text-blue-400' },
      { name: 'Machine Learning', icon: BrainCircuit, color: 'text-purple-400' },
      { name: 'Flask', icon: SiFlask, color: 'text-slate-100' },
    ],
    bullets: [
      'Developed an AI-powered chatbot to provide real-time cybersecurity awareness',
      'Implemented Natural Language Processing (NLP) to respond to queries effectively',
      'Designed backend logic using Flask to handle user interactions and responses'
    ],
    github: 'https://github.com/kishore-1130',
    isFullWidth: false,
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'border-green-500/50'
  },
  {
    id: 'canteen-billing',
    title: 'Canteen Billing Web Application',
    description: 'Full-stack web application to streamline canteen ordering, billing, and management.',
    tags: ['React', 'JavaScript', 'Flask', 'MySQL'],
    techStack: [
      { name: 'React', icon: FaReact, color: 'text-cyan-400' },
      { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-300' },
      { name: 'Flask', icon: SiFlask, color: 'text-slate-100' },
      { name: 'MySQL', icon: SiMysql, color: 'text-blue-500' },
    ],
    bullets: [
      'Built a full-stack web application to streamline canteen ordering and billing processes',
      'Designed an interactive frontend using React for menu browsing and order placement',
      'Developed backend APIs using Flask to manage orders, billing, and user data'
    ],
    github: 'https://github.com/kishore-1130',
    isFullWidth: false,
    color: 'from-orange-500/20 to-red-500/20',
    borderColor: 'border-orange-500/50'
  }
];
