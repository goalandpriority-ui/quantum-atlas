import type { Metadata } from "next";

// Pages that stay on the site for visitors but are kept out of Google's index and the
// sitemap: app and game pages that show almost no text to a crawler, pages built from
// third-party feeds (news, live job listings), short job role pages and interview
// subpages that repeat their index. See the AdSense audit of 11 Dec 2026.
// A page leaves this list once it has enough original text of its own.

export const noindexRobots: Metadata["robots"] = {
  index: false,
  follow: true,
  googleBot: { index: false, follow: true },
};

// Exact paths.
const NOINDEX_PATHS = new Set<string>([
  "/badges",
  "/daily-challenge",
  "/search",
  "/quiz",
  "/quantum-escape",
  "/qubit-defender",
  "/roadmap",
  "/tracks",
  "/certification",
  "/certification/certificate",
  "/certification/exam",
  "/race",
  "/learn/quiz-hub",
  "/learn/entanglement-visual",
  "/learn/superposition-visual",
  "/learn/interference-visual",
  "/news",
]);

// Every page under these paths (the path itself is not included).
const NOINDEX_PREFIXES = [
  "/news/topic/",
  "/news/country/",
  "/jobs/roles/",
  "/interview-questions/",
];

// Job country pages live directly under /jobs; /jobs itself stays indexed.
const JOB_COUNTRY = /^\/jobs\/(?!roles\/)[^/]+$/;

export function isNoindexPath(path: string): boolean {
  const p = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return NOINDEX_PATHS.has(p) || NOINDEX_PREFIXES.some((x) => p.startsWith(x)) || JOB_COUNTRY.test(p);
}
