import { ArrowLink } from "@/components/ArrowLink";
import { SmartLink } from "@/components/SmartLink";
import type { Link } from "@/content/en/types";

type ClosingBandProps = {
  title: string;
  text?: string;
  /** Shown as a large link, on Home only. */
  email?: Link;
  action: Link;
  secondary?: Link;
  /** Home uses the largest setting. */
  size?: "default" | "large";
};

/** The black closing section. It runs into the footer without a seam. */
export function ClosingBand({ title, text, email, action, secondary, size = "default" }: ClosingBandProps) {
  return (
    <section className="closing" id="contact" aria-labelledby="closing-title">
      <div className="closing-inner">
        <h2 className={size === "large" ? "closing-title-large" : "closing-title"} id="closing-title" data-reveal>
          {title}
        </h2>
        {email ? (
          <a className="closing-email" href={email.href} data-reveal>
            {email.label}
          </a>
        ) : null}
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
