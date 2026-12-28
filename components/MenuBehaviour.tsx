"use client";

import { useEffect } from "react";

/** Escape, outside click, focus leaving and the two widths where the full menu appears close the menu. */
export function MenuBehaviour({ menuId }: { menuId: string }) {
  useEffect(() => {
    const menu = document.getElementById(menuId);
    if (!(menu instanceof HTMLDetailsElement)) return;
    const widths = ["(min-width: 64em)", "(min-width: 80em)"].map((query) => window.matchMedia(query));

    const close = () => {
      menu.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      close();
      menu.querySelector("summary")?.focus();
    };
    const onLeave = (event: Event) => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) close();
    };
    const onLinkClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    menu.addEventListener("click", onLinkClick);
    widths.forEach((width) => width.addEventListener("change", close));
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
      menu.removeEventListener("click", onLinkClick);
      widths.forEach((width) => width.removeEventListener("change", close));
    };
  }, [menuId]);

  return null;
}
