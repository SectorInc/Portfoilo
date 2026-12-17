import { Fragment } from "react";
import { ArrowUpRightIcon } from "./icons";

function InlineLink({ label, href }: { label: string; href: string }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group mx-0.5 inline-flex items-baseline gap-1.5 font-semibold text-ink transition-colors hover:text-accent"
    >
      <span
        aria-hidden
        className="inline-grid size-[1.15em] translate-y-[0.16em] place-items-center rounded-[0.34em] border border-line bg-chip text-[0.66em] font-bold leading-none text-soft"
      >
        {label.charAt(0).toUpperCase()}
      </span>
      <span className="relative">
        {label}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-current opacity-30" />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
      </span>
      {external && (
        <ArrowUpRightIcon className="size-3 -translate-y-px opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
      )}
    </a>
  );
}

/**
 * Renders text with lightweight inline markup:
 *   {Label|https://url} → styled inline link
 *   {Label}             → bold emphasis
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\{[^}]+\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\{([^}|]+)(?:\|([^}]+))?\}$/);
        if (!match) return <Fragment key={i}>{part}</Fragment>;
        const [, label, href] = match;
        if (!href) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {label}
            </strong>
          );
        }
        return <InlineLink key={i} label={label} href={href} />;
      })}
    </>
  );
}
