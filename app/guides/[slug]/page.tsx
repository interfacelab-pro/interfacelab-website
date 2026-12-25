import { ArrowLink } from "@/components/ArrowLink";
import { Blocks } from "@/components/Blocks";
import { Contents } from "@/components/Contents";
import { JsonLd } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { SmartLink } from "@/components/SmartLink";
import { guides } from "@/content/en/guides";
import { links, ui } from "@/content/en/shared";
import { formatDate } from "@/lib/href";
import { metadataFor } from "@/lib/page-metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

type GuidePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function findGuide(params: GuidePageProps["params"]) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}

export async function generateMetadata({ params }: GuidePageProps) {
  const guide = await findGuide(params);
  return metadataFor(guide.meta, { article: { published: guide.published, modified: guide.updated } });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = await findGuide(params);
  const crumbs = [links.home, links.guides];
  const others = guides.filter((item) => item.slug !== guide.slug);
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
          }),
          breadcrumbJsonLd([
            ...crumbs.map(({ label, href }) => ({ name: label, path: href })),
            { name: guide.title, path: guide.meta.path },
          ]),
        ]}
      />

      <header className="guide-head">
        <nav className="breadcrumb" aria-label={ui.breadcrumb}>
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
            {ui.published} {formatDate(guide.published)}
          </span>
          {guide.updated !== guide.published ? (
            <span>
              {ui.updated} {formatDate(guide.updated)}
            </span>
          ) : null}
        </p>
        <p className="guide-answer">
          <RichText text={guide.shortAnswer} />
        </p>
      </header>

      <div className="guide">
        <Contents items={guide.sections} />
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
              {ui.sources}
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
              {ui.sourcesChecked} {formatDate(guide.sourcesChecked)}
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
          <nav className="related-others" aria-label={ui.otherGuides}>
            <p className="related-label" aria-hidden="true">
              {ui.otherGuides}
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
