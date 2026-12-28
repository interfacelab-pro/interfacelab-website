import { AnswerLink } from "@/components/AnswerLink";
import { ArrowLink } from "@/components/ArrowLink";
import { Blocks } from "@/components/Blocks";
import { ClosingBand } from "@/components/ClosingBand";
import { CompareTable } from "@/components/CompareTable";
import { Fold } from "@/components/Fold";
import { JsonLd } from "@/components/JsonLd";
import { Picture } from "@/components/Picture";
import { pageUrl, serviceJsonLd } from "@/lib/seo";
import type { maintenancePlans } from "@/content/en/shared";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";
import { colon, keepTogether } from "@/lib/typography";

/** "€4,500" -> 4500, so structured data always matches the visible price. */
const toAmount = (price: string) => Number(price.replace(/\D/g, ""));

type Plan = (typeof maintenancePlans)[number];

/** Every plan has the same terms in the same order: small changes, reply, website down, term, notice. */
const TERM = 3;

/** The terms that are not in the open. In English they start in lower case, because they continue a line after "label:". */
function foldedTerms({ terms, unusedHours }: Plan, label: string, language: Language) {
  const rest = terms
    .filter((_, index) => index !== 0 && index !== TERM)
    .map((term) => (language === "en" ? { ...term, value: term.value.charAt(0).toLowerCase() + term.value.slice(1) } : term));
  return unusedHours ? [{ label, value: unusedHours }, ...rest] : rest;
}

export function PricingPage({ language }: { language: Language }) {
  const { pricing, shared: { ui } } = getContent(language);
  const { offers, included, compare, technicalReview, hourlyRate, maintenance, payment, exclusions, questions } = pricing;
  const pageAddress = pageUrl(pricing.meta.path);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: pricing.serviceName,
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
              name: `${maintenance.name}, ${plan.name}`,
              description: plan.text,
              netPrice: toAmount(plan.price),
              priceType: plan.prefix ? ("from" as const) : ("fixed" as const),
              per: "month" as const,
            })),
          ],
        })}
      />

      <header className="page-head">
        <h1 className="page-title">{pricing.title}</h1>
        <p className="page-lead">{pricing.lead}</p>
      </header>

      <section className="section section-joined price-offers" id={offers.id} aria-label={pricing.title}>
        <ul className="price-list">
          {offers.items.map((offer) => (
            <li className="price-offer" id={offer.id} key={offer.id}>
              <div className="price-picture picture">
                <Picture name={`offer-${offer.id}`} first />
              </div>
              <h2 className="price-name">{offer.name}</h2>
              <p className="price-amount">
                {ui.from} {offer.price}
              </p>
              <p className="price-text">{offer.text}</p>
              <p className="price-limit">{offer.limit}</p>
              <ArrowLink link={offer.action} />
            </li>
          ))}
        </ul>
      </section>

      <section className="section section-joined scope" id={included.id} aria-labelledby="included-title">
        {[included, exclusions].map((list) => (
          <div className="scope-part" id={list === exclusions ? list.id : undefined} key={list.id}>
            <h2 className="section-title" id={`${list.id}-title`} data-reveal>
              {list.title}
            </h2>
            <ul className="scope-list">
              {list.items.map((item) => (
                <li className="scope-item" key={item}>
                  {keepTogether(item)}
                </li>
              ))}
            </ul>
            <p className="scope-note">{list.note}</p>
          </div>
        ))}
      </section>

      <section className="section section-joined compare" id={compare.id} aria-labelledby="compare-title">
        <h2 className="section-title" id="compare-title" data-reveal>
          {compare.title}
        </h2>
        <CompareTable {...compare} />
        <p className="compare-note">{compare.note}</p>
      </section>

      <section className="section section-joined payment" id={payment.id} aria-labelledby="payment-title">
        <h2 className="section-title" id="payment-title" data-reveal>
          {payment.title}
        </h2>
        <div className="payment-plans">
          {payment.plans.map((plan) => (
            <div className="plan" key={plan.title} data-reveal>
              <h3 className="item-title">{plan.title}</h3>
              <ol className="plan-steps">
                {plan.steps.map((step) => (
                  <li className={`plan-step plan-step-${parseInt(step.share, 10)}`} key={step.when}>
                    <span className="plan-share">{step.share}</span> <span className="plan-when">{step.when}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <ArrowLink link={payment.link} />
      </section>

      <div className="ground-soft">
        <section className="section rows" id={maintenance.id} aria-labelledby="maintenance-title">
          <h2 className="section-title" id="maintenance-title" data-reveal>
            {maintenance.title}
          </h2>
          <div className="rows-main">
            <div className="upkeep-plans">
              {maintenance.plans.map((plan) => (
                <article className="upkeep-plan" id={plan.id} key={plan.id}>
                  <h3 className="item-title">{plan.name}</h3>
                  <p className="price-amount">
                    {plan.prefix} {plan.price} <span className="upkeep-unit">{plan.unit}</span>
                  </p>
                  <p className="upkeep-year">{plan.perYear}</p>
                  <ul className="upkeep-facts">
                    <li>{plan.text}</li>
                    <li>{plan.changes}</li>
                    <li>{plan.terms[TERM].value}</li>
                  </ul>
                  <Fold summary={maintenance.planFold.replace("{plan}", plan.name)}>
                    <ul className="prose-list">
                      {plan.includes.map((item) => (
                        <li className="prose-item" key={item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <dl className="upkeep-terms">
                      {foldedTerms(plan, maintenance.unusedHours, language).map(({ label, value }) => (
                        <div key={label}>
                          <dt>{label}{colon(language)}</dt> <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </Fold>
                </article>
              ))}
            </div>
            <div className="upkeep-foot">
              <p>{maintenance.nights}</p>
              <p id={hourlyRate.id}>
                {hourlyRate.title}{colon(language)} {hourlyRate.price} {hourlyRate.unit}.
              </p>
              <Fold summary={maintenance.fold}>
                {maintenance.details.map((text) => (
                  <p className="prose-text" key={text}>
                    {text}
                  </p>
                ))}
              </Fold>
            </div>
          </div>
        </section>
      </div>

      <section className="section rows" id={technicalReview.id} aria-labelledby="review-title">
        <h2 className="section-title" id="review-title" data-reveal>
          {technicalReview.title}
        </h2>
        <div className="rows-main review">
          <p className="price-amount">{technicalReview.price}</p>
          <p>{technicalReview.text}</p>
          {technicalReview.limits.map((limit) => (
            <p key={limit}>{limit}</p>
          ))}
          <ArrowLink link={technicalReview.action} />
        </div>
      </section>

      <section className="section section-joined rows" id={questions.id} aria-labelledby="questions-title">
        <h2 className="section-title" id="questions-title" data-reveal>
          {questions.title}
        </h2>
        <div className="rows-main">
          {questions.items.map((item) => (
            <Fold kind="row" id={item.id} key={item.id} summary={<h3 className="item-title">{item.question}</h3>}>
              <AnswerLink id={item.id} question={item.question} pageAddress={pageAddress} />
              <Blocks blocks={item.answer} headingLevel={4} />
            </Fold>
          ))}
        </div>
      </section>

      <ClosingBand {...pricing.closing} />
    </>
  );
}
