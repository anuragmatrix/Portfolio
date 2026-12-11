import { SkillCategory } from "@/types/portfolio";

/**
 * SKILLS & LEARNING TRACKS
 * ------------------------
 * Honest representation of current beginner-level foundations.
 * Allowed levels: "Exploring" | "Beginner" | "Learning" | "Foundational" | "Building"
 * Update each skill or add new ones in src/data/skills.ts as your proficiency grows.
 */
export const skillsData: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core syntax, logic building, and problem-solving fundamentals.",
    items: [
      {
        name: "Programming Fundamentals",
        level: "Beginner",
        note: "Core logic, control flow, and structured problem solving",
      },
      {
        name: "JavaScript / TypeScript Basics",
        level: "Learning",
        note: "Foundational scripting for interactive web projects",
      },
      {
        name: "Python Basics",
        level: "Exploring",
        note: "Exploring syntax for general scripting and AI curiosity",
      },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    subtitle: "Building responsive interfaces and modern web experiences.",
    items: [
      {
        name: "HTML5 & Semantic Markup",
        level: "Foundational",
        note: "Accessible document structure and clean page hierarchy",
      },
      {
        name: "CSS3 & Responsive Layouts",
        level: "Beginner",
        note: "Flexbox, Grid, and mobile-first responsive styling",
      },
      {
        name: "Modern React / Next.js Exploration",
        level: "Learning",
        note: "Component structure and modular portfolio architecture",
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Curiosity-driven exploration of AI concepts and applied workflows.",
    items: [
      {
        name: "AI Concepts & Prompt Workflows",
        level: "Exploring",
        note: "Understanding how modern AI tools augment product building",
      },
      {
        name: "Applied AI Ideation",
        level: "Learning",
        note: "Conceptualizing AI-assisted solutions such as LegalLens",
      },
    ],
  },
  {
    id: "dev-tools",
    title: "Development Tools",
    subtitle: "Essential workflow tools for building, collaborating, and shipping.",
    items: [
      {
        name: "Git & Version Control",
        level: "Beginner",
        note: "Repository basics, commits, and collaborative workflows",
      },
      {
        name: "VS Code & Modern Editors",
        level: "Foundational",
        note: "Daily workspace setup and AI-assisted development workflows",
      },
      {
        name: "Team Hackathon Prototyping",
        level: "Building",
        note: "Rapid idea validation with teams at Eureka 1.0 & SIH 2026",
      },
    ],
  },
  {
    id: "creative-skills",
    title: "Creative Skills",
    subtitle: "Product thinking, visual direction, and founder storytelling.",
    items: [
      {
        name: "Digital Experience Concepting",
        level: "Building",
        note: "Shaping customizable digital experiences for Orvylio",
      },
      {
        name: "UI/UX Aesthetics & Presentation",
        level: "Learning",
        note: "Crafting clean interfaces and hackathon pitch narratives",
      },
      {
        name: "Startup & Product Ideation",
        level: "Building",
        note: "Framing user problems into clear product concepts",
      },
    ],
  },
];
