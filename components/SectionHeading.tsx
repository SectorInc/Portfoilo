import type { ReactNode } from "react";

export function SectionHeading({
  title,
  id,
  right,
}: {
  title: string;
  id?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 id={id} className="text-lg font-semibold tracking-[-0.01em]">
        {title}
      </h2>
      {right}
    </div>
  );
}
