"use client";

import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { toHref } from "@/lib/href";
import { splitPath } from "@/lib/languages";
import { sitePages } from "@/lib/seo";

/** Printed at the top of the first page. Never shown on screen. */
export function PrintMasthead({ origin, lines }: { origin: string; lines: string }) {
  const pathname = usePathname();
  // The 404 page is built once but answers at any address, so it prints no path.
  const known = sitePages.some(({ path }) => path === splitPath(pathname).path);
  return (
    <div className="print-masthead">
      <Logo className="print-logo" />
      <p className="print-company">
        {lines}
        <br />
        {origin}
        {known ? toHref(pathname) : null}
      </p>
    </div>
  );
}
