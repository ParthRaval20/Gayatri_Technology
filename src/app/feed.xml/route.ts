import { articles } from "@/lib/knowledge";
import { siteConfig } from "@/lib/seo";

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822Date(dateStr: string): string {
  const parsed = new Date(dateStr);
  return !isNaN(parsed.getTime())
    ? parsed.toUTCString()
    : new Date("2026-12-10T00:00:00.000Z").toUTCString();
}

export async function GET() {
  const baseUrl = siteConfig.url;
  const feedUrl = `${baseUrl}/feed.xml`;

  const itemsXml = articles
    .map((article) => {
      const link = `${baseUrl}/knowledge/${article.slug}`;
      const pubDate = toRfc822Date(article.updatedDate || article.publishedDate);
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(siteConfig.contact.email)} (${escapeXml(article.author.name)})</author>
      <category>${escapeXml(article.category)}</category>
      <description>${escapeXml(article.seoDescription)}</description>
    </item>`;
    })
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Practical Engineering &amp; ERP Guides</title>
    <link>${escapeXml(`${baseUrl}/knowledge`)}</link>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-IN</language>
    <lastBuildDate>${new Date("2026-12-14T00:00:00.000Z").toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
