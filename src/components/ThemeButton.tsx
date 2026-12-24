"use client";
import { Moon, Sun } from "lucide-react";
import { write } from "./storage";

export function ThemeButton() {
  function change() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    write("theme", root.dataset.theme);
  }
  return (
    <button onClick={change} className="-mr-3 flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-soft hover:bg-tint hover:text-ink">
      <span className="flex items-center gap-2 dark:hidden"><Moon size={17} aria-hidden />Dark theme</span>
      <span className="hidden items-center gap-2 dark:flex"><Sun size={17} aria-hidden />Light theme</span>
    </button>
  );
}
