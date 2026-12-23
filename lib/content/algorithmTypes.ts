export type AlgorithmFaq = { q: string; a: string };

export type Algorithm = {
  slug: string;
  name: string;
  year: string;
  inventor: string;
  category: "factoring" | "search" | "simulation" | "optimization" | "machine-learning" | "cryptography" | "foundational";
  speedupType: "exponential" | "quadratic" | "polynomial" | "heuristic" | "none-proven";
  difficulty: 1 | 2 | 3 | 4 | 5;
  summary: string;
  problem: string;
  howItWorks: string;
  realWorldImpact: string;
  relatedLearnSlug?: string;
  // Optional long-form fields. Pages render each section only when present.
  lastUpdated?: string;
  overview?: string[];
  history?: string[];
  intuition?: string[];
  steps?: string[];
  workedExample?: string[];
  complexity?: { label: string; value: string }[];
  hardwareNeeds?: string[];
  applications?: string[];
  limitations?: string[];
  misconceptions?: string[];
  howItCompares?: string[];
  whyItMatters?: string[];
  faq?: AlgorithmFaq[];
  related?: string[];
  // Lessons and dictionary entries that cover parts of this algorithm in more depth.
  lessonLinks?: { slug: string; title: string }[];
  termLinks?: { slug: string; title: string }[];
};
