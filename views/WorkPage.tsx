import { ArrowLink } from "@/components/ArrowLink";
import { TableSheets } from "@/components/artwork/Sheets";
import { ClosingBand } from "@/components/ClosingBand";
import { Fold } from "@/components/Fold";
import { ProjectPicture } from "@/components/ProjectPicture";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";
import { project } from "@/lib/project";

export function WorkPage({ language }: { language: Language }) {
  const { work } = getContent(language);
  const { status, situation, notYet, decisions, process } = work;
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">{work.title}</h1>
        <p className="page-lead" id={status.id}>
          {status.text}
        </p>
        {project ? (
          <div className="work-state">
            <ArrowLink link={project.work.link} />
          </div>
        ) : null}
      </header>

      {/* Older anchors. */}
      <div id="sample" />
      <div id={situation.id} />
      <div id={notYet.id} />

      {project ? (
        <section className="project-gallery" aria-label={work.title}>
          {project.work.figures.map((figure) => (
            <ProjectPicture figure={figure} key={figure.caption} />
          ))}
        </section>
      ) : null}

      <div className="ground-soft">
        <section className="section rows" id={decisions.id} aria-labelledby="decisions-title">
          <h2 className="section-title" id="decisions-title" data-reveal>
            {decisions.title}
          </h2>
          <div className="rows-main">
            {decisions.items.map((item) => (
              <Fold
                kind="row"
                key={item.choice}
                summary={
                  <>
                    <span className="decision-question">
                      <span className="visually-hidden">{decisions.labels.question}: </span>
                      {item.question}
                    </span>
                    <h3 className="item-title">
                      <span className="visually-hidden">{decisions.labels.choice}: </span>
                      {item.choice}
                    </h3>
                  </>
                }
              >
                <p className="prose-text">
                  <span className="visually-hidden">{decisions.labels.reason}: </span>
                  {item.reason}
                </p>
              </Fold>
            ))}
          </div>
        </section>
      </div>

      <TableSheets caption={process.artwork} />

      <section className="section rows" id={process.id} aria-labelledby="settle-title">
        <h2 className="section-title" id="settle-title" data-reveal>
          {process.title}
        </h2>
        <div className="rows-main">
          {process.items.map((item) => (
            <Fold kind="row" key={item.title} summary={<h3 className="item-title">{item.title}</h3>}>
              <p className="prose-text">{item.text}</p>
            </Fold>
          ))}
        </div>
      </section>

      <ClosingBand {...work.closing} />
    </>
  );
}
