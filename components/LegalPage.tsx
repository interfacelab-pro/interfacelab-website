import { Blocks } from "@/components/Blocks";
import { Contents } from "@/components/Contents";
import { RichText } from "@/components/RichText";
import type { Section } from "@/content/en/types";
import { ui } from "@/content/en/shared";
import { formatDate } from "@/lib/href";

type LegalPageProps = { title: string; lead: string; updated: string; sections: readonly Section[] };

/** Legal notice, privacy and accessibility statement. Contents only above five sections. */
export function LegalPage({ title, lead, updated, sections }: LegalPageProps) {
  return (
    <>
      <header className="legal-head">
        <h1 className="page-title">{title}</h1>
        <div className="legal-intro">
          <p className="legal-lead">
            <RichText text={lead} />
          </p>
          <p className="legal-date">
            {ui.updated} {formatDate(updated)}
          </p>
        </div>
      </header>
      <div className="legal">
        {sections.length > 5 ? <Contents items={sections} /> : null}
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
