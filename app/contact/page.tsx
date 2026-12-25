import { ArrowLink } from "@/components/ArrowLink";
import { BlankSheet } from "@/components/artwork/Sheets";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { contact } from "@/content/en/contact";
import { buttons, company as companyFacts } from "@/content/en/shared";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(contact.meta);

export default function ContactPage() {
  const { email, form, next, company } = contact;
  return (
    <>
      <div className="contact">
        <div className="contact-side">
          <h1 className="contact-title">{contact.title}</h1>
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
          <h2 className="contact-form-title" id="form-title">
            {form.title}
          </h2>
          <p className="contact-form-text">{form.explanation}</p>
          <ContactForm />
        </section>
      </div>

      <div className="contact-after">
        <section className="contact-next" id={next.id} aria-labelledby="next-title">
          <h2 className="section-title contact-next-title" id="next-title">
            {next.title}
          </h2>
          <ol className="contact-steps">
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

        <section className="contact-company" id={company.id} aria-labelledby="company-title">
          <h2 className="contact-heading" id="company-title">
            {company.title}
          </h2>
          <address className="contact-lines">
            {company.lines.map((line) => (
              <span className="contact-line" key={line}>
                {line}
              </span>
            ))}
          </address>
          <p>{company.privacyNote}</p>
          <ArrowLink link={company.link} />
        </section>
      </div>

      <BlankSheet caption={contact.artwork} />
    </>
  );
}
