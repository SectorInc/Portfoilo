import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./icons";
import { Reveal } from "./Reveal";

export function ProjectsGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
      {items.map((project, i) => (
        <Reveal key={project.slug} delay={i * 0.06}>
          <article className="group relative h-full">
            <Link href={`/projects/${project.slug}`} className="block rounded-2xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-elevated">
                <Image
                  src={project.cover}
                  alt={project.coverAlt}
                  fill
                  sizes="(max-width: 640px) 92vw, 320px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <span className="absolute right-3 top-3 grid size-8 translate-y-1 place-items-center rounded-full bg-canvas/85 text-ink opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRightIcon className="size-4" />
                </span>
              </div>

              <div className="mt-3.5 px-0.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                  {project.tagline}
                </p>
                <h3 className="mt-1.5 text-[16px] font-medium tracking-[-0.01em] transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{project.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-chip px-2 py-0.5 text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className="rounded-full border border-line bg-chip px-2 py-0.5 text-[11px] text-faint">
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
