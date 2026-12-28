import { AnswerLink } from "@/components/AnswerLink";
import { Blocks } from "@/components/Blocks";
import { Contents } from "@/components/Contents";
import { CopyButton } from "@/components/CopyButton";
import { Facts } from "@/components/Facts";
import { Fold } from "@/components/Fold";
import { Icon } from "@/components/icons";
import { OpenAll } from "@/components/OpenAll";
import { PrintButton } from "@/components/PrintButton";
import { PlainText, RichText } from "@/components/RichText";
import { formatDate } from "@/lib/href";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";
import { pageUrl } from "@/lib/seo";

export function ProcurementPage({ language }: { language: Language }) {
  const { procurement, shared: { buttons, ui } } = getContent(language);
  const { actions, sections } = procurement;
  const pageAddress = pageUrl(procurement.meta.path);
  const emailHref = `mailto:?subject=${encodeURIComponent(actions.email.subject)}&body=${encodeURIComponent(
    `${actions.email.body}\r\n\r\n${pageAddress}`,
  )}`;

  return (
    <>
      <header className="page-head dossier-head">
        <h1 className="page-title">{procurement.title}</h1>
        <p className="page-lead">{procurement.lead}</p>
        <p className="dossier-meta">
          {procurement.companyLine}
          <span className="dossier-updated">
            {ui.updated} {formatDate(procurement.updated, language)}
          </span>
        </p>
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
        <Contents items={sections} title={ui.contents} numbered />

        <div className="dossier-body">
          <OpenAll />
          {sections.map((section, index) => (
            <section className="dossier-section" id={section.id} aria-labelledby={`${section.id}-title`} key={section.id}>
              <h2 className="section-title dossier-section-title" id={`${section.id}-title`}>
                <span className="dossier-number">{index + 1}</span> {section.title}
              </h2>
              {section.questions.map((item) => (
                <article className="answer" id={item.id} key={item.id}>
                  <h3 className="item-title answer-question"><PlainText text={item.question} /></h3>
                  <div className="answer-text">
                    <p className="prose-text">
                      <RichText text={item.short} />
                    </p>
                    {item.facts ? <Facts items={item.facts} /> : null}
                    {item.answer ? (
                      <Fold
                        summary={
                          <>
                            {buttons.fullAnswer}
                            <span className="visually-hidden">: <PlainText text={item.question} /></span>
                          </>
                        }
                      >
                        <Blocks blocks={item.answer} headingLevel={4} />
                      </Fold>
                    ) : null}
                  </div>
                  <AnswerLink id={item.id} question={item.question} pageAddress={pageAddress} />
                </article>
              ))}
            </section>
          ))}
          <p className="dossier-disclaimer">{procurement.disclaimer}</p>
          {ui.translationNote ? <p className="dossier-disclaimer">{ui.translationNote}</p> : null}
          <p className="dossier-print-foot">{procurement.printFooter}</p>
        </div>
      </div>
    </>
  );
}
