export type ProgrammeSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type ProgrammeRef = {
  title: string;
  url: string;
  publisher: string;
  note?: string;
};

export type Programme = {
  slug: string;
  name: string;
  shortName: string;
  country: string;
  tagline: string;
  metaDescription: string;
  summary: string;
  snapshot: { label: string; value: string }[];
  sections: ProgrammeSection[];
  timeline: { year: string; event: string }[];
  watch: string[];
  faq: { q: string; a: string }[];
  refs: ProgrammeRef[];
  links: { label: string; href: string }[];
  checkedOn: string;
};
