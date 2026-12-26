import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/content/en/types";
import { SmartLink } from "@/components/SmartLink";
import { keepTogether } from "@/lib/typography";

/** German and Estonian terms in the English text. Marked so that a screen reader pronounces them right (WCAG 3.1.2). */
const FOREIGN_TERMS = /(Auftragsverarbeitungsvertrag|AV-Vertrag|Leichte Sprache|Leistungsbeschreibung|Impressum|osaühing)/;

export function PlainText({ text }: { text: string }) {
  const parts = keepTogether(text).split(FOREIGN_TERMS);
  if (parts.length === 1) return parts[0];
  // split() with one capture group puts every matched term at an odd index.
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span lang={part === "osaühing" ? "et" : "de"} key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function RichText({ text }: { text: RichTextValue }) {
  if (typeof text === "string") return <PlainText text={text} />;
  return text.map((part, index) => (
    <Fragment key={index}>
      {typeof part === "string" ? (
        <PlainText text={part} />
      ) : (
        <SmartLink href={part.href} className="inline-link">
          {part.label}
        </SmartLink>
      )}
    </Fragment>
  ));
}
