import { ExperienceItem } from "@/types/portfolio";

/**
 * EXPERIENCE & STARTUP VENTURES
 * -----------------------------
 * Add startups, internships, campus leadership, or builder roles here.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: "orvylio-founder",
    role: "Founder",
    organization: "Orvylio",
    type: "Startup",
    period: "Present · Early Stage",
    status: "Active",
    summary:
      "Orvylio is a digital platform focused on customizable digital experiences, with plans to expand into digital tools and products.",
    responsibilities: [
      "Defining Orvylio's core product vision around flexible, customizable digital experiences.",
      "Exploring user-centered interface design and foundational web architecture as a first-time builder.",
      "Mapping the long-term product roadmap from customizable experiences into standalone digital tools.",
    ],
    milestones: [
      {
        title: "Concept & Brand Foundation",
        state: "Completed",
        detail:
          "Established Orvylio's direction as a platform for customizable digital experiences.",
      },
      {
        title: "Early Platform Architecture & Prototypes",
        state: "Current",
        detail:
          "Developing foundational technical skills and validating early digital experience concepts.",
      },
      {
        title: "Expansion into Digital Tools & Products",
        state: "Upcoming",
        detail:
          "Evolving Orvylio into a broader suite of modular digital tools and user-facing products.",
      },
    ],
    website: null,
  },
];
