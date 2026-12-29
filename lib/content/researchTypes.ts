export type ResearchFaq = { q: string; a: string };

export type ResearchPaper = {
  slug: string;
  title: string;
  authors: string;
  institution: string;
  date: string;
  category: "hardware" | "algorithms" | "error-correction" | "applications" | "theory";
  difficulty: 1 | 2 | 3 | 4 | 5;
  plainSummary: string;
  keyFindings: string[];
  realWorldImpact: string;
  technicalAbstract: string;
  // Citation information
  venue?: string;
  arxiv?: string;
  reference?: string;
  lastUpdated?: string;
  // Long-form explanation sections. Pages render each section only when present.
  background?: string[];
  whatTheyDid?: string[];
  results?: string[];
  limitations?: string[];
  legacy?: string[];
  keyNumbers?: { label: string; value: string }[];
  howToRead?: string[];
  faq?: ResearchFaq[];
  relatedAlgorithms?: string[];
  relatedHardware?: string[];
  relatedTerms?: string[];
  relatedIndustries?: string[];
};

export type ResearchLink = { slug: string; title: string };

// Long-form part of a summary added from December 2026. Kept out of the card data so that
// client pages (the research index and site search) do not ship it.
export type ResearchLong = {
  background: string[];
  whatTheyDid: string[];
  results: string[];
  limitations: string[];
  legacy: string[];
  keyNumbers: { label: string; value: string }[];
  howToRead: string[];
  faq: ResearchFaq[];
  relatedAlgorithms?: string[];
  relatedHardware?: string[];
  relatedTerms?: string[];
  relatedIndustries?: string[];
  lessonLinks?: ResearchLink[];
  relatedPapers?: string[];
};
