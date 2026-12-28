import type { Metadata } from "next";
import { GuideArticle } from "@/components/GuideArticle";
import { LegalPage } from "@/components/LegalPage";
import { getContent } from "@/content";
import type { Meta, Section } from "@/content/en/types";
import { liveLanguages, type Language } from "@/lib/languages";
import { pageMetadata, socialImageOf } from "@/lib/seo";
import { AboutPage } from "./AboutPage";
import { ContactPage } from "./ContactPage";
import { GuidesPage } from "./GuidesPage";
import { HomePage } from "./HomePage";
import { PricingPage } from "./PricingPage";
import { ProcurementPage } from "./ProcurementPage";
import { ServicesPage } from "./ServicesPage";
import { WorkPage } from "./WorkPage";

/** Every page once, for all languages. `path` is the English one: "/pricing". */
type View = { meta: Meta; article?: { published: string; modified: string }; page: () => React.ReactNode };

function viewOf(path: string, language: Language): View {
  const content = getContent(language);
  switch (path) {
    case "/":
      return { meta: content.home.meta, page: () => <HomePage language={language} /> };
    case "/pricing":
      return { meta: content.pricing.meta, page: () => <PricingPage language={language} /> };
    case "/procurement":
      return { meta: content.procurement.meta, page: () => <ProcurementPage language={language} /> };
    case "/services":
      return { meta: content.services.meta, page: () => <ServicesPage language={language} /> };
    case "/work":
      return { meta: content.work.meta, page: () => <WorkPage language={language} /> };
    case "/about":
      return { meta: content.about.meta, page: () => <AboutPage language={language} /> };
    case "/contact":
      return { meta: content.contact.meta, page: () => <ContactPage language={language} /> };
    case "/guides":
      return { meta: content.guidesIndex.meta, page: () => <GuidesPage language={language} /> };
    case "/legal-notice":
      return { meta: content.legalNotice.meta, page: () => <LegalPage language={language} {...content.legalNotice} /> };
    case "/privacy": {
      const { languageChoice, ...privacy } = content.privacy;
      const sections: Section[] = privacy.sections.map((section) =>
        section.id === "visit" && liveLanguages.length > 1 ? { ...section, body: [...section.body, { type: "p", text: languageChoice }] } : section,
      );
      return { meta: privacy.meta, page: () => <LegalPage language={language} {...privacy} sections={sections} /> };
    }
    case "/accessibility":
      return { meta: content.accessibility.meta, page: () => <LegalPage language={language} {...content.accessibility} /> };
  }
  const guide = content.guides.find(({ slug }) => path === `/guides/${slug}`);
  if (!guide) throw new Error(`No page ${path} in ${language}`);
  const { links, ui } = content.shared;
  return {
    meta: guide.meta,
    article: { published: guide.published, modified: guide.updated },
    page: () => (
      <GuideArticle
        guide={guide}
        crumbs={[links.home, links.guides]}
        others={content.guides.filter((item) => item !== guide)}
        labels={ui}
        language={language}
      />
    ),
  };
}

export function viewMetadata(path: string, language: Language = "en"): Metadata {
  const { meta, article } = viewOf(path, language);
  return pageMetadata({ ...meta, article, language, image: socialImageOf(language, getContent(language).home.hero.title) });
}

export function renderView(path: string, language: Language = "en") {
  return viewOf(path, language).page();
}
