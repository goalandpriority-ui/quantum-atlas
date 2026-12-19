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
  {
    slug: "william-wootters",
    name: "William Wootters",
    born: "1951",
    nationality: "American",
    field: "Physics",
    affiliations: ["Williams College"],
    era: "foundations",
    shortBio: "Williams College physicist who co-proved the no-cloning theorem and co-discovered quantum teleportation.",
    whyTheyMatter:
      "The no-cloning theorem says an unknown quantum state cannot be copied perfectly. That single fact explains why quantum cryptography can detect eavesdropping and why quantum error correction needs different methods from classical redundancy. Wootters also contributed to teleportation and to the mathematics of entanglement.",
    life: [
      { year: "1951", event: "Born in the United States." },
      { year: "1980", event: "Completes a PhD at the University of Texas at Austin under John Wheeler." },
      { year: "1982", event: "With Wojciech Zurek, publishes “A single quantum cannot be cloned” in Nature." },
      { year: "1993", event: "Co-authors the quantum teleportation paper with Bennett, Brassard, Crépeau, Jozsa and Peres." },
      { year: "1998", event: "Derives a formula for the entanglement of formation of two qubits." },
    ],
    story: [
      {
        heading: "The no-cloning theorem",
        paras: [
          "In 1982, a debate arose over whether quantum mechanics could allow faster-than-light signalling by copying quantum states. Wootters and Zurek, and independently Dennis Dieks, showed that a machine that copies an arbitrary unknown quantum state cannot exist, because copying would not be compatible with the linearity of quantum mechanics. The proof is short, and its consequences are wide.",
          "In cryptography, it means an eavesdropper cannot make a perfect copy of a transmitted photon to measure later, so interception disturbs the system. In error correction, it means you cannot protect a qubit by simply making backups. Quantum codes instead spread information across entangled qubits.",
        ],
      },
      {
        heading: "Teleportation and entanglement",
        paras: [
          "Wootters is one of six authors of the 1993 teleportation paper. In 1998 he found a closed-form expression for the entanglement of formation of a pair of qubits, a measure of how much entanglement is needed to create a given state, which gave researchers a practical way to quantify entanglement in experiments. He has spent much of his career at Williams College, teaching undergraduates while doing research.",
        ],
      },
    ],
    keyContributions: [
      { title: "No-cloning theorem", year: "1982", description: "Proved with Zurek that arbitrary unknown quantum states cannot be copied." },
      { title: "Quantum teleportation", year: "1993", description: "Co-discovered the protocol for transferring a quantum state using entanglement and classical bits." },
      { title: "Entanglement of formation", year: "1998", description: "Found an explicit formula for the entanglement of two qubits." },
    ],
    publications: [
      { title: "A single quantum cannot be cloned (with W. K. Wootters and W. H. Zurek)", year: "1982", venue: "Nature 299" },
      { title: "Entanglement of formation of an arbitrary state of two qubits", year: "1998", venue: "Physical Review Letters 80" },
    ],
    legacy: [
      "No-cloning is a first lesson in quantum information courses. It also underpins proposals for quantum money and secure quantum communication.",
    ],
    misconceptions: [
      { myth: "No-cloning means quantum states can never be copied.", fact: "A known state can be prepared again and again. What is impossible is copying an unknown arbitrary state with one device." },
    ],
    faq: [
      { q: "Who proved the no-cloning theorem?", a: "William Wootters and Wojciech Zurek, and independently Dennis Dieks, in 1982." },
    ],
    related: [
      { label: "No-cloning theorem", href: "/dictionary/no-cloning-theorem" },
      { label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" },
      { label: "Entanglement", href: "/dictionary/entanglement" },
    ],
    relatedPeople: ["charles-bennett", "gilles-brassard", "artur-ekert"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "john-preskill",
    name: "John Preskill",
    born: "1953",
    nationality: "American",
    field: "Theoretical physics",
    affiliations: ["California Institute of Technology (Institute for Quantum Information and Matter)"],
    era: "modern",
    shortBio: "Caltech physicist who named quantum supremacy and the NISQ era and trained many leading researchers through his lecture notes and students.",
    whyTheyMatter:
      "Preskill is the field’s most influential commentator and teacher. His 2012 term quantum supremacy and his 2018 term NISQ gave researchers a shared vocabulary, and his freely available lecture notes taught a generation. He also contributed to error correction, topological computation and the study of black holes and information.",
    life: [
      { year: "1953", event: "Born in the United States." },
      { year: "1975", event: "Earns a bachelor’s degree at Princeton." },
      { year: "1980", event: "Completes a PhD at Harvard under Steven Weinberg." },
      { year: "1983", event: "Joins Caltech, where he later holds the Richard P. Feynman Professorship." },
      { year: "1997", event: "Writes the Caltech lecture notes on quantum computation that spread widely online." },
      { year: "2001", event: "With Daniel Gottesman and Kitaev, proposes the GKP code." },
      { year: "2006", event: "With Kitaev, introduces topological entanglement entropy." },
      { year: "2012", event: "Introduces the term quantum supremacy." },
      { year: "2018", event: "Publishes “Quantum computing in the NISQ era and beyond”." },
    ],
    story: [
      {
        heading: "A particle theorist turns to information",
        paras: [
          "Preskill began in particle physics and cosmology, and one of his well-known early results concerned magnetic monopoles in the early universe. In the 1990s he turned to quantum information after hearing about Shor’s algorithm. At Caltech he built a research group and then the Institute for Quantum Information and Matter, and he taught a course whose notes became a standard reference.",
        ],
      },
      {
        heading: "Two terms that stuck",
        paras: [
          "In a 2012 paper he used the phrase quantum supremacy for the point at which a quantum device performs a task no classical computer can. The term was later criticised and many authors now prefer quantum advantage, but it shaped discussions around Google’s 2019 experiment. In 2018 he coined NISQ, for noisy intermediate-scale quantum devices with tens to hundreds of qubits and no error correction. His message was balanced: such devices might do interesting science, but it was unclear whether they would solve useful problems before error correction arrived.",
        ],
      },
      {
        heading: "Research",
        paras: [
          "His research includes work on fault tolerance and codes, and on connections between quantum information and gravity. He and Stephen Hawking made a famous bet about whether information is lost in black holes. Hawking conceded in 2004. Later work with Patrick Hayden showed that black holes can act as very fast scramblers of information.",
        ],
      },
    ],
    keyContributions: [
      { title: "Quantum supremacy", year: "2012", description: "Coined the term for a quantum device outperforming classical computers at some task." },
      { title: "NISQ", year: "2018", description: "Defined the era of noisy intermediate-scale quantum devices and discussed its prospects." },
      { title: "Lecture notes on quantum computation", year: "1997 onward", description: "Free graduate course notes that trained many researchers." },
      { title: "GKP code", year: "2001", description: "With Gottesman and Kitaev, an encoding of a qubit in an oscillator that is now being tried in photonic and superconducting systems." },
      { title: "Topological entanglement entropy", year: "2006", description: "With Kitaev, a way to detect topological order." },
    ],
    publications: [
      { title: "Quantum computing in the NISQ era and beyond", year: "2018", venue: "Quantum 2, 79", url: "https://arxiv.org/abs/1801.00862" },
      { title: "Quantum computing and the entanglement frontier", year: "2012", venue: "arXiv", url: "https://arxiv.org/abs/1203.5813" },
      { title: "Encoding a qubit in an oscillator (with D. Gottesman and A. Kitaev)", year: "2001", venue: "Physical Review A 64", url: "https://arxiv.org/abs/quant-ph/0008040" },
    ],
    legacy: [
      "Many readers meet quantum computing through his writing. His measured tone is also a model for how to discuss claims: what has been shown, what has not, and what would count as evidence.",
    ],
    faq: [
      { q: "What does NISQ stand for?", a: "Noisy intermediate-scale quantum, describing devices with tens to a few thousand imperfect qubits and no full error correction." },
      { q: "Why do some people dislike the term quantum supremacy?", a: "Critics find the word supremacy loaded and prefer quantum advantage. The technical meaning is the same: beating classical computers at a defined task." },
    ],
    related: [
      { label: "NISQ", href: "/dictionary/nisq" },
      { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
      { label: "Quantum advantage", href: "/dictionary/quantum-advantage" },
      { label: "Fault tolerance", href: "/dictionary/fault-tolerance" },
    ],
    relatedPeople: ["alexei-kitaev", "daniel-gottesman", "scott-aaronson"],
    reviewed: PEOPLE_REVIEWED,
  },
];

export const people: Person[] = [...corePeople, ...morePeople, ...profilePeople];

export function getPersonBySlug(slug: string) {
  return people.find((p) => p.slug === slug);
}
