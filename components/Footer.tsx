"use client";

import { useId, useSyncExternalStore } from "react";
import Disclosure from "./Disclosure";
import { PortfolioIcon } from "./PortfolioIcons";

const themeEvent = "blogicy-theme-change";

function subscribe(onChange: () => void) {
  window.addEventListener(themeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(themeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getTheme() {
  return document.documentElement.dataset.themePreference ?? "system";
}

function changeTheme(theme: string) {
  document.documentElement.dataset.themePreference = theme;
  try {
    localStorage.setItem("blogicy-theme", theme);
  } catch {
    // The theme remains available for the current page.
  }
  window.dispatchEvent(new Event(themeEvent));
}

const themes = [
  { value: "light", icon: "sun", label: "Light" },
  { value: "system", icon: "monitor", label: "System" },
  { value: "dark", icon: "moon", label: "Dark" },
] as const;

export default function Footer() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "system");
  const themeGroup = useId();

  return (
    <footer className="site-footer">
      <Disclosure
        className="resume-disclosure"
        label={
          <>
            <PortfolioIcon name="file" /> Résumé <PortfolioIcon name="down" />
          </>
        }
      >
        <div className="resume-panel">
          <div>
            <span>English</span>
            <a
              href="/cv.pdf"
              type="application/pdf"
              aria-label="English résumé (PDF)"
            >
              PDF
            </a>
            <a
              href="/cv.txt"
              type="text/plain"
              aria-label="English résumé (TXT)"
            >
              TXT
            </a>
          </div>
          <div>
            <span lang="ru">Русский</span>
            <a
              href="/cv_ru.pdf"
              type="application/pdf"
              hrefLang="ru"
              aria-label="Russian résumé (PDF)"
            >
              PDF
            </a>
            <a
              href="/cv_ru.txt"
              type="text/plain"
              hrefLang="ru"
              aria-label="Russian résumé (TXT)"
            >
              TXT
            </a>
          </div>
        </div>
      </Disclosure>
      <fieldset className="theme-toggle">
        <legend className="sr-only">Theme</legend>
        {themes.map(({ value, icon, label }) => (
          <label key={value} title={label}>
            <input
              type="radio"
              name={themeGroup}
              value={value}
              aria-label={label}
              checked={theme === value}
              onChange={() => changeTheme(value)}
            />
            <span>
              <PortfolioIcon name={icon} />
            </span>
          </label>
        ))}
      </fieldset>
    </footer>
  );
}
