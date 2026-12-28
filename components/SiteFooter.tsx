import { Logo } from "@/components/brand/Logo";
import { SmartLink } from "@/components/SmartLink";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";

export function SiteFooter({ language }: { language: Language }) {
  const { footer } = getContent(language).shared;
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-lead">
          <Logo className="site-footer-logo" decorative />
          <SmartLink href={footer.email.href} className="site-footer-email">
            {footer.email.label}
          </SmartLink>
        </div>

        {footer.groups.map((group) => (
          <nav className="site-footer-group" aria-label={group.title} key={group.title}>
            <p className="site-footer-title" aria-hidden="true">
              {group.title}
            </p>
            <ul className="site-footer-list">
              {group.links.map((link) => (
                <li key={link.href}>
                  <SmartLink href={link.href} className="site-footer-link">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="site-footer-company">
          <p>{footer.companyLine}</p>
          <p>{footer.address}</p>
          <p>{footer.trackingLine}</p>
        </div>
      </div>
    </footer>
  );
}
