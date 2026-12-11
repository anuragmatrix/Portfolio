import {
  profileData,
  educationData,
  experienceData,
  projectsData,
  achievementsData,
  certificatesData,
  skillsData,
} from "@/data";
import type { PortfolioContent, ProjectItem } from "@/types/portfolio";

/**
 * CENTRAL CONTENT SERVICE (FUTURE-READY CMS / ADMIN LAYER)
 * --------------------------------------------------------
 * Components read from this service rather than coupling directly to storage.
 * When you later add a database (PostgreSQL / Supabase / MongoDB) and an
 * authenticated Admin Panel, you only need to swap these getters to query
 * your backend while keeping every page and component intact.
 */
export function getPortfolioContent(): PortfolioContent {
  return {
    profile: profileData,
    education: educationData,
    experience: experienceData,
    projects: projectsData,
    achievements: achievementsData,
    certificates: certificatesData,
    skills: skillsData,
  };
}

export function getAllProjects(): ProjectItem[] {
  return projectsData;
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
