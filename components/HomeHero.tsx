import Image from "next/image";
import { profile } from "@/data/portfolio";
import { RichText } from "./RichText";
import { DownloadIcon, MailIcon, ArrowUpRightIcon } from "./icons";

const primaryBtn =
  "inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg shadow-sm transition-all duration-200 hover:-translate-y-px hover:opacity-90 active:translate-y-0";
const secondaryBtn =
  "inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-px hover:border-line-strong active:translate-y-0";

export function HomeHero() {
  return (
    <section aria-label="Introduction" className="space-y-6">
      <div className="flex items-center gap-4">
        <Image
          src={profile.photo}
          alt={profile.photoAlt}
          width={112}
          height={112}
          priority
          sizes="56px"
          className="size-14 shrink-0 rounded-full object-cover ring-1 ring-line-strong"
        />
        <div className="min-w-0 leading-tight">
          <h1 className="text-[17px] font-medium tracking-[-0.01em]">{profile.name}</h1>
          <p className="mt-1 text-[13.5px] text-muted">{profile.title}</p>
        </div>
      </div>

      <div className="space-y-4 text-[15.5px] leading-[1.78] text-soft">
        {profile.bio.map((paragraph, i) => (
          <p key={i}>
            <RichText text={paragraph} />
          </p>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <a href={`mailto:${profile.email}`} className={primaryBtn}>
          <MailIcon className="size-4" />
          Send a mail
        </a>
        <a href={profile.resumeUrl} download className={secondaryBtn}>
          <DownloadIcon className="size-4" />
          Download resume
        </a>
        {profile.bookingUrl && (
          <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            Book a call
            <ArrowUpRightIcon className="size-3.5" />
          </a>
        )}
      </div>
    </section>
  );
}
