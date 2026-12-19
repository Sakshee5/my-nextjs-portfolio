"use client";

import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";
export { ThemeProvider } from "next-themes";

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      className="theme"
      type="button"
      aria-label="Toggle light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <FiMoon className="dark:hidden" />
      <FiSun className="hidden dark:block" />
    </button>
  );
}
