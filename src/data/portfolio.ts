export interface SkillDataItem {
  name: string;
  color: string;
  category: string;
}

export interface SkillDataCategory {
  id: string;
  tag: string;
  title: string;
  desc: string;
  items: SkillDataItem[];
}

export interface ExperienceProjectChip {
  name: string;
  url?: string;
}

export interface ExperienceDataItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  highlights: string[];
  projects?: ExperienceProjectChip[];
}

export interface FeaturedProjectData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  tags: string[];
  accentColor: string;
}

export interface ContactDataItem {
  id: "email" | "github" | "facebook";
  label: string;
  value: string;
  href: string;
}

export const PORTFOLIO_PROFILE = {
  fullName: "Charles Angelo Cuizon",
  firstName: "Charles",
  monogram: "CA.",
  role: "Full Stack Web Developer",
  headline:
    "A passionate Full Stack Web Developer crafting high-performance, scalable enterprise applications with modern tech stacks.",
  summary:
    "Bachelor of Science in Information Technology graduate with hands-on experience in full-stack web development, enterprise payroll systems, real-time applications, and multi-tenant architectures using React, Laravel, and MySQL.",
  availability:
    "Currently open to freelance opportunities and full-time positions. Whether it's a new build, an API, a full-stack feature, or a clean interface — I'd love to hear about it.",
  email: "charlescuizon2003@gmail.com",
  githubHandle: "charles-angelo",
  githubUrl: "https://github.com/charles-angelo",
  facebookName: "Charles Cuizon",
  facebookUrl: "https://www.facebook.com/charles.cuizon.1/",
} as const;

export const SKILL_CATEGORIES_DATA: SkillDataCategory[] = [
  {
    id: "frontend",
    tag: "javascript",
    title: "Frontend",
    desc: "Building highly interactive, responsive user interfaces",
    items: [
      { name: "ReactJS", color: "#61DAFB", category: "Frontend" },
      { name: "JavaScript", color: "#F7DF1E", category: "Frontend" },
      { name: "TailwindCSS", color: "#38B2AC", category: "Frontend" },
      { name: "HTML", color: "#E34F26", category: "Frontend" },
      { name: "CSS", color: "#1572B6", category: "Frontend" },
    ],
  },
  {
    id: "backend",
    tag: "dns",
    title: "Backend",
    desc: "Structuring performant APIs and server logical flow",
    items: [
      { name: "PHP", color: "#777BB4", category: "Backend" },
      { name: "Laravel", color: "#FF2D20", category: "Backend" },
      { name: "Blade", color: "#FF2D20", category: "Backend" },
      { name: "MQTT", color: "#660066", category: "Backend" },
      { name: "HiveMQ", color: "#FFD400", category: "Backend" },
      { name: "REST APIs", color: "#10B981", category: "Backend" },
    ],
  },
  {
    id: "database",
    tag: "database",
    title: "Database",
    desc: "Designing secure, structured, scalable architectures",
    items: [
      { name: "MySQL", color: "#00758F", category: "Database" },
      { name: "DBeaver", color: "#382923", category: "Database" },
      { name: "Multi-Tenant", color: "#6366F1", category: "Database" },
    ],
  },
  {
    id: "devops",
    tag: "terminal",
    title: "DevOps & Deployment",
    desc: "Provisioning and monitoring cloud environments",
    items: [
      { name: "Cloudways", color: "#005CFF", category: "DevOps" },
      { name: "cPanel", color: "#FF6C2C", category: "DevOps" },
      { name: "Server Mgmt", color: "#64748B", category: "DevOps" },
    ],
  },
  {
    id: "architecture",
    tag: "architecture",
    title: "Architecture & Design",
    desc: "Mapping clear workflows and user interfaces",
    items: [
      { name: "BPMN", color: "#E28743", category: "Architecture" },
      { name: "Figma", color: "#F24E1E", category: "Architecture" },
    ],
  },
  {
    id: "tools",
    tag: "build",
    title: "Tools & Collaboration",
    desc: "Managing version controls, testing APIs, and IDE platforms",
    items: [
      { name: "Git", color: "#F05032", category: "Tools" },
      { name: "GitHub", color: "#181717", category: "Tools" },
      { name: "GitHub Desktop", color: "#7F3FBF", category: "Tools" },
      { name: "SourceTree", color: "#0052CC", category: "Tools" },
      { name: "Postman", color: "#FF6C37", category: "Tools" },
      { name: "VS Code", color: "#007ACC", category: "Tools" },
      { name: "Antigravity", color: "#10B981", category: "Tools" },
      { name: "Claude", color: "#D97706", category: "Tools" },
      { name: "ChatGPT", color: "#10A37F", category: "Tools" },
      { name: "Version Control", color: "#3B82F6", category: "Tools" },
      { name: "Code Reviewing", color: "#F59E0B", category: "Tools" },
    ],
  },
];

