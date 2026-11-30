import type { Metadata } from "next";
import { siteConfig, siteUrl } from "@/lib/site";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  /** Absolute path or full URL of a social share image. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string[];
  noIndex?: boolean;
  /** Bypass the layout title template (used by the home page). */
  absoluteTitle?: boolean;
}

/**
 * Produce a complete Metadata object (title, canonical, OpenGraph, Twitter)
 * for a page. Keeping this in one function guarantees every page shares the
 * same social-card conventions and canonical URL rules.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/og-image.png",
  imageAlt = `${siteConfig.name} — air-cond servicing across the Klang Valley`,
  imageWidth = 1200,
  imageHeight = 630,
  keywords,
  noIndex,
  absoluteTitle,
}: PageMetaOptions): Metadata {
  const canonical = path === "/" ? siteUrl : `${siteUrl}${path}`;
  const ogImage = image.startsWith("http") ? image : `${siteUrl}${image}`;
  const isHome = path === "/";

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title: isHome ? title : `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: ogImage,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isHome ? title : `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
