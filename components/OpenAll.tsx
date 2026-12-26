"use client";

import { useEffect, useState } from "react";
import { buttons } from "@/content/en/shared";

const FOLDS = "main details";

/** Opens or closes every fold on the page. CSS hides it when scripts are off. */
export function OpenAll() {
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => {
    const folds = [...document.querySelectorAll<HTMLDetailsElement>(FOLDS)];
    const update = () => setAllOpen(folds.every((fold) => fold.open));
    folds.forEach((fold) => fold.addEventListener("toggle", update));
    return () => folds.forEach((fold) => fold.removeEventListener("toggle", update));
  }, []);

  const toggle = () => {
    document.querySelectorAll<HTMLDetailsElement>(FOLDS).forEach((fold) => {
      fold.open = !allOpen;
    });
  };

  return (
    <button type="button" className="button-quiet open-all" onClick={toggle}>
      {allOpen ? buttons.closeAll : buttons.openAll}
    </button>
  );
}
