import { Blocks } from "@/components/Blocks";
import { Contents } from "@/components/Contents";
import { RichText } from "@/components/RichText";
import type { Section } from "@/content/en/types";
import { getContent } from "@/content";
import { formatDate } from "@/lib/href";
import type { Language } from "@/lib/languages";

type LegalPageProps = { language: Language; title: string; lead: string; updated: string; sections: readonly Section[] };

/** Legal notice, privacy and accessibility statement. Contents only above five sections. */
export function LegalPage({ language, title, lead, updated, sections }: LegalPageProps) {
  const { ui } = getContent(language).shared;
  return (
    <>
      <header className="legal-head">
        <h1 className="page-title">{title}</h1>
        <div className="legal-intro">
          <p className="legal-lead">
            <RichText text={lead} />
          </p>
          <p className="legal-date">
            {ui.updated} {formatDate(updated, language)}
          </p>
          {ui.translationNote ? <p className="legal-date">{ui.translationNote}</p> : null}
        </div>
      </header>
      <div className="legal">
        {sections.length > 5 ? <Contents items={sections} title={ui.contents} /> : null}
        <div className="legal-body">
          {sections.map((section) => (
            <section className="legal-section" id={section.id} aria-labelledby={`${section.id}-title`} key={section.id}>
              <h2 className="legal-title" id={`${section.id}-title`}>
                {section.title}
              </h2>
              <Blocks blocks={section.body} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
