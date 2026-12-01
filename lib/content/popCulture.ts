export const POP_REVIEWED = "December 2026";

export type Tone = "grounded" | "mixed" | "magic" | "none";
export const TONE_LABEL: Record<Tone, string> = {
  grounded: "Grounded in real ideas",
  mixed: "Real names, invented machine",
  magic: "Quantum as a magic word",
  none: "Name only, no science",
};

export type Link = { label: string; href: string };
export type Source = { label: string; href?: string };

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

export const entries: PopEntry[] = [
  {
    slug: "ant-man-2015",
    title: "Ant-Man",
    year: "2015",
    kind: "Film",
    verdict: "Fiction with a real consultant",
    tone: "mixed",
    premise: "Scott Lang wears a suit that shrinks him, and the film’s climax sends him down to a scale where space and time stop behaving normally. The film calls that place the Quantum Realm.",
    says: [
      "Shrinking is done with “Pym particles”, and going small enough leads to a realm where ordinary physics breaks down.",
      "The shrunken hero must find a way back to normal size before he is lost.",
    ],
    real: [
      "Caltech physicist Spiros Michalakis was a science consultant on the film, brought in through the Science and Entertainment Exchange. He has written that he pitched the name “quantum realm” when the studio asked for a term for a microscopic world.",
      "Quantum mechanics really is the theory of very small things. Atoms are described by wave-like states, not tiny solid balls.",
      "The size of an atom is set by fundamental constants such as Planck’s constant and the electron’s mass and charge. That is why shrinking an atom is not a matter of simply scaling it down.",
    ],
    fiction: [
      "Quantum mechanics is a set of rules, not a place you can travel to. There is no tiny world beneath ours with its own scenery.",
      "Pym particles do not exist, and nothing in physics lets a person keep their mass while shrinking.",
      "The claim that “laws of physics break down” at small scales was a storytelling pitch, not an established result. Physical laws still work at atomic scales; they are just different laws.",
    ],
    takeaway: "A fun and honestly consulted fantasy. The name “quantum realm” is the film’s invention; the physics behind it is not.",
    learn: [{ label: "What is a qubit?", href: "/learn/what-is-a-qubit" }, { label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [{ label: "Spiros Michalakis, “Ant-Man and the Quantum Realm”, Quantum Frontiers blog, July 2015", href: "https://quantumfrontiers.com/2015/07/20/ant-man-and-the-quantum-realm/" }],
    faq: [
      { q: "Is the Quantum Realm real?", a: "No. Quantum mechanics describes how small things behave, but it is not a location. The name was chosen for the film." },
      { q: "Did a real physicist work on Ant-Man?", a: "Yes. Spiros Michalakis of Caltech was a science consultant and says he suggested the name “quantum realm”." },
    ],
  },
  {
    slug: "ant-man-and-the-wasp-2018",
    title: "Ant-Man and the Wasp",
    year: "2018",
    kind: "Film",
    verdict: "Entanglement as telepathy",
    tone: "magic",
    premise: "Hank Pym and Hope van Dyne build a machine to reach the Quantum Realm and bring back Janet van Dyne, who has been lost there for decades.",
    says: [
      "The Quantum Realm can be entered and left with the right technology, and a person can survive in it for a very long time.",
      "Scott Lang is described as being quantum entangled with Janet, which is offered as the reason he seems to receive her memories.",
    ],
    real: [
      "Quantum entanglement is real: two particles can share a joint state so that their measurement results are correlated more strongly than any classical story allows.",
      "Michalakis, the Ant-Man consultant, has spoken publicly about how these films borrow real vocabulary.",
    ],
    fiction: [
      "Entanglement does not transfer memories, feelings or any other message. The results of measuring one half look random by themselves, and no signal passes between the two halves.",
      "Entanglement is a property of carefully prepared quantum systems, such as two photons or two qubits. It is not something two people acquire by being in the same strange place.",
    ],
    takeaway: "The best-known misuse in this film is entanglement as a communication channel. The real rule is the opposite: entanglement cannot send information.",
    learn: [{ label: "Entanglement explained", href: "/learn/entanglement" }, { label: "Dictionary: entanglement", href: "/dictionary/entanglement" }, { label: "Entanglement Visualizer", href: "/entanglement-visualizer" }],
    sources: [{ label: "Caltech IQIM pages on Spiros Michalakis and Marvel", href: "https://iqim.caltech.edu/?p=19814" }, { label: "Plot details are from memory; check the film." }],
    faq: [
      { q: "Can entanglement let two people share thoughts?", a: "No. Entanglement cannot transmit information on its own. Any use of it for communication also needs an ordinary channel." },
      { q: "Does the film explain entanglement correctly?", a: "It uses the word as a label for a mysterious link. The real phenomenon is narrower and cannot carry memories." },
    ],
  },
  {
    slug: "avengers-endgame",
    title: "Avengers: Endgame",
    year: "2019",
    kind: "Film",
    verdict: "Real names, invented machine",
    tone: "mixed",
    premise: "The surviving Avengers plan to undo a catastrophe by travelling to earlier points in their own history. Their route is the Quantum Realm, reached with technology from the Ant-Man films.",
    says: [
      "Characters argue about the rules of time travel. One explanation is that changing the past does not rewrite your own future but creates a separate branch.",
      "In the planning scene, the characters mention quantum fluctuations, the Planck scale and the Deutsch proposition. Check the film for the exact wording.",
    ],
    real: [
      "The branching idea echoes the many-worlds interpretation of quantum mechanics, in which every outcome happens in its own branch of reality. It is one of several interpretations that physicists discuss.",
      "David Deutsch is a real physicist who wrote about quantum states near closed timelike curves in 1991. That work is a theoretical model, not a machine.",
      "The Planck scale is a real, extremely small length where physicists expect gravity and quantum effects to matter together.",
    ],
    fiction: [
      "Nobody knows how to build a time machine, and no experiment has sent matter or information to the past.",
      "Quantum fluctuations are tiny random variations in quantum systems. They do not provide a route to another time.",
      "The film’s Quantum Realm is again a place, which quantum mechanics is not.",
    ],
    takeaway: "Unusually careful about names, since the references to Deutsch and Planck are real, but the machine around them is pure story.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [{ label: "D. Deutsch, “Quantum mechanics near closed timelike lines”, Physical Review D (1991); check the original." }, { label: "Plot and dialogue are described from memory; check the film." }],
    faq: [
      { q: "Is time travel possible in quantum mechanics?", a: "No known experiment or technology allows it. Some theoretical models, such as Deutsch’s, study how quantum systems would behave if closed timelike curves existed." },
      { q: "Is the branching timeline from many-worlds?", a: "It resembles it in spirit. Many-worlds is an interpretation of quantum mechanics and does not offer travel between branches." },
    ],
  },
  {
    slug: "ant-man-and-the-wasp-quantumania-2023",
    title: "Ant-Man and the Wasp: Quantumania",
    year: "2023",
    kind: "Film",
    verdict: "Quantum as a magic word",
    tone: "magic",
    premise: "The Pym–Lang family is pulled into the Quantum Realm, now shown as a vast universe with its own civilisations, politics and a villain exiled there.",
    says: [
      "The Quantum Realm contains cities, species and wars, and travelling through it works like exploring a distant planet.",
    ],
    real: [
      "Quantum mechanics describes the behaviour of atoms, electrons and photons, and it underlies chemistry, lasers and transistors.",
    ],
    fiction: [
      "Quantum mechanics is a theory, not a location. There is no hidden universe of civilisations at the atomic scale.",
      "Matter at atomic scales is made of particles that are identical to each other. Two electrons have no individual histories or identities.",
    ],
    takeaway: "This is the clearest case on the list of “quantum” used as a sci-fi prefix. It is entertainment, not a model of atomic physics.",
    learn: [{ label: "What is a qubit?", href: "/learn/what-is-a-qubit" }, { label: "Quantum computing myths", href: "/myths" }],
    sources: [{ label: "Plot details are from memory; check the film." }],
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
    premise: "A spell cast by Doctor Strange to make the world forget Peter Parker’s identity goes wrong and pulls visitors from other universes into his.",
    says: [
      "The cause is a magic spell that Peter keeps interrupting. The film’s dialogue calls the result a problem with the multiverse and the stability of spacetime.",
    ],
    real: [
      "There is a real scientific idea of a multiverse, and the many-worlds interpretation of quantum mechanics is one version. It is not how the film’s magic works.",
    ],
    fiction: [
      "Magic is the explanation in the film. According to the script text quoted on Wikiquote, the word “quantum” does not appear in the dialogue.",
    ],
    takeaway: "A correction from an earlier version of this page, which wrongly implied the film blames quantum instability. It does not. It is a magic story, and it belongs in the “multiverse” category, not the “quantum” one.",
    learn: [{ label: "Quantum computing myths", href: "/myths" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [{ label: "Wikiquote: Spider-Man: No Way Home", href: "https://en.wikiquote.org/wiki/Spider-Man:_No_Way_Home" }],
    faq: [
      { q: "Is the multiverse in Spider-Man quantum mechanics?", a: "The film presents it through magic, not quantum mechanics. Many-worlds in physics is a separate idea." },
      { q: "Why is it on this list?", a: "Because it is often grouped with Marvel’s “quantum” stories, and it is useful to say where the grouping does not hold." },
    ],
  },
  {
    slug: "sneakers-1992",
    title: "Sneakers",
    year: "1992",
    kind: "Film",
    verdict: "Accidentally ahead of its time",
    tone: "grounded",
    premise: "A team of security testers is hired to steal a small black box. The box turns out to be able to defeat the encryption that protects banks, governments and power grids.",
    says: [
      "A mathematical breakthrough has produced a device that can break the codes protecting the world’s communications.",
      "Everyone wants it, and its owner would hold enormous power.",
    ],
    real: [
      "Two years after the film, Peter Shor published his algorithm for factoring large numbers on a quantum computer. That would break widely used public-key encryption such as RSA if a large enough machine is ever built.",
      "The worry that one mathematical advance could break most encryption at once is why standards bodies are moving to post-quantum cryptography.",
    ],
    fiction: [
      "The film’s box is not a quantum computer, and its mechanism is never presented as quantum.",
      "The real danger is not a pocket device. Estimates for breaking RSA-2048 involve very large, error-corrected machines that do not exist yet.",
    ],
    takeaway: "Not about quantum computing, but the right anxiety. It is a neat case where fiction anticipated a real cryptographic question.",
    learn: [{ label: "Shor’s Algorithm Lab", href: "/shors-algorithm-lab" }, { label: "Algorithm: Shor’s algorithm", href: "/algorithms/shors-algorithm" }, { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" }],
    sources: [{ label: "P. Shor, “Algorithms for quantum computation: discrete logarithms and factoring” (1994); check the original." }, { label: "Plot details are from memory; check the film." }],
    faq: [
      { q: "Could a quantum computer break all encryption?", a: "No. Shor’s algorithm threatens public-key schemes such as RSA and elliptic-curve cryptography, while well-designed symmetric ciphers are affected much less." },
      { q: "Does a machine that breaks RSA exist today?", a: "Not as far as is publicly known. It would need far more reliable qubits than current devices have." },
    ],
  },
  {
    slug: "quantum-of-solace-2008",
    title: "Quantum of Solace",
    year: "2008",
    kind: "Film",
    verdict: "Name only, no science",
    tone: "none",
    premise: "James Bond hunts the shadowy organisation behind the death of someone close to him. In the film, that organisation is called Quantum.",
    says: ["Quantum is a secret criminal network with influence in many governments. No scientific idea is involved."],
    real: [
      "The word quantum comes from Latin for “how much”. Physics borrowed it because Max Planck found that energy is exchanged in discrete packets, or quanta.",
      "The film’s title comes from a short story by Ian Fleming, where “quantum of solace” means the smallest amount of comfort that makes someone able to go on.",
    ],
    fiction: ["The organisation has nothing to do with quantum physics or computing."],
    takeaway: "A good reminder that the word is older and broader than the science. Quantum literally means “a small, countable amount”.",
    learn: [{ label: "Dictionary: superposition", href: "/dictionary/superposition" }, { label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" }],
    sources: [{ label: "Plot details and the origin of the title are from memory; check the original story and film." }],
    faq: [
      { q: "Is the Quantum organisation related to quantum physics?", a: "No. It is a name chosen for effect." },
      { q: "Where does the word quantum come from?", a: "From Latin quantum, meaning how much. Physicists adopted it for discrete amounts of energy." },
    ],
  },
  {
    slug: "source-code-2011",
    title: "Source Code",
    year: "2011",
    kind: "Film",
    verdict: "Real names, invented machine",
    tone: "mixed",
    premise: "A soldier repeatedly relives the last eight minutes of another man’s life on a commuter train, trying to find a bomber before a second attack.",
    says: [
      "A government programme uses a technique called the Source Code to send a mind into a short, replayable slice of the past.",
      "The film invokes quantum mechanics and parallel realities to explain why the past can be changed without erasing the present.",
    ],
    real: [
      "Many-worlds is a real interpretation of quantum mechanics, and some physicists argue that any time travel that avoids paradoxes would need parallel branches.",
    ],
    fiction: [
      "Physicist James Kakalios, writing about the film, states that “parabolic calculus”, the film’s technobabble, does not exist.",
      "No known physics lets a mind be replayed into another person’s final minutes, and no experiment has moved information between branches of a many-worlds universe.",
    ],
    takeaway: "A thoughtful thriller that uses a real interpretation as a plot device while leaving the ending open about whether it is a branch or a simulation.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [{ label: "J. Kakalios, “Guest Post: Jim Kakalios on the Quantum Mechanics of Source Code”, Discover Magazine", href: "https://www.discovermagazine.com/guest-post-jim-kakalios-on-the-quantum-mechanics-of-source-code-26869" }],
    faq: [
      { q: "Is parabolic calculus real?", a: "No. A physicist who reviewed the film says there is no such thing." },
      { q: "Does quantum mechanics allow changing the past?", a: "Nothing in established physics does. Interpretations such as many-worlds do not allow travel between branches." },
    ],
  },
  {
    slug: "interstellar-2014",
    title: "Interstellar",
    year: "2014",
    kind: "Film",
    verdict: "Mostly relativity; “quantum data” is a label",
    tone: "mixed",
    premise: "Astronauts travel through a wormhole in search of a new home for humanity. One of them ends up inside a black hole and finds a way to send information back to his daughter.",
    says: [
      "The data sent back is called quantum data, and it helps solve a gravitational problem on Earth.",
    ],
    real: [
      "Physicist Kip Thorne was an adviser and executive producer, and the film’s time dilation and black-hole imagery are based on general relativity.",
      "According to Thorne’s book on the film’s science, as quoted on Scott Aaronson’s blog, the quantum data was meant to help learn how to manipulate gravitational anomalies.",
    ],
    fiction: [
      "Nothing in the film describes a quantum computer or a quantum algorithm. “Quantum data” is a label rather than a defined concept.",
      "Thorne himself marks parts of the science as speculation, not established fact.",
    ],
    takeaway: "The most science-led film on this list, but the science is gravity, not quantum computing. “Quantum data” should not be read as quantum information in the technical sense.",
    learn: [{ label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [{ label: "Scott Aaronson, “Interstellar’s dangling wormholes”, Shtetl-Optimized", href: "https://scottaaronson.blog/?p=2040" }, { label: "K. Thorne, The Science of Interstellar (2014); check the book for exact claims." }],
    faq: [
      { q: "Is Interstellar about quantum computing?", a: "No. Its science is mostly general relativity. The phrase quantum data is used loosely." },
      { q: "Was a real physicist involved?", a: "Yes. Kip Thorne advised the film and wrote a book about its science." },
    ],
  },
  {
    slug: "devs-2020",
    title: "Devs",
    year: "2020",
    kind: "TV series",
    verdict: "Philosophy first, hardware second",
    tone: "mixed",
    premise: "An engineer investigates the secretive Devs division of a technology company, which keeps a powerful quantum computer in a sealed room.",
    says: [
      "The machine predicts the future and reconstructs the past, because the universe is treated as fully deterministic.",
      "The characters discuss rival interpretations of quantum mechanics, including de Broglie–Bohm and many-worlds.",
    ],
    real: [
      "The Conversation explains that both de Broglie–Bohm theory and many-worlds are deterministic interpretations: the laws fix what happens, and many-worlds adds that every branch of the outcomes is real.",
      "Interpretations of quantum mechanics are a live area of discussion, and physicists disagree about which is right, if any.",
    ],
    fiction: [
      "Standard quantum mechanics predicts only probabilities for measurement results, so a deterministic reading depends on an interpretation, not on experiment.",
      "Simulating a whole past or future would need unimaginable resources, and small uncertainties grow quickly, so a perfect simulation is not a realistic application of a quantum computer.",
      "Real quantum computers are small, error-prone machines used for narrow tasks. They are not oracles.",
    ],
    takeaway: "An earlier version of this page called the show’s determinism the opposite of quantum mechanics. That was too strong: determinism is a feature of some interpretations. The weaker part of the show is the hardware, not the philosophy.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [{ label: "“Devs: explaining the philosophy at the centre of Alex Garland’s mind-bending TV show”, The Conversation", href: "https://theconversation.com/devs-explaining-the-philosophy-at-the-centre-of-alex-garlands-mind-bending-tv-show-137507" }, { label: "Plot details are from memory; check the series." }],
    faq: [
      { q: "Is quantum mechanics deterministic?", a: "It depends on the interpretation. The standard formalism gives probabilities for outcomes, while de Broglie–Bohm and many-worlds are deterministic ways of reading the same maths." },
      { q: "Could a quantum computer predict the future?", a: "No. Real quantum computers solve specific mathematical problems faster, and cannot perfectly model a chaotic world." },
    ],
  },
  {
    slug: "dark-matter-2024",
    title: "Dark Matter",
    year: "2024",
    kind: "TV series",
    verdict: "Real idea, exaggerated mechanism",
    tone: "mixed",
    premise: "A physicist is abducted and wakes in a life he did not choose. In another world, his counterpart has used quantum superposition to build a gateway to every possible world. The series is based on Blake Crouch’s novel.",
    says: [
      "A person can be put into superposition, and a special box lets them choose which world they step into.",
      "A drug and noise-cancelling headphones are used to stop the superposition from collapsing.",
    ],
    real: [
      "Physics World describes the series’ basis as many-worlds and superposition, both real topics in quantum mechanics.",
      "Interestingly, a basic rule of many-worlds is that the branches cannot interact, so travel between them is not allowed.",
    ],
    fiction: [
      "The drug, the headphones and a traveller choosing the world by frame of mind are what the article calls fake scientific justifications.",
      "Large objects such as people lose their quantum behaviour almost instantly through interaction with their surroundings, a process called decoherence. It does not happen through thought.",
    ],
    takeaway: "One of the better uses of superposition in fiction, because it builds a story around a real idea. Its mechanism is invented, and its message that the world is up to us is not physics.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Myth: Schrödinger’s cat and everyday objects", href: "/myths/schrodingers-cat-everyday-objects" }],
    sources: [{ label: "Physics World, “Constellation and Dark Matter: the TV series that could change your view of quantum mechanics”", href: "https://physicsworld.com/a/constellation-and-dark-matter-the-tv-series-that-could-change-your-view-of-quantum-mechanics/" }],
    faq: [
      { q: "Can a person be in superposition?", a: "In principle quantum mechanics has no size limit, but a large warm object interacts with its surroundings so quickly that its quantum behaviour disappears." },
      { q: "Does consciousness collapse the wavefunction?", a: "That is one historical idea, not an established fact. Most current treatments explain the loss of quantum behaviour through decoherence." },
    ],
  },
  {
    slug: "the-big-bang-theory-2007",
    title: "The Big Bang Theory",
    year: "2007–2019",
    kind: "TV series",
    verdict: "Unusually accurate for a sitcom",
    tone: "grounded",
    premise: "A group of physicists and engineers live and work in Pasadena, and their conversations often use real physics for comic effect.",
    says: [
      "The characters refer to quantum mechanics, string theory and Schrödinger’s cat as everyday jokes.",
    ],
    real: [
      "The show’s physics consultant was UCLA physicist David Saltzberg, and the equations seen on the characters’ whiteboards were meant to be real.",
      "Schrödinger devised his cat in 1935 as a thought experiment to show how strange applying quantum rules to everyday objects would be. Jokes about it are really jokes about that point.",
    ],
    fiction: [
      "The show treats physicists’ working lives with sitcom speed and rarely addresses quantum computing at all.",
    ],
    takeaway: "A rare case where the science is mainly right and the humour does the exaggerating.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Myth: Schrödinger’s cat and everyday objects", href: "/myths/schrodingers-cat-everyday-objects" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }],
    sources: [{ label: "E. Schrödinger, “Die gegenwärtige Situation in der Quantenmechanik” (1935); check the original." }, { label: "The consultant’s name and the cast details are from memory; check the credits." }],
    faq: [
      { q: "Is Schrödinger’s cat both dead and alive?", a: "The thought experiment was meant to show how absurd that would be for a cat. Real superpositions are observed in tiny systems, not cats." },
      { q: "Did physicists check the show’s equations?", a: "The production used a physics consultant, David Saltzberg of UCLA." },
    ],
  },
  {
    slug: "travelers-2016",
    title: "Travelers",
    year: "2016–2018",
    kind: "TV series",
    verdict: "Quantum as a magic word",
    tone: "magic",
    premise: "People from a ruined future send their minds back into the bodies of people in the present, at the moment of death, to try to change history.",
    says: [
      "The consciousness transfer is made possible by a technology the characters describe in quantum terms.",
    ],
    real: [
      "Quantum states cannot be copied exactly (the no-cloning theorem), which is a real constraint on moving quantum information.",
    ],
    fiction: [
      "No physical theory describes a mind as quantum information that can be sent through time.",
      "Quantum information in real devices is stored in physical systems such as photons and ions, not in a person’s memories.",
    ],
    takeaway: "Quantum is used as a respectable-sounding explanation for mind transfer. It is a strong series about choices, with no real quantum physics behind its technology.",
    learn: [{ label: "Dictionary: no-cloning theorem", href: "/dictionary/no-cloning-theorem" }, { label: "Teleportation Lab", href: "/quantum-teleportation-lab" }],
    sources: [{ label: "Plot details are from memory; check the series." }],
    faq: [
      { q: "Can quantum teleportation move a mind?", a: "No. Quantum teleportation transfers the state of one quantum system to another, and destroys the original in the process. It does not move matter." },
      { q: "What is the no-cloning theorem?", a: "It says an unknown quantum state cannot be copied perfectly." },
    ],
  },
  {
    slug: "star-trek-transporter",
    title: "Star Trek: the transporter and the Heisenberg compensator",
    year: "1966–present",
    kind: "TV series",
    verdict: "A joke that became a classic",
    tone: "mixed",
    premise: "In Star Trek, people are dematerialised and rebuilt elsewhere by the transporter. A well-known obstacle is that the Heisenberg uncertainty principle seems to forbid scanning every particle exactly.",
    says: [
      "A device called the Heisenberg compensator is the in-universe workaround. Memory Alpha describes it as letting the sensors compensate for being unable to know both position and momentum precisely.",
      "Its earliest on-screen appearance cited by Memory Alpha is in a Star Trek: The Next Generation episode, “Realm of Fear”.",
    ],
    real: [
      "The uncertainty principle is real: certain pairs of properties, such as position and momentum, cannot both be known with unlimited precision.",
      "Real quantum teleportation, proposed by Bennett and colleagues in 1993, does something related: it transfers a quantum state using entanglement and a classical message.",
    ],
    fiction: [
      "When asked in 1994 by Time magazine how the compensator works, Star Trek technical adviser Michael Okuda is reported to have answered, “It works very well, thank you.” The writers never intended it to be explained.",
      "Real teleportation moves a state, not a person or matter, and it destroys the original state. It also needs a classical message that travels no faster than light.",
    ],
    takeaway: "A deliberate wink to physics fans. The right takeaway is not how the compensator works, but why real teleportation is different.",
    learn: [{ label: "Teleportation Lab", href: "/quantum-teleportation-lab" }, { label: "Dictionary: uncertainty principle", href: "/dictionary/uncertainty-principle" }, { label: "Myth: teleportation moves matter", href: "/myths/quantum-teleportation-moves-matter" }],
    sources: [{ label: "Memory Alpha, “Heisenberg compensator”", href: "https://memory-alpha.fandom.com/wiki/Heisenberg_compensator" }, { label: "C. Bennett et al., “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels” (1993); check the original." }],
    faq: [
      { q: "Does the Heisenberg compensator exist?", a: "No. It is a fictional device written to answer an objection raised by fans." },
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
    premise: "A scientist steps into an experimental accelerator and finds himself leaping into other people’s bodies at different moments of the past, trying to put right what went wrong.",
    says: [
      "The leaps are caused by an experiment gone wrong, and are unexplained in detail.",
    ],
    real: [
      "In physics, a quantum leap, or quantum jump, is a sudden change of an atom or other system between two discrete energy states. It is among the smallest possible changes, not a big one.",
      "Creator Donald Bellisario told SYFY WIRE in 2019 that “the quantum leap is a physical thing that happens you can’t explain”. He took the phrase from Timothy Ferris’s book Coming of Age in the Milky Way.",
    ],
    fiction: [
      "Nothing in physics lets a person move into another body or another time by a quantum jump.",
    ],
    takeaway: "A borrowed physics phrase. In physics a quantum leap is a very small jump, while the series, like everyday speech, uses it for something big.",
    learn: [{ label: "Dictionary: superposition", href: "/dictionary/superposition" }, { label: "What is a qubit?", href: "/learn/what-is-a-qubit" }],
    sources: [{ label: "SYFY WIRE, “Why ‘Quantum Leap’? Creator explains where hit sci-fi series with Scott Bakula got its title”", href: "https://www.syfy.com/index%2ephp/syfy-wire/quantum-leap-creator-explains-origin-of-the-title" }],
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
    premise: "A secret agent learns of “inverted” objects and people whose time runs backward, and is drawn into a plot to use the technology to end the world.",
    says: [
      "A machine called a turnstile reverses the flow of time for whatever passes through it, so a bullet can appear to fly back into a gun.",
      "A character mentions that a positron can be treated as an electron moving backward in time.",
      "Another character suggests that changing the past might move you into a parallel universe, a nod to many-worlds.",
    ],
    real: [
      "The second law of thermodynamics says entropy in an isolated system tends to rise, and that rising entropy is why physicists link it to the arrow of time.",
      "Feynman and Wheeler did use the idea that antiparticles can be described mathematically as particles moving backward in time. Science and Film notes that this is math that works on paper, not a literal claim.",
      "Gizmodo notes that quantum computing researchers have run the evolution of a small system “backward” in a mathematical sense. That is not information sent into the past.",
    ],
    fiction: [
      "Entropy reversal for a person or an object does not happen, and the turnstile and the Algorithm are inventions with no explanation.",
      "If the inverted people were made of antimatter, their atoms would quickly annihilate against ordinary matter.",
      "Backward-moving bullets and freezing fires are drama, not physics.",
    ],
    takeaway: "Quantum ideas appear only at the edges, in the positron line and the parallel-universe line. The film’s real subject is entropy and time, and it is closer to a thought experiment than to quantum computing.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Myths, debunked", href: "/myths" }],
    sources: [{ label: "Gizmodo, “The physics of Tenet is shaky but it still kicks ass”", href: "https://gizmodo.com/the-physics-of-tenet-is-shaky-but-it-still-kicks-ass-1845902129" }, { label: "Science and Film, “Entropy and the End of the World in Tenet”", href: "https://scienceandfilm.org/articles/3375/entropy-and-the-end-of-the-world-in-tenet" }],
    faq: [
      { q: "Is Tenet about quantum computing?", a: "No. Its main idea is reversing entropy. Quantum physics appears only in passing references." },
      { q: "Can antiparticles travel backward in time?", a: "Feynman diagrams can be read that way, but it is a calculational device, and most physicists do not take it literally." },
    ],
  },
  {
    slug: "everything-everywhere-all-at-once-2022",
    title: "Everything Everywhere All at Once",
    year: "2022",
    kind: "Film",
    verdict: "A creative reading of real ideas",
    tone: "mixed",
    premise: "A tired laundromat owner discovers she can link to her counterparts in other universes and borrow their skills, while a threat that spans all of them closes in.",
    says: [
      "Evelyn acts in many universes at once, and her actions in them are treated as existing together until something settles the outcome.",
      "She is described as entangled with her other selves, which lets them share abilities, memories and feelings.",
      "She reaches other universes by doing unlikely things. Check the film for the details.",
    ],
    real: [
      "CSIRO’s Dr James Quach says the film’s idea of superposition is a creative interpretation: a qubit can be in a superposition of 0 and 1, whereas a classical bit is one or the other.",
      "Entanglement is real: two or more particles can be linked so that their properties are interdependent even when far apart.",
    ],
    fiction: [
      "According to the same CSIRO article, physicists do not usually use parallel universes to explain superposition. They use simpler examples such as heads and tails.",
      "Entanglement does not let two people share memories or emotions, and does not carry any message by itself.",
      "Nothing in physics lets a person jump into another universe.",
    ],
    takeaway: "A film that borrows quantum words to build an emotional story. It deserves credit for making superposition feel like “many things at once”, and a correction for turning entanglement into a shared mind.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Entanglement explained", href: "/learn/entanglement" }, { label: "Entanglement Visualizer", href: "/entanglement-visualizer" }],
    sources: [{ label: "CSIRO, “Everything Everywhere All at Once: quantum”", href: "https://www.csiro.au/en/news/all/articles/2023/march/everything-everywhere-all-at-once-quantum" }, { label: "Plot details are from memory; check the film." }],
    faq: [
      { q: "Is the multiverse in the film real?", a: "A multiverse is a speculative idea in physics. The film’s way of moving between universes is fiction." },
      { q: "Does the film explain entanglement correctly?", a: "It uses the word for a link between versions of a person. Real entanglement links measurement results of particles and does not share memories." },
    ],
  },
  {
    slug: "constellation-2024",
    title: "Constellation",
    year: "2024",
    kind: "TV series",
    verdict: "Real lab, invented consequences",
    tone: "mixed",
    premise: "After an accident on the International Space Station, an astronaut returns to Earth and finds that her life is not quite the one she left. A cold-atom experiment on the station is at the centre of the mystery.",
    says: [
      "The experiment is a fictionalised version of NASA’s Cold Atom Lab, and its work on a quantum state is blamed for placing two storylines in superposition.",
      "A character claims that Bose-Einstein condensates cannot be made on Earth.",
    ],
    real: [
      "Science and Film describes the show’s lab as a fictionalised version of a real Jet Propulsion Laboratory experiment. The real Cold Atom Lab was designed to study condensates and gravity under conditions that cannot be reached on the ground.",
      "Superposition is real: a quantum system can occupy several states at once, and measurement gives a single result.",
    ],
    fiction: [
      "The Science and Film review says the Cold Atom Lab falls short of creating superpositions of different realities, and that condensates are not directly the same thing as superposition.",
      "The claim that condensates cannot be made on Earth is wrong. The first was observed in Colorado in 1995.",
    ],
    takeaway: "It starts from a real experiment and a real concept, then stretches them into a story about realities. The review judges the science inaccurate in places but internally consistent.",
    learn: [{ label: "Superposition explained", href: "/learn/superposition" }, { label: "Dictionary: superposition", href: "/dictionary/superposition" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }],
    sources: [{ label: "Science and Film, “Constellation: Visualizing Quantum Superposition”", href: "https://scienceandfilm.org/articles/3613/constellation-visualizing-quantum-superposition" }, { label: "Plot details are from memory; check the series." }],
    faq: [
      { q: "Is the Cold Atom Lab real?", a: "Yes. It is a NASA experiment facility on the International Space Station. The show’s version of what it does is fictional." },
      { q: "Can a person be in superposition?", a: "In practice, large objects lose their quantum behaviour almost instantly through interaction with their surroundings." },
    ],
  },
  {
    slug: "transcendence-2014",
    title: "Transcendence",
    year: "2014",
    kind: "Film",
    verdict: "Plausible computer, invented nanotech",
    tone: "mixed",
    premise: "A dying artificial-intelligence researcher has his mind uploaded into a computer. The upload grows far beyond his original intentions.",
    says: [
      "A quantum computer is part of the machinery that hosts the uploaded mind. Check the film for how it is described.",
      "The story then moves from computing into nanotechnology, with the AI reshaping the world around it.",
    ],
    real: [
      "A Built In article that asked an expert about quantum computers in film reported that the film’s depiction of the quantum computer was mostly plausible.",
      "Quantum computers exist and are being built, though they are small and error-prone.",
    ],
    fiction: [
      "The same expert said the film goes too far into nanotechnology.",
      "Nobody knows how to upload a mind, and a quantum computer is not known to be required for one.",
    ],
    takeaway: "A reminder that the computer in a story can be the least implausible part. The leap to uploaded minds and self-assembling nanotech is where the film turns into fiction.",
    learn: [{ label: "What is quantum computing?", href: "/learn/what-is-quantum-computing" }, { label: "Quantum computing myths", href: "/myths" }],
    sources: [{ label: "Built In, “Quantum Computing Movies: How Realistic Are They?”", href: "https://builtin.com/articles/quantum-computer-movie-plots" }, { label: "Plot details are from memory; check the film." }],
    faq: [
      { q: "Could a quantum computer run an AI?", a: "Quantum computers are not known to be needed for AI, and today’s machines are far too small for it." },
      { q: "Is mind uploading possible?", a: "Not with any known technology. It is a speculative idea and not an established science." },
    ],
  },
  {
    slug: "mass-effect-2-2010",
    title: "Mass Effect 2",
    year: "2010",
    kind: "Video game",
    verdict: "Entanglement as a phone line",
    tone: "magic",
    premise: "A science-fiction role-playing game in which a commander assembles a team to stop a threat to the galaxy. Quantum entanglement communicators let the team talk across great distances.",
    says: [
      "Quantum entanglement communicators allow instant communication over any distance.",
    ],
    real: [
      "Entanglement is real and is used in experiments and in some secure communication schemes.",
    ],
    fiction: [
      "A Built In article reports that the expert it consulted judged the game’s entanglement-communicator science to be wrong.",
      "Entanglement cannot send a message by itself. The outcomes of measuring one half look random, and comparing results needs an ordinary channel limited by the speed of light.",
    ],
    takeaway: "The most common sci-fi use of entanglement, and the clearest correction: it links correlations, not conversations.",
    learn: [{ label: "Entanglement explained", href: "/learn/entanglement" }, { label: "Entanglement Visualizer", href: "/entanglement-visualizer" }, { label: "Teleportation Lab", href: "/quantum-teleportation-lab" }],
    sources: [{ label: "Built In, “Quantum Computing Movies: How Realistic Are They?”", href: "https://builtin.com/articles/quantum-computer-movie-plots" }, { label: "Game details are from memory; check the game." }],
    faq: [
      { q: "Can entanglement be used for instant messaging?", a: "No. The no-communication rule means entanglement alone cannot transmit information." },
      { q: "What is entanglement used for?", a: "Quantum computing, secure key distribution and sensing, among others." },
    ],
  },
];

export function getEntry(slug: string) {
  return entries.find((e) => e.slug === slug);
}

export const patterns: { h: string; p: string }[] = [
  { h: "Quantum as a place", p: "Films treat the quantum scale as a tiny world you can visit. Quantum mechanics is a theory of how small things behave, not a location." },
  { h: "Quantum as a magic word", p: "The word stands in for “science nobody can check”. If a film never says what a device does, the word is probably decoration." },
  { h: "Entanglement as telepathy", p: "Entanglement links measurement results, not minds. It cannot send messages by itself." },
  { h: "Many-worlds as a travel network", p: "The many-worlds interpretation says branches of reality do not interact. Fiction usually keeps the branches and removes that rule." },
  { h: "The quantum computer as an oracle", p: "Real machines are small and noisy and good at narrow tasks. They are not crystal balls." },
];
