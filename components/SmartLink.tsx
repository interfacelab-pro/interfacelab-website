import type { ComponentPropsWithoutRef } from "react";
import { toHref } from "@/lib/href";

type SmartLinkProps = ComponentPropsWithoutRef<"a"> & { href: string };

/** A plain <a>. Full page loads give correct titles, focus and anchors. */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  return (
    <a href={toHref(href)} {...rest}>
      {children}
    </a>
  );
}
