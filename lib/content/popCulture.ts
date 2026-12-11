export const POP_REVIEWED = "December 2026";

// Every plot statement below comes from a page listed in that entry's sources, and every science statement
// from a paper, encyclopedia entry or article listed there or in POP_GUIDE_REFERENCES. All were opened and read
// when the page was last reviewed (December 2026). Nothing is written from memory.

export type Tone = "grounded" | "mixed" | "magic" | "none";
export const TONE_LABEL: Record<Tone, string> = {
  grounded: "Grounded in real ideas",
  mixed: "Real names, invented machine",
  magic: "Quantum as a magic word",
  none: "Name only, no science",
};

export type Link = { label: string; href: string };
export type Source = { label: string; url: string; note: string };

export type PopEntry = {
  slug: string;
  title: string;
  year: string;
  kind: "Film" | "TV series" | "Video game";
  verdict: string;
  tone: Tone;
  premise: string;
  says: string[];
  real: string[];
  fiction: string[];
  takeaway: string;
  learn: Link[];
  sources: Source[];
  faq: { q: string; a: string }[];
};

const S: Record<string, Source> = {
  noCloning: { label: "Wikipedia, No-cloning theorem", url: "https://en.wikipedia.org/wiki/No-cloning_theorem", note: "States the theorem and the related no-communication theorem: entanglement cannot transmit classical information." },
  mwi: { label: "Wikipedia, Many-worlds interpretation", url: "https://en.wikipedia.org/wiki/Many-worlds_interpretation", note: "Describes the worlds as non-communicating: no information can be passed between them." },
  sepMwi: { label: "Vaidman, Many-Worlds Interpretation of Quantum Mechanics, Stanford Encyclopedia of Philosophy (revised 2026)", url: "https://plato.stanford.edu/entries/qm-manyworlds/", note: "Calls the interpretation a deterministic theory and traces it to Everett (1957)." },
  bennett: { label: "Bennett et al., Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels, Physical Review Letters 70, 1895 (1993)", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895", note: "Teleportation needs a shared entangled pair and a classical message, and the original state is destroyed." },
  zurek: { label: "Zurek, Decoherence, einselection, and the quantum origins of the classical (2001)", url: "https://arxiv.org/abs/quant-ph/0105127", note: "Decoherence is caused by interaction with the environment and suppresses cat-like states." },
  shor: { label: "Shor, Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer (1995)", url: "https://arxiv.org/abs/quant-ph/9508027", note: "The factoring algorithm that threatens RSA." },
  gidney: { label: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits (2025)", url: "https://arxiv.org/abs/2505.15917", note: "Current resource estimate for breaking RSA-2048." },
  preskill: { label: "Preskill, Quantum Computing in the NISQ era and beyond (2018)", url: "https://arxiv.org/abs/1801.00862", note: "Describes today’s noisy intermediate-scale machines." },
  csiro: { label: "Emma Malcolm, Everything Everywhere All at Once: quantum physics explained, CSIRO (13 March 2023)", url: "https://www.csiro.au/en/news/all/articles/2023/march/everything-everywhere-all-at-once-quantum", note: "CSIRO physicist James Quach on superposition and entanglement." },
  etym: { label: "Online Etymology Dictionary, quantum", url: "https://www.etymonline.com/word/quantum", note: "Latin origin of the word and Planck’s 1900 physics sense." },
  planck: { label: "The Nobel Prize in Physics 1918, summary", url: "https://www.nobelprize.org/prizes/physics/1918/summary/", note: "Planck’s prize for his discovery of energy quanta." },
  deutsch: { label: "Deutsch, Quantum mechanics near closed timelike lines, Physical Review D 44, 3197 (1991)", url: "https://journals.aps.org/prd/abstract/10.1103/PhysRevD.44.3197", note: "A theoretical model of quantum systems near closed timelike curves." },
  builtin: { label: "Tammy Xu, Quantum Computing Movies: How Realistic Are They?, Built In (31 January 2022)", url: "https://builtin.com/articles/quantum-computer-movie-plots", note: "John Donohue of the University of Waterloo’s Institute for Quantum Computing rates films and games." },
  michalakis: { label: "Spiros Michalakis, Ant-Man and the Quantum Realm, Quantum Frontiers (20 July 2015)", url: "https://quantumfrontiers.com/2015/07/20/ant-man-and-the-quantum-realm/", note: "The film’s science consultant on how the name quantum realm was chosen." },
  iqim: { label: "Caltech IQIM, Iron Man talks quantum (4 November 2019)", url: "https://iqim.caltech.edu/?p=19814", note: "Notes Michalakis’s advisory role on Ant-Man (2015) and Ant-Man and the Wasp (2018)." },
};

export const entries: PopEntry[] = [
  {
    slug: "ant-man-2015",
    title: "Ant-Man",
    year: "2015",
    kind: "Film",
    verdict: "Fiction with a real consultant",
    tone: "mixed",
    premise: "Scott Lang tries on a suit that shrinks him to the size of an insect. At the film’s climax he shrinks so far that he disappears into what the film calls the Quantum Realm, but he manages to reverse the effect and return to the ordinary world.",
    says: [
      "The shrinking works through subatomic particles that Hank Pym discovered, and going small enough leads to a realm where the usual rules no longer seem to apply.",
      "The shrunken hero must find a way back to normal size before he is lost.",
    ],
    real: [
      "Caltech physicist Spiros Michalakis was a science consultant on the film. He has written that the Science and Entertainment Exchange contacted him, and that when producer Brad Winderbaum asked for a name for going to the microverse, he offered several options, including quantum realm. The reply he quotes was: “Thanks Spiros! Quantum Realm is a pretty great term.”",
      "Michalakis also writes that he told the team “the laws of physics as we know them may break down as we delve deeper and deeper into the quantum realm”, which is where the film’s mood of strangeness comes from.",
      "Quantum mechanics really is the theory of very small things. Its founding idea, that energy comes in discrete amounts called quanta, won Max Planck the 1918 Nobel Prize in Physics.",
    ],
    fiction: [
      "Quantum mechanics is a set of rules, not a place you can travel to. There is no tiny world beneath ours with its own scenery.",
      "No known particle lets a person shrink and stay alive. The film never explains how the suit’s particles would work.",
      "The consultant’s line about physics breaking down was a careful “may”. It is a pitch for a story, not an established result.",
    ],
    takeaway: "A fun and honestly consulted fantasy. The name quantum realm was chosen for the film; the physics behind it is not a place.",
    learn: [{ label: "What is a qubit?", href: "/learn/what-is-a-qubit" }, { label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [
      { label: "Wikipedia, Ant-Man (film)", url: "https://en.wikipedia.org/wiki/Ant-Man_(film)", note: "Plot summary, including the climax in the Quantum Realm, and release date." },
      S.michalakis,
      S.planck,
    ],
    faq: [
      { q: "Is the Quantum Realm real?", a: "No. Quantum mechanics describes how small things behave, but it is not a location. The film’s science consultant suggested the name, and the studio adopted it." },
      { q: "Did a real physicist work on Ant-Man?", a: "Yes. Spiros Michalakis of Caltech was a science consultant and has written about suggesting the name quantum realm." },
    ],
  },
  {
    slug: "ant-man-and-the-wasp-2018",
    title: "Ant-Man and the Wasp",
    year: "2018",
    kind: "Film",
    verdict: "Entanglement as telepathy",
    tone: "magic",
    premise: "Hank Pym and Hope van Dyne open a tunnel to the Quantum Realm to rescue Janet van Dyne, who has been trapped there since she shrank to subatomic size in 1987.",
    says: [
      "The Quantum Realm can be entered and left with the right technology, and a person can survive in it for decades.",
      "Scott Lang is said to have become quantumly entangled with Janet during his earlier trip there, and that is offered as the reason he receives an apparent message from her.",
    ],
    real: [
      "Quantum entanglement is real. CSIRO physicist James Quach describes it as two or more particles becoming linked so that their physical properties are interdependent, even when they are physically separated.",
      "Caltech notes that Spiros Michalakis advised on this film as well as on the first Ant-Man.",
    ],
    fiction: [
      "Entanglement does not carry messages. The no-communication theorem says entanglement cannot be used to transmit classical information.",
      "Entanglement is a property of carefully prepared quantum systems, such as two photons or two qubits. It is not something two people acquire by visiting the same strange place.",
    ],
    takeaway: "The best-known misuse in this film is entanglement as a communication channel. The real rule is the opposite: entanglement cannot send information by itself.",
    learn: [{ label: "Entanglement explained", href: "/learn/entanglement" }, { label: "Dictionary: entanglement", href: "/dictionary/entanglement" }, { label: "Entanglement Visualizer", href: "/entanglement-visualizer" }],
    sources: [
      { label: "Wikipedia, Ant-Man and the Wasp", url: "https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp", note: "Plot summary, including the tunnel to the Quantum Realm and Scott’s entanglement with Janet." },
      S.iqim,
      S.csiro,
      S.noCloning,
    ],
    faq: [
      { q: "Can entanglement let two people share thoughts?", a: "No. Entanglement cannot transmit information on its own. Any use of it for communication also needs an ordinary channel." },
      { q: "Does the film explain entanglement correctly?", a: "It uses the word as a label for a mysterious link. The real phenomenon links particles’ properties and cannot carry a message." },
    ],
  },
  {
    slug: "avengers-endgame",
    title: "Avengers: Endgame",
    year: "2019",
    kind: "Film",
    verdict: "Real ideas, invented machine",
    tone: "mixed",
    premise: "Theorising that the Quantum Realm allows time travel, the surviving Avengers set out to retrieve the Infinity Stones from earlier points in their own history.",
    says: [
      "Bruce Banner theorises that altering the past will not affect the present, because any change creates an alternate reality. His line, as quoted on Wikiquote, is “Changing the past doesn’t change the future!”",
      "The Ancient One warns: “Remove one stone and that flow splits.” The heroes plan to return each stone to its own timeline at the moment it was taken.",
    ],
    real: [
      "The branching idea echoes the many-worlds interpretation of quantum mechanics, which traces back to Hugh Everett in 1957 and treats every outcome as happening in its own branch.",
      "Physicists have studied how quantum systems would behave near closed timelike curves. In 1991 David Deutsch argued that quantum mechanics removes some of the paradoxes that such curves create in classical physics. That is a theoretical model, not a machine.",
    ],
    fiction: [
      "In many-worlds the branches do not communicate: no information can be passed between them. Travelling into another branch and back is exactly what the theory rules out.",
      "Nobody knows how to build a time machine, and the Quantum Realm is again presented as a place, which quantum mechanics is not.",
    ],
    takeaway: "The film borrows a real interpretation for its time-travel rules, then removes the one rule that matters: branches cannot be visited.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [
      { label: "Wikipedia, Avengers: Endgame", url: "https://en.wikipedia.org/wiki/Avengers:_Endgame", note: "Plot summary, including Banner’s theory of alternate realities." },
      { label: "Wikiquote, Avengers: Endgame", url: "https://en.wikiquote.org/wiki/Avengers:_Endgame", note: "Quoted dialogue on the film’s time-travel rules." },
      S.sepMwi,
      S.mwi,
      S.deutsch,
    ],
    faq: [
      { q: "Is time travel possible in quantum mechanics?", a: "No known experiment or technology allows it. Some theoretical models, such as Deutsch’s, study how quantum systems would behave if closed timelike curves existed." },
      { q: "Is the branching timeline from many-worlds?", a: "It resembles it. Many-worlds is an interpretation of quantum mechanics, and in it no information passes between branches, so it offers no travel between them." },
    ],
  },
  {
    slug: "ant-man-and-the-wasp-quantumania-2023",
    title: "Ant-Man and the Wasp: Quantumania",
    year: "2023",
    kind: "Film",
    verdict: "Quantum as a magic word",
    tone: "magic",
    premise: "A portal pulls Scott, Cassie, Hope, Janet and Hank into the Quantum Realm. They meet natives rebelling against their ruler, explore a sprawling city, and face Kang, a time-travelling adversary who was exiled there by his own variants.",
    says: [
      "The Quantum Realm contains cities, peoples and a war, and travelling through it works like exploring a distant planet.",
    ],
    real: [
      "Quantum mechanics is the physics of very small things, built on Planck’s discovery that energy comes in discrete quanta.",
    ],
    fiction: [
      "Quantum mechanics is a theory, not a location. There is no hidden universe of civilisations at the atomic scale.",
      "Nothing in physics describes travel between scales as a journey to an inhabited world.",
    ],
    takeaway: "The clearest case on this page of quantum used as a science-fiction prefix. It is entertainment, not a model of atomic physics.",
    learn: [{ label: "What is a qubit?", href: "/learn/what-is-a-qubit" }, { label: "Quantum computing myths", href: "/myths" }],
    sources: [
      { label: "Wikipedia, Ant-Man and the Wasp: Quantumania", url: "https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp:_Quantumania", note: "Plot summary and cast description of Kang." },
      S.planck,
    ],
    faq: [
      { q: "Is there a world at the quantum scale?", a: "No. At the atomic scale there are atoms and subatomic particles governed by quantum mechanics, not an inhabited world." },
      { q: "Why do films use the word quantum?", a: "It sounds scientific and mysterious, and few viewers can check it, so it works as a label for anything strange." },
    ],
  },
  {
    slug: "spider-man-no-way-home-2021",
    title: "Spider-Man: No Way Home",
    year: "2021",
    kind: "Film",
    verdict: "No quantum claim at all",
    tone: "none",
    premise: "Doctor Strange begins a spell to make everyone forget that Peter Parker is Spider-Man. Peter keeps asking for changes so his loved ones can keep their memories, the spell is corrupted, and it summons people from other universes who know his identity.",
    says: [
      "The cause is a magic spell. Doctor Strange’s line, as quoted on Wikiquote, is: “We tampered with the stability of spacetime. The multiverse is a concept about which we know frighteningly little.”",
    ],
    real: [
      "There is a real scientific idea of many worlds, the many-worlds interpretation of quantum mechanics. It is not how the film’s magic works.",
    ],
    fiction: [
      "Magic is the explanation in the film. According to the dialogue quoted on Wikiquote, the word quantum does not appear.",
    ],
    takeaway: "A correction from an earlier version of this page, which wrongly implied the film blames quantum instability. It does not. It is a magic story, and it belongs in the multiverse category, not the quantum one.",
    learn: [{ label: "Quantum computing myths", href: "/myths" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [
      { label: "Wikipedia, Spider-Man: No Way Home", url: "https://en.wikipedia.org/wiki/Spider-Man:_No_Way_Home", note: "Plot summary of the corrupted spell." },
      { label: "Wikiquote, Spider-Man: No Way Home", url: "https://en.wikiquote.org/wiki/Spider-Man:_No_Way_Home", note: "Quoted dialogue; the word quantum does not appear." },
      S.mwi,
    ],
    faq: [
      { q: "Is the multiverse in Spider-Man quantum mechanics?", a: "The film presents it through magic, not quantum mechanics. Many-worlds in physics is a separate idea." },
      { q: "Why is it on this list?", a: "Because it is often grouped with Marvel’s quantum stories, and it is useful to say where the grouping does not hold." },
    ],
  },
  {
    slug: "sneakers-1992",
    title: "Sneakers",
    year: "1992",
    kind: "Film",
    verdict: "Accidentally ahead of its time",
    tone: "grounded",
    premise: "A team of security specialists is hired to recover a black box, codenamed Setec Astronomy, from mathematician Gunter Janek. They discover that it is a codebreaker able to penetrate even the most secure networks.",
    says: [
      "A mathematician’s device can break the codes protecting the most secure networks, and whoever holds it holds enormous power.",
    ],
    real: [
      "Three years after the film, in 1995, Peter Shor posted his algorithm for factoring integers and finding discrete logarithms on a quantum computer in polynomial time. Those problems are the basis of widely used public-key cryptography such as RSA.",
      "The film’s mathematical consultant was Leonard Adleman, according to Wikipedia’s production notes.",
      "The worry that one advance could break widely used encryption is why NIST has published post-quantum standards.",
    ],
    fiction: [
      "The film’s box is not a quantum computer, and its mechanism is never presented as quantum.",
      "The real danger is not a pocket device. Craig Gidney’s 2025 estimate for breaking RSA-2048 still needs close to a million noisy qubits, far beyond anything built.",
    ],
    takeaway: "Not about quantum computing, but the right anxiety. It is a neat case where fiction anticipated a real cryptographic question.",
    learn: [{ label: "Shor’s Algorithm Lab", href: "/shors-algorithm-lab" }, { label: "Algorithm: Shor’s algorithm", href: "/algorithms/shors-algorithm" }, { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" }],
    sources: [
      { label: "Wikipedia, Sneakers (1992 film)", url: "https://en.wikipedia.org/wiki/Sneakers_(1992_film)", note: "Plot summary, the Setec Astronomy box and the mathematical consultant." },
      S.shor,
      S.gidney,
      { label: "NIST FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (13 August 2024)", url: "https://csrc.nist.gov/pubs/fips/203/final", note: "The first post-quantum key-establishment standard." },
    ],
    faq: [
      { q: "Could a quantum computer break all encryption?", a: "Shor’s algorithm threatens public-key schemes built on factoring and discrete logarithms, such as RSA. That is why new post-quantum standards are being adopted." },
      { q: "Does a machine that breaks RSA exist today?", a: "Not as far as is publicly known. Published estimates need far more reliable qubits than current devices have." },
    ],
  },
  {
    slug: "quantum-of-solace-2008",
    title: "Quantum of Solace",
    year: "2008",
    kind: "Film",
    verdict: "Name only, no science",
    tone: "none",
    premise: "James Bond pursues Quantum, a mysterious organisation. One of its members, Yusef Kabira, Vesper Lynd’s former lover, is indirectly responsible for her death.",
    says: ["Quantum is a secret criminal organisation. No scientific idea is involved."],
    real: [
      "The word quantum comes from Latin, meaning “as much as” or “how much”. Max Planck brought it into physics in 1900 for the minimum amount of a quantity that can exist, and Einstein reinforced that use in 1905.",
      "The film takes its title from an Ian Fleming short story. Wikipedia describes the idea behind it: when the quantum of solace between two people drops to zero, consideration of one human for another is gone.",
    ],
    fiction: ["The organisation has nothing to do with quantum physics or computing."],
    takeaway: "A good reminder that the word is older and broader than the science. In Latin, quantum simply means an amount.",
    learn: [{ label: "Dictionary: superposition", href: "/dictionary/superposition" }, { label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" }],
    sources: [
      { label: "Wikipedia, Quantum of Solace", url: "https://en.wikipedia.org/wiki/Quantum_of_Solace", note: "Plot summary, the Fleming short story and the meaning of the title." },
      S.etym,
    ],
    faq: [
      { q: "Is the Quantum organisation related to quantum physics?", a: "No. It is a name chosen for the story." },
      { q: "Where does the word quantum come from?", a: "From Latin, meaning how much. Planck adopted it in 1900 for the smallest amount of a quantity that can exist." },
    ],
  },
  {
    slug: "source-code-2011",
    title: "Source Code",
    year: "2011",
    kind: "Film",
    verdict: "Real names, invented machine",
    tone: "mixed",
    premise: "Army captain Colter Stevens wakes up in the body of schoolteacher Sean Fentress on a commuter train and repeatedly relives the eight minutes before a bombing, trying to find the bomber and stop a second attack in Chicago.",
    says: [
      "A government programme called the Source Code sends a mind into a short, replayable slice of the past, and the film suggests it can create alternate timelines.",
    ],
    real: [
      "Physicist James Kakalios, writing about the film for Discover, notes that some physicists argue time travel is possible only through parallel realities, and that the ending leaves open whether Stevens moves between worlds in the many-worlds sense or runs a simulation.",
      "Many-worlds is a real interpretation of quantum mechanics, traced to Everett in 1957.",
    ],
    fiction: [
      "Kakalios states that “there is no such thing as parabolic calculus”, the film’s technical-sounding explanation.",
      "No known physics lets a mind be replayed into another person’s final minutes, and in many-worlds no information passes between branches.",
    ],
    takeaway: "A thoughtful thriller that uses a real interpretation as a plot device while leaving the ending open about whether it is a branch or a simulation.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [
      { label: "Wikipedia, Source Code", url: "https://en.wikipedia.org/wiki/Source_Code", note: "Plot summary and release date." },
      { label: "Jim Kakalios, guest post on the quantum mechanics of Source Code, Discover", url: "https://www.discovermagazine.com/guest-post-jim-kakalios-on-the-quantum-mechanics-of-source-code-26869", note: "A physicist on parabolic calculus, many-worlds and the ending." },
      S.mwi,
    ],
    faq: [
      { q: "Is parabolic calculus real?", a: "No. Physicist James Kakalios says there is no such thing." },
      { q: "Does quantum mechanics allow changing the past?", a: "Nothing in established physics does. In many-worlds, no information can be passed between branches." },
    ],
  },
  {
    slug: "interstellar-2014",
    title: "Interstellar",
    year: "2014",
    kind: "Film",
    verdict: "Mostly relativity; “quantum data” is a label",
    tone: "mixed",
    premise: "The crew of the Endurance travels through a wormhole near Saturn to find a new home for humanity. Cooper ends up inside a tesseract beyond the event horizon of the black hole Gargantua and taps data in Morse code onto the second hand of his daughter Murph’s watch, which lets her solve the gravity equation.",
    says: [
      "The data gathered at the black hole is called quantum data, and it is what lets Murph solve the problem of gravity on Earth.",
    ],
    real: [
      "Physicist Kip Thorne served as an executive producer and scientific consultant on the film.",
      "Scott Aaronson reports that Thorne’s book on the film’s science explains the quantum data as showing how to manipulate gravitational anomalies in order to decrease Newton’s constant G near Earth, letting people escape with the rocket fuel available.",
    ],
    fiction: [
      "Nothing in the film describes a quantum computer or a quantum algorithm. Quantum data is a label rather than a defined concept.",
      "The idea of changing Newton’s constant is the story’s speculation, not established physics.",
    ],
    takeaway: "The most science-led film on this page, but the science is gravity, not quantum computing. Quantum data should not be read as quantum information in the technical sense.",
    learn: [{ label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [
      { label: "Wikipedia, Interstellar (film)", url: "https://en.wikipedia.org/wiki/Interstellar_(film)", note: "Plot summary and Thorne’s role." },
      { label: "Scott Aaronson, Interstellar’s dangling wormholes, Shtetl-Optimized (2014)", url: "https://scottaaronson.blog/?p=2040", note: "Includes an update quoting Thorne’s book on what the quantum data was for." },
    ],
    faq: [
      { q: "Is Interstellar about quantum computing?", a: "No. Its science is mostly general relativity. The phrase quantum data is used loosely." },
      { q: "Was a real physicist involved?", a: "Yes. Kip Thorne was an executive producer and scientific consultant, and wrote a book about the film’s science." },
    ],
  },
  {
    slug: "devs-2020",
    title: "Devs",
    year: "2020",
    kind: "TV series",
    verdict: "Philosophy first, hardware second",
    tone: "mixed",
    premise: "Lily Chan, a software engineer in the encryption division of the technology company Amaya, investigates the secret Devs team after her boyfriend Sergei joins it and dies. Devs is a quantum computer that can show a person’s actions in the past or the future, though its projections of the future go dark at a certain point.",
    says: [
      "The machine reconstructs the past and projects the future because the universe is treated as deterministic.",
      "Company head Forest favours the deterministic de Broglie–Bohm theory, while the engineer Lyndon builds an algorithm based on the many-worlds interpretation.",
    ],
    real: [
      "The Conversation explains that under both de Broglie–Bohm theory and many-worlds, the laws of nature are fixed and deterministic.",
      "The same article says that whether quantum mechanics implies that everything is predetermined is “a hotly contested matter”, because different interpretations tell us different things.",
    ],
    fiction: [
      "A deterministic reading depends on choosing an interpretation, not on any experiment, so the show’s certainty goes beyond the physics.",
      "Real quantum computers are noisy intermediate-scale machines, as John Preskill called them. They run narrow calculations and are nothing like an oracle that replays history.",
    ],
    takeaway: "An earlier version of this page called the show’s determinism the opposite of quantum mechanics. That was too strong: determinism is a feature of some interpretations. The weaker part of the show is the hardware, not the philosophy.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [
      { label: "Wikipedia, Devs (TV series)", url: "https://en.wikipedia.org/wiki/Devs_(TV_series)", note: "Premise, characters and the interpretations they favour." },
      { label: "The Conversation, Devs: explaining the philosophy at the centre of Alex Garland’s mind-bending TV show", url: "https://theconversation.com/devs-explaining-the-philosophy-at-the-centre-of-alex-garlands-mind-bending-tv-show-137507", note: "On determinism in de Broglie–Bohm theory and many-worlds." },
      S.preskill,
    ],
    faq: [
      { q: "Is quantum mechanics deterministic?", a: "It depends on the interpretation. De Broglie–Bohm and many-worlds are deterministic readings; others are not, and the question is still debated." },
      { q: "Could a quantum computer predict the future?", a: "No. Real quantum computers are small and noisy and solve specific mathematical problems." },
    ],
  },
  {
    slug: "dark-matter-2024",
    title: "Dark Matter",
    year: "2024",
    kind: "TV series",
    verdict: "Real idea, exaggerated mechanism",
    tone: "mixed",
    premise: "Physicist Jason Dessen is abducted by an alternate version of himself and pulled into a different life. A metal box lets travellers move between realities by inducing a state of superposition with an injected chemical. The series is based on Blake Crouch’s novel.",
    says: [
      "A drug stops consciousness from destroying the superposition, and the box blocks whatever would collapse it.",
      "A traveller’s frame of mind decides which world they enter.",
    ],
    real: [
      "Physics World critics Robert P Crease and Jennifer Carter note that the show uses superposition as a device for letting characters take forking paths, which draws on the many-worlds interpretation.",
      "They also point out a basic principle of many-worlds that the show ignores: any contact between the different worlds is impossible.",
    ],
    fiction: [
      "The same critics suggest fiction could portray quantum systems without “introducing fake scientific justifications” like the show’s drug and thought control.",
      "Large objects lose their quantum behaviour through interaction with their surroundings, a process called decoherence. It is caused by the environment, not by thought.",
    ],
    takeaway: "One of the better uses of superposition in fiction, because it builds a story around a real idea. Its mechanism is invented.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Myth: Schrödinger’s cat and everyday objects", href: "/myths/schrodingers-cat-everyday-objects" }],
    sources: [
      { label: "Wikipedia, Dark Matter (2024 TV series)", url: "https://en.wikipedia.org/wiki/Dark_Matter_(2024_TV_series)", note: "Premise, the box and the injected chemical." },
      { label: "Robert P Crease and Jennifer Carter, Constellation and Dark Matter: the TV series that could change your view of quantum mechanics, Physics World (15 July 2024)", url: "https://physicsworld.com/a/constellation-and-dark-matter-the-tv-series-that-could-change-your-view-of-quantum-mechanics/", note: "Critique of how both series use superposition and many-worlds." },
      S.zurek,
    ],
    faq: [
      { q: "Can a person be in superposition?", a: "Decoherence, caused by interaction with the environment, destroys quantum behaviour in large objects very quickly, which is why we never see people in superposition." },
      { q: "Does consciousness collapse the wavefunction?", a: "That is one historical idea, not an established fact. Decoherence explains the loss of quantum behaviour through the environment." },
    ],
  },
  {
    slug: "the-big-bang-theory-2007",
    title: "The Big Bang Theory",
    year: "2007–2019",
    kind: "TV series",
    verdict: "Unusually accurate for a sitcom",
    tone: "grounded",
    premise: "A sitcom that originally centred on five characters living in Pasadena, California, several of them physicists, whose conversations often use real science for comic effect. It ran from September 2007 to May 2019.",
    says: [
      "The characters treat quantum mechanics and Schrödinger’s cat as everyday material for jokes.",
    ],
    real: [
      "UCLA physics and astronomy professor David Saltzberg served as the show’s science consultant. Wikipedia says he checked scripts and provided dialogue, mathematical equations and diagrams used as props, and was mainly needed at tapings when the whiteboard was involved.",
      "Schrödinger introduced his cat in a 1935 paper, The Present Situation in Quantum Mechanics, to illustrate what he saw as the absurdity of the prevailing view of quantum mechanics. He did not think a cat could really be alive and dead at once, so jokes about the cat are really jokes about that point.",
    ],
    fiction: [
      "The show treats physicists’ working lives at sitcom speed and rarely addresses quantum computing at all.",
    ],
    takeaway: "A rare case where the science is mainly right and the humour does the exaggerating.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Myth: Schrödinger’s cat and everyday objects", href: "/myths/schrodingers-cat-everyday-objects" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [
      { label: "Wikipedia, The Big Bang Theory", url: "https://en.wikipedia.org/wiki/The_Big_Bang_Theory", note: "Setting, run dates and David Saltzberg’s role as science consultant." },
      { label: "Wikipedia, Schrödinger’s cat", url: "https://en.wikipedia.org/wiki/Schr%C3%B6dinger%27s_cat", note: "The 1935 paper and Schrödinger’s purpose." },
    ],
    faq: [
      { q: "Is Schrödinger’s cat both dead and alive?", a: "Schrödinger meant the example to show how absurd that would be for a cat. Decoherence explains why large objects do not show such superpositions." },
      { q: "Did physicists check the show’s science?", a: "Yes. UCLA physicist David Saltzberg was the science consultant and supplied equations and diagrams used as props." },
    ],
  },
  {
    slug: "travelers-2016",
    title: "Travelers",
    year: "2016–2018",
    kind: "TV series",
    verdict: "Quantum as a magic word",
    tone: "magic",
    premise: "Operatives from a post-apocalyptic future have their consciousness sent back to the 21st century to prevent society’s collapse. Each is placed into a person who is about to die, called a host, and the transfer needs exact time, elevation, latitude and longitude.",
    says: [
      "The mission is run by the Director, described as an artificial-intelligence quantum computer program that watches the timeline from the future.",
      "In the second season a character builds a quantum frame as a receptacle to receive the Director’s download.",
    ],
    real: [
      "Quantum states cannot be copied exactly. The no-cloning theorem, proved in 1982 by Wootters and Zurek and independently by Dieks, says it is impossible to create an independent and identical copy of an arbitrary unknown quantum state.",
      "Real quantum teleportation, proposed by Bennett and colleagues in 1993, moves a quantum state using a shared entangled pair and a classical message, and destroys the original in the process.",
    ],
    fiction: [
      "No physical theory describes a mind as quantum information that can be sent through time.",
      "Teleportation needs a classical message, so it cannot send anything into the past.",
    ],
    takeaway: "Quantum is used as a respectable-sounding name for mind transfer. It is a strong series about choices, with no real quantum physics behind its technology.",
    learn: [{ label: "Dictionary: no-cloning theorem", href: "/dictionary/no-cloning-theorem" }, { label: "Teleportation Lab", href: "/quantum-teleportation-lab" }],
    sources: [
      { label: "Wikipedia, Travelers (TV series)", url: "https://en.wikipedia.org/wiki/Travelers_(TV_series)", note: "Premise, hosts, the Director and the quantum frame." },
      S.noCloning,
      S.bennett,
    ],
    faq: [
      { q: "Can quantum teleportation move a mind?", a: "No. Quantum teleportation transfers the state of one quantum system to another, needs a classical message and destroys the original state. It does not move matter or minds." },
      { q: "What is the no-cloning theorem?", a: "It says an arbitrary unknown quantum state cannot be copied perfectly." },
    ],
  },
  {
    slug: "star-trek-transporter",
    title: "Star Trek: the transporter and the Heisenberg compensator",
    year: "1966–present",
    kind: "TV series",
    verdict: "A joke that became a classic",
    tone: "mixed",
    premise: "Since the original series in 1966, Star Trek’s transporter has converted a person or object into an energy pattern, sent it to a target, and reconverted it into matter. A well-known obstacle is that the Heisenberg uncertainty principle seems to forbid scanning every particle exactly.",
    says: [
      "A device called the Heisenberg compensator is the in-universe workaround. Memory Alpha describes it as working around the problems caused by the uncertainty principle, so the sensors can handle their limits on measuring a particle’s position and momentum together.",
      "Memory Alpha cites its first mention in the Star Trek: The Next Generation episode Realm of Fear.",
    ],
    real: [
      "The uncertainty principle is real. In 1927 Heisenberg wrote that it seems to be a general law of nature that we cannot determine position and velocity simultaneously with arbitrary accuracy.",
      "Real quantum teleportation, proposed by Bennett and colleagues in 1993, does something related: it transfers an unknown quantum state using entanglement and a classical message.",
    ],
    fiction: [
      "Asked by Time magazine in 1994 how the compensator works, Star Trek technical adviser Michael Okuda answered, according to Memory Alpha: “It works very well, thank you.” The writers never meant it to be explained.",
      "Real teleportation moves a state, not a person or matter, and destroys the original state. It also needs a classical message, so it cannot be faster than ordinary communication.",
    ],
    takeaway: "A deliberate wink to physics fans. The useful lesson is not how the compensator works, but why real teleportation is different.",
    learn: [{ label: "Teleportation Lab", href: "/quantum-teleportation-lab" }, { label: "Dictionary: uncertainty principle", href: "/dictionary/uncertainty-principle" }, { label: "Myth: teleportation moves matter", href: "/myths/quantum-teleportation-moves-matter" }],
    sources: [
      { label: "Wikipedia, Transporter (Star Trek)", url: "https://en.wikipedia.org/wiki/Transporter_(Star_Trek)", note: "How the transporter is described and when it was introduced." },
      { label: "Memory Alpha, Heisenberg compensator", url: "https://memory-alpha.fandom.com/wiki/Heisenberg_compensator", note: "What the device does, its first mention and the Okuda quote." },
      { label: "Stanford Encyclopedia of Philosophy, The Uncertainty Principle", url: "https://plato.stanford.edu/entries/qt-uncertainty/", note: "Quotes Heisenberg’s 1927 statement of the principle." },
      S.bennett,
    ],
    faq: [
      { q: "Does the Heisenberg compensator exist?", a: "No. It is a fictional device, and the show’s technical adviser joked that it works very well." },
      { q: "Is real quantum teleportation like the transporter?", a: "No. It moves a quantum state, not matter, and needs a classical message." },
    ],
  },
  {
    slug: "quantum-leap-1989",
    title: "Quantum Leap",
    year: "1989–1993, 2022–2024",
    kind: "TV series",
    verdict: "Name only, no science",
    tone: "none",
    premise: "Scientist Sam Beckett tests his project’s accelerator on himself when the government threatens its funding, is thrown back in time, and leaps into other people’s lives to “put right what once went wrong”. The original series ran on NBC from 1989 to 1993, and a revival ran from 2022 to 2024.",
    says: [
      "The leaps are caused by an experiment gone wrong and are not explained in detail.",
    ],
    real: [
      "In physics, a quantum jump is Bohr’s idea of a sudden change of an atom between two discrete energy levels. It is among the smallest possible changes, not a big one. In 2019 researchers including Z. K. Minev reported catching and reversing such a jump mid-flight in a superconducting artificial atom.",
      "Creator Donald Bellisario told SYFY WIRE that he took the phrase from Timothy Ferris’s book Coming of Age in the Milky Way, and described the quantum leap as “a physical thing that happens you can’t explain”.",
    ],
    fiction: [
      "Nothing in physics lets a person move into another body or another time by a quantum jump.",
    ],
    takeaway: "A borrowed physics phrase. In physics a quantum leap is a very small jump, while the series, like everyday speech, uses it for something big.",
    learn: [{ label: "Dictionary: superposition", href: "/dictionary/superposition" }, { label: "What is a qubit?", href: "/learn/what-is-a-qubit" }],
    sources: [
      { label: "Wikipedia, Quantum Leap (1989 TV series)", url: "https://en.wikipedia.org/wiki/Quantum_Leap_(1989_TV_series)", note: "Premise and broadcast years." },
      { label: "Wikipedia, Quantum Leap (2022 TV series)", url: "https://en.wikipedia.org/wiki/Quantum_Leap_(2022_TV_series)", note: "Dates of the revival." },
      { label: "SYFY WIRE, Why Quantum Leap? Creator explains where hit sci-fi series got its title (19 May 2022)", url: "https://www.syfy.com/index%2ephp/syfy-wire/quantum-leap-creator-explains-origin-of-the-title", note: "Bellisario on the title." },
      { label: "Minev et al., To catch and reverse a quantum jump mid-flight (2018; Nature 2019)", url: "https://arxiv.org/abs/1803.00545", note: "A quantum jump between discrete energy levels, caught and reversed." },
    ],
    faq: [
      { q: "What is a quantum leap in physics?", a: "A sudden jump of a system between two allowed energy levels. The jump is tiny." },
      { q: "Why does everyday speech use it for big change?", a: "Everyday speech uses it for a big step, which is the reverse of the physics meaning." },
    ],
  },
  {
    slug: "tenet-2020",
    title: "Tenet",
    year: "2020",
    kind: "Film",
    verdict: "Thermodynamics, not quantum computing",
    tone: "mixed",
    premise: "A secret agent learns of objects whose entropy has been inverted so that they move backward through time, and of a device called a turnstile that inverts entropy. Future antagonists want the Algorithm, a device that would invert the world’s entropy and destroy its past.",
    says: [
      "Inverted objects and people move backward through time, so a bullet can appear to fly back into a gun.",
      "Neil compares reverse chronology to Feynman’s and Wheeler’s notion that a positron is an electron moving backwards in time.",
      "Neil also suggests that if you went back to kill your grandfather, you might enter a parallel universe.",
    ],
    real: [
      "Entropy has been called the arrow of time because of its one-way behaviour: as physicist Sidney Perkowitz writes for Science and Film, the direction of increasing entropy defines the way to the future.",
      "In 1949 Richard Feynman described negative-energy solutions as waves travelling backwards in time, and showed that a particle moving backward in time behaves as a positron. Perkowitz calls this math that works on paper, not in reality.",
      "Gizmodo’s Ryan F. Mandelbaum notes that researchers have reversed the time evolution of part of a quantum system, which he describes as a mathematical technicality that looks like reversing time, not sending information to the past.",
    ],
    fiction: [
      "The turnstile and the Algorithm are inventions, and the film does not explain how they would work.",
      "Mandelbaum notes that most physicists do not think antimatter is actually time-travelling matter.",
      "The grandfather line borrows the many-worlds idea, but in that interpretation no information passes between branches.",
    ],
    takeaway: "Quantum ideas appear only at the edges, in the positron line and the parallel-universe line. The film’s real subject is entropy and time.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [
      { label: "Wikipedia, Tenet (film)", url: "https://en.wikipedia.org/wiki/Tenet_(film)", note: "Plot summary, the turnstile and the Algorithm." },
      { label: "Sidney Perkowitz, Entropy and the End of the World in Tenet, Science and Film (12 February 2021)", url: "https://scienceandfilm.org/articles/3375/entropy-and-the-end-of-the-world-in-tenet", note: "Entropy, the arrow of time and Neil’s positron line." },
      { label: "Ryan F. Mandelbaum, The physics of Tenet is shaky but it still kicks ass, Gizmodo (17 December 2020)", url: "https://gizmodo.com/the-physics-of-tenet-is-shaky-but-it-still-kicks-ass-1845902129", note: "Antimatter, the parallel-universe line and time reversal in quantum experiments." },
      { label: "Feynman, The Theory of Positrons, Physical Review 76, 749 (1949)", url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.76.749", note: "The backward-in-time picture of the positron." },
      S.mwi,
    ],
    faq: [
      { q: "Is Tenet about quantum computing?", a: "No. Its main idea is reversing entropy. Quantum physics appears only in passing references." },
      { q: "Can antiparticles travel backward in time?", a: "Feynman’s mathematics can be read that way, but it is a calculational picture, and most physicists do not think antimatter is literally travelling back in time." },
    ],
  },
  {
    slug: "everything-everywhere-all-at-once-2022",
    title: "Everything Everywhere All at Once",
    year: "2022",
    kind: "Film",
    verdict: "A creative reading of real ideas",
    tone: "mixed",
    premise: "Evelyn Wang, who runs a laundromat in Simi Valley, California, learns she must reach her selves in parallel universes to stop a catastrophe. The threat is Jobu Tupaki, a version of her daughter who experiences every universe at once.",
    says: [
      "By verse-jumping, Evelyn borrows the skills and memories of her other selves through unlikely, seemingly random actions.",
      "The film treats her as existing across many universes at once, and links her to her other selves.",
    ],
    real: [
      "CSIRO physicist James Quach explains that a qubit can be on or off but can also be in a superposition of those two states.",
      "He describes entanglement as two or more particles becoming linked so that their physical properties are interdependent, even when physically separated.",
    ],
    fiction: [
      "Quach says physicists tend not to use parallel universes to explain superposition, and point instead to examples like heads and tails or a cat that is both alive and dead.",
      "Entanglement cannot transmit information on its own, so it could not carry skills or memories between people.",
      "Nothing in physics lets a person jump into another universe.",
    ],
    takeaway: "A film that borrows quantum words to build an emotional story. It deserves credit for making superposition feel like “many things at once”, and a correction for turning linked selves into shared minds.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Entanglement explained", href: "/learn/entanglement" }, { label: "Entanglement Visualizer", href: "/entanglement-visualizer" }],
    sources: [
      { label: "Wikipedia, Everything Everywhere All at Once", url: "https://en.wikipedia.org/wiki/Everything_Everywhere_All_at_Once", note: "Plot summary, verse-jumping and Jobu Tupaki." },
      S.csiro,
      S.noCloning,
    ],
    faq: [
      { q: "Is the multiverse in the film real?", a: "Many-worlds is a real interpretation of quantum mechanics, but in it no information passes between worlds. The film’s way of moving between universes is fiction." },
      { q: "Does the film explain superposition correctly?", a: "Loosely. A CSIRO physicist notes that physicists usually explain superposition with simple examples such as heads and tails, not parallel universes." },
    ],
  },
  {
    slug: "constellation-2024",
    title: "Constellation",
    year: "2024",
    kind: "TV series",
    verdict: "Real lab, invented consequences",
    tone: "mixed",
    premise: "After an unidentified object collides with the International Space Station and kills a crewmate, Swedish astronaut Jo Ericsson stays behind to repair the station. Back on Earth, her memories and surroundings no longer line up. A data core from an experiment on the station, called CAL, is at the centre of the mystery.",
    says: [
      "The show’s Cold Atom Laboratory is blamed for placing realities in superposition.",
      "A character claims that Bose-Einstein condensates cannot be made on Earth.",
    ],
    real: [
      "NASA’s real Cold Atom Laboratory launched to the station in May 2018 to study ultra-cold quantum gases in microgravity. It cools atoms close to absolute zero, where they can form a Bose-Einstein condensate, and it produced the first such condensates in Earth orbit.",
      "Science and Film’s reviewer Niccolò Bigagli calls the show’s lab a fictionalised version of that Jet Propulsion Laboratory experiment, and notes that the real lab offers condensate geometries that cannot be reached on Earth.",
    ],
    fiction: [
      "Bigagli writes that the real lab falls short of creating superpositions of different realities, and that condensates are not directly related to quantum superposition.",
      "The claim that condensates cannot be made on Earth is wrong. Eric Cornell and Carl Wieman made the first, from about 2,000 rubidium atoms, in 1995, work recognised by the 2001 Nobel Prize in Physics.",
    ],
    takeaway: "It starts from a real experiment and a real concept, then stretches them into a story about realities. The review finds the science inaccurate in places, and says the story stays consistent with its own premise until the finale.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }],
    sources: [
      { label: "Wikipedia, Constellation (TV series)", url: "https://en.wikipedia.org/wiki/Constellation_(TV_series)", note: "Premise and the CAL data core." },
      { label: "Niccolò Bigagli, Constellation: Visualizing Quantum Superposition, Science and Film (25 April 2024)", url: "https://scienceandfilm.org/articles/3613/constellation-visualizing-quantum-superposition", note: "Review of the show’s science." },
      { label: "NASA Science, Cold Atom Laboratory", url: "https://science.nasa.gov/mission/cold-atom-laboratory/", note: "What the real facility is and does." },
      { label: "The Nobel Prize in Physics 2001, press release", url: "https://www.nobelprize.org/prizes/physics/2001/press-release/", note: "The first Bose-Einstein condensates, made in 1995." },
    ],
    faq: [
      { q: "Is the Cold Atom Lab real?", a: "Yes. It is a NASA facility on the International Space Station, launched in 2018. The show’s version of what it does is fictional." },
      { q: "Can Bose-Einstein condensates be made on Earth?", a: "Yes. The first was made in a laboratory in 1995. Space lets researchers reach conditions that are hard to reach on the ground." },
    ],
  },
  {
    slug: "transcendence-2014",
    title: "Transcendence",
    year: "2014",
    kind: "Film",
    verdict: "Plausible computer, invented nanotech",
    tone: "mixed",
    premise: "Artificial-intelligence researcher Will Caster is shot with a polonium-laced bullet and given about a month to live. His wife Evelyn uploads his consciousness into the quantum computer her team has built, and the digital Will grows in power and begins using nanotechnology.",
    says: [
      "A quantum computer hosts the uploaded mind.",
      "The story then moves from computing into nanotechnology, with nanoparticles that let Will control people.",
    ],
    real: [
      "Built In asked John Donohue of the University of Waterloo’s Institute for Quantum Computing to rate the film. He judged its quantum computers roughly plausible, mainly because the film avoids bold claims about them.",
      "Quantum computers exist, though today’s are noisy intermediate-scale machines.",
    ],
    fiction: [
      "Donohue said the film “decided to go way too deep into, like, nanotechnology and just started making up a whole bunch of stuff.”",
      "Nobody knows how to upload a mind, and nothing in quantum computing suggests that one could.",
    ],
    takeaway: "A reminder that the computer in a story can be the least implausible part. The leap to uploaded minds and self-assembling nanotech is where the film turns into fiction.",
    learn: [{ label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" }, { label: "Quantum computing myths", href: "/myths" }],
    sources: [
      { label: "Wikipedia, Transcendence (2014 film)", url: "https://en.wikipedia.org/wiki/Transcendence_(2014_film)", note: "Plot summary, including the quantum computer and the nanotechnology." },
      S.builtin,
      S.preskill,
    ],
    faq: [
      { q: "Could a quantum computer run an uploaded mind?", a: "No known technology can upload a mind, and today’s quantum computers are small and noisy." },
      { q: "Is the film’s quantum computer realistic?", a: "An expert interviewed by Built In found it roughly plausible; the nanotechnology is where he said the film went too far." },
    ],
  },
  {
    slug: "mass-effect-2-2010",
    title: "Mass Effect 2",
    year: "2010",
    kind: "Video game",
    verdict: "Entanglement as a phone line",
    tone: "magic",
    premise: "A science-fiction role-playing game in which Commander Shepard must assemble and gain the loyalty of a diverse team to stop the Collectors in a suicide mission. The game includes a quantum entanglement communicator for talking across great distances.",
    says: [
      "An entanglement-based communicator allows instant communication over any distance.",
    ],
    real: [
      "Entanglement is real, and is used in experiments and in quantum teleportation, which also needs an ordinary classical message.",
    ],
    fiction: [
      "John Donohue of the University of Waterloo’s Institute for Quantum Computing told Built In: “The science is just dirt wrong there, unfortunately.” He noted that entanglement cannot send information faster than light.",
      "The no-communication theorem says entanglement cannot be used to transmit classical information.",
    ],
    takeaway: "The most common science-fiction use of entanglement, and the clearest correction: it links correlations, not conversations.",
    learn: [{ label: "Entanglement explained", href: "/learn/entanglement" }, { label: "Entanglement Visualizer", href: "/entanglement-visualizer" }, { label: "Teleportation Lab", href: "/quantum-teleportation-lab" }],
    sources: [
      { label: "Wikipedia, Mass Effect 2", url: "https://en.wikipedia.org/wiki/Mass_Effect_2", note: "Premise and release date." },
      S.builtin,
      S.noCloning,
      S.bennett,
    ],
    faq: [
      { q: "Can entanglement be used for instant messaging?", a: "No. The no-communication theorem means entanglement alone cannot transmit information." },
      { q: "What is entanglement used for?", a: "Experiments, quantum computing and protocols such as teleportation, which still need an ordinary channel." },
    ],
  },
];

export function getEntry(slug: string) {
  return entries.find((e) => e.slug === slug);
}

export const patterns: { h: string; p: string }[] = [
  { h: "Quantum as a place", p: "Several films treat the quantum scale as a small world that a person can visit. Quantum mechanics describes how very small things behave; it is a theory, not a location." },
  { h: "Quantum as a decoration", p: "The word often stands in for science the audience cannot check. When a story never says what a quantum device does, the word is usually doing the work of a label." },
  { h: "Entanglement as a phone line", p: "Entanglement links measurement results, and the no-communication theorem says it cannot transmit information by itself. Stories that use it for instant messages ignore that rule." },
  { h: "Many-worlds as a travel network", p: "In the many-worlds interpretation the branches do not communicate, and no information passes between them. Fiction usually keeps the branches and drops that rule." },
  { h: "The quantum computer as an oracle", p: "Today’s machines are noisy, limited in size and suited to narrow tasks, as John Preskill’s description of the NISQ era sets out. They do not predict the future or host minds." },
];

/** Sources behind the guide sections in lib/content/popCultureGuide.ts. */
export const POP_GUIDE_REFERENCES: Source[] = [S.etym, S.planck, S.csiro, S.zurek, S.noCloning, S.bennett, S.mwi, S.sepMwi, S.preskill, S.shor, S.gidney];
