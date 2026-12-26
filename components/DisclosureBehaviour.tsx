"use client";

import { useEffect } from "react";

const FOLDS = "main details";

/** Opens the fold named in the address, and all folds while printing. In the layout, so on every page. */
export function DisclosureBehaviour() {
  useEffect(() => {
    const openFromHash = () => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      const fold = target?.matches(".answer") ? target.querySelector("details") : target?.closest<HTMLDetailsElement>(FOLDS);
      if (!target || !fold) return;
      fold.open = true;
      target.scrollIntoView();
    };

    let openedForPrint: HTMLDetailsElement[] = [];
    const beforePrint = () => {
      openedForPrint = [...document.querySelectorAll<HTMLDetailsElement>(`${FOLDS}:not([open])`)];
      openedForPrint.forEach((details) => {
        details.open = true;
      });
    };
    const afterPrint = () => {
      openedForPrint.forEach((details) => {
        details.open = false;
      });
      openedForPrint = [];
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  return null;
}
