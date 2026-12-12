import { MetadataRoute } from "next";

// SEO-tool and scraper bots that crawl every page again and again. They bring no
// readers, and on Vercel each page they fetch after a new deploy uses origin transfer.
// Google (including the AdSense crawler) and Bing are not on this list.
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
