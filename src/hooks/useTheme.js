import { useState, useEffect, useCallback } from "react";

/**
 * Custom Hook: useTheme
 * ---------------------
 * Manages dark/light theme with localStorage persistence
 * and syncs the theme to a data-attribute on <html>.
 *
 * Demonstrates:
 *  - useState with lazy initializer
 *  - useEffect for DOM side-effects (setting data-theme)
 *  - useCallback for memoized toggle
 *
 * @returns {{ theme, toggleTheme, isDark }}
 */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("react-card-gallery-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  // Sync theme to <html> attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("react-card-gallery-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };
}

export default useTheme;
