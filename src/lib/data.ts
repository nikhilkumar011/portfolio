export const profile = {
  name: "Nikhil Kumar Tiwari",
  brand: "Nikhil.dev",
  prompt: "nikhil@dev:~$",
  email: "nikhilkumar.0112358@gmail.com",
  resume: "/NIKHILRESUME.pdf",
  photo: "/profile.jpeg",
};

export const socials = [
  { label: "Email", href: "mailto:nikhilkumar.0112358@gmail.com", handle: "nikhilkumar.0112358@gmail.com", icon: "mail" },
  { label: "GitHub", href: "https://github.com/nikhilkumar011", handle: "@nikhilkumar011", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nikhil-kumar-tiwari-8b16b0376/", handle: "in/nikhil-kumar-tiwari", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/nikhil73kumar", handle: "@nikhil73kumar", icon: "instagram" },
] as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const roles = ["Java & Spring Boot", "REST APIs", "RAG & LLM apps", "Next.js products"];

export const facts: { label: string; value: string; count?: number }[] = [
  { label: "Primary stack", value: "Java · Spring Boot · REST APIs" },
  { label: "Also ships", value: "React · Next.js · Node.js" },
  { label: "Applied AI", value: "LLMs · RAG · Agents" },
  { label: "Studying", value: "B.Tech CSE (AI/ML), VIT Bhopal" },
  { label: "Shipped", value: "projects", count: 7 },
];

export type StackItem = { name: string; icon?: string; invert?: boolean; glyph?: "llm" | "dsa" | "dbms" | "net" | "sys" };
export type StackStage = { id: string; title: string; line: string; tags?: string[]; items: StackItem[] };

