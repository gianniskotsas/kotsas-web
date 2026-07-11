"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-full items-center justify-center rounded-full text-muted-foreground transition-[color,transform] duration-150 ease-[var(--ease-out-strong)] hover:text-foreground active:scale-95"
    >
      {/* Render both; CSS picks the right one to avoid a hydration flash */}
      <SunIcon className="size-1/2 dark:hidden" />
      <MoonIcon className="hidden size-1/2 dark:block" />
    </button>
  );
}
