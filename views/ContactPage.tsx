import { ArrowLink } from "@/components/ArrowLink";
import { ClosingSheets } from "@/components/artwork/Sheets";
import { ContactForm } from "@/components/ContactForm";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";
import { CopyButton } from "@/components/CopyButton";

export function ContactPage({ language }: { language: Language }) {
  const { contact, shared: { buttons, company: companyFacts, form: formWords, ui } } = getContent(language);
  const { email, form, next, company } = contact;
  return (
    <>
      <div className="contact">
        <div className="contact-side">
          <h1 className="page-title">{contact.title}</h1>
          <div className="contact-email" id={email.id}>
            <a className="contact-address" href={email.link.href}>
              {email.link.label}
            </a>
            <CopyButton value={companyFacts.email} label={email.copy} doneLabel={buttons.addressCopied} />
          </div>
          <div className="contact-include">
            <h2 className="contact-heading">{email.includeTitle}</h2>
            <ul className="contact-list">
              {email.include.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <section className="contact-form" id={form.id} aria-labelledby="form-title">
          <h2 className="section-title" id="form-title">
            {form.title}
          </h2>
          <p className="contact-form-text">{form.explanation}</p>
          {ui.replyLanguage ? <p className="contact-form-text">{ui.replyLanguage}</p> : null}
          <ContactForm form={formWords} email={companyFacts.email} language={language} />
          <div className="contact-company" id={company.id}>
            <p>{company.text}</p>
            <ArrowLink link={company.link} />
          </div>
        </section>
      </div>

      <section className="section section-joined rows" id={next.id} aria-labelledby="next-title">
        <h2 className="section-title" id="next-title">
          {next.title}
        </h2>
        <ol className="rows-main">
          {next.items.map((item, index) => (
            <li className="contact-step" key={item}>
              <span className="contact-step-number" aria-hidden="true">
                {index + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <div className="closing">
        <figure className="closing-inner">
          <ClosingSheets />
          <figcaption className="closing-text">
            {contact.artwork.map((line) => (
              <span className="closing-line" key={line}>
                {line}{" "}
              </span>
            ))}
          </figcaption>
        </figure>
      </div>
    </>
  );
}
