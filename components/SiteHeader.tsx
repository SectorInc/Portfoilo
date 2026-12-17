"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/portfolio";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

const iconBtn =
  "grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-chip hover:text-ink";

export function SiteHeader() {
  const pathname = usePathname();
  const isProjects = pathname?.startsWith("/projects") ?? false;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[43rem] items-center justify-between gap-2 px-6">
        <Link
          href="/"
          aria-label={`${profile.name} — home`}
          className="flex shrink-0 items-center gap-2.5 rounded-full"
        >
          <span className="grid size-7 place-items-center rounded-[9px] bg-accent text-[11px] font-bold tracking-wide text-accent-fg">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-medium sm:block">{profile.shortName}</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-0.5">
          <Link
            href="/projects"
            aria-current={isProjects ? "page" : undefined}
            className={`mr-1 rounded-full px-3 py-1.5 text-sm transition-colors ${
              isProjects ? "font-medium text-ink" : "text-muted hover:text-ink"
            }`}
          >
            Projects
          </Link>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className={iconBtn}
          >
            <GitHubIcon className="size-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className={iconBtn}
          >
            <LinkedInIcon className="size-[15px]" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Send an email" title="Email" className={iconBtn}>
            <MailIcon className="size-[17px]" />
          </a>
          <a
            href={profile.resumeUrl}
            download
            aria-label="Download resume (PDF)"
            title="Download resume"
            className="flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium text-soft transition-colors hover:bg-chip hover:text-ink"
          >
            <DownloadIcon className="size-[16px]" />
            <span className="hidden sm:inline">Resume</span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
