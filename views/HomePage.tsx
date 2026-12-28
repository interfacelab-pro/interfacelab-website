import { ArrowLink } from "@/components/ArrowLink";
import { SiteSheets } from "@/components/artwork/Sheets";
import { ClosingBand } from "@/components/ClosingBand";
import { DocumentPicture } from "@/components/DocumentPicture";
import { Fold } from "@/components/Fold";
import { HeroPicture } from "@/components/HeroPicture";
import { JsonLd } from "@/components/JsonLd";
import { Picture } from "@/components/Picture";
import { ProjectPicture } from "@/components/ProjectPicture";
import { SmartLink } from "@/components/SmartLink";
import { project } from "@/lib/project";
import { getContent } from "@/content";
import { colon } from "@/lib/typography";
import type { Language } from "@/lib/languages";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export function HomePage({ language }: { language: Language }) {
  const { home, shared: { ui } } = getContent(language);
  const { hero, checks, offers, process, afterLaunch, contact } = home;

  return (
    <>
      <JsonLd data={language === "en" ? [organizationJsonLd(), websiteJsonLd()] : organizationJsonLd()} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              {hero.title}
            </h1>
            <p className="hero-lead">{hero.lead}</p>
            <p className="hero-price">{hero.price}</p>
            <div className="hero-actions">
              <SmartLink href={hero.action.href} className="button">
                {hero.action.label}
              </SmartLink>
              <ArrowLink link={hero.secondary} />
            </div>
          </div>
          <div className="hero-object">
            <HeroPicture alt={hero.pictureAlt} language={language} />
          </div>
        </div>
      </section>

      {/* Older anchors. They lead to the project, or without it to the next section. */}
      <div id="sample" />
      <div id="current-project" />

      {project ? (
        <section className="project-home" id="project" aria-labelledby="project-title">
          <div className="project-head">
            <h2 className="section-title" id="project-title" data-reveal>
              {project.home.title}
            </h2>
            <div className="project-side" data-reveal>
              <p>{project.home.text}</p>
              <ArrowLink link={project.home.link} />
            </div>
          </div>
          <ProjectPicture figure={project.home.figure} />
        </section>
      ) : null}

      <section className="checks ground-black" aria-labelledby={checks.titleId}>
        <SiteSheets caption={checks.artwork} />
        {/* The anchor lands on the heading, below the artwork. */}
        <div className="checks-inner" id={checks.id}>
          <h2 className="section-title checks-title" id={checks.titleId} data-reveal>
            {checks.title}
          </h2>
          <ul className="checks-list">
            {checks.items.map((item) => (
              <li className="check" key={item.office} data-reveal>
                <p className="check-office">{item.office}</p>
                <h3 className="check-question">
                  <SmartLink className="check-link" href={item.href}>
                    {item.question}
                  </SmartLink>
                </h3>
                <p className="check-answer">{item.answer}</p>
              </li>
            ))}
          </ul>
          <SmartLink href={checks.close.href} className="button-inverse checks-button">
            {checks.close.label}
          </SmartLink>
        </div>
      </section>

      <section className="section rows" id={offers.id} aria-labelledby="offers-title">
        <h2 className="section-title" id="offers-title" data-reveal>
          {offers.title}
        </h2>
        <div className="rows-main">
          <ul>
            {offers.items.map((offer) => (
              <li className="offer" key={offer.name} data-reveal>
                <h3 className="offer-name">
                  <SmartLink href={offer.href} className="offer-link">
                    {offer.name}
                  </SmartLink>
                </h3>
                <p className="offer-price">
                  {ui.from} {offer.price}
                </p>
                <p className="offer-text">{offer.text}</p>
              </li>
            ))}
          </ul>
          <div className="offers-foot">
            <p>{offers.note}</p>
            <ArrowLink link={offers.link} />
          </div>
        </div>
      </section>

      <div className="ground-soft">
        <section className="section process" id={process.id} aria-labelledby="process-title">
          <h2 className="section-title" id="process-title" data-reveal>
            {process.title}
          </h2>
          <div className="process-picture band picture">
            <Picture name="steps" />
          </div>
          <ol className="process-list">
            {process.steps.map((step, index) => (
              <li className="process-step" key={step.title}>
                <h3 className="process-name">
                  <span className="process-number" aria-hidden="true">
                    {index + 1}
                  </span>{" "}
                  {step.title}
                </h3>
                <p>
                  <span className="visually-hidden">{ui.fromYou} </span>
                  {step.fromYou}
                </p>
              </li>
            ))}
          </ol>
          <Fold summary={process.fold}>
            <dl className="process-details">
              {process.steps.map((step) => (
                <div className="process-detail" key={step.title}>
                  <dt>{step.title}{colon(language)}</dt>
                  <dd>{step.text}</dd>
                </div>
              ))}
            </dl>
            <p className="prose-text">{process.note}</p>
          </Fold>
        </section>
      </div>

      <section className="section after" id={afterLaunch.id} aria-labelledby="after-title">
        <h2 className="section-title" id="after-title" data-reveal>
          {afterLaunch.title}
        </h2>
        <ul className="documents">
          {afterLaunch.documents.map((item) => (
            <li className="document" key={item.id} data-reveal>
              <div className="document-picture picture">
                <DocumentPicture name={item.id} language={language} />
              </div>
              <h3 className="item-title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <div className="after-foot">
          <p>{afterLaunch.text}</p>
          <ArrowLink link={afterLaunch.link} />
        </div>
      </section>

      <ClosingBand title={contact.title} action={contact.action} size="large" />
    </>
  );
}
