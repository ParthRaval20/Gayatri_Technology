import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";
import { articles } from "@/lib/knowledge";

const SITE_RELEASE_DATE = new Date("2026-12-14T00:00:00.000Z");
const LEGAL_UPDATED_DATE = new Date("2026-09-22T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${baseUrl}/tools/steel-weight-calculator`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${baseUrl}/tools/erp-roi-calculator`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/knowledge`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/demos`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/demos/preschool`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.72,
    },
    {
      url: `${baseUrl}/demos/salon`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.72,
    },
    {
      url: `${baseUrl}/demos/restaurant`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.72,
    },
    {
      url: `${baseUrl}/demos/b2b`,
      lastModified: SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.72,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: LEGAL_UPDATED_DATE,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: LEGAL_UPDATED_DATE,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const knowledgeRoutes: MetadataRoute.Sitemap = articles.map((article) => {
    const parsed = new Date(article.updatedDate || article.publishedDate);
    return {
      url: `${baseUrl}/knowledge/${article.slug}`,
      lastModified: !isNaN(parsed.getTime()) ? parsed : SITE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.82,
    };
  });

  return [...staticRoutes, ...knowledgeRoutes];
}
