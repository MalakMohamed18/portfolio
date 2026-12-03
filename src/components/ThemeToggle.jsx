import { useEffect, useState } from "react";
import { useLang } from "../i18n.jsx";

// Dark is the default. The choice is saved in localStorage and set as
// data-theme on <html>, so the CSS variables in styles.css switch over.
export default function ThemeToggle() {
  const { t } = useLang();
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch (e) { return "dark"; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }, [theme]);

  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <span aria-hidden="true">{theme === "dark" ? "☾" : "☀"}</span> <span className="theme-label">{t.toggles.theme}</span>
    </button>
  );
}
