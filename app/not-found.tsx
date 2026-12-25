import type { Metadata } from "next";
import { ArrowLink } from "@/components/ArrowLink";
import { SmartLink } from "@/components/SmartLink";
import { notFound } from "@/content/en/shared";
import { defaultSocialImage, fileUrl, site } from "@/lib/seo";

export const metadata: Metadata = {
  title: `${notFound.meta.title} | ${site.name}`,
  description: notFound.meta.description,
  openGraph: {
    title: notFound.meta.title,
    description: notFound.meta.description,
    siteName: site.name,
    images: defaultSocialImage
      ? [{ ...defaultSocialImage, url: fileUrl(defaultSocialImage.path) }]
      : undefined,
  },
};

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <div className="not-found-main">
        <h1 className="not-found-title">{notFound.title}</h1>
        <p className="not-found-text">{notFound.text}</p>
      </div>
      <div className="not-found-side">
        <ul>
          {notFound.links.map((link) => (
            <li key={link.href}>
              <ArrowLink link={link} />
            </li>
          ))}
        </ul>
        <SmartLink className="inline-link" href={notFound.email.href}>
          {notFound.email.label}
        </SmartLink>
      </div>
    </div>
  );
}
