import { ArrowLink } from "@/components/ArrowLink";
import { ClosingBand } from "@/components/ClosingBand";
import { Fold } from "@/components/Fold";
import { Picture } from "@/components/Picture";
import { RichText } from "@/components/RichText";
import { services } from "@/content/en/services";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(services.meta);

/** Dark and light in turn, so five pictures do not become one black page. */
const grounds: Partial<Record<(typeof services.items)[number]["id"], string>> = {
  design: " ground-black",
  build: " ground-soft",
  accessibility: " ground-black",
  migration: " ground-black",
};

export default function ServicesPage() {
  const { labels } = services;
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">{services.title}</h1>
        <p className="page-lead">{services.lead}</p>
      </header>

      <div className="services">
        {services.items.map((item) => (
          <section className={`service${grounds[item.id] ?? ""}`} id={item.id} aria-labelledby={`${item.id}-title`} key={item.id}>
            <div className="service-picture band picture">
              <Picture name={`service-${item.id}`} first={item.id === "design"} />
            </div>
            <div className="service-copy">
              <h2 className="section-title" id={`${item.id}-title`} data-reveal>
                {item.title}
              </h2>
              <div className="service-text">
                <p>{item.text}</p>
                {item.limit ? <p>{item.limit}</p> : null}
              </div>
              <div className="service-result">
                <p>
                  <strong className="label">{labels.receive}</strong> {item.receive}
                </p>
                {item.link ? <ArrowLink link={item.link} /> : null}
                <Fold
                  summary={
                    <>
                      {labels.fold}
                      <span className="visually-hidden">: {item.title}</span>
                    </>
                  }
                >
                  <p className="prose-text">
                    <RichText text={item.details} />
                  </p>
                  <p className="prose-text">
                    <strong className="label">{labels.need}</strong> {item.need}
                  </p>
                </Fold>
              </div>
            </div>
          </section>
        ))}
      </div>

      <ClosingBand {...services.closing} />
    </>
  );
}
