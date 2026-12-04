import type { Metadata } from "next";
import type { SchoolContent } from "@/lib/content/types";

/** Metadata SEO per jenjang (dipakai di app/page.tsx & app/sd/page.tsx). */
export function buildMetadata(
  content: SchoolContent,
  extra: {
    title: string;
    description: string;
    canonical?: string;
    keywords?: string[];
  }
): Metadata {
  return {
    // `absolute` agar template brand dari app/layout.tsx tidak ditambahkan.
    title: { absolute: extra.title },
    description: extra.description,
    keywords: extra.keywords,
    alternates: extra.canonical ? { canonical: extra.canonical } : undefined,
    openGraph: {
      title: extra.title,
      description: extra.description,
      type: "website",
      locale: "id_ID",
      siteName: content.shortLabel,
      url: extra.canonical
    },
    twitter: {
      card: "summary_large_image",
      title: extra.title,
      description: extra.description
    }
  };
}
