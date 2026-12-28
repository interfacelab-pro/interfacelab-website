import type { Metadata } from "next";
import { infoOf, liveLanguages, localizePath, splitPath, type Language } from "@/lib/languages";

/**
 * SEO helpers. Import from server components only (pages, layouts, metadata
 * files): the build switch reads an environment variable that is not exposed
 * to the browser. Guidance: docs/specs/seo-aeo.md.
 */

/* ---------- Site constants ---------- */

/** The only place the production origin is written. No trailing slash. */
export const SITE_ORIGIN = "https://interfacelab.pro";

/**
 * Builds are noindex unless SITE_ENV is exactly "production":
 *   SITE_ENV=production LAUNCH_CONFIRMED=yes npm run build
 * next.config.ts stops the build without the second value.
 */
export const isProductionBuild = process.env.SITE_ENV === "production";

/** Confirmed facts only (docs/BRIEF.md). Add nothing here on a guess. */
export const site = {
  name: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  registerCode: "17448288",
  registeredOn: "2026-03-02",
  email: "contact@interfacelab.pro",
  address: {
    streetAddress: "Tartu mnt 67/1-13b",
    postalCode: "10115",
    addressLocality: "Tallinn",
    addressCountry: "EE",
  },
  language: "en",
} as const;

export type SocialImage = {
  /** Path in public/, for example "/brand/og-default.png". */
  path: string;
  width: number;
  height: number;
  alt: string;
};

/** 1200 x 630, used on every page without its own image. */
export const defaultSocialImage: SocialImage | null = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Interface Lab. Websites for research projects and institutes.",
};

/** The translated pictures show the title and the price in their own language: content/pictures.json. */
export const socialImageOf = (language: Language, title: string): SocialImage | undefined =>
  language === "en" ? undefined : { path: `/og-image-${language}.png`, width: 1200, height: 630, alt: `Interface Lab. ${title}` };

/** Path in public/ of a square logo, at least 112 x 112. Null until it exists. */
export const logoPath: string | null = "/brand/logo-512.png";

/* ---------- Routes ---------- */

export type SitePage = {
  path: string;
  /** Date of the last real content change, YYYY-MM-DD. Never the build date. */
  updated?: string;
  /** Set when the page exists in this language only. */
  only?: Language;
};

/** Every page, with its English path. Routes and sitemap are generated from this list. */
export const sitePages: readonly SitePage[] = [
  { path: "/", updated: "2026-12-28" },
  { path: "/pricing", updated: "2026-12-28" },
  { path: "/procurement", updated: "2026-12-28" },
  { path: "/services", updated: "2026-12-28" },
  { path: "/work", updated: "2026-12-26" },
  { path: "/about", updated: "2026-12-28" },
  { path: "/contact" },
  { path: "/guides", updated: "2026-12-28" },
  { path: "/guides/horizon-europe-project-website", updated: "2026-12-28" },
  { path: "/guides/research-project-website-cost", updated: "2026-12-28" },
  { path: "/guides/website-specification", updated: "2026-12-26" },
  { path: "/guides/website-accessibility-rules", updated: "2026-12-26" },
  { path: "/guides/bmftr-logo-projektwebsite", updated: "2026-12-28", only: "de" },
  { path: "/legal-notice", updated: "2026-12-25" },
  { path: "/privacy", updated: "2026-12-26" },
  { path: "/accessibility", updated: "2026-12-26" },
];

/** Every page in every language that is online, with its other languages. */
export function publicPages() {
  return liveLanguages.flatMap((language) =>
    sitePages
      .filter(({ only }) => !only || only === language)
      .map((page) => ({ url: pageUrl(localizePath(page.path, language)), updated: page.updated, languages: alternatesOf(page.path) })),
  );
}

/** Addresses of one page by language, for search engines. Nothing while a page has one language. */
function alternatesOf(path: string): Record<string, string> | undefined {
  const page = sitePages.find((item) => item.path === path);
  if (!page || page.only || liveLanguages.length < 2) return undefined;
  const entries = liveLanguages.map((code) => [code, pageUrl(localizePath(path, code))]);
  return Object.fromEntries([...entries, ["x-default", pageUrl(path)]]);
}

/** Absolute URL of a page, with the trailing slash the static export serves. */
export function pageUrl(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `${SITE_ORIGIN}/${trimmed}/` : `${SITE_ORIGIN}/`;
}

/** Absolute URL of a file in public/. */
export function fileUrl(path: string): string {
  return `${SITE_ORIGIN}/${path.replace(/^\/+/, "")}`;
}

/* ---------- Metadata ---------- */

const reviewRobots: Metadata["robots"] = { index: false, follow: false };

/** Defaults for app/layout.tsx. Pages override them with pageMetadata(). */
export const layoutMetadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: site.name,
  applicationName: site.name,
  ...(isProductionBuild ? {} : { robots: reviewRobots }),
};

