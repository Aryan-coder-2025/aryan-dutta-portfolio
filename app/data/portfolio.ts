export const personal = {
  name: "Aryan Dutta",
  firstName: "Aryan",
  lastName: "Dutta",
  role: "AI/ML Engineer · Full-Stack Builder · Open-Source Hacker",
  tagline: "Engineering practical AI systems from the ground up.",
  bio: "First-year B.Tech CSE (AI/ML) student at Lovely Professional University, building things that actually work — not just impressive demos. From RL environments for debugging SQL to voice-driven laptop assistants and web threat scrapers, I focus on real engineering with tangible outputs. My background is unconventional: lived across West Bengal, Tamil Nadu, Andhra Pradesh, and Haryana, attended 7 schools, speak 5+ languages. That breadth shaped how I think — adaptable, curious, and never afraid to start from scratch.",
  email: "aryan2025.dutta@gmail.com",
  github: "https://github.com/Aryan-coder-2025",
  linkedin: "https://www.linkedin.com/in/aryan-dutta-0232323a0/",
  githubHandle: "Aryan-coder-2025",
  available: true,
  location: "Punjab, India",
  university: "Lovely Professional University",
  degree: "B.Tech CSE (AI/ML)",
  gradYear: "2029",
};

export const stats = [
  { num: "5+", label: "Projects Built" },
  { num: "5+", label: "Languages Spoken" },
  { num: "7+", label: "Schools Attended" },
  { num: "2029", label: "Graduation Year" },
];

export const education = [
  {
    place: "Lovely Professional University",
    degree: "B.Tech CSE (AI/ML)",
    location: "Phagwara, Punjab",
    period: "2025 – 2029",
    current: true,
  },
  {
    place: "Narayan e-Techno School",
    degree: "Class 7 – 12",
    location: "Faridabad, Haryana",
    period: "",
    current: false,
  },
  {
    place: "Gomathy School",
    degree: "Class 3 – 6",
    location: "Nellore, Andhra Pradesh",
    period: "",
    current: false,
  },
  {
    place: "SDR School",
    degree: "Class 1 – 2",
    location: "Tuticorin, Tamil Nadu",
    period: "",
    current: false,
  },
  {
    place: "Twinkle School",
    degree: "UKG",
    location: "Tuticorin, Tamil Nadu",
    period: "",
    current: false,
  },
  {
    place: "Usha Martin School",
    degree: "Early Years",
    location: "West Bengal",
    period: "",
    current: false,
  },
];

export const languages = [
  { name: "Tamil", color: "blue" },
  { name: "Telugu", color: "blue" },
  { name: "English", color: "green" },
  { name: "Hindi", color: "green" },
  { name: "Bengali", color: "purple" },
  { name: "German (Learning)", color: "amber" },
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "C++", "C", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React.js", "Next.js", "Node.js", "FastAPI", "Tailwind CSS", "Pydantic"],
  },
  {
    category: "AI / ML",
    items: ["Reinforcement Learning", "OpenEnv", "Groq API", "HuggingFace", "Local LLMs", "Ollama"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Docker", "VS Code", "SQLite", "uvicorn"],
  },
  {
    category: "Competitive Programming",
    items: ["LeetCode", "HackerEarth", "HackerRank", "DSA"],
  },
  {
    category: "Currently Learning",
    items: ["Web Scraping", "Threat Intelligence", "System Integration", "Voice AI"],
    highlight: true,
  },
];

export type ProjectStatus = "completed" | "wip" | "hackathon";

export const projects = [
  {
    id: "sql-debug-env",
    name: "SQL Debug Environment",
    icon: "🧠",
    status: "hackathon" as ProjectStatus,
    statusLabel: "Hackathon · Meta × HuggingFace",
    featured: true,
    description:
      "An OpenEnv-compatible RL environment where AI agents learn to debug broken SQL queries step-by-step. Supports 3 difficulty levels across real SQLite databases with 100k+ rows. Achieved a perfect 1.00 score on all tasks using Llama-3.3-70B via Groq. Built collaboratively for the OpenEnv Hackathon by Meta × HuggingFace × Scalar School of Technology.",
    tech: ["Python", "FastAPI", "Docker", "SQLite", "Reinforcement Learning", "MCP", "HuggingFace"],
    github: "https://github.com/Aryan-coder-2025/sql-debug-env",
    demo: "https://aryan-coder-25-openenv.hf.space",
    collaborators: ["Aarush", "Chetanya", "Aryan"],
  },
  {
    id: "flux-finance",
    name: "Flux Finance Dashboard",
    icon: "💰",
    status: "completed" as ProjectStatus,
    statusLabel: "Completed",
    featured: false,
    description:
      "A next-gen fintech dashboard with glassmorphism UI, real-time transaction tracking, savings goals, animated analytics charts, quick transfer module, and a dynamic multi-theme system. Fully interactive with local persistence.",
    tech: ["HTML/CSS", "JavaScript", "Tailwind CSS", "Chart.js", "LocalStorage"],
    github: "https://github.com/Aryan-coder-2025",
    demo: null,
    collaborators: [],
  },
  {
    id: "cinemist",
    name: "CineMist — Movie Decider",
    icon: "🎬",
    status: "completed" as ProjectStatus,
    statusLabel: "Completed",
    featured: false,
    description:
      "An AI-powered movie recommendation engine with a cinematic dark UI, mood-based genre filtering, a Decide For Me randomiser, YouTube trailer embeds, streaming provider detection, and user reviews. Pure front-end architecture.",
    tech: ["HTML/CSS", "JavaScript", "Tailwind CSS", "TMDB API"],
    github: "https://github.com/Aryan-coder-2025",
    demo: null,
    collaborators: [],
  },
  {
    id: "threat-scraper",
    name: "Web Forum Threat Scraper",
    icon: "🔍",
    status: "wip" as ProjectStatus,
    statusLabel: "In Progress",
    featured: false,
    description:
      "An intelligence tool that scrapes and analyses web forums to identify emerging threat patterns. Built with Python scrapers, NLP-based signal extraction, and structured threat reporting. Currently in active development.",
    tech: ["Python", "Web Scraping", "NLP", "Threat Intelligence"],
    github: null,
    demo: null,
    collaborators: [],
  },
  {
    id: "voice-assistant",
    name: "Laptop Voice Assistant",
    icon: "🎙️",
    status: "wip" as ProjectStatus,
    statusLabel: "In Progress",
    featured: false,
    description:
      "A locally-run voice assistant for laptop automation using open-source STT/TTS models and local LLMs via Ollama. Handles system commands, file management, and workflow automation — zero cloud dependency.",
    tech: ["Python", "Ollama", "STT/TTS", "Local LLMs", "Automation"],
    github: "https://github.com/Aryan-coder-2025",
    demo: null,
    collaborators: [],
  },
];

export const profiles = [
  { name: "GitHub", url: "https://github.com/Aryan-coder-2025", color: "green" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/aryan-dutta-0232323a0/", color: "blue" },
  { name: "LeetCode", url: "#", color: "amber" },
  { name: "HackerEarth", url: "#", color: "purple" },
  { name: "HackerRank", url: "#", color: "green" },
  { name: "Stack Overflow", url: "#", color: "blue" },
];
