import { PrintMasthead } from "@/components/PrintMasthead";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WordsProvider } from "@/components/Words";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";
import { SITE_ORIGIN } from "@/lib/seo";

/** Header, page and footer in one language. */
export function SiteFrame({ language, children }: { language: Language; children: React.ReactNode }) {
  const { buttons, company, footer, ui } = getContent(language).shared;
  return (
    <WordsProvider words={buttons}>
      <a href="#main" className="skip-link">
        {ui.skipLink}
      </a>
      <SiteHeader language={language} />
      <PrintMasthead origin={SITE_ORIGIN} lines={`${footer.companyLine} ${footer.address}. ${company.email}`} />
      <main id="main" tabIndex={-1} className="site-main">
        {children}
      </main>
      <SiteFooter language={language} />
    </WordsProvider>
  );
}
