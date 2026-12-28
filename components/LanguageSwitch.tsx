"use client";

import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";
import { MenuBehaviour } from "@/components/MenuBehaviour";
import { toHref } from "@/lib/href";
import { infoOf, localizePath, splitPath, type Language } from "@/lib/languages";
import { sitePages } from "@/lib/seo";

const SWITCH_ID = "site-languages";

type LanguageSwitchProps = {
  label: string;
  /** Languages that are online. With English alone there is no button. */
  live: readonly Language[];
};

/** Leads to the same page in another language. A native <details>, so it works without JavaScript. */
export function LanguageSwitch({ label, live }: LanguageSwitchProps) {
  const { language, path } = splitPath(usePathname());
  if (live.length < 2) return null;
  const page = sitePages.find((item) => item.path === path);
  /** A guide that exists in one language leads to the list of guides, an unknown address to Home. */
  const target = (code: Language) => (!page ? "/" : page.only && page.only !== code ? "/guides" : path);

  return (
    <>
      <details className="languages" id={SWITCH_ID}>
        <summary className="languages-toggle">
          <Icon name="language" size={20} />
          <span className="visually-hidden">{label}: </span>
          <span className="languages-code" aria-hidden="true">{language}</span>
          <span className="visually-hidden">{infoOf(language).name}</span>
        </summary>
        <ul className="languages-list">
          {live.map((code) => (
            <li key={code}>
              <a
                className="languages-link"
                href={toHref(localizePath(target(code), code))}
                hrefLang={code}
                lang={code}
                aria-current={code === language ? "true" : undefined}
              >
                {infoOf(code).name}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <MenuBehaviour menuId={SWITCH_ID} />
    </>
  );
}
