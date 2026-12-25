import type { Pending } from "./types";

/** Every unconfirmed fact on the site. Ids match docs/OWNER-INPUTS.md. */
const item = (id: string, needs: string): Pending => ({ pending: true, id, needs });

export const pending = {
  siteProviders: item("P5", "Host of this website"),
  projectDetail: item("P7", "Which details of the current project we may publish"),
} satisfies Record<string, Pending>;
