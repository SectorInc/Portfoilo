import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { ArrowLeftIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Backend, web and data-migration projects by Somto Emmanuel Chinedu — Docshift, HandyApp, Contacts Book and SharePoint registry digitization.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Somto Emmanuel Chinedu",
    description:
      "Backend, web and data-migration projects by Somto Emmanuel Chinedu — Docshift, HandyApp, Contacts Book and SharePoint registry digitization.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-[43rem] px-6 pb-24 pt-10 sm:pt-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeftIcon className="size-4" />
        Home
      </Link>

      <Reveal className="mt-8" y={12}>
        <header className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-[-0.02em]">Projects</h1>
          <p className="max-w-[34rem] text-[15px] leading-relaxed text-muted">
            A closer look at what I&apos;ve designed, built and shipped — from a full-stack document
            conversion service to a console contact manager and a SharePoint data migration.
          </p>
        </header>
      </Reveal>

      <div className="mt-12">
        <ProjectsGrid items={projects} />
      </div>
    </main>
  );
}
