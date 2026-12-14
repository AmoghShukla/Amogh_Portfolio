"use client";

import { useEffect, type MouseEvent } from "react";

let fadeTimer: number | undefined;
function switchTheme(event: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return;
  }
  if (!document.startViewTransition) {
    root.dataset.fade = "";
    clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(() => delete root.dataset.fade, 900);
    apply();
    return;
  }
  const box = event.currentTarget.getBoundingClientRect();
  const x = box.left + box.width / 2,
    y = box.top + box.height / 2;
  root.style.setProperty("--origin", x + "px " + y + "px");
  root.style.setProperty(
    "--reach",
    Math.ceil(
      Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
    ) + "px",
  );
  if (
    "registerProperty" in CSS &&
    CSS.supports("mask-image", "radial-gradient(black, transparent)")
  ) {
    root.dataset.wave = "";
    root.style.setProperty(
      "--feather",
      Math.round(Math.hypot(innerWidth, innerHeight) * 0.55) + "px",
    );
  }
  document.startViewTransition(apply);
}

export default function ThemeToggle() {
  useEffect(() => {
    const preference = matchMedia("(prefers-color-scheme: light)");
    const sync = () => {
      let saved;
      try {
        saved = localStorage.getItem("portfolio-theme");
      } catch {}
      document.documentElement.dataset.theme =
        saved === "light" || saved === "dark"
          ? saved
          : preference.matches
            ? "light"
            : "dark";
    };
    preference.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      preference.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return (
    <button type="button" className="theme" onClick={switchTheme}>
      <span className="sun">Switch to light mode</span>
      <span className="moon">Switch to dark mode</span>
      <svg
        aria-hidden="true"
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
        <path className="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
      </svg>
    </button>
  );
}
