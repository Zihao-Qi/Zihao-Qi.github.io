"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const nextTheme = document.documentElement.classList.contains("dark")
      ? "light"
      : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("theme", nextTheme);
  }

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-foreground hover:text-foreground"
    >
      <Moon aria-hidden="true" size={17} strokeWidth={1.8} className="dark:hidden" />
      <Sun aria-hidden="true" size={17} strokeWidth={1.8} className="hidden dark:block" />
    </button>
  );
}
