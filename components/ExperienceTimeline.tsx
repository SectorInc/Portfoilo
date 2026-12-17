"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Experience } from "@/data/portfolio";
import { ChevronDownIcon } from "./icons";
import { Reveal } from "./Reveal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

function LogoChip({ name, logo }: { name: string; logo?: string }) {
  if (logo) {
    return (
      <Image
        src={logo}
        alt=""
        width={22}
        height={22}
        className="size-[22px] shrink-0 rounded-md object-cover ring-1 ring-line"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="grid size-[22px] shrink-0 place-items-center rounded-[6px] border border-line bg-chip text-[9px] font-semibold tracking-tight text-soft"
    >
      {initialsOf(name)}
    </span>
  );
}

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <div className="space-y-7">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `experience-panel-${i}`;

        return (
          <Reveal key={`${item.company}-${item.role}`} delay={i * 0.05} y={12}>
            <article>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group w-full rounded-lg text-left"
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <LogoChip name={item.company} logo={item.logo} />
                  <span className="text-[14.5px] font-medium text-soft underline decoration-soft/40 underline-offset-4 transition-colors group-hover:text-ink group-hover:decoration-ink/40">
                    {item.company}
                  </span>
                  {item.current && (
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.08em] text-accent">
                      Current
                    </span>
                  )}
                  <span className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12.5px] text-muted">
                    {item.period}
                    <ChevronDownIcon
                      className={`size-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </div>

                <div className="pl-[32px]">
                  <h3 className="mt-1.5 text-[17px] font-medium tracking-[-0.01em] text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-faint">
                    {item.type}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pb-1 pl-[32px] pt-4">
                      <ul className="space-y-2.5 border-l border-line pl-4 text-[14px] leading-relaxed text-muted">
                        {item.bullets.map((bullet, j) => (
                          <li key={j} className="relative">
                            <span
                              aria-hidden
                              className="absolute -left-[20.5px] top-[0.6em] size-[7px] rounded-full bg-faint"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
