"use client";

import { usePathname } from "next/navigation";
import type { Link } from "@/content/en/types";
import { toHref } from "@/lib/href";

/** Marks the current page. Rendered into the HTML, so it works without JavaScript. */
export function NavLink({ link, className }: { link: Link; className: string }) {
  const pathname = usePathname();
  const isCurrent = toHref(pathname) === toHref(link.href);
  return (
    <a href={toHref(link.href)} className={className} aria-current={isCurrent ? "page" : undefined}>
      {link.label}
    </a>
  );
}
