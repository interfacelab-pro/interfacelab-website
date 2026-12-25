import { AnswerLink } from "@/components/AnswerLink";
import { ArrowLink } from "@/components/ArrowLink";
import { Blocks } from "@/components/Blocks";
import { ClosingBand } from "@/components/ClosingBand";
import { CompareTable } from "@/components/CompareTable";
import { DisclosureBehaviour } from "@/components/DisclosureBehaviour";
import { Facts } from "@/components/Facts";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { SampleResults, SampleStage } from "@/components/sample/SampleScreens";
import { pricing } from "@/content/en/pricing";
import { sample } from "@/content/en/samples";
import { ui } from "@/content/en/shared";
import { metadataFor } from "@/lib/page-metadata";
import { pageUrl, serviceJsonLd } from "@/lib/seo";
import { keepTogether } from "@/lib/typography";

export const metadata = metadataFor(pricing.meta);

/** "€4,500" -> 4500, so structured data always matches the visible price. */
const toAmount = (price: string) => Number(price.replace(/\D/g, ""));

export default function PricingPage() {
  const { offers, included, compare, technicalReview, hourlyRate, maintenance, payment, exclusions, questions } = pricing;
  const pageAddress = pageUrl(pricing.meta.path);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: pricing.title,
          description: pricing.meta.description,
          path: pricing.meta.path,
          offers: [
            ...offers.items.map((offer) => ({
              name: offer.name,
              description: offer.text,
              netPrice: toAmount(offer.price),
              priceType: "from" as const,
            })),
            { name: technicalReview.title, netPrice: toAmount(technicalReview.price), priceType: "fixed" as const },
            { name: hourlyRate.title, netPrice: toAmount(hourlyRate.price), priceType: "fixed" as const, per: "hour" as const },
            ...maintenance.plans.map((plan) => ({
              name: `${maintenance.title}, ${plan.name}`,
              description: plan.text,
              netPrice: toAmount(plan.price),
              priceType: plan.prefix ? ("from" as const) : ("fixed" as const),
              per: "month" as const,
            })),
          ],
        })}
      />

      <header className="price-head">
        <h1 className="page-title">{pricing.title}</h1>
        <div className="price-head-side">
          <p className="price-lead">{pricing.lead}</p>
          <p className="price-vat">{pricing.vatNote}</p>
        </div>
      </header>

      <section className="price-offers" id={offers.id} aria-label={pricing.title}>
        <ul>
          {offers.items.map((offer) => (
            <li className="offer offer-detailed" id={offer.id} key={offer.id}>
              <h2 className="offer-name">{offer.name}</h2>
              <p className="offer-price">
                <span className="offer-from">{ui.from}</span> {offer.price}
              </p>
              <div className="offer-detail">
                <p>{offer.text}</p>
                <p className="offer-limit">{offer.limit}</p>
                <ArrowLink link={offer.action} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="preview" aria-labelledby="preview-title">
        <div className="preview-copy" data-reveal>
          <h2 className="preview-title" id="preview-title">
            {sample.pricing.title}
          </h2>
          <p className="preview-text">{sample.pricing.text}</p>
          <p className="sample-label">{sample.label}</p>
        </div>
        <SampleStage className="preview-stage" alt={sample.pricing.alt}>
          <SampleResults className="preview-results" />
        </SampleStage>
      </section>

      <section className="included" id={included.id} aria-labelledby="included-title">
        <div className="included-inner">
          <h2 className="included-title" id="included-title" data-reveal>
            {included.title}
          </h2>
          <div className="included-main">
            <ul className="included-list">
              {included.items.map((item) => (
                <li className="included-item" key={item} data-reveal>
                  {keepTogether(item)}
                </li>
              ))}
            </ul>
            <p className="included-note">{keepTogether(included.note)}</p>
          </div>
        </div>
      </section>

      <section className="compare" id={compare.id} aria-labelledby="compare-title">
        <h2 className="section-title" id="compare-title" data-reveal>
          {compare.title}
        </h2>
        <CompareTable {...compare} />
        <p className="compare-note">{compare.note}</p>
      </section>

      <section className="review" id={technicalReview.id} aria-labelledby="review-title">
        <div className="review-inner">
          <p className="review-price" data-reveal>
            {technicalReview.price}
          </p>
          <div className="review-main" data-reveal>
            <h2 className="review-title" id="review-title">
              {technicalReview.title}
            </h2>
            <p className="review-text">{technicalReview.text}</p>
            <ul className="review-points">
              {technicalReview.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ArrowLink link={technicalReview.action} />
          </div>
        </div>
      </section>

      <section className="upkeep" id={maintenance.id} aria-labelledby="maintenance-title">
        <header className="upkeep-head">
          <h2 className="section-title" id="maintenance-title" data-reveal>
            {maintenance.title}
          </h2>
          <p className="upkeep-text">{maintenance.text}</p>
        </header>

        <div className="upkeep-plans">
          {maintenance.plans.map((plan) => (
            <article className="upkeep-plan" id={plan.id} key={plan.id} data-reveal>
              <h3 className="upkeep-name">{plan.name}</h3>
              <p className="upkeep-price">
                {plan.prefix ? <span className="upkeep-from">{plan.prefix} </span> : null}
                {plan.price} <span className="upkeep-unit">{plan.unit}</span>
              </p>
              <p className="upkeep-year">{plan.perYear}</p>
              <p className="upkeep-summary">{plan.text}</p>
              <ul className="prose-list">
                {plan.includes.map((item) => (
                  <li className="prose-item" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <Facts items={plan.terms} />
            </article>
          ))}
        </div>

        <div className="upkeep-notes">
          <p>{maintenance.hours}</p>
          <p>{maintenance.extra}</p>
          <p>{maintenance.without}</p>
        </div>

        <div className="hourly" id={hourlyRate.id} data-reveal>
          <h2 className="hourly-title">{hourlyRate.title}</h2>
          <p className="hourly-price">
            {hourlyRate.price} <span className="upkeep-unit">{hourlyRate.unit}</span>
          </p>
          <p className="hourly-text">{hourlyRate.text}</p>
        </div>
      </section>

      <section className="payment" id={payment.id} aria-labelledby="payment-title">
        <div className="payment-inner">
          <h2 className="section-title" id="payment-title" data-reveal>
            {payment.title}
          </h2>
          {[payment.public, payment.private].map((plan) => (
            <div className="plan" key={plan.title} data-reveal>
              <h3 className="plan-title">{plan.title}</h3>
              <p className="plan-text">{plan.text}</p>
              <ol className="plan-steps">
                {plan.steps.map((step) => (
                  <li className={`plan-step plan-step-${parseInt(step.share, 10)}`} key={step.when}>
                    <span className="plan-share">{step.share}</span> <span className="plan-when">{step.when}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <div className="payment-link">
            <ArrowLink link={payment.link} />
          </div>
        </div>
      </section>

      <section className="exclusions" id={exclusions.id} aria-labelledby="exclusions-title">
        <h2 className="section-title exclusions-title" id="exclusions-title" data-reveal>
          {exclusions.title}
        </h2>
        <div className="exclusions-main" data-reveal>
          <ul className="exclusions-list">
            {exclusions.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="exclusions-note">{exclusions.note}</p>
        </div>
      </section>

      <section className="questions" id={questions.id} aria-labelledby="questions-title">
        <div className="questions-inner">
          <h2 className="section-title questions-title" id="questions-title" data-reveal>
            {questions.title}
          </h2>
          <div className="questions-list">
            {questions.items.map((item) => (
              <details className="question" id={item.id} key={item.id}>
                <summary className="question-summary">
                  <h3 className="question-title">{item.question}</h3>
                  <Icon name="chevron-down" size={24} className="question-icon" />
                </summary>
                <div className="question-answer">
                  <Blocks blocks={item.answer} headingLevel={4} />
                  <AnswerLink id={item.id} question={item.question} pageAddress={pageAddress} />
                </div>
              </details>
            ))}
          </div>
          <DisclosureBehaviour />
        </div>
      </section>

      <ClosingBand {...pricing.closing} />
    </>
  );
}
