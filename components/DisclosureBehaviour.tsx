"use client";

import { useEffect } from "react";

/** Opens the question named in the address, and all questions while printing. */
export function DisclosureBehaviour() {
  useEffect(() => {
    const openFromHash = () => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!(target instanceof HTMLDetailsElement)) return;
      target.open = true;
      target.scrollIntoView();
    };

    let openedForPrint: HTMLDetailsElement[] = [];
    const beforePrint = () => {
      openedForPrint = [...document.querySelectorAll<HTMLDetailsElement>("details.question:not([open])")];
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
