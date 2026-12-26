import { RichText } from "@/components/RichText";
import { SmartLink } from "@/components/SmartLink";
import { guides, guidesIndex } from "@/content/en/guides";
import { ui } from "@/content/en/shared";
import { formatDate } from "@/lib/href";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(guidesIndex.meta);

/** Each guide shows its own date. This list shows the latest one. */
const lastUpdate = guides.map(({ updated }) => updated).sort().at(-1) ?? "";

export default function GuidesPage() {
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">{guidesIndex.title}</h1>
        <p className="page-lead">{guidesIndex.lead}</p>
        <p className="guides-date">
          {ui.updated} {formatDate(lastUpdate)}
        </p>
      </header>
      <ul className="guides-list">
        {guides.map((guide) => (
          <li className="guide-entry" key={guide.slug} data-reveal>
            <h2 className="section-title">
              <SmartLink className="guide-entry-link" href={guide.meta.path}>
                {guide.title}
              </SmartLink>
            </h2>
            <p>
              <RichText text={guide.meta.description} />
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
