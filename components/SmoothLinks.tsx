"use client";
import { useEffect } from "react";

// Only handle portfolio anchors. Wheel, touch and keyboard scrolling stay native.
export default function SmoothLinks() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const cancel = () => cancelAnimationFrame(frame);
    function navigate(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey ||
        e.ctrlKey ||
        reduced.matches
      )
        return;
      const link =
        e.target instanceof Element
          ? e.target.closest<HTMLAnchorElement>('a[href^="#"]')
          : null;
      if (
        !link ||
        link.target ||
        link.hasAttribute("download") ||
        link.classList.contains("skip")
      )
        return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      cancel();
      e.preventDefault();
      const start = scrollY;
      const root = document.documentElement;
      const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const destination = () =>
        Math.max(
          0,
          Math.min(
            root.scrollHeight - innerHeight,
            target.getBoundingClientRect().top + scrollY - inset,
          ),
        );
      const distance = Math.abs(destination() - start);
      const duration = Math.min(1750, 380 + 16 * Math.sqrt(distance));
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      let began: number | undefined;
      function step(now: number) {
        began ??= now;
        const t = Math.min(1, (now - began) / duration);
        const eased = (1 - Math.cos(Math.PI * t)) / 2;
        window.scrollTo({
          top: start + (destination() - start) * eased,
          behavior: "instant",
        });
        if (t < 1) frame = requestAnimationFrame(step);
        else if (target) {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
          target.addEventListener(
            "blur",
            () => target.removeAttribute("tabindex"),
            { once: true },
          );
        }
      }
      frame = requestAnimationFrame(step);
    }
    const events = [
      "wheel",
      "touchstart",
      "pointerdown",
      "keydown",
      "popstate",
    ];
    events.forEach((event) =>
      window.addEventListener(event, cancel, { passive: true }),
    );
    reduced.addEventListener("change", cancel);
    document.addEventListener("click", navigate);
    return () => {
      cancel();
      events.forEach((event) => window.removeEventListener(event, cancel));
      reduced.removeEventListener("change", cancel);
      document.removeEventListener("click", navigate);
    };
  }, []);
  return null;
}
