import { Icon } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import type { Link } from "@/content/en/types";

type ArrowLinkProps = { link: Link; className?: string };

/** Secondary action: a text link with a refined underline and an arrow. */
export function ArrowLink({ link, className = "arrow-link" }: ArrowLinkProps) {
  const lastSpace = link.label.lastIndexOf(" ") + 1;
  return (
    <SmartLink href={link.href} className={className}>
      <span className="arrow-link-label">{link.label.slice(0, lastSpace)}</span>
      <span className="arrow-link-end">
        <span className="arrow-link-label">{link.label.slice(lastSpace)}</span>
        <Icon name="arrow-right" className="arrow-link-icon" />
      </span>
    </SmartLink>
  );
}
