import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/icons";
import { MenuBehaviour } from "@/components/MenuBehaviour";
import { NavLink } from "@/components/NavLink";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { getContent } from "@/content";
import { liveLanguages, type Language } from "@/lib/languages";
import { toHref } from "@/lib/href";

const MENU_ID = "site-menu";

export function SiteHeader({ language }: { language: Language }) {
  const { links, nav, ui } = getContent(language).shared;
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href={toHref(links.home.href)} className="site-logo-link" aria-label={nav.homeLabel}>
          <Logo className="site-logo" decorative />
        </a>

        <nav className="site-nav" aria-label={nav.label}>
          <ul className="site-nav-list">
            {nav.items.map((link) => (
              <li key={link.href}>
                <NavLink link={link} className="site-nav-link" />
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitch label={ui.language} live={liveLanguages} />

        <NavLink link={nav.action} className="site-header-action" />

        <details className="menu" id={MENU_ID}>
          <summary className="menu-toggle">
            {nav.menu}
            <Icon name="menu" size={24} className="menu-icon-open" />
            <Icon name="close" size={24} className="menu-icon-close" />
          </summary>
          <nav className="menu-panel" aria-label={nav.label}>
            <ul className="menu-list">
              {[...nav.items, nav.action].map((link) => (
                <li key={link.href}>
                  <NavLink link={link} className="menu-link" />
                </li>
              ))}
            </ul>
          </nav>
        </details>
        <MenuBehaviour menuId={MENU_ID} />
      </div>
    </header>
  );
}
