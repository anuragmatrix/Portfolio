import { ProjectItem } from "@/types/portfolio";

/**
 * PROJECTS REGISTRY
 * -----------------
 * Add unlimited projects to this array. Each entry automatically generates
 * a card on the homepage and a dedicated route at `/projects/[slug]`.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: "orvylio",
    name: "Orvylio",
    tagline: "Customizable Digital Experiences & Future Digital Tools Platform",
    category: "Startup Venture",
    status: "Building",
    role: "Founder",
    period: "Ongoing",
    description:
      "A digital platform focused on customizable digital experiences, with plans to expand into modular digital tools and user-first products.",
    longDescription: [
      "Orvylio is my flagship startup initiative, born from the belief that digital spaces and tools should adapt to the people using them rather than forcing one-size-fits-all templates.",
      "Currently in its foundational building stage, Orvylio represents both a product vision and my hands-on laboratory for learning software engineering, interface architecture, and product strategy.",
    ],
    problemStatement:
      "Many digital tools and personal/brand web experiences feel rigid or overly complex for everyday creators and early builders who want tailored digital experiences.",
    solutionApproach:
      "Designing a clean, modular digital experience platform first, while laying technical groundwork to expand Orvylio into standalone digital tools and products.",
    technologies: [
      "Product Architecture",
      "Customizable Experience Design",
      "Web Foundations",
    ],
    achievements: ["Founder-Led Startup Initiative"],
    image: null,
    gallery: [],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    slug: "localink",
    name: "LOCALINK",
    tagline: "1st Place Winning Project at Eureka 1.0",
    category: "Hackathon / Innovation",
    status: "Awarded",
    role: "Team Member",
    team: "Team The Connecters",
    period: "Eureka 1.0",
    description:
      "Built with Team The Connecters for Eureka 1.0, where LOCALINK secured 1st Place and won a ₹2,500 prize.",
    longDescription: [
      "LOCALINK was developed collaboratively with Team The Connecters for the Eureka 1.0 innovation competition.",
      "Our pitch, concept clarity, and teamwork earned 1st Place among competing teams along with a ₹2,500 prize.",
      "Detailed technical documentation, architecture notes, and repository links can be added here directly via src/data/projects.ts as they are published.",
    ],
    problemStatement:
      "Competition project developed under Eureka 1.0 to address local connectivity and practical user workflows (update exact problem notes in src/data/projects.ts).",
    solutionApproach:
      "Rapidly ideated, structured, and pitched a unified solution with Team The Connecters, earning 1st Place honors.",
    technologies: [
      "Hackathon Prototyping",
      "Product Ideation",
      "Collaborative Pitching",
    ],
    achievements: ["Eureka 1.0 — 1st Place", "Prize: ₹2,500", "Team: The Connecters"],
    image: null,
    gallery: [],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    slug: "legallens",
    name: "LegalLens",
    tagline: "Smart India Hackathon 2026 — Top 50, Round 1",
    category: "Hackathon / Civic & AI Tech",
    status: "Hackathon Finalist",
    role: "Builder & Team Member",
    period: "SIH 2026",
    description:
      "Developed for Smart India Hackathon 2026, advancing into the Top 50 in Round 1.",
    longDescription: [
      "LegalLens was conceived and pitched for Smart India Hackathon (SIH) 2026, progressing into the Top 50 teams in Round 1.",
      "The experience strengthened my understanding of problem framing, solution validation, and building under national-level hackathon standards.",
      "Additional technical stack details, screenshots, and demo links can be added in src/data/projects.ts whenever ready.",
    ],
    problemStatement:
      "Created as part of Smart India Hackathon 2026 to tackle complex legal/information accessibility challenges (update exact problem statement details in src/data/projects.ts).",
    solutionApproach:
      "Structured an accessible, clarity-focused solution concept for SIH 2026 Round 1 evaluation, earning Top 50 recognition.",
    technologies: [
      "SIH 2026 Prototype",
      "System Concepting",
      "AI Exploration",
    ],
    achievements: ["Smart India Hackathon 2026 — Top 50, Round 1"],
    image: null,
    gallery: [],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
];
