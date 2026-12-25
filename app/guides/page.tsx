import { RichText } from "@/components/RichText";
import { SmartLink } from "@/components/SmartLink";
import { guides, guidesIndex } from "@/content/en/guides";
import { ui } from "@/content/en/shared";
import { formatDate } from "@/lib/href";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(guidesIndex.meta);

export default function GuidesPage() {
  return (
    <>
      <header className="page-head guides-head">
        <h1 className="page-title">{guidesIndex.title}</h1>
        <p className="page-lead">{guidesIndex.lead}</p>
      </header>
      <ul className="guides-list">
        {guides.map((guide) => (
          <li className="guide-entry" key={guide.slug} data-reveal>
            <h2 className="guide-entry-title">
              <SmartLink className="guide-entry-link" href={guide.meta.path}>
                {guide.title}
              </SmartLink>
            </h2>
            <div className="guide-entry-side">
              <p>
                <RichText text={guide.meta.description} />
              </p>
              <p className="guide-entry-date">
                {ui.updated} {formatDate(guide.updated)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
