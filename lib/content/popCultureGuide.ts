import type { GuideSection } from "@/lib/content/gatesGuide";

// Guide text for /pop-culture. Every factual claim here rests on a source
// listed in lib/content/popCulture.ts (the shared S object), each opened and
// checked in December 2026.

export const popGuide: GuideSection[] = [
  {
    id: "how-to-read",
    heading: "How to read these fact-checks",
    paragraphs: [
      "Each entry on this page follows the same order. First comes the premise, taken from a published plot summary that is listed in the entry’s sources. Then come three lists: what the story says about quantum physics, what is real, and what is invented. The verdict at the top of each entry is this page’s own summary of that comparison, and the takeaway at the end says in a sentence or two what a viewer can carry away.",
      "Plot details come from the sources named under each entry, usually a Wikipedia summary, and expert comments come from the articles where those experts are quoted. Where an article’s author makes a point, the entry names the author rather than presenting the point as settled fact. Where we could not find a source for a plot detail or a line of dialogue, we left it out.",
      "None of this is a judgement on whether a film is good. A story can bend physics and still be well made, and some of the entries here say so. The aim is narrower: to help a viewer tell the real ideas from the invented machinery, and to point to the parts of this site where the real ideas are explained properly.",
    ],
  },
  {
    id: "where-the-word-comes-from",
    heading: "Where the word quantum comes from",
    paragraphs: [
      "Quantum comes from Latin, where it means as much as, or asks how much. The Online Etymology Dictionary traces its physics sense to Max Planck in 1900, who used it for the minimum amount of a quantity that can exist. Planck received the 1918 Nobel Prize in Physics for his discovery of energy quanta.",
      "That origin helps explain how the word is used in fiction. In physics it names a definite, measurable amount. In stories it often names the opposite: something mysterious and beyond measurement. When a film uses the word without saying what a device does, that is usually the sign that the word is decorative.",
    ],
  },
  {
    id: "superposition-and-decoherence",
    heading: "Superposition, and why big objects do not stay in two states",
    paragraphs: [
      "Superposition is the idea most films reach for. CSIRO physicist James Quach describes a qubit as something that can be on or off but can also be in a superposition of those two states, and notes that physicists tend not to use parallel universes to explain it.",
      "Stories often scale superposition up to people, rooms or whole realities. Real physics explains why that does not happen in everyday life. Wojciech Zurek’s review of decoherence explains that it is caused by interaction with the environment, which destroys interference between certain states and eliminates Schrödinger-cat superpositions in particular. Keeping even a handful of qubits in superposition takes careful isolation, which is why quantum computers are built the way they are.",
    ],
  },
  {
    id: "entanglement-and-messages",
    heading: "Entanglement, and why it is not a phone line",
    paragraphs: [
      "Entanglement links the measurement results of two or more particles, even when they are far apart. That much is real, and fiction is right to find it strange.",
      "The common mistake is to treat entanglement as a way to send messages instantly. The no-communication theorem says it cannot be used to transmit classical information. Quantum teleportation, as Charles Bennett and colleagues described it in 1993, makes the point clearly: it needs a shared entangled pair and an ordinary classical message, and the original state is destroyed in the process. Nothing travels faster than the classical message, and nothing is copied.",
      "This is why the no-cloning theorem matters to several entries here. A machine that duplicates a person, or a device that sends a perfect copy across space while leaving the original intact, runs against it.",
    ],
  },
  {
    id: "many-worlds",
    heading: "Many-worlds, and the rule stories leave out",
    paragraphs: [
      "The many-worlds interpretation, which traces back to Hugh Everett in 1957, is a real and serious way of reading quantum mechanics. The Stanford Encyclopedia of Philosophy entry by Lev Vaidman calls it a deterministic theory.",
      "Fiction keeps the branching worlds but drops a key feature. Wikipedia’s summary of the interpretation describes the worlds as non-communicating: no information passes between them. A story in which a character travels to another branch, or borrows memories from one, has added something the interpretation does not contain.",
    ],
  },
  {
    id: "real-machines",
    heading: "What real quantum computers are like",
    paragraphs: [
      "John Preskill named the present stage of the field the NISQ era, for noisy intermediate-scale quantum technology. Today’s machines have limited numbers of qubits, make errors, and are suited to narrow tasks while error correction is developed.",
      "That gap matters most for code-breaking plots. Peter Shor’s 1995 algorithm shows that a large enough quantum computer could factor the numbers behind RSA encryption. Craig Gidney’s 2025 estimate puts RSA-2048 within reach of a machine with fewer than a million noisy qubits, far beyond what exists today. A film in which a quantum laptop breaks every lock in seconds is describing a machine nobody has built.",
    ],
  },
  {
    id: "checking-a-film",
    heading: "How to check a film yourself",
    paragraphs: [
      "Three questions do most of the work. First, does the story say what its quantum device actually does, or only that it is quantum? Second, does anything travel, copy or communicate faster than light? If so, the no-communication and no-cloning theorems are being set aside. Third, does a large object, person or world sit in two states at once for any length of time? If so, the story has ignored decoherence.",
      "A story can fail all three and still use real ideas well, as several entries on this page show. The point of the questions is to find where the real science ends and the invention begins, so that the real part can be enjoyed and learned from.",
    ],
  },
];
