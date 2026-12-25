"use client";

import { CopyFallback } from "@/components/CopyFallback";
import { buttons } from "@/content/en/shared";
import { useCopy } from "@/lib/use-copy";

type AnswerLinkProps = {
  id: string;
  question: string;
  /** Canonical address of the page, without the anchor. */
  pageAddress: string;
};

/** Changes the address natively and also copies the full canonical link. */
export function AnswerLink({ id, question, pageAddress }: AnswerLinkProps) {
  const address = `${pageAddress}#${id}`;
  const { state, copy } = useCopy(address);
  return (
    <p className="answer-link">
      <a className="answer-link-anchor" href={`#${id}`} onClick={copy}>
        {buttons.linkToAnswer}
        <span className="visually-hidden">: {question}</span>
      </a>
      <span className="copy-status" role="status">
        {state === "copied" ? buttons.linkCopied : ""}
      </span>
      {state === "failed" ? <CopyFallback value={address} /> : null}
    </p>
  );
}
