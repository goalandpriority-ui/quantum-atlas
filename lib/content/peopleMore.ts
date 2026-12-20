import type { Person } from "./people";

const R = "November 2026";

export const morePeople: Person[] = [
  {
    slug: "alain-aspect",
    name: "Alain Aspect",
    born: "1947",
    nationality: "French",
    field: "Atomic and optical physics",
    affiliations: ["Institut d’Optique", "Université Paris-Saclay", "École Polytechnique"],
    era: "experiments",
    shortBio: "French physicist whose 1982 experiments gave the most convincing early evidence that Bell’s inequalities are violated.",
    whyTheyMatter:
      "Aspect’s experiments changed the analysers while photons were in flight, closing an important loophole in earlier tests and persuading many physicists that entanglement is real in the strong sense Bell described.",
    life: [
      { year: "1981–1982", event: "Performs a series of Bell-test experiments at Orsay, including one with rapidly switched polarisers." },
      { year: "2022", event: "Shares the Nobel Prize in Physics with Clauser and Zeilinger." },
    ],
    story: [
      {
        heading: "Closing the locality gap",
        paras: [
          "Earlier tests left open the possibility that detector settings were somehow communicated between the two sides. Aspect’s team switched the polarisation settings so fast that no light-speed signal could connect them during a measurement. The results violated Bell’s inequality by many standard deviations. Later experiments, including the 2015 loophole-free tests, closed the other gaps. Aspect also worked later on cold atoms and Anderson localisation.",
        ],
      },
    ],
    keyContributions: [
      { title: "Bell tests with switched analysers", year: "1982", description: "Showed a clear violation of Bell inequalities with time-varying settings." },
    ],
    honors: [{ year: "2022", name: "Nobel Prize in Physics (shared)" }],
    publications: [
      { title: "Experimental test of Bell’s inequalities using time-varying analyzers", year: "1982", venue: "Physical Review Letters 49" },
    ],
    legacy: ["His experiment is the standard reference when explaining why local hidden variables are ruled out."],
    faq: [{ q: "Was the Aspect experiment loophole-free?", a: "No. It closed the locality loophole in practice, but detector efficiency and other loopholes were closed in later experiments." }],
    related: [{ label: "Entanglement", href: "/dictionary/entanglement" }, { label: "E91 protocol", href: "/algorithms/e91-protocol" }],
    relatedPeople: ["john-bell", "john-clauser", "anton-zeilinger"],
    reviewed: R,
  },
  {
    slug: "anton-zeilinger",
    name: "Anton Zeilinger",
    born: "1945",
    birthplace: "Ried im Innkreis, Austria",
    nationality: "Austrian",
    field: "Experimental quantum physics",
    affiliations: ["University of Vienna", "Austrian Academy of Sciences"],
    era: "experiments",
    shortBio: "Austrian physicist who led the first experimental quantum teleportation and pushed entanglement into long-distance communication.",
    whyTheyMatter:
      "Zeilinger’s group turned quantum information protocols into experiments: teleportation, entanglement swapping, entangled-photon cryptography and satellite links. His work shows that ideas from theory can be realised in the laboratory and in space.",
    life: [
      { year: "1997", event: "His group reports the first experimental quantum teleportation of a photon state." },
      { year: "2004", event: "Entanglement-based quantum cryptography is demonstrated across the Danube in Vienna." },
      { year: "2017", event: "Collaborates with Pan Jianwei’s team on satellite-based entanglement and quantum communication experiments using China’s Micius satellite." },
      { year: "2022", event: "Shares the Nobel Prize in Physics with Aspect and Clauser." },
    ],
    story: [
      {
        heading: "From neutrons to photons",
        paras: [
          "Zeilinger began with neutron interferometry and moved to entangled photons. He studied multi-particle entanglement such as GHZ states, which provide even sharper conflicts with local hidden variables. The 1997 teleportation experiment, by Bouwmeester and colleagues in his group, was among the first to realise the protocol proposed in 1993, and an Innsbruck group reported teleportation at almost the same time.",
        ],
      },
      {
        heading: "Quantum communication at scale",
        paras: [
          "Later experiments sent entangled photons over free-space links of more than a hundred kilometres between Canary Islands and, with the Micius satellite, over distances of more than a thousand kilometres. These are early steps toward a quantum internet.",
        ],
      },
    ],
    keyContributions: [
      { title: "First quantum teleportation experiment", year: "1997", description: "Experimental realisation of teleporting a photon’s state." },
      { title: "GHZ-state experiments", year: "1999", description: "Tested multi-particle entanglement." },
      { title: "Long-distance entanglement", year: "2000s–2017", description: "Free-space and satellite links for quantum communication." },
    ],
    honors: [{ year: "2022", name: "Nobel Prize in Physics (shared)" }],
    publications: [
      { title: "Experimental quantum teleportation (Bouwmeester et al.)", year: "1997", venue: "Nature 390" },
    ],
    legacy: ["Satellite quantum communication projects in Europe and Asia build on his experiments."],
    faq: [{ q: "Did the 1997 experiment teleport a person?", a: "No. It transferred the quantum state of a single photon." }],
    related: [{ label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" }, { label: "Quantum repeater", href: "/dictionary/quantum-repeater" }],
    relatedPeople: ["john-bell", "alain-aspect", "charles-bennett"],
    reviewed: R,
  },
  {
    slug: "scott-aaronson",
    name: "Scott Aaronson",
    born: "1981",
    nationality: "American",
    field: "Theoretical computer science",
    affiliations: ["University of Texas at Austin"],
    era: "modern",
    shortBio: "Complexity theorist and widely read blogger who proposed BosonSampling and explains what quantum computers can and cannot do.",
    whyTheyMatter:
      "Aaronson’s research and writing give a rigorous check on hype. He has shown which tasks give evidence of quantum advantage and has repeatedly clarified popular misconceptions, such as the idea that quantum computers try every answer at once.",
    life: [
      { year: "2011", event: "With Alex Arkhipov, proposes BosonSampling, a task suited to photonic devices." },
      { year: "2013", event: "Publishes the book Quantum Computing since Democritus." },
      { year: "2019", event: "Contributes theory behind certified randomness proposals and comments on Google’s supremacy experiment." },
    ],
    story: [
      {
        heading: "Complexity theory for the quantum age",
        paras: [
          "Aaronson studies which problems quantum computers can solve efficiently and which they cannot. BosonSampling gave evidence that even non-universal photonic devices could perform tasks that are hard to simulate classically, which influenced later supremacy experiments. Through his blog, Shtetl-Optimized, he explains claims in plain language and sorts hype from substance.",
        ],
      },
    ],
    keyContributions: [
      { title: "BosonSampling", year: "2011", description: "A sampling task believed hard for classical computers, suited to photonics." },
      { title: "Public explanation of quantum computing", year: "2000s–present", description: "Clear correction of common misconceptions through writing and teaching." },
    ],
    publications: [
      { title: "The computational complexity of linear optics (with A. Arkhipov)", year: "2011", venue: "STOC 2011; Theory of Computing 9 (2013)", url: "https://arxiv.org/abs/1011.3245" },
    ],
    legacy: ["His rule of thumb: ask what a quantum speedup requires, and what classical algorithms have been ruled out."],
    misconceptions: [{ myth: "Quantum computers try all answers at once.", fact: "Superposition does not let you read out every answer. Interference must be arranged so the right answer becomes likely." }],
    faq: [{ q: "What is BosonSampling?", a: "A task of sampling from the output of identical photons passing through an optical network, believed hard for classical computers." }],
    related: [{ label: "Quantum vs classical computing", href: "/quantum-vs-classical" }, { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" }],
    relatedPeople: ["john-preskill", "umesh-vazirani", "seth-lloyd"],
    reviewed: R,
  },
];
