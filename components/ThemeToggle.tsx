"use client";

import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      /* storage unavailable — theme still toggles for this visit */
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 340);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark mode"
      title="Toggle theme"
      className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-chip hover:text-ink"
    >
      <SunIcon className="hidden size-[17px] dark:block" />
      <MoonIcon className="size-[17px] dark:hidden" />
    </button>
  );
}
