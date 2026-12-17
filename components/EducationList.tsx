import type { EducationItem } from "@/data/portfolio";
import { GraduationIcon } from "./icons";
import { Reveal } from "./Reveal";

export function EducationList({ items }: { items: EducationItem[] }) {
  return (
    <ol className="space-y-5">
      {items.map((item, i) => (
        <Reveal key={item.credential} delay={i * 0.05} y={10}>
          <li className="flex items-start gap-3.5">
            <span
              aria-hidden
              className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[10px] border border-line bg-chip text-muted"
            >
              <GraduationIcon className="size-4" />
            </span>
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <div className="min-w-0">
                <h3 className="text-[15px] font-medium tracking-[-0.01em] text-ink">
                  {item.credential}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-muted">{item.institution}</p>
              </div>
              <span className="shrink-0 whitespace-nowrap text-[12.5px] text-faint">
                {item.detail}
              </span>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
