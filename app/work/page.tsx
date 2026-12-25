import { ClosingBand } from "@/components/ClosingBand";
import { Pending } from "@/components/Pending";
import {
  SampleMark,
  SamplePhone,
  SampleResults,
  SampleRidges,
  SampleStage,
} from "@/components/sample/SampleScreens";
import { sample } from "@/content/en/samples";
import { work } from "@/content/en/work";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(work.meta);

export default function WorkPage() {
  const { status, situation, decisions, process, notYet } = work;
  return (
    <>
      <header className="work-head">
        <h1 className="work-title">{work.title}</h1>
        <p className="work-status" id={status.id}>
          <span className="status">
            <span className="visually-hidden">{status.label}: </span>
            {status.value}
          </span>
          {status.text}
        </p>
      </header>

      <section className="situation" id={situation.id} aria-labelledby="situation-title">
        <h2 className="situation-title" id="situation-title">
          {situation.title}
        </h2>
        <div className="situation-main">
          <p className="situation-text">{situation.text}</p>
          <Pending id={situation.detail.id} needs={situation.detail.needs} />
        </div>
      </section>

      <section className="study" id={sample.work.id} aria-labelledby="sample-title">
        <div className="study-head" data-reveal>
          <h2 className="section-title study-title" id="sample-title">
            {sample.work.title}
          </h2>
          <p className="study-text">{sample.work.text}</p>
        </div>
        <figure>
          <SampleStage className="study-stage" alt={sample.work.alt}>
            <div className="study-band">
              <SampleMark />
              <SampleRidges className="study-ridges" />
            </div>
            <div className="study-pair">
              <SampleResults className="study-results" />
              <SamplePhone className="study-phone" />
            </div>
          </SampleStage>
          <figcaption className="study-notes">
            <p className="sample-label">{sample.label}</p>
            <ul className="study-list">
              {sample.work.decisions.map((item) => (
                <li className="study-item" key={item.title} data-reveal>
                  <h3 className="study-name">{item.title}</h3>
                  <p className="study-reason">{item.text}</p>
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </section>

      <section className="decisions" id={decisions.id} aria-labelledby="decisions-title">
        <div className="decisions-inner">
          <h2 className="section-title decisions-title" id="decisions-title" data-reveal>
            {decisions.title}
          </h2>
          <p className="decisions-intro" data-reveal>
            {decisions.intro}
          </p>
          <div className="decisions-list">
            {decisions.items.map((item) => (
              <article className="decision" key={item.choice} data-reveal>
                <p className="decision-question">
                  <span className="visually-hidden">{decisions.labels.question}: </span>
                  {item.question}
                </p>
                <h3 className="decision-choice">
                  <span className="visually-hidden">{decisions.labels.choice}: </span>
                  {item.choice}
                </h3>
                <p className="decision-reason">
                  <span className="visually-hidden">{decisions.labels.reason}: </span>
                  {item.reason}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="settle" id={process.id} aria-labelledby="settle-title">
        <h2 className="section-title settle-title" id="settle-title" data-reveal>
          {process.title}
        </h2>
        <ol className="settle-list">
          {process.items.map((item) => (
            <li className="settle-item" key={item.title} data-reveal>
              <h3 className="settle-name">{item.title}</h3>
              <p className="settle-text">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="not-yet" id={notYet.id} aria-labelledby="not-yet-title">
        <div className="not-yet-inner" data-reveal>
          <h2 className="not-yet-title" id="not-yet-title">
            {notYet.title}
          </h2>
          <p className="not-yet-text">{notYet.text}</p>
        </div>
      </section>

      <ClosingBand {...work.closing} />
    </>
  );
}
