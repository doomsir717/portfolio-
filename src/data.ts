export interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Career {
  role: string;
  company: string;
  startDate: string;
  description: string;
}

export interface Skill {
  name: string;
  category: 'core' | 'learning';
  icon: string;
}

export interface PersonalInfo {
  name: string;
  college: string;
  course: string;
  year: string;
  careerGoal: string;
  email: string;
  github: string;
  githubUrl: string;
}

export const personalInfo: PersonalInfo = {
  name: "Pranav",
  college: "Vartak Polytechnic",
  course: "Diploma in Cloud Computing & Big Data",
  year: "3rd Year",
  careerGoal: "Become a Google Cloud Engineer",
  email: "doomsir717@gmail.com",
  github: "doomsir717",
  githubUrl: "https://github.com/doomsir717"
};

export const careerHistory: Career[] = [
  {
    role: "Intern",
    company: "ELTE Forums",
    startDate: "2026",
    description: "Learning new things, collaborating with team members, and gaining practical enterprise engineering experience."
  }
];

export const skills: Skill[] = [
  { name: "Java", category: "core", icon: "Code2" },
  { name: "HTML", category: "core", icon: "FileHtml" },
  { name: "CSS", category: "core", icon: "FileCss" },
  { name: "Cloud Computing", category: "learning", icon: "Cloud" },
  { name: "Big Data", category: "learning", icon: "Database" },
  { name: "Google Cloud Platform", category: "learning", icon: "Terminal" }
];

export const projects: Project[] = [
  {
    title: "E-Commerce Website",
    description: "A comprehensive online shopping application featuring high-fidelity responsive layouts, secure transaction modules, dynamic product catalogs, and search/filter engines utilizing core Java logic combined with a modern web frontend.",
    tech: ["Java", "HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/doomsir717"
  }
];