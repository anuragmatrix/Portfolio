import { ProfileData } from "@/types/portfolio";

/**
 * CENTRAL PROFILE CONFIGURATION
 * -----------------------------
 * Edit your personal identity, photo path, email, bio, resume PDF path,
 * and social links right here without touching any layout or UI code.
 */
export const profileData: ProfileData = {
  name: "Anurag Gupta",
  initials: "AG",
  tagline: "Engineering Student · Founder of Orvylio · Aspiring Software Developer",
  identities: [
    "Engineering Student",
    "Founder of Orvylio",
    "Aspiring Software Developer",
    "Technology & AI Enthusiast",
    "Young Entrepreneur",
  ],
  heroIntro:
    "Engineering student at SVIET (IKGPTU) and Founder of Orvylio — building customizable digital experiences, learning software engineering from first principles, and turning early ideas into real-world hackathon and startup products.",
  location: "India · SVIET (IKGPTU)",

  /**
   * Drop your photo into /public/images/profile.jpg and set:
   * src: "/images/profile.jpg"
   * Leave as null to display the clean futuristic founder monogram frame.
   */
  photo: {
    src: null,
    alt: "Anurag Gupta — Founder of Orvylio & Engineering Student",
  },

  /**
   * Set your professional email, e.g. "hello@anuraggupta.dev"
   * Leave as null until ready so no placeholder email is exposed.
   */
  email: null,
  availabilityNote:
    "Open to connecting with fellow builders, mentors, founders, and early-stage software opportunities.",

  about: {
    headline: "Learning fast, building intentionally, and laying the foundation for Orvylio.",
    paragraphs: [
      "I am Anurag Gupta, an undergraduate engineering student at Swami Vivekanand Institute of Engineering & Technology (SVIET), affiliated with I.K. Gujral Punjab Technical University (IKGPTU), and the founder of Orvylio.",
      "My journey in software development is at an early, foundational stage — and I believe in being completely transparent about where I stand. Rather than claiming expertise I have not yet earned, I focus on learning through real building: shipping hackathon prototypes, competing with teams, and exploring how technology and AI can solve practical problems.",
      "Through Orvylio, I am building a digital platform centered on customizable digital experiences, with a long-term roadmap to expand into useful digital tools and products.",
    ],
    interests: [
      {
        title: "Software Engineering",
        description:
          "Strengthening core programming fundamentals and modern web architecture step by step.",
      },
      {
        title: "Artificial Intelligence",
        description:
          "Exploring how AI workflows and intelligent interfaces can make software more adaptive and helpful.",
      },
      {
        title: "Entrepreneurship",
        description:
          "Building Orvylio from the ground up — learning product thinking, design, and execution.",
      },
      {
        title: "Hackathons & Collaboration",
        description:
          "Testing ideas under pressure with teams through initiatives like Eureka 1.0 and Smart India Hackathon.",
      },
    ],
    visionTitle: "Long-Term Vision",
    visionStatement:
      "To grow from a curious engineering student into a thoughtful technology founder who creates intuitive digital tools, customizable platforms, and meaningful software products that scale with real user needs.",
  },

  /**
   * Drop your PDF resume into /public/resume/Anurag_Gupta_Resume.pdf
   * and set pdfUrl: "/resume/Anurag_Gupta_Resume.pdf".
   * While null, visitors can view the live structured resume and use "Save / Print PDF".
   */
  resume: {
    pdfUrl: null,
    fileName: "Anurag_Gupta_Resume.pdf",
    lastUpdatedNote: "Generated dynamically from verified portfolio data",
  },

  /**
   * Replace `href: null` with your real URLs when ready.
   * Links set to `null` will never render broken anchors.
   */
  socialLinks: [
    {
      id: "github",
      platform: "github",
      label: "GitHub",
      handle: "Configure in src/data/profile.ts",
      href: null,
    },
    {
      id: "linkedin",
      platform: "linkedin",
      label: "LinkedIn",
      handle: "Configure in src/data/profile.ts",
      href: null,
    },
    {
      id: "x",
      platform: "x",
      label: "X / Twitter",
      handle: "Configure in src/data/profile.ts",
      href: null,
    },
    {
      id: "orvylio",
      platform: "website",
      label: "Orvylio",
      handle: "Configure in src/data/profile.ts",
      href: null,
    },
  ],
};
