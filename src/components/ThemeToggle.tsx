"use client";

import { useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

function applyTheme(nextDark: boolean) {
  document.documentElement.classList.toggle("dark", nextDark);
  try {
    localStorage.setItem("splatport-theme", nextDark ? "dark" : "light");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getIsDarkSnapshot,
    getServerSnapshot,
  );

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!document.startViewTransition || prefersReducedMotion) {
      applyTheme(nextDark);
      return;
    }

    root.dataset.themeWipe = nextDark ? "ink" : "clean";

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyTheme(nextDark);
      });
    });

    transition.finished.finally(() => {
      delete root.dataset.themeWipe;
    });
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="miiverse-btn miiverse-btn-neutral px-3.5 py-2 text-sm"
    >
      <span
        aria-hidden="true"
        className="inline-block h-3.5 w-3.5 rounded-full border-2 border-[var(--ink)]"
        style={{
          backgroundColor: isDark ? "#ffffff" : "#141414",
        }}
      />
      <span>{isDark ? "Light Ink" : "Dark Ink"}</span>
    </button>
  );
}
