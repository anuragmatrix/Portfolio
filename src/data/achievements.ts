import { AchievementItem } from "@/types/portfolio";

/**
 * ACHIEVEMENTS & RECOGNITION
 * --------------------------
 * Add unlimited competition wins, hackathon milestones, and event photos here.
 * Drop event photos inside /public/images/achievements/ and reference them in `images`.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: "eureka-1-first-place",
    title: "Eureka 1.0 — 1st Place Winner",
    badge: "1st Place · ₹2,500 Prize",
    event: "Eureka 1.0",
    year: "Competition",
    prize: "₹2,500",
    project: "LOCALINK",
    projectSlug: "localink",
    team: "Team The Connecters",
    description:
      "Secured 1st Place at Eureka 1.0 with project LOCALINK alongside Team The Connecters, winning a ₹2,500 cash prize for our concept, execution, and presentation.",
    images: [],
  },
  {
    id: "sih-2026-top-50",
    title: "Smart India Hackathon 2026 — Top 50 (Round 1)",
    badge: "Top 50 · Round 1",
    event: "Smart India Hackathon 2026",
    year: "2026",
    project: "LegalLens",
    projectSlug: "legallens",
    description:
      "Selected among the Top 50 in Round 1 of Smart India Hackathon 2026 with project LegalLens.",
    images: [],
  },
];
