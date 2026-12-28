import { ArrowLink } from "@/components/ArrowLink";
import { ClosingSheets } from "@/components/artwork/Sheets";
import { SmartLink } from "@/components/SmartLink";
import type { Link } from "@/content/en/types";

type ClosingBandProps = {
  title: string;
  text?: string;
  action: Link;
  secondary?: Link;
  /** Home uses the larger setting. */
  size?: "default" | "large";
};

/** The black closing section. It runs into the footer without a seam, and the footer opens with the email address. */
export function ClosingBand({ title, text, action, secondary, size = "default" }: ClosingBandProps) {
  return (
    <section className="closing" id="contact" aria-labelledby="closing-title">
      <div className="closing-inner">
        <ClosingSheets />
        <h2 className={size === "large" ? "closing-title-large" : "closing-title"} id="closing-title" data-reveal>
          {title}
        </h2>
        {text ? (
          <p className="closing-text" data-reveal>
            {text}
          </p>
        ) : null}
        <div className="closing-actions" data-reveal>
          <SmartLink href={action.href} className="button-inverse">
            {action.label}
          </SmartLink>
          {secondary ? <ArrowLink link={secondary} className="arrow-link arrow-link-inverse" /> : null}
        </div>
      </div>
    </section>
  );
}
