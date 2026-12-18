import { Fragment } from "react";
import type { SkillGroup } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function SkillsList({ items }: { items: SkillGroup[] }) {
  return (
    <dl className="space-y-0 divide-y divide-line border-y border-line">
      {items.map((group, i) => {
        const core = !!group.core;
        return (
          <Reveal key={group.group} delay={i * 0.04} y={10}>
            <div className="grid gap-1.5 py-4 sm:grid-cols-[11.5rem_1fr] sm:items-baseline sm:gap-6">
              <dt
                className={
                  core
                    ? "text-sm font-semibold text-ink"
                    : "text-sm font-medium text-muted"
                }
              >
                {group.group}
              </dt>
              <dd
                className={
                  core
                    ? "text-[14.5px] leading-relaxed text-soft"
                    : "text-[13.5px] leading-relaxed text-muted"
                }
              >
                {group.items.map((item, j) => (
                  <Fragment key={item}>
                    <span>{item}</span>
                    {j < group.items.length - 1 && (
                      <span aria-hidden className="mx-2 text-faint">
                        ·
                      </span>
                    )}
                  </Fragment>
                ))}
              </dd>
            </div>
          </Reveal>
        );
      })}
    </dl>
  );
}