export const EXPERIENCES_DATA: ExperienceDataItem[] = [
  {
    role: "Full Stack Web Developer",
    company: "Infinity Hub Digital Marketing",
    period: "Dec 2025 – Present",
    current: true,
    highlights: [
      "Maintained and enhanced ManPro Payroll (Subscription-Based Enterprise System)",
      "Supported ManPro Payroll HRMS for enterprise clients",
      "Implemented optimized multi-tenant database & server architecture",
    ],
  },
  {
    role: "Full Stack Web Developer",
    company: "R Web Solutions, Corp.",
    period: "Aug – Nov 2025",
    highlights: [
      "Developed and maintained full-stack web applications using LaraBlade (Laravel + Blade) and Tailwind CSS.",
    ],
    projects: [
      { name: "IC-OS Pilipinas", url: "https://icos-pilipinas.com" },
      { name: "Cyto Defence", url: "https://cytodefence.com.ph" },
      { name: "Golden Key", url: "https://goldenkeyapp.com" },
      { name: "Architex", url: "https://architexphil.com" },
      { name: "Silid Cuadrado", url: "https://silidcuadrado.com" },
      { name: "8DragonsHeartFoundation", url: "https://8dragonsheartfoundation.com" },
      { name: "Prime Doctors" },
      { name: "List In Here" },
    ],
  },
  {
    role: "Frontend & Backend Developer (Internship)",
    company: "Infinity Hub Digital Marketing",
    period: "Feb 2025 – May 2025",
    highlights: [
      "Developed a Vehicle Tracking System with real-time GPS monitoring and geofencing.",
      "Project Link: tracker.manpromanagement.com",
    ],
  },
];

export const FEATURED_PROJECTS_DATA: FeaturedProjectData[] = [
  {
    id: "manpro",
    title: "ManPro Payroll HRMS",
    subtitle: "Enterprise Subscription System",
    description:
      "Enterprise-grade payroll solution with automated calculations, HR management, and multi-tenant backend architecture.",
    url: "https://manpromanagement.com",
    tags: ["React", "Laravel", "MySQL Multi-Tenant"],
    accentColor: "#94a684",
  },
  {
    id: "gps-tracker",
    title: "GPS Vehicle Tracker",
    subtitle: "Real-Time IoT Fleet Tracking",
    description:
      "Real-time geolocation monitoring system with live Leaflet map rendering, geofencing, and MQTT message broker.",
    url: "https://tracker.manpromanagement.com/login",
    tags: ["React", "MQTT (HiveMQ)", "Leaflet.js", "PHP"],
    accentColor: "#e47b5d",
  },
];

export const CONTACT_LINKS_DATA: ContactDataItem[] = [
  {
    id: "email",
    label: "EMAIL",
    value: PORTFOLIO_PROFILE.email,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${PORTFOLIO_PROFILE.email}`,
  },
  {
    id: "github",
    label: "GITHUB",
    value: PORTFOLIO_PROFILE.githubHandle,
    href: PORTFOLIO_PROFILE.githubUrl,
  },
  {
    id: "facebook",
    label: "FACEBOOK",
    value: PORTFOLIO_PROFILE.facebookName,
    href: PORTFOLIO_PROFILE.facebookUrl,
  },
];
