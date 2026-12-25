import { Logo } from "@/components/brand/Logo";
import { SmartLink } from "@/components/SmartLink";
import { home } from "@/content/en/home";
import { procurement } from "@/content/en/procurement";
import { ui } from "@/content/en/shared";
import { formatDate } from "@/lib/href";
import { keepTogether } from "@/lib/typography";

/**
 * The hero object: the procurement document as a set of sheets. The front sheet
 * is real text from the same source as /procurement. The blue cover and the
 * page behind it are decoration and hidden from assistive technology.
 */
export function HeroDocument() {
  const { sheet } = home.hero;
  const behindIndex = procurement.sections.findIndex((section) => section.id === "data-protection");
  const behind = procurement.sections[behindIndex];

  return (
    <div className="document-set">
      <div className="document-cover" aria-hidden="true">
        <Logo variant="mark" className="document-cover-mark" decorative />
      </div>

      <div className="document-behind" aria-hidden="true">
        <p className="document-behind-title">
          <span>{behind?.title}</span>
          <span>{behindIndex + 1}</span>
        </p>
      </div>

      <section className="document-front" aria-labelledby="hero-document-title">
        <div className="document-head">
          <Logo variant="mark" className="document-logo" decorative />
          <p className="document-date">
            {ui.updated} {formatDate(procurement.updated)}
          </p>
        </div>
        <h2 className="document-title" id="hero-document-title">
          {sheet.title}
        </h2>
        <div className="document-rows">
          {sheet.rows.map((row) => (
            <div className="document-row" key={row.href}>
              <h3 className="document-question">
                <SmartLink href={row.href} className="document-link">
                  {row.question}
                </SmartLink>
              </h3>
              <p className="document-answer">{keepTogether(row.answer)}</p>
            </div>
          ))}
        </div>
        <p className="document-foot">{procurement.companyLine}</p>
      </section>
    </div>
  );
}
