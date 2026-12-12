import { getPortfolioContent } from "@/lib/content-service";
import { ScrollProgressRail } from "@/components/ui/ScrollProgressRail";
import { RibbonRevealOverlay } from "@/components/ui/RibbonRevealOverlay";
import { PortfolioRobotGuide } from "@/components/ui/PortfolioRobotGuide";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";

function SectionDivider() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

export default function HomePage() {
  const content = getPortfolioContent();

  return (
    <>
      <RibbonRevealOverlay profile={content.profile} />
      <ScrollProgressRail />
      <PortfolioRobotGuide />
      <HeroSection profile={content.profile} />
      <SectionDivider />
      <AboutSection profile={content.profile} />
      <SectionDivider />
      <EducationSection education={content.education} />
      <SectionDivider />
      <ExperienceSection experience={content.experience} />
      <SectionDivider />
      <ProjectsSection projects={content.projects} />
      <SectionDivider />
      <AchievementsSection achievements={content.achievements} />
      <SectionDivider />
      <CertificatesSection certificates={content.certificates} />
      <SectionDivider />
      <SkillsSection skills={content.skills} />
      <SectionDivider />
      <ResumeSection content={content} />
      <SectionDivider />
      <ContactSection profile={content.profile} />
    </>
  );
}
