import { ArrowLink } from "@/components/ArrowLink";
import { ClosingBand } from "@/components/ClosingBand";
import { Facts } from "@/components/Facts";
import { getContent } from "@/content";
import type { Language } from "@/lib/languages";
import { Picture } from "@/components/Picture";

export function AboutPage({ language }: { language: Language }) {
  const { about } = getContent(language);
  const { people, size, location, howWeWork, notAFit, company } = about;
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">{about.title}</h1>
        <p className="page-lead">{about.lead}</p>
      </header>

      <section className="people" id={people.id} aria-labelledby="people-title">
        <div className="people-stage">
          <h2 className="section-title" id="people-title" data-reveal>
            {people.title}
          </h2>
          <div className="people-picture band picture">
            <Picture name="people" first />
          </div>
        </div>
        <div className="people-copy">
          <div>
            <p className="people-name">{people.name}</p>
            <p className="people-role">{people.role}</p>
          </div>
          <p className="people-text" id={size.id}>
            {size.text}
          </p>
        </div>
      </section>

      <section className="section rows" id={howWeWork.id} aria-labelledby="manners-title">
        <h2 className="section-title" id="manners-title" data-reveal>
          {howWeWork.title}
        </h2>
        <LineList items={howWeWork.items} />
      </section>

      <div className="ground-soft">
        <section className="section rows" id={notAFit.id} aria-labelledby="not-a-fit-title">
          <h2 className="section-title" id="not-a-fit-title" data-reveal>
            {notAFit.title}
          </h2>
          <LineList items={notAFit.items} />
        </section>
      </div>

      <section className="section rows" id={company.id} aria-labelledby="company-title">
        <h2 className="section-title" id="company-title" data-reveal>
          {company.title}
        </h2>
        <div className="rows-main company-main">
          <p>{company.text}</p>
          <p id={location.id}>{location.text}</p>
          <Facts items={company.facts} />
          <ArrowLink link={company.link} />
        </div>
      </section>

      <ClosingBand {...about.closing} />
    </>
  );
}

/** One statement and one short sentence per line. */
function LineList({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ul className="rows-main">
      {items.map((item) => (
        <li className="line" key={item.title}>
          <h3 className="item-title">{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
