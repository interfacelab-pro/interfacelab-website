import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/content/en/types";
import { SmartLink } from "@/components/SmartLink";
import { keepTogether } from "@/lib/typography";

/** German terms used in the English text. Marked so that a screen reader pronounces them as German (WCAG 3.1.2). */
const GERMAN_TERMS = /(Auftragsverarbeitungsvertrag|Leichte Sprache|Leistungsbeschreibung|Impressum)/;

function PlainText({ text }: { text: string }) {
  const parts = keepTogether(text).split(GERMAN_TERMS);
  if (parts.length === 1) return parts[0];
  // split() with one capture group puts every matched term at an odd index.
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span lang="de" key={index}>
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
