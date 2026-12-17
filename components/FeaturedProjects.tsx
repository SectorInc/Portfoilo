"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import type { Project } from "@/data/portfolio";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

const SPRING = { type: "spring" as const, stiffness: 240, damping: 28, mass: 0.9 };

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const router = useRouter();
  const count = projects.length;
  const active = projects[index];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count);

  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -70) go(1);
    else if (info.offset.x > 70) go(-1);
  }

  return (
    <div className="select-none overflow-x-clip">
      <div className="relative mx-auto aspect-[16/10] w-full max-w-[33rem]">
        {projects.map((project, i) => {
          const rel = (i - index + count) % count; // 0 = active, 1 = next, count-1 = previous
          const isActive = rel === 0;
          const isNext = rel === 1;
          const isPrev = rel === count - 1;
          const hidden = !isActive && !isNext && !isPrev;

          const target = isActive
            ? { x: "0%", rotate: 0, scale: 1, opacity: 1 }
            : isNext
              ? { x: "8.5%", rotate: 4, scale: 0.89, opacity: 0.42 }
              : isPrev
                ? { x: "-8.5%", rotate: -4, scale: 0.89, opacity: 0.42 }
                : {
                    x: rel === 2 ? "14%" : "-14%",
                    rotate: rel === 2 ? 7 : -7,
                    scale: 0.8,
                    opacity: 0,
                  };

          return (
            <motion.div
              key={project.slug}
              role={isActive ? "link" : "button"}
              tabIndex={-1}
              aria-label={isActive ? `${project.title} — view project` : `Show ${project.title}`}
              aria-hidden={hidden}
              initial={false}
              animate={target}
              transition={reduce ? { duration: 0 } : SPRING}
              style={{ zIndex: isActive ? 30 : isNext || isPrev ? 20 : 10, pointerEvents: hidden ? "none" : "auto" }}
              drag={isActive && !reduce ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={handleDragEnd}
              onTap={() => {
                if (isActive) router.push(`/projects/${project.slug}`);
                else setIndex(i);
              }}
              className={`absolute inset-0 overflow-hidden rounded-2xl border border-line bg-elevated shadow-[0_28px_70px_-28px_rgba(0,0,0,0.65)] ${
                isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
              }`}
            >
              <Image
                src={project.cover}
                alt={project.coverAlt}
                fill
                priority={i === 0}
                draggable={false}
                sizes="(max-width: 640px) 92vw, 528px"
                className="pointer-events-none object-cover"
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-7 flex flex-col items-center gap-1 text-center">
        <div className="min-h-[3.4rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
            >
              <Link
                href={`/projects/${active.slug}`}
                className="text-[17px] font-medium tracking-[-0.01em] transition-colors hover:text-accent"
              >
                {active.title}
              </Link>
              <p className="mt-1 text-[13px] text-muted">{active.tagline}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-1 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project"
            className="grid size-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <ArrowLeftIcon className="size-3.5" />
          </button>
          <div className="flex items-center gap-1.5">
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${project.title}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-accent" : "w-1.5 bg-faint hover:bg-muted"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project"
            className="grid size-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <ArrowRightIcon className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
