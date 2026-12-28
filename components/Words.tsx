"use client";

import { createContext, useContext } from "react";
import type { buttons } from "@/content/en/shared";

type Words = typeof buttons;
const WordsContext = createContext<Words | null>(null);

/** Gives the button texts of the page's language to client components. Set once, in SiteFrame. */
export function WordsProvider({ words, children }: { words: Words; children: React.ReactNode }) {
  return <WordsContext value={words}>{children}</WordsContext>;
}

export function useWords(): Words {
  const words = useContext(WordsContext);
  if (!words) throw new Error("useWords needs SiteFrame above it.");
  return words;
}
