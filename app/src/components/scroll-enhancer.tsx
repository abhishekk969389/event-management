"use client";

import { useEffect } from "react";

const easeInOutCubic = (t: number) => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const smoothScrollTo = (targetY: number) => {
  const startY = window.scrollY;
  const duration = 1200;
  const startTime = performance.now();

  const step = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    const currentY = startY + (targetY - startY) * eased;

    window.scrollTo(0, currentY);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
};

const scrollToHash = (hash: string) => {
  if (!hash) return;
  const id = hash.replace(/^#/, "");
  const target = document.getElementById(id);

  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - 96;
  smoothScrollTo(Math.max(top, 0));
};

export default function ScrollEnhancer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;

      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http://") || href.startsWith("https://")) {
        return;
      }

      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.hash) {
        event.preventDefault();
        scrollToHash(url.hash);
      }
    };

    const handleHashChange = () => {
      window.setTimeout(() => scrollToHash(window.location.hash), 80);
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return null;
}
