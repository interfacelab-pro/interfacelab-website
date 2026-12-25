import { ArrowLink } from "@/components/ArrowLink";
import { TableSheets } from "@/components/artwork/Sheets";
import { Blocks } from "@/components/Blocks";
import { ClosingBand } from "@/components/ClosingBand";
import { Facts } from "@/components/Facts";
import { about } from "@/content/en/about";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(about.meta);

export default function AboutPage() {
  const { people, size, location, howWeWork, notAFit, company } = about;
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">{about.title}</h1>
        <p className="page-lead">{about.lead}</p>
      </header>

      <div className="people-ground">
        <TableSheets caption={about.artwork} />

        <section className="people" id={people.id} aria-labelledby="people-title">
          <div className="people-inner">
            <h2 className="people-title" id="people-title">
              {people.title}
            </h2>
            <ul className="people-list">
              {people.items.map((person) => (
                <li className="person" key={person.name} data-reveal>
                  <p className="person-name">{person.name}</p>
                  <p className="person-role">{person.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="team" id={size.id} aria-labelledby="size-title" data-reveal>
        <h2 className="row-title" id="size-title">
          {size.title}
        </h2>
        <div className="row-main team-text">
          <Blocks blocks={size.body} />
        </div>
      </section>

      <section className="place" id={location.id} aria-labelledby="location-title" data-reveal>
        <h2 className="row-title" id="location-title">
          {location.title}
        </h2>
        <p className="row-main place-text">{location.text}</p>
      </section>

      <section className="manners" id={howWeWork.id} aria-labelledby="manners-title">
        <div className="manners-inner">
          <h2 className="section-title manners-title" id="manners-title" data-reveal>
            {howWeWork.title}
          </h2>
          <ul className="manners-list">
            {howWeWork.items.map((item) => (
              <li className="manner" key={item.title} data-reveal>
                <h3 className="manner-name">{item.title}</h3>
                <p className="manner-text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="not-a-fit" id={notAFit.id} aria-labelledby="not-a-fit-title" data-reveal>
        <h2 className="row-title" id="not-a-fit-title">
          {notAFit.title}
        </h2>
        <ul className="row-main">
          {notAFit.items.map((item) => (
            <li className="not-a-fit-item" key={item.title}>
              <h3 className="not-a-fit-name">{item.title}</h3>
              <p className="not-a-fit-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="company" id={company.id} aria-labelledby="company-title" data-reveal>
        <h2 className="row-title" id="company-title">
          {company.title}
        </h2>
        <div className="row-main">
          <p className="company-text">{company.text}</p>
          <Facts items={company.facts} />
          <ArrowLink link={company.link} />
        </div>
      </section>

      <ClosingBand {...about.closing} />
    </>
  );
}
