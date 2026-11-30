
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

// Only two visitor-facing modes
export type ThemeId = "warm" | "dark";

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Load the saved theme when the website starts
  const [theme, setThemeState] = useState<ThemeId>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("tenderwise-theme");

      if (saved === "warm" || saved === "dark") {
        return saved;
      }
    }

    return "warm";
  });

  // Update the theme and save the user's choice
  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
  };

  // Apply the selected theme to the website
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("tenderwise-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to access the theme
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
