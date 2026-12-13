export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: "SaaS & Startup" | "Enterprise" | "AI & Voice" | "Marketplace";
  featured?: boolean;
  accent: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  period: string;
  url?: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export interface Achievement {
  title: string;
  organization: string;
  description: string;
  badge: string;
  icon: "trophy" | "github" | "shield" | "rocket";
  highlight: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Mohmmad Dilshan",
  firstName: "Mohmmad",
  lastName: "Dilshan",
  handle: "Mohmmad-Dilshan",
  title: "Full-Stack Developer",
  subtitle: "React • Next.js • Node.js • Scalable Systems",
  location: "Bhilwara, Rajasthan, India",
  availability: "Open to Full-Stack Roles (Pan India & Remote)",
  email: "dilsedilshan1@gmail.com",
  summary:
    "Full-Stack Developer who builds and ships complete products, from database and API design to deployment. Currently Senior Developer at SnapTech Digital and founder of CreatorBharat, a live creator-brand discovery platform. Strong in security auditing, SEO/GEO/AEO, and scalable system design.",
  socials: {
    github: "https://github.com/Mohmmad-Dilshan",
    linkedin: "https://www.linkedin.com/in/mohmmad-dilshan",
    website: "https://thezayanway.com",
  },
  stats: [
    { label: "Live Products Shipped", value: "5+" },
    { label: "Public GitHub Repos", value: "18+" },
    { label: "Startup Program", value: "Vande Bharatam" },
    { label: "Core Focus", value: "End-to-End" },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React 19",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Bootstrap",
      "D3.js",
      "Flutter (Basic)",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "REST APIs",
      "JWT Authentication",
      "Razorpay Integration",
      "RBAC Architecture",
    ],
  },
  {
    category: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Firebase",
      "SQLite",
    ],
  },
  {
    category: "DevOps, Security & Growth",
    items: [
      "Git & GitHub",
      "Vercel",
      "Cloudflare",
      "Render",
      "VPS Deployment",
      "Security & Code Auditing",
      "SEO / GEO / AEO",
      "Figma & Canva",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "creatorbharat",
    title: "CreatorBharat",
    tagline: "Creator-Brand Discovery Platform for Tier-2 & Tier-3 India",
    description:
      "Designed and built solo from concept to live production — a full-stack creator-brand discovery marketplace featuring a proprietary CB Score system, creator portfolio pages, and zero-commission subscription billing.",
    highlights: [
      "Built proprietary CB Score evaluation engine & dynamic creator portfolio pages.",
      "Implemented zero-commission subscription billing with Razorpay & JWT auth.",
      "Audited codebase for secrets management, strict input validation, and test coverage.",
      "Selected in Vande Bharatam (Adani Group startup program).",
    ],
    stack: ["React", "Node.js", "Razorpay", "JWT", "REST API"],
    liveUrl: "https://creatorbharat.vercel.app",
    category: "SaaS & Startup",
    featured: true,
    accent: "from-cyan-400/20 via-blue-500/10 to-transparent",
  },
  {
    id: "hipro-empanelment",
    title: "HiPRO Empanelment Portal",
    tagline: "Multi-Entity Enterprise Onboarding & Security Hardening",
    description:
      "Enterprise-grade empanelment portal for Hindustan Projects supporting dynamic onboarding workflows across 13 distinct entity types, paired with deep API security and database scalability hardening.",
    highlights: [
      "Engineered dynamic form schemas for 13 different corporate & vendor entity types.",
      "Audited & remediated unauthenticated API routes and hardcoded credentials.",
      "Designed role-based task management (SuperAdmin, HOD, Manager, Employee).",
      "Added pagination and database indexing strategies for scale.",
    ],
    stack: ["React 19", "Node.js", "Express.js", "RBAC", "Security Audit"],
    liveUrl: "https://empanelment.hindustanprojects.in",
    category: "Enterprise",
    featured: true,
    accent: "from-indigo-400/20 via-purple-500/10 to-transparent",
  },
  {
    id: "voice-ai-live",
    title: "Voice AI Live",
    tagline: "Real-Time Hindi & English Streaming Voice Assistant",
    description:
      "Low-latency bilingual (Hindi & English) AI voice assistant powered by OpenAI GPT-4o and ElevenLabs with real-time streaming responses and synchronized lip-sync animation.",
    highlights: [
      "Seamless bilingual Hindi & English conversational voice pipeline.",
      "Streaming LLM responses paired with ElevenLabs neural voice synthesis.",
      "Real-time audio-driven lip-sync avatar animation in the browser.",
    ],
    stack: ["JavaScript", "OpenAI GPT-4o", "ElevenLabs", "Web Audio"],
    githubUrl: "https://github.com/Mohmmad-Dilshan/voice-ai-live",
    category: "AI & Voice",
    featured: true,
    accent: "from-emerald-400/20 via-teal-500/10 to-transparent",
  },
  {
    id: "certigen-ai-now",
    title: "CertiGen AI Now",
    tagline: "Bulk Certificate Generator with Multi-Step Wizard",
    description:
      "Fast, responsive certificate generation platform with an intuitive multi-step creation wizard, customizable templates, and automated bulk processing.",
    highlights: [
      "Multi-step interactive wizard for effortless template customization.",
      "Bulk data import and batch certificate rendering.",
      "Responsive layout templates ready for events, hackathons, and institutions.",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Batch Processing"],
    githubUrl: "https://github.com/Mohmmad-Dilshan/CertiGenAINow",
    category: "SaaS & Startup",
    accent: "from-amber-400/20 via-orange-500/10 to-transparent",
  },
  {
    id: "rentdekho",
    title: "RentDekho",
    tagline: "Hyperlocal Rental Marketplace for Bhilwara",
    description:
      "Community-first hyperlocal rental marketplace built specifically for Bhilwara, making local property and item discovery fast, structured, and accessible.",
    highlights: [
      "Hyperlocal listing discovery tailored for Bhilwara neighborhoods.",
      "Clean, mobile-friendly browsing and direct inquiry flow.",
    ],
    stack: ["JavaScript", "Frontend Architecture", "Local Search"],
    githubUrl: "https://github.com/Mohmmad-Dilshan/rentdekho",
    category: "Marketplace",
    accent: "from-rose-400/20 via-pink-500/10 to-transparent",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Senior Developer",
    company: "SnapTech Digital",
    location: "Bhilwara, Rajasthan",
    period: "July 2026 — Present",
    url: "https://snaptech.digital",
    current: true,
    highlights: [
      "Built the company website (snaptech.digital) end to end: design, development, and deployment.",
      "Develop client web portals and full-stack applications using React, Next.js, and Node.js.",
      "Implement SEO, GEO (Generative Engine Optimization), and AEO (Answer Engine Optimization) to boost search and AI-search visibility.",
    ],
    tags: ["Next.js", "React", "Node.js", "SEO / GEO / AEO"],
  },
  {
    role: "Web Developer & Digital Marketing Executive",
    company: "Hindustan Projects (HiPRO)",
    period: "2025 — 2026",
    url: "https://hindustanprojects.in",
    highlights: [
      "Built and maintained the corporate website (hindustanprojects.in) using Next.js 14.",
      "Developed an empanelment portal (React 19, Node.js, Express) with dynamic forms for 13 entity types.",
      "Audited applications and flagged critical issues (unauthenticated API routes, hardcoded credentials, missing pagination and database indexes); produced security & scalability roadmaps.",
      "Designed a role-based task management architecture (SuperAdmin, HOD, Manager, Employee) and supported digital marketing.",
    ],
    tags: ["Next.js 14", "React 19", "Express", "Security Auditing"],
  },
  {
    role: "Founder & Full-Stack Developer",
    company: "CreatorBharat",
    period: "Founder Project",
    url: "https://creatorbharat.vercel.app",
    highlights: [
      "Designed and built a full-stack creator-brand discovery platform for Tier-2 and Tier-3 India, solo from concept to live product.",
      "Developed the CB Score system, creator portfolio pages, and a zero-commission subscription model with Razorpay payments.",
      "Audited own codebase for secrets management, input validation, and test coverage; prepared pitch decks & financial models.",
    ],
    tags: ["React", "Node.js", "Razorpay", "JWT"],
  },
  {
    role: "Founder",
    company: "MensHub Prime",
    period: "Founder Project",
    url: "https://thezayanway.com",
    highlights: [
      "Built a men's lifestyle and affiliate platform in PHP with a custom blog engine and SEO optimization.",
      "Planned content strategy and created digital products including ebooks and promotional assets.",
    ],
    tags: ["PHP", "Custom CMS", "SEO", "Digital Products"],
  },
  {
    role: "Web Development Intern",
    company: "SPMPL",
    period: "Internship",
    highlights: [
      "Worked on web development tasks and feature delivery as part of the engineering team.",
    ],
    tags: ["Web Development", "Engineering Team"],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Vande Bharatam & iStart Rajasthan",
    organization: "Adani Group & Govt. of Rajasthan",
    badge: "Selected & Shortlisted",
    highlight: "CreatorBharat",
    icon: "trophy",
    description:
      "Selected in Vande Bharatam (Adani Group startup program) and shortlisted in iStart Rajasthan with CreatorBharat; also applied to MU Ventures.",
  },
  {
    title: "GitHub Open Source Recognition",
    organization: "GitHub Profile",
    badge: "18+ Public Repos",
    highlight: "Pull Shark ×3 • YOLO • Quickdraw",
    icon: "github",
    description:
      "Earned GitHub Pull Shark (×3), YOLO, and Quickdraw badges across 18+ public repositories spanning AI voice tools, SaaS, and marketplaces.",
  },
  {
    title: "Production Security & Scale Audits",
    organization: "Enterprise & SaaS",
    badge: "Security Hardening",
    highlight: "Zero-Trust Mindset",
    icon: "shield",
    description:
      "Identified and resolved critical production vulnerabilities including unauthenticated APIs, hardcoded secrets, missing DB indexes, and RBAC gaps.",
  },
  {
    title: "Solo Zero-to-One Product Builder",
    organization: "End-to-End Execution",
    badge: "Founder & Architect",
    highlight: "Concept → Live Revenue",
    icon: "rocket",
    description:
      "Architected, coded, secured, and deployed multiple live platforms including CreatorBharat, SnapTech Digital, and HiPRO portals.",
  },
];

export interface EducationItem {
  level: string;
  degree: string;
  institution: string;
  period: string;
  highlight?: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    level: "Graduation",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Maharshi Dayanand Saraswati University (MDSU), Ajmer",
    period: "October 2026",
    highlight: "Computer Applications",
  },
  {
    level: "Senior Secondary (12th)",
    degree: "Class 12th (Senior Secondary)",
    institution: "Add your School & Board (e.g., RBSE / CBSE)",
    period: "Year",
    highlight: "Stream / Percentage",
  },
  {
    level: "Secondary (10th)",
    degree: "Class 10th (Secondary)",
    institution: "Add your School & Board (e.g., RBSE / CBSE)",
    period: "Year",
    highlight: "Percentage / Grade",
  },
];

export const EDUCATION = EDUCATION_LIST[0];
