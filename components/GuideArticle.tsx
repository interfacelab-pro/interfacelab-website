import { ArrowLink } from "@/components/ArrowLink";
import { Blocks } from "@/components/Blocks";
import { Contents } from "@/components/Contents";
import { JsonLd } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { SmartLink } from "@/components/SmartLink";
import type { Guide, Link } from "@/content/en/types";
import { formatDate } from "@/lib/href";
import type { Language } from "@/lib/languages";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

type GuideArticleProps = {
  guide: Guide;
  /** Pages above this one, for the breadcrumb. */
  crumbs: readonly Link[];
  others: readonly Guide[];
  labels: Record<"contents" | "updated" | "published" | "sources" | "sourcesChecked" | "breadcrumb" | "otherGuides", string>;
  language?: Language;
};

/** One guide. */
export function GuideArticle({ guide, crumbs, others, labels, language = "en" }: GuideArticleProps) {
  // The same official page can support several facts. List it once.
  const sources = [...new Map(guide.sources.map((source) => [source.href, source])).values()];

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            headline: guide.title,
            description: guide.meta.description,
            path: guide.meta.path,
            published: guide.published,
            modified: guide.updated,
            language,
          }),
          breadcrumbJsonLd([
            ...crumbs.map(({ label, href }) => ({ name: label, path: href })),
            { name: guide.title, path: guide.meta.path },
          ]),
        ]}
      />

      <header className="guide-head">
        <nav className="breadcrumb" aria-label={labels.breadcrumb}>
          <ol className="breadcrumb-list">
            {crumbs.map((link) => (
              <li className="breadcrumb-item" key={link.href}>
                <SmartLink className="breadcrumb-link" href={link.href}>
                  {link.label}
                </SmartLink>
              </li>
            ))}
            <li className="breadcrumb-item breadcrumb-current" aria-current="page">
              {guide.title}
            </li>
          </ol>
        </nav>
        <h1 className="guide-title">{guide.title}</h1>
        <p className="guide-dates">
          <span>
            {labels.published} {formatDate(guide.published, language)}
          </span>
          {guide.updated !== guide.published ? (
            <span>
              {labels.updated} {formatDate(guide.updated, language)}
            </span>
          ) : null}
        </p>
        <p className="guide-answer">
          <RichText text={guide.shortAnswer} />
        </p>
      </header>

      <div className="guide">
        <Contents items={guide.sections} title={labels.contents} />
        <div className="guide-body">
          {guide.sections.map((section) => (
            <section className="guide-section" id={section.id} aria-labelledby={`${section.id}-title`} key={section.id}>
              <h2 className="guide-section-title" id={`${section.id}-title`}>
                {section.title}
              </h2>
              <Blocks blocks={section.body} />
            </section>
          ))}
          <section className="sources" aria-labelledby="sources-title">
            <h2 className="sources-title" id="sources-title">
              {labels.sources}
            </h2>
            <ul className="sources-list">
              {sources.map((source) => (
                <li key={source.href}>
                  <a className="inline-link" href={source.href}>
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="sources-checked">
              {labels.sourcesChecked} {formatDate(guide.sourcesChecked, language)}
            </p>
          </section>
        </div>
      </div>

      <section className="related" aria-labelledby="related-title">
        <div className="related-inner">
          <div className="related-main">
            <h2 className="section-title" id="related-title">
              {guide.related.title}
            </h2>
            <p className="related-text">{guide.related.text}</p>
            <SmartLink className="button" href={guide.related.link.href}>
              {guide.related.link.label}
            </SmartLink>
          </div>
          <nav className="related-others" aria-label={labels.otherGuides}>
            <p className="related-label" aria-hidden="true">
              {labels.otherGuides}
            </p>
            <ul>
              {others.map((other) => (
                <li key={other.slug}>
                  <ArrowLink link={{ label: other.title, href: other.meta.path }} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
