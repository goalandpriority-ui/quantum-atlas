import { morePeople } from "./peopleMore";
import { profilePeople } from "./peopleProfiles";

export type PersonTable = { caption: string; head: string[]; rows: string[][] };

/** A source the writer actually opened, with a note on what was checked there. */
export type PersonSource = { title: string; url: string; note: string };

export type PersonEra = "foundations" | "algorithms" | "experiments" | "modern";

export type Person = {
  slug: string;
  name: string;
  born?: string;
  died?: string;
  birthplace?: string;
  nationality: string;
  field: string;
  affiliations: string[];
  era: PersonEra;
  shortBio: string;
  whyTheyMatter: string;
  life: { year: string; event: string }[];
  story: {
    heading: string;
    paras: string[];
    /** Optional table of real numbers shown after the paragraphs. */
    table?: PersonTable;
    /** Optional worked example, step by step, shown after the paragraphs. */
    worked?: { title: string; steps: string[] };
  }[];
  keyContributions: { title: string; year: string; description: string }[];
  honors?: { year: string; name: string }[];
  publications?: { title: string; year: string; venue: string; url?: string }[];
  legacy: string[];
  misconceptions?: { myth: string; fact: string }[];
  faq: { q: string; a: string }[];
  famousQuote?: { text: string; source: string };
  related: { label: string; href: string }[];
  relatedPeople: string[];
  reviewed: string;
  /** Pages opened while writing; shown as "Sources we checked". */
  sources?: PersonSource[];
};

export const PEOPLE_REVIEWED = "November 2026";

export const eraInfo: Record<PersonEra, { label: string; blurb: string }> = {
  foundations: {
    label: "Foundations (1960s to 1980s)",
    blurb: "Physicists and information theorists who asked whether nature could compute, and what quantum mechanics really says about reality. Almost none of this work had an obvious application when it was done.",
  },
  algorithms: {
    label: "Algorithms and theory (1990s)",
    blurb: "The decade when quantum computing became a serious field. Algorithms with real advantages, error correction and fault tolerance showed that the idea was worth building.",
  },
  experiments: {
    label: "Experiments and hardware",
    blurb: "The experimentalists who tested entanglement, controlled single quantum systems and built the first working devices.",
  },
  modern: {
    label: "Modern era",
    blurb: "People who named the current era, examined the claims and keep the field honest about what is proven.",
  },
};

const corePeople: Person[] = [
];

export const people: Person[] = [...corePeople, ...morePeople, ...profilePeople];

export function getPersonBySlug(slug: string) {
  return people.find((p) => p.slug === slug);
}
