import { MetadataRoute } from "next";

// SEO-tool and scraper bots that crawl every page again and again. They bring no
// readers, and on Vercel each page they fetch after a new deploy uses origin transfer.
// Google Search, the AdSense crawler and Bing are not on this list (GoogleOther is
// Google's research crawler, not Search or AdSense).
const heavyBots = [
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "DataForSeoBot",
  "BLEXBot",
  "PetalBot",
  "Bytespider",
  "barkrowler",
  "CCBot",
  // AI crawlers that collect pages for training or data sets and send no readers.
  // ChatGPT search (OAI-SearchBot), Perplexity, Meta and Amazon stay allowed.
  "GPTBot",
  "GoogleOther",
  "ShapBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: heavyBots,
        disallow: "/",
      },
    ],
    sitemap: "https://quantumatlas.in/sitemap.xml",
  };
}
