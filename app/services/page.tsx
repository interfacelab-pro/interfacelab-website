import { Artefact, type ArtefactId } from "@/components/artefacts/Artefacts";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingBand } from "@/components/ClosingBand";
import { services } from "@/content/en/services";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(services.meta);

export default function ServicesPage() {
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">{services.title}</h1>
        <p className="page-lead">{services.lead}</p>
      </header>

      {services.items.map((item) => {
        const isDark = item.id === "accessibility";
        return (
          <section
            className={isDark ? "service service-dark" : "service"}
            id={item.id}
            aria-labelledby={`${item.id}-title`}
            key={item.id}
          >
            <div className="service-inner">
              <h2 className="service-title" id={`${item.id}-title`} data-reveal>
                {item.title}
              </h2>
              <div className="service-main" data-reveal>
                <p className="service-text">{item.text}</p>
                <dl className="service-facts">
                  <div>
                    <dt className="service-label">{services.labels.receive}</dt>
                    <dd>{item.receive}</dd>
                  </div>
                  <div>
                    <dt className="service-label">{services.labels.need}</dt>
                    <dd>{item.need}</dd>
                  </div>
                </dl>
                <ArrowLink link={item.link} className={isDark ? "arrow-link arrow-link-inverse" : undefined} />
              </div>
              <Artefact id={item.id as ArtefactId} />
            </div>
          </section>
        );
      })}

      <ClosingBand {...services.closing} />
    </>
  );
}
