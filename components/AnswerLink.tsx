"use client";

import { CopyFallback } from "@/components/CopyFallback";
import { Icon } from "@/components/icons";
import { PlainText } from "@/components/RichText";
import { useWords } from "@/components/Words";
import { useCopy } from "@/lib/use-copy";

type AnswerLinkProps = {
  id: string;
  question: string;
  /** Canonical address of the page, without the anchor. */
  pageAddress: string;
};

/** Changes the address natively and also copies the full canonical link. */
export function AnswerLink({ id, question, pageAddress }: AnswerLinkProps) {
  const buttons = useWords();
  const address = `${pageAddress}#${id}`;
  const { state, copy } = useCopy(address);
  return (
    <div className="answer-link">
      <a className="answer-link-anchor" href={`#${id}`} onClick={copy}>
        <Icon name="link" />
        <span className="visually-hidden">
          {buttons.linkToAnswer}: <PlainText text={question} />
        </span>
      </a>
      <span className="copy-status" role="status">
        {state === "copied" ? buttons.linkCopied : ""}
      </span>
      {state === "failed" ? <CopyFallback value={address} /> : null}
    </div>
  );
}
