export type SkillLevel =
  | "Exploring"
  | "Beginner"
  | "Learning"
  | "Foundational"
  | "Building";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "discord"
  | "website"
  | "email";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  href: string | null;
}

export interface HeroSequenceConfig {
  basePath: string;
  prefix: string;
  extension: string;
  startFrame?: number;
  frameCount: number;
  padLength: number;
  posterFrame: number;
}

export interface ProfileData {
  name: string;
  initials: string;
  tagline: string;
  identities: string[];
  heroIntro: string;
  location: string;
  heroSequence: HeroSequenceConfig;
  photo: {
    src: string | null;
    alt: string;
  };
  email: string | null;
  availabilityNote: string;
  about: {
    headline: string;
    paragraphs: string[];
    interests: {
      title: string;
      description: string;
    }[];
    visionTitle: string;
    visionStatement: string;
    closingStatement: string;
  };
  resume: {
    pdfUrl: string | null;
    fileName: string;
    lastUpdatedNote: string;
  };
  socialLinks: SocialLink[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  university: string;
  period: string;
  status: "In Progress" | "Completed" | "Planned";
  location?: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Startup" | "Leadership" | "Internship" | "Project Role";
  period: string;
  status: "Active" | "Completed";
  summary: string;
  responsibilities: string[];
  milestones: {
    title: string;
    state: "Current" | "Upcoming" | "Completed";
    detail: string;
  }[];
  website?: string | null;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: "Building" | "Awarded" | "Hackathon Finalist" | "Concept" | "Shipped";
  role: string;
  team?: string;
  period: string;
  description: string;
  longDescription: string[];
  problemStatement: string;
  solutionApproach: string;
  technologies: string[];
  achievements: string[];
  image: string | null;
  gallery: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  event: string;
  year: string;
  prize?: string;
  project?: string;
  projectSlug?: string;
  team?: string;
  description: string;
  images: {
    src: string;
    caption: string;
  }[];
}

export type CertificateCategory =
  | "Technical"
  | "Hackathon"
  | "Startup & Entrepreneurship"
  | "Coursework"
  | "Other";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: CertificateCategory;
  description: string;
  fileUrl: string;
  fileType: "image" | "pdf";
  credentialId?: string;
  verificationUrl?: string;
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PortfolioContent {
  profile: ProfileData;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  certificates: CertificateItem[];
  skills: SkillCategory[];
}
