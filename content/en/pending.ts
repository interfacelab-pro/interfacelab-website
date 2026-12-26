import type { Pending } from "./types";

/**
 * Every unconfirmed fact on the site, by the ids of docs/OWNER-INPUTS.md. None is open now.
 * A new one: `name: { pending: true, id: "P9", needs: "What is missing" }`. It shows in review
 * builds and stops the launch build.
 */
export const pending = {} satisfies Record<string, Pending>;
