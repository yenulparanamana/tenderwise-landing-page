
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full
        border border-[var(--tw-border-color)]
        bg-[var(--tw-bg-subtle)] p-1"
      aria-label="Choose website appearance"
    >
      {/* Light mode button */}
      <button
        onClick={() => setTheme("warm")}
        aria-label="Switch to light mode"
        aria-pressed={theme === "warm"}
        className={`inline-flex items-center gap-1.5 rounded-full
          px-3 py-2 text-xs font-semibold transition-all duration-300
          ${
            theme === "warm"
              ? "bg-[var(--tw-bg-surface)] text-[var(--tw-text-title)] shadow-sm"
              : "text-[var(--tw-text-muted)] hover:text-[var(--tw-text-title)]"
          }`}
      >
        <Sun size={14} />
        Light
      </button>

      {/* Dark mode button */}
      <button
        onClick={() => setTheme("dark")}
        aria-label="Switch to dark mode"
        aria-pressed={theme === "dark"}
        className={`inline-flex items-center gap-1.5 rounded-full
          px-3 py-2 text-xs font-semibold transition-all duration-300
          ${
            theme === "dark"
              ? "bg-[var(--tw-bg-surface)] text-[var(--tw-text-title)] shadow-sm"
              : "text-[var(--tw-text-muted)] hover:text-[var(--tw-text-title)]"
          }`}
      >
        <Moon size={14} />
        Dark
      </button>
    </div>
  );
}
