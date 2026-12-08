import type { MouseEvent } from "react";

/** Smooth-scrolls to a same-page section without enabling global smooth scrolling across route changes. */
export function scrollToSection(e: MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}
