import { AnswerLink } from "@/components/AnswerLink";
import { Blocks } from "@/components/Blocks";
import { Contents } from "@/components/Contents";
import { CopyButton } from "@/components/CopyButton";
import { Icon } from "@/components/icons";
import { PrintButton } from "@/components/PrintButton";
import { procurement } from "@/content/en/procurement";
import { buttons, ui } from "@/content/en/shared";
import { formatDate } from "@/lib/href";
import { metadataFor } from "@/lib/page-metadata";
import { pageUrl } from "@/lib/seo";

export const metadata = metadataFor(procurement.meta);

export default function ProcurementPage() {
  const { actions, sections } = procurement;
  const pageAddress = pageUrl(procurement.meta.path);
  const emailHref = `mailto:?subject=${encodeURIComponent(actions.email.subject)}&body=${encodeURIComponent(
    `${actions.email.body}\r\n\r\n${pageAddress}`,
  )}`;

  return (
    <>
      <header className="dossier-head">
        <h1 className="dossier-title">{procurement.title}</h1>
        <div className="dossier-about">
          <p className="dossier-audience">{procurement.audience}</p>
          <p className="dossier-meta">
            {procurement.companyLine}
            <span className="dossier-updated">
              {ui.updated} {formatDate(procurement.updated)}
            </span>
          </p>
        </div>
        <div className="dossier-actions">
          <a className="button" href={emailHref}>
            <Icon name="email" />
            {actions.email.label}
          </a>
          <CopyButton value={pageAddress} label={actions.copyLink} doneLabel={buttons.linkCopied} />
          <PrintButton label={actions.print} />
        </div>
      </header>

      <div className="dossier">
        <Contents items={sections} numbered />

        <div className="dossier-body">
          <p className="dossier-intro">{procurement.intro}</p>
          {sections.map((section, index) => (
            <section className="dossier-section" id={section.id} aria-labelledby={`${section.id}-title`} key={section.id}>
              <h2 className="dossier-section-title" id={`${section.id}-title`}>
                <span className="dossier-number">{index + 1}</span> {section.title}
              </h2>
              {section.questions.map((item) => (
                <article className="answer" id={item.id} key={item.id}>
                  <h3 className="answer-question">{item.question}</h3>
                  <div className="answer-text">
                    <Blocks blocks={item.answer} headingLevel={4} />
                  </div>
                  <AnswerLink id={item.id} question={item.question} pageAddress={pageAddress} />
                </article>
              ))}
            </section>
          ))}
          <p className="dossier-disclaimer">{procurement.disclaimer}</p>
          <p className="dossier-print-foot">{procurement.printFooter}</p>
        </div>
      </div>
    </>
  );
}
