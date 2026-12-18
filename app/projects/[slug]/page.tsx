import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, profile } from "@/data/portfolio";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const path = `/projects/${project.slug}`;
  const title = `${project.title} — ${project.tagline}`;

  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: project.summary,
      url: path,
      type: "article",
      images: [{ url: project.cover, width: 1400, height: 933, alt: project.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [{ url: project.cover, alt: project.coverAlt }],
    },
  };
}

const primaryBtn =
  "inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg shadow-sm transition-all duration-200 hover:-translate-y-px hover:opacity-90 active:translate-y-0";
const secondaryBtn =
  "inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-px hover:border-line-strong active:translate-y-0";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="mx-auto w-full max-w-[43rem] px-6 pb-24 pt-10 sm:pt-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeftIcon className="size-4" />
        All projects
      </Link>

      <Reveal className="mt-8" y={12}>
        <header className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            {project.tagline}
          </p>
          <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] sm:text-[32px]">
            {project.title}
          </h1>
          <p className="text-[15.5px] leading-relaxed text-soft">{project.summary}</p>

          {(project.links.live || project.links.github) && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                  Live demo
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                  <GitHubIcon className="size-4" />
                  GitHub
                </a>
              )}
            </div>
          )}
        </header>
      </Reveal>

      <Reveal className="mt-9" delay={0.05}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-elevated">
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            priority
            sizes="(max-width: 768px) 92vw, 640px"
            className="object-cover"
          />
        </div>
      </Reveal>

      <div className="mt-14 space-y-14">
        <Reveal>
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-[-0.01em]">Overview</h2>
            <div className="space-y-4 text-[15px] leading-[1.75] text-soft">
              {project.overview.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-[-0.01em]">Key features</h2>
            <ul className="space-y-3">
              {project.features.map((feature, i) => (
                <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-soft">
                  <span aria-hidden className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-[-0.01em]">Tech stack</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-chip px-3 py-1 text-[12.5px] text-soft"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-[-0.01em]">My role</h2>
            <p className="text-[15px] leading-relaxed text-soft">{project.role}</p>
          </section>
        </Reveal>

        {project.screenshots.length > 0 && (
          <Reveal>
            <section className="space-y-4">
              <h2 className="text-lg font-semibold tracking-[-0.01em]">Screenshots</h2>
              <div className="space-y-5">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-elevated"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 640px"
                      className="object-cover"
                    />
                  </figure>
                ))}
              </div>
            </section>
          </Reveal>
        )}
      </div>

      {(project.links.live || project.links.github) && (
        <div className="mt-16 flex flex-wrap items-center gap-2.5 border-t border-line pt-8">
          <span className="mr-2 text-sm text-muted">Links</span>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
              Live demo
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
              <GitHubIcon className="size-4" />
              Source on GitHub
            </a>
          )}
        </div>
      )}

      <Link
        href={`/projects/${nextProject.slug}`}
        className="group mt-10 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-line-strong"
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
            Next project
          </p>
          <p className="mt-1 text-[16px] font-medium tracking-[-0.01em] transition-colors group-hover:text-accent">
            {nextProject.title}
          </p>
        </div>
        <ArrowRightIcon className="size-5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink" />
      </Link>

      <p className="mt-10 text-center text-xs text-faint">
        {profile.name} · {profile.location}
      </p>
    </main>
  );
}
