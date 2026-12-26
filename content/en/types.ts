/** Shape of all page copy. A German set can reuse these types with the same structure. */

export type Link = { label: string; href: string };

/** Running text. Use an array when a sentence contains a link. */
export type RichText = string | Array<string | Link>;

/** A fact the owner has not confirmed yet. Every id is explained in docs/OWNER-INPUTS.md. */
export type Pending = { pending: true; id: string; needs: string };

export type Block =
  | { type: "p"; text: RichText }
  | { type: "h3"; text: string }
  | { type: "list"; ordered?: boolean; items: RichText[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "facts"; items: { label: string; value: string | Pending }[] }
  | { type: "note"; text: RichText }
  | Pending;

/** Title without the brand: lib/seo.ts adds it, except on the home page. */
export type Meta = { title: string; description: string; path: string };

export type Section = { id: string; title: string; body: Block[] };

export type Question = { id: string; question: string; answer: Block[] };

/** A procurement question: a short answer in 20 words or fewer, then the rest, folded. */
export type ProcurementQuestion = {
  id: string;
  question: string;
  short: RichText;
  /** Label and value pairs that stay visible. */
  facts?: { label: string; value: string }[];
  /** Left out when the short answer is complete. */
  answer?: Block[];
};

/** One legal statement with its sources. Text lives only in legal-facts.ts. */
export type LegalFact = {
  text: string;
  sources: Link[];
  /** Date the source was last checked, ISO format. */
  checked: string;
};

export type Guide = {
  meta: Meta;
  slug: string;
  title: string;
  /** Short answer, 60 words or fewer. Shown first in large type and on the guide index. */
  shortAnswer: string;
  /** ISO dates. Show them on the page. */
  published: string;
  updated: string;
  sections: Section[];
  sources: Link[];
  /** ISO date on which the sources were last checked. */
  sourcesChecked: string;
  related: { title: string; text: string; link: Link };
};