export type PageMetadataInput = {
  /** Without the brand: it is appended everywhere except on the home page. */
  title: string;
  description: string;
  /** Route path, for example "/pricing". */
  path: string;
  /** Keep this page out of search results in production too. */
  noindex?: boolean;
  image?: SocialImage;
  /** Set on guides only. Dates are YYYY-MM-DD. */
  article?: { published: string; modified?: string };
  language?: Language;
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  image,
  article,
  language = "en",
}: PageMetadataInput): Metadata {
  const url = pageUrl(path);
  const indexable = isProductionBuild && !noindex;
  const socialImage = image ?? defaultSocialImage;
  const images = socialImage
    ? [
        {
          url: fileUrl(socialImage.path),
          width: socialImage.width,
          height: socialImage.height,
          alt: socialImage.alt,
        },
      ]
    : undefined;

  const openGraph = {
    title,
    description,
    url,
    siteName: site.name,
    locale: infoOf(language).og,
    ...(images ? { images } : {}),
  };

  return {
    title: { absolute: splitPath(path).path === "/" ? title : `${title} | ${site.name}` },
    description,
    // A noindex page must not also claim a canonical: the signals conflict.
    ...(indexable
      ? { alternates: { canonical: url, languages: alternatesOf(splitPath(path).path) } }
      : { robots: isProductionBuild ? { index: false, follow: true } : reviewRobots }),
    openGraph: article
      ? {
          ...openGraph,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.modified ?? article.published,
        }
      : { ...openGraph, type: "website" },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      ...(images ? { images } : {}),
    },
  };
}

/* ---------- JSON-LD ---------- */

type JsonValue = string | number | boolean | JsonObject | readonly JsonValue[];
type JsonObject = { readonly [key: string]: JsonValue };
export type JsonLd = JsonObject & { "@context": "https://schema.org"; "@type": string };

const organizationId = `${SITE_ORIGIN}/#organization`;
const websiteId = `${SITE_ORIGIN}/#website`;

/**
 * Serialise for a script element, with "<" escaped:
 * <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
 */
export function serializeJsonLd(data: JsonLd | readonly JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Home page only. */
export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    legalName: site.legalName,
    alternateName: "InterfaceLab",
    description: "Interface Lab designs and builds fixed-price websites for publicly funded research projects and research institutes.",
    url: pageUrl("/"),
    email: site.email,
    sameAs: ["https://www.linkedin.com/company/interface-lab-pro/"],
    foundingDate: site.registeredOn,
    address: { "@type": "PostalAddress", ...site.address },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Estonian Business Register code",
      value: site.registerCode,
    },
    ...(logoPath ? { logo: fileUrl(logoPath) } : {}),
  };
}

/** Home page only: Google reads the site name from here. */
export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    alternateName: ["InterfaceLab", new URL(SITE_ORIGIN).hostname],
    url: pageUrl("/"),
    inLanguage: site.language,
    publisher: { "@id": organizationId },
  };
}

export type OfferInput = {
  name: string;
  description?: string;
  /** Net amount in euros, exactly as shown on the page. */
  netPrice: number;
  /** "from": the visible price is a starting price. "fixed": it is the price. */
  priceType: "from" | "fixed";
  /** Leave out for a one-off price. */
  per?: "hour" | "month";
};

// UN/CEFACT unit codes.
const unitCodes = { hour: "HUR", month: "MON" } as const;

function offerNode(offer: OfferInput): JsonObject {
  return {
    "@type": "Offer",
    name: offer.name,
    ...(offer.description ? { description: offer.description } : {}),
    priceSpecification: {
      "@type": offer.per ? "UnitPriceSpecification" : "PriceSpecification",
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
      ...(offer.priceType === "from"
        ? { minPrice: offer.netPrice }
        : { price: offer.netPrice }),
      ...(offer.per ? { unitCode: unitCodes[offer.per] } : {}),
    },
  };
}

export type ServiceInput = {
  name: string;
  description: string;
  path: string;
  offers: readonly OfferInput[];
};

/** /pricing only. Every value must also be visible on that page. */
export function serviceJsonLd({ name, description, path, offers }: ServiceInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Website design and development",
    name,
    description,
    url: pageUrl(path),
    provider: {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: pageUrl("/"),
    },
    offers: offers.map(offerNode),
  };
}

export type ArticleInput = {
  headline: string;
  description: string;
  path: string;
  /** YYYY-MM-DD, and visible on the page. */
  published: string;
  modified?: string;
  /** A real, confirmed person named on the page. Otherwise the organisation. */
  authorName?: string;
  language?: Language;
};

/** Guides only. */
export function articleJsonLd({
  headline,
  description,
  path,
  published,
  modified,
  authorName,
  language = "en",
}: ArticleInput): JsonLd {
  const organization: JsonObject = {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: pageUrl("/"),
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: pageUrl(path),
    datePublished: published,
    dateModified: modified ?? published,
    inLanguage: language,
    author: authorName ? { "@type": "Person", name: authorName } : organization,
    publisher: organization,
  };
}

export type Crumb = { name: string; path: string };

/** Guides only, matching the visible breadcrumb: Home, Guides, this guide. */
export function breadcrumbJsonLd(crumbs: readonly Crumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: pageUrl(crumb.path),
    })),
  };
}
