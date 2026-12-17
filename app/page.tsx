import Link from "next/link";
import { education, experience, projects, skills } from "@/data/portfolio";
import { HomeHero } from "@/components/HomeHero";
import { SectionHeading } from "@/components/SectionHeading";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillsList } from "@/components/SkillsList";
import { EducationList } from "@/components/EducationList";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const featured = projects.filter((project) => project.featured);

  return (
    <main id="main" className="mx-auto w-full max-w-[43rem] space-y-20 px-6 pb-24 pt-12 sm:pt-24">
      <Reveal y={10}>
        <HomeHero />
      </Reveal>

      <section aria-labelledby="projects-heading" className="space-y-7">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            title="Projects"
            right={
              <Link
                href="/projects"
                className="text-sm text-muted underline underline-offset-4 transition-colors hover:text-ink"
              >
                View all
              </Link>
            }
          />
        </Reveal>
        <Reveal delay={0.05}>
          <FeaturedProjects projects={featured} />
        </Reveal>
      </section>

      <section aria-labelledby="experience-heading" className="space-y-7">
        <Reveal>
          <SectionHeading id="experience-heading" title="Experience" />
        </Reveal>
        <ExperienceTimeline items={experience} />
      </section>

      <section aria-labelledby="skills-heading" className="space-y-7">
        <Reveal>
          <SectionHeading id="skills-heading" title="Skills" />
        </Reveal>
        <SkillsList items={skills} />
      </section>

      <section aria-labelledby="education-heading" className="space-y-7">
        <Reveal>
          <SectionHeading id="education-heading" title="Education & Certifications" />
        </Reveal>
        <EducationList items={education} />
      </section>
    </main>
  );
}
