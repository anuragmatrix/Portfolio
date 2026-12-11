import { AchievementItem } from "@/types/portfolio";

/**
 * ACHIEVEMENTS & RECOGNITION
 * --------------------------
 * Add unlimited competition wins, hackathon milestones, and event photos here.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: "eureka-1-first-place",
    title: "Eureka 1.0 — 1st Place Winner",
    badge: "1st Place · ₹2,500 Prize",
    event: "Eureka 1.0 · SVIET",
    year: "Aug 2026",
    prize: "₹2,500",
    project: "LOCALINK",
    projectSlug: "localink",
    team: "Team The Connecters",
    description:
      "Secured 1st Position at Eureka 1.0 organized by SVIET on 25 August 2026 with project LOCALINK alongside Team The Connecters, winning a ₹2,500 cash prize.",
    images: [
      {
        src: "/certificates/eureka-1-0-first-place.jpg",
        caption: "Eureka 1.0 — Certificate of Achievement (1st Position, 25 Aug 2026)",
      },
    ],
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
      "Selected among the Top 50 teams in Round 1 of Smart India Hackathon 2026 with project LegalLens.",
    images: [],
  },
  {
    id: "state-science-project-class-10",
    title: "INSPIRE Awards - MANAK (State-Level)",
    badge: "State-Level Participant",
    event: "Jharkhand State-Level Science & Project Competition",
    year: "Class 10th · May 2023",
    description:
      "Participated at the state level in the Jharkhand State-Level Science Exhibition-cum-Project Competition held at Ranchi on 04 May 2023 under the INSPIRE Awards - MANAK scheme while at KN+2 High School, Ichak, Hazaribag.",
    images: [
      {
        src: "/certificates/inspire-awards-manak-2023.jpg",
        caption:
          "INSPIRE Awards - MANAK State-Level Science Exhibition-cum-Project Competition (04 May 2023, Ranchi)",
      },
    ],
  },
];
