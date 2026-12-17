import Image from "next/image";
import { profile } from "@/data/portfolio";

const linkCls =
  "text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10">
      <div className="relative h-[15rem] overflow-hidden sm:h-[17.5rem]">
        <Image
          src="/footer.webp"
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover object-[50%_64%]"
        />
        {/* Fade the top of the skyline into the page background */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/25 to-transparent"
        />
        {/* Twinkling particle grid, echoing the reference footer */}
        <div aria-hidden className="dot-field absolute inset-0" />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex w-full max-w-[43rem] flex-col items-center justify-between gap-3 px-6 pb-6 text-xs text-white/75 sm:flex-row">
            <p>
              © {year} {profile.name}
            </p>
            <nav aria-label="Footer" className="flex items-center gap-4">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} className={linkCls}>
                Email
              </a>
              <a href={profile.resumeUrl} download className={linkCls}>
                Resume
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
