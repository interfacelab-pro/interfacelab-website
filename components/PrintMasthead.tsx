"use client";

import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { company, footer } from "@/content/en/shared";
import { toHref } from "@/lib/href";
import { sitePages } from "@/lib/seo";

/** Printed at the top of the first page. Never shown on screen. */
export function PrintMasthead({ origin }: { origin: string }) {
  const pathname = usePathname();
  // The 404 page is built once but answers at any address, so it prints no path.
  const page = sitePages.find(({ path }) => toHref(path) === toHref(pathname));
  return (
    <div className="print-masthead">
      <Logo className="print-logo" />
      <p className="print-company">
        {footer.companyLine} {footer.address}. {company.email}
        <br />
        {origin}
        {page ? toHref(page.path) : null}
      </p>
    </div>
  );
}
