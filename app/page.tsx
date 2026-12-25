import { ArrowLink } from "@/components/ArrowLink";
import { SiteSheets } from "@/components/artwork/Sheets";
import { ClosingBand } from "@/components/ClosingBand";
import { HeroDocument } from "@/components/HeroDocument";
import { JsonLd } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { SampleHome, SamplePhone, SampleResults, SampleStage } from "@/components/sample/SampleScreens";
import { SmartLink } from "@/components/SmartLink";
import { home } from "@/content/en/home";
import { sample } from "@/content/en/samples";
import { ui } from "@/content/en/shared";
import { metadataFor } from "@/lib/page-metadata";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata = metadataFor(home.meta);

export default function HomePage() {
  const { hero, who, offers, checks, currentProject, process, afterLaunch, contact } = home;

  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />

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
            <HeroDocument />
          </div>
        </div>
      </section>

      <section className="showcase" id={sample.home.id} aria-labelledby="sample-title">
        <div className="showcase-head">
          <h2 className="showcase-title" id="sample-title" data-reveal>
            {sample.home.title}
          </h2>
          <div className="showcase-side" data-reveal>
            <p className="showcase-text">{sample.home.text}</p>
            <ArrowLink link={sample.home.link} />
          </div>
        </div>
        <figure>
          <SampleStage className="showcase-stage" alt={sample.home.alt}>
            <SampleHome className="showcase-home" />
            <SampleResults className="showcase-results" />
            <SamplePhone className="showcase-phone" />
          </SampleStage>
          <figcaption className="showcase-foot sample-label">{sample.label}</figcaption>
        </figure>
      </section>

      <section className="current" id={currentProject.id} aria-labelledby="current-title">
        <div className="current-inner" data-reveal>
          <h2 className="current-title" id="current-title">
            {currentProject.title}
          </h2>
          <p className="current-text">{currentProject.text}</p>
          <div className="current-link">
            <ArrowLink link={currentProject.link} />
          </div>
        </div>
      </section>

      <section className="who" id={who.id} aria-labelledby="who-title">
        <div className="who-inner">
          <h2 className="who-title" id="who-title" data-reveal>
            {who.title}
          </h2>
          <ul className="who-list">
            {who.items.map((item) => (
              <li className="who-item" key={item.title} data-reveal>
                <h3 className="who-name">{item.title}</h3>
                <p className="who-text">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="who-note" data-reveal>
            <RichText text={who.note} />
          </p>
        </div>
      </section>

      <section className="checks" aria-labelledby="checks-title">
        <SiteSheets caption={checks.artwork} />
        {/* The anchor lands on the heading, below the artwork. */}
        <div className="checks-inner" id={checks.id}>
          <h2 className="checks-title" id="checks-title" data-reveal>
            {checks.title}
          </h2>
          {checks.items.map((item) => (
            <article className="check" key={item.office} data-reveal>
              <h3 className="check-question">
                <span className="check-office">{item.office}</span>
                <span className="visually-hidden">: </span>
                {item.question}
              </h3>
              <div className="check-answer">
                <p className="check-text">{item.answer}</p>
                <ArrowLink link={item.link} className="arrow-link arrow-link-inverse" />
              </div>
            </article>
          ))}
          <div className="checks-close" data-reveal>
            <SmartLink href={checks.close.href} className="button-inverse">
              {checks.close.label}
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="offers" id={offers.id} aria-labelledby="offers-title">
        <div className="offers-inner">
          <h2 className="offers-title" id="offers-title" data-reveal>
            {offers.title}
          </h2>
          <ul className="offers-list">
            {offers.items.map((offer) => (
              <li className="offer" key={offer.id} data-reveal>
                <h3 className="offer-name">
                  <SmartLink href={offer.link.href} className="offer-link">
                    {offer.name}
                  </SmartLink>
                </h3>
                <p className="offer-price">
                  <span className="offer-from">{ui.from}</span> {offer.price}
                </p>
                <p className="offer-text">{offer.text}</p>
              </li>
            ))}
          </ul>
          <div className="offers-foot">
            <p className="offers-note">{offers.note}</p>
            <ArrowLink link={offers.link} />
          </div>
        </div>
      </section>

      <section className="process" id={process.id} aria-labelledby="process-title">
        <div className="process-inner">
          <h2 className="process-title" id="process-title" data-reveal>
            {process.title}
          </h2>
          <ol className="process-list">
            {process.steps.map((step, index) => (
              <li className="process-step" key={step.title} data-reveal>
                <h3 className="process-name">
                  <span className="process-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  {step.title}
                </h3>
                <p className="process-text">{step.text}</p>
                <p className="process-you">
                  <span className="process-you-label">{ui.fromYou}</span> {step.fromYou}
                </p>
              </li>
            ))}
          </ol>
          <p className="process-note" data-reveal>
            {process.note}
          </p>
        </div>
      </section>

      <section className="after" id={afterLaunch.id} aria-labelledby="after-title">
        <div className="after-inner">
          <h2 className="after-title" id="after-title" data-reveal>
            {afterLaunch.title}
          </h2>
          <div className="after-main">
            <dl className="after-list">
              {afterLaunch.items.map((item) => (
                <div className="after-item" key={item.title} data-reveal>
                  <dt className="after-name">{item.title}</dt>
                  <dd className="after-text">{item.text}</dd>
                </div>
              ))}
            </dl>
            <ArrowLink link={afterLaunch.link} />
          </div>
        </div>
      </section>

      <ClosingBand title={contact.title} email={contact.email} action={contact.action} size="large" />
    </>
  );
}
