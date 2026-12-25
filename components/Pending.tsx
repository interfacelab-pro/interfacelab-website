import type { Pending as PendingFact } from "@/content/en/types";
import { ui } from "@/content/en/shared";
import { isProductionBuild } from "@/lib/seo";

type PendingProps = Pick<PendingFact, "needs"> & { id?: string };

/**
 * An unconfirmed fact. Visible in review builds. In a production build it
 * throws while the page is prerendered, so the build fails.
 */
export function Pending({ needs, id }: PendingProps) {
  if (isProductionBuild) {
    throw new Error(
      `Unconfirmed fact${id ? ` ${id}` : ""}: "${needs}". Answer it (docs/OWNER-INPUTS.md) or remove it before a production build.`,
    );
  }
  return (
    <span className="pending" data-pending={id ?? "true"}>
      <span className="pending-label">
        {ui.pendingLabel}
        {id ? <span className="pending-id">{id}</span> : null}
      </span>
      <span className="pending-needs">{needs}</span>
    </span>
  );
}

export function isPending(value: unknown): value is PendingFact {
  return typeof value === "object" && value !== null && "pending" in value;
}