export const stackStages: StackStage[] = [
  {
    id: "lang",
    title: "Languages",
    line: "The languages I think, solve problems and ship in.",
    items: [
      { name: "C", icon: "/icons/c-original.svg" },
      { name: "C++", icon: "/icons/cplusplus-original.svg" },
      { name: "Java", icon: "/icons/java-original.svg" },
      { name: "Python", icon: "/icons/python-original.svg" },
      { name: "JavaScript", icon: "/icons/javascript-original.svg" },
      { name: "TypeScript", icon: "/icons/typescript-original.svg" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    line: "Fast, accessible interfaces people enjoy using.",
    items: [
      { name: "React", icon: "/icons/react-original.svg" },
      { name: "Next.js", icon: "/icons/nextjs-original.svg", invert: true },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    line: "My primary stack — REST APIs on Java & Spring Boot, with Node.js where it fits.",
    items: [
      { name: "Java", icon: "/icons/java-original.svg" },
      { name: "Spring Boot", icon: "/icons/spring-original.svg" },
      { name: "Node.js", icon: "/icons/nodejs-original.svg" },
    ],
  },
  {
    id: "ai",
    title: "Applied AI",
    line: "LLMs, RAG pipelines and agents wired into real products.",
    tags: ["LLMs", "RAG", "LangChain", "Agents"],
    items: [
      { name: "LLMs & RAG", glyph: "llm" },
      { name: "Python", icon: "/icons/python-original.svg" },
      { name: "PyTorch", icon: "/icons/pytorch-original.svg" },
    ],
  },
  {
    id: "data",
    title: "Data",
    line: "Relational, document and cache — the right store for the job.",
    items: [
      { name: "PostgreSQL", icon: "/icons/postgresql-original.svg" },
      { name: "MongoDB", icon: "/icons/mongodb-original.svg" },
      { name: "Redis", icon: "/icons/redis-original.svg" },
    ],
  },
  {
    id: "ship",
    title: "DevOps & Cloud",
    line: "Containerised, versioned and deployed on Linux and AWS.",
    items: [
      { name: "Docker", icon: "/icons/docker-original.svg" },
      { name: "Linux", icon: "/icons/linux-original.svg" },
      { name: "AWS", icon: "/icons/aws-light.svg" },
      { name: "Git", icon: "/icons/git-original.svg" },
      { name: "GitHub", icon: "/icons/github-original.svg", invert: true },
    ],
  },
  {
    id: "core",
    title: "Core concepts",
    line: "The fundamentals underneath everything I build.",
    items: [
      { name: "DSA", glyph: "dsa" },
      { name: "DBMS", glyph: "dbms" },
      { name: "Computer Networks", glyph: "net" },
      { name: "System Design", glyph: "sys" },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  image?: string;
  imageFocus?: "center";
  kind: string;
  hue: number;
};

export const projects: Project[] = [
  {
    title: "CommonPlace – Multi-Agent AI Platform",
    description:
      "A multi-agent AI platform built with Next.js, Node.js, and TypeScript, featuring 5 specialized AI agents and 4 backend microservices. Implements agent orchestration, intelligent task execution, and scalable service communication to power AI-driven workflows through an interactive web interface.",
    tech: ["Next.js", "TypeScript", "Node.js", "AI Agents", "Microservices", "Docker"],
    github: "https://github.com/nikhilkumar011/CommonPlace-MultiagentAiPlatform",
    image: "/projects/commonplace.jpg",
    kind: "AI · Microservices",
    hue: 152,
  },
  {
    title: "LeetCode Clone",
    description:
      "A full-stack coding platform inspired by LeetCode, built with Next.js, Prisma, PostgreSQL, Judge0, and Better Auth. It supports problem management, secure auth, code execution, submissions, and admin workflows for a polished developer experience.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Docker", "Judge0", "BetterAuth"],
    github: "https://github.com/nikhilkumar011/Leetcode-Clone",
    image: "/projects/leetcode.jpg",
    kind: "Full-stack platform",
    hue: 32,
  },
  {
    title: "Visitor Pass Management System",
    description:
      "MERN-based workflow system for managing visitor requests, approvals, QR-based entry, and automated notifications for organizations.",
    tech: ["MongoDB", "Express", "React", "Node.js", "QR Code"],
    github: "https://github.com/nikhilkumar011/VISITOR-PASS-MANAGEMENT-SYSTEM",
    image: "/projects/visitor-pass.jpg",
    kind: "Workflow system",
    hue: 200,
  },
  {
    title: "unmuteX",
    description:
      "Website for a communication community for interview preparation — group discussions, debates, extempore, mock interviews and mentorship. Includes a team page, reviews saved to MongoDB, call booking via EmailJS, and downloadable certificates with QR-code verification.",
    tech: ["React", "Vite", "Motion", "Node.js", "MongoDB", "EmailJS"],
    github: "https://github.com/nikhilkumar011/unmuteXNew",
    image: "/projects/unmutex.jpg",
    kind: "Community platform",
    hue: 280,
  },
  {
    title: "Chat App",
    description: "A real-time chat application built with the MERN stack for instant messaging and live conversations.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Real-time"],
    github: "https://github.com/nikhilkumar011/Fullstack-Chat-Application",
    image: "/projects/chat.jpg",
    kind: "Real-time",
    hue: 175,
  },
  {
    title: "Blog Application (MERN)",
    description:
      "Full-stack blog platform where users create and manage posts, interact with others, and explore content through filtering and discovery flows.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/nikhilkumar011/Blog-Application-MERN",
    image: "/projects/blog.jpg",
    kind: "Content platform",
    hue: 12,
  },
  {
    title: "Movie Review Predictor",
    description:
      "ML-powered web app that predicts whether a movie review is positive or negative using a Logistic Regression model.",
    tech: ["Python", "Machine Learning", "Logistic Regression"],
    github: "https://github.com/nikhilkumar011/Movie-review-predictor",
    image: "/projects/movie-review.jpg",
    imageFocus: "center",
    kind: "Machine learning",
    hue: 330,
  },
  {
    title: "The Laundry Service Website",
    description:
      "Frontend experience for a service business — booking flow, service selection, and confirmation messaging for a clean digital experience.",
    tech: ["HTML", "Tailwind CSS", "JavaScript", "EmailJS"],
    github: "https://github.com/nikhilkumar011/The-laundry-service-website",
    image: "/projects/laundry.jpg",
    kind: "Business frontend",
    hue: 220,
  },
  {
    title: "To-Do List App",
    description: "A clean, functional task manager for creating, tracking, and completing day-to-day work with a straightforward interface.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/nikhilkumar011/To-do-list-app",
    image: "/projects/todo.jpg",
    imageFocus: "center",
    kind: "Productivity",
    hue: 95,
  },
];

export const journey = [
  {
    phase: "01",
    title: "Foundations",
    period: "C · C++ · DSA",
    body: "Started with C and C++ — pointers, memory, data structures and the problem-solving habits that everything else is built on.",
  },
  {
    phase: "02",
    title: "Full-stack with MERN",
    period: "MongoDB · Express · React · Node",
    body: "Shipped end-to-end apps — a real-time chat, a blog platform and a visitor management system with JWT auth, RBAC and QR-based entry.",
  },
  {
    phase: "03",
    title: "Next.js & production patterns",
    period: "Next.js · TypeScript · PostgreSQL · Docker",
    body: "Built a LeetCode-style judge with Judge0, Prisma and BetterAuth, and learned to containerise and deploy real services.",
  },
  {
    phase: "04",
    title: "Applied AI",
    period: "LLMs · RAG · Agents",
    body: "Moved into retrieval-augmented generation, vector embeddings and multi-agent systems — CommonPlace runs 5 agents across 4 microservices.",
  },
  {
    phase: "05",
    title: "Java & Spring Boot",
    period: "Primary backend stack",
    body: "Where I build today: REST APIs on Spring Boot with Spring Data JPA, Spring Security and clean controller → service → repository layers — robust backends that can power AI products at scale.",
    current: true,
  },
];

export const education = {
  school: "VIT Bhopal University",
  degree: "B.Tech in Computer Science & Engineering (AI/ML)",
  period: "Expected Aug. 2029",
  detail: "CGPA 8.47 / 10",
};

export const certifications = [
  "Tutedude – MERN Stack Development Course",
  "Complete React and Next.js Course with AI-Powered Projects",
];

export const marquee = [
  "Java",
  "Spring Boot",
  "Spring Data JPA",
  "REST APIs",
  "PostgreSQL",
  "LLMs",
  "RAG",
  "LangChain",
  "Microservices",
  "Docker",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Redis",
  "MongoDB",
];
