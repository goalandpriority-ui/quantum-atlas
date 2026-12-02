import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const chemistryLesson: Lesson = {
  slug: "quantum-chemistry-introduction",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Chemistry on a Quantum Computer: An Introduction with a Worked Toy Model",
  seoTitle: "Quantum Chemistry with Quantum Computers: Why Molecules Are Hard, the Hubbard Dimer Worked Example, Scaling Tables and Honest Limits",
  description:
    "An introduction to quantum computational chemistry: why electrons in molecules are hard to simulate, what a Hamiltonian and correlation energy are, a fully worked two-site Hubbard model with exact numbers, how Hilbert-space size explodes, and what PE and VQE offer, with honest limits.",
  intro: [
    "Chemistry is quantum mechanics applied to atoms. Whether a medicine binds to a protein, whether a catalyst can split a stubborn molecule, whether a battery material is stable: each question depends on how electrons arrange themselves, and electrons obey quantum rules. Chemistry was one of the first applications proposed for quantum computers, and it remains one of the most discussed.",
    "The review by McArdle, Endo, Aspuru-Guzik, Benjamin and Yuan, published in Reviews of Modern Physics in 2020, covers this area. The abstract I opened says it focuses on near-term quantum computers for chemistry. The paper by Reiher, Wiebe, Svore, Wecker and Troyer on reaction mechanisms, whose abstract I opened, discusses the nitrogenase enzyme as a target. I did not obtain concrete qubit counts or run times from either source in this session, so I will not quote any.",
    "Instead of quoting resource estimates, this lesson builds understanding. We look at why the problem is hard, work through a model small enough to solve by hand and by computer, the two-site Hubbard model, and measure how fast the problem size grows. All numbers were computed in my own simulation. The model is a simplified teaching example. It is not a real molecule.",
  ],
  youWillLearn: [
    "What the electronic Hamiltonian is and what the ground-state energy means.",
    "What correlation energy is, and why simple methods miss it.",
    "How to solve a two-site Hubbard model exactly, with numbers.",
    "How the problem size grows with the number of orbitals.",
    "Where phase estimation and VQE fit into the picture.",
    "What is and is not established about quantum advantage in chemistry.",
  ],
  prerequisites: [
    { slug: "variational-quantum-eigensolver", title: "The Variational Quantum Eigensolver (VQE)" },
    { slug: "quantum-simulation-deep-dive", title: "Quantum Simulation: A Deep Dive" },
  ],
  next: [
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "quantum-machine-learning-introduction", title: "Quantum Machine Learning: An Introduction" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the arXiv abstract pages for McArdle et al. (quantum computational chemistry), Reiher et al. (reaction mechanisms and nitrogenase), Peruzzo et al. (the first VQE experiment) and Preskill (the NISQ era). From the Reiher paper I obtained only its qualitative framing and no resource numbers, so none are quoted. The Hubbard-model numbers and the scaling tables are my own calculations. The statement that the simple mean-field value for the dimer is −2t + U/2 is my derivation for one doubly occupied bonding orbital, not a value from running a chemistry package.",
  sections: [
    {
      id: "why-hard",
      heading: "Why molecules are hard",
      blocks: [
        p("A molecule is a set of nuclei and electrons. Because nuclei are thousands of times heavier than electrons, chemists usually treat the nuclei as fixed and solve for the electrons. The electronic Hamiltonian is the energy operator for those electrons. It includes the motion of each electron, the pull from the nuclei, and the push of each electron against every other electron."),
        p("That last part, the electron–electron repulsion, is the source of the difficulty. If electrons did not interact, each could be solved separately and the answer would be a simple combination. Because they do interact, the state of one depends on all the others, and the full state cannot be written as a product of individual states. The electrons are entangled."),
        p("The ground-state energy is the lowest energy the electrons can have for the given arrangement of nuclei. Chemists compute it for many arrangements to learn about shapes of molecules, reaction barriers and binding strengths. Small differences matter: the energy differences that decide whether a reaction proceeds are often tiny compared with the total energy."),
        h3("Mean-field methods and correlation energy"),
        p("A common first approximation treats each electron as moving in the average field of the others. This mean-field picture is cheap and often decent. The error it leaves behind has a name: the correlation energy, defined as the exact energy minus the mean-field energy. It captures the way electrons actively avoid each other. In some molecules the correlation energy is small and mean-field methods work well. In others, such as molecules with stretched bonds or certain metal centres, it is large, and capturing it is the hard part."),
        callout("Where quantum computers might help", "The hope is that quantum computers can represent and manipulate highly entangled electron states directly, instead of squeezing them into approximations. Whether this will beat the best classical methods on problems people care about is still being investigated."),
      ],
    },
    {
      id: "hubbard",
      heading: "A solvable toy: the two-site Hubbard model",
      blocks: [
        p("The Hubbard model is a standard simplified picture of interacting electrons. Take two sites, like two atoms, and two electrons. Each site can hold up to two electrons, one spin-up and one spin-down. Two numbers define the model. The hopping t is the energy gained when an electron moves between sites, and the interaction U is the energy cost when two electrons sit on the same site."),
        math([
          "H  =  −t · Σ_σ ( c†₀σ c₁σ + c†₁σ c₀σ )   +   U · ( n₀↑ n₀↓ + n₁↑ n₁↓ )",
        ], "The two-site Hubbard Hamiltonian. The first part lets electrons hop between sites. The second part penalises double occupation of a site."),
        p("There are four spin-orbitals (two sites times two spins), so the full space has 2⁴ = 16 states. With exactly two electrons and no restriction on total spin, there are 6 states. I built the Hamiltonian as a 16×16 matrix using the Jordan–Wigner mapping, which is a standard way to turn fermion operators into qubit operators, and diagonalised the 6-state block."),
        p("For the lowest state with total spin zero there is a closed formula. Setting t = 1, the exact ground-state energy is E = U/2 − √((U/2)² + 4). I checked that the numerical diagonalisation matches it to five decimal places."),
        table(
          ["U (with t = 1)", "Exact ground energy", "Simple mean-field value (−2t + U/2)", "Correlation energy (exact − mean-field)"],
          [
            ["0", "−2.0", "−2.0", "0.0"],
            ["2", "−1.23607", "−1.0", "−0.23607"],
            ["4", "−0.82843", "0.0", "−0.82843"],
            ["8", "−0.47214", "2.0", "−2.47214"],
          ],
          "Two-site Hubbard model, two electrons. The mean-field value is the energy when both electrons share one bonding orbital, which I derived as −2t + U/2. The gap grows with U."
        ),
        p("The pattern is the whole story in miniature. With no interaction (U = 0) the simple picture is exact. As U grows, the electrons would rather avoid sitting on the same site, but the mean-field state forces them to overlap half the time, so it overestimates the energy by more and more. At U = 8 the mean-field energy is off by 2.47 in units of t, which is larger than the exact energy itself."),
        h3("The full spectrum"),
        p("Within the two-electron sector the six exact energies at U = 4 are about −0.8284, 0, 0, 0, 4 and 4.8284. The lowest is the ground state. The three zeros are states with total spin one, which do not feel the interaction. The remaining two are states where the electrons sit together. A quantum algorithm for chemistry seeks the lowest of these."),
        callout("Not a real molecule", "The Hubbard dimer is a teaching model. It has the same ingredients as real chemistry (hopping, repulsion, spin) but it is not hydrogen, and no energies here should be compared with experimental values."),
      ],
    },
    {
      id: "scaling",
      heading: "How fast the problem grows",
      blocks: [
        p("The Hubbard dimer has 4 qubits under the Jordan–Wigner mapping, one per spin-orbital. For a chain of L sites there are 2L spin-orbitals and so 2L qubits, and the full space has 4ᴸ states. Restricting to L/2 electrons of each spin shrinks it, but it still grows very fast."),
        table(
          ["Sites L", "Qubits 2L", "Full space 4ᴸ", "Half-filling, zero net spin: C(L, L/2)²"],
          [
            ["2", "4", "16", "4"],
            ["4", "8", "256", "36"],
            ["6", "12", "4,096", "400"],
            ["8", "16", "65,536", "4,900"],
            ["10", "20", "1,048,576", "63,504"],
            ["12", "24", "16,777,216", "853,776"],
            ["14", "28", "268,435,456", "11,778,624"],
            ["16", "32", "4,294,967,296", "165,636,900"],
            ["20", "40", "1,099,511,627,776", "34,134,779,536"],
          ],
          "Size of the Hubbard-model state space. The last column counts states with exactly L/2 electrons of each spin. Even this restricted count passes 34 billion at 20 sites."),
        p("A real molecule needs many more orbitals than this. A modest basis set for a medium-sized molecule uses dozens to hundreds of spin-orbitals. Classical chemists get around the growth with clever approximations that do not store every amplitude, and these work well for many systems. The open question is for which systems they fail and a quantum computer would succeed."),
        p("It is worth noting what the table does and does not prove. It shows that exact classical storage is impossible past a few dozen orbitals. It does not show that quantum computers solve the problem cheaply, because the quantum algorithm still needs a good starting state, enough qubits, and enough gates. McArdle and colleagues’ review addresses these costs, and I refer you to it for numbers I did not collect."),
      ],
    },
    {
      id: "algorithms",
      heading: "Which quantum algorithms are used?",
      blocks: [
        h3("Quantum phase estimation"),
        p("The earlier lesson showed how phase estimation reads an energy out of the evolution operator e^(−iHt). It can give a precise ground-state energy, but it needs a long, deep circuit and a starting state with good overlap with the true ground state. It is the leading candidate for the fault-tolerant era. Cleve and colleagues’ 1997 paper, whose abstract I opened, shows phase estimation as the common core of several algorithms."),
        h3("The variational quantum eigensolver"),
        p("VQE, covered in its own lesson, uses short circuits and a classical optimiser. Peruzzo and colleagues’ 2013 experiment, as the abstract states, computed the ground-state energy of He-H⁺ to chemical accuracy on a photonic processor. That was a very small system, and the method’s later scaling problems (shot counts, barren plateaus) are described in the VQE lesson."),
        table(
          ["Method", "Circuit depth", "Precision", "Hardware era", "Main obstacle"],
          [
            ["Phase estimation", "Very deep", "High, in principle", "Fault-tolerant", "Needs error correction and a good starting state"],
            ["VQE", "Shallow", "Limited by ansatz and shots", "Noisy (NISQ)", "Many measurements; optimisation; barren plateaus"],
          ],
          "A qualitative comparison. These are general descriptions; I did not collect resource numbers for real molecules."),
        h3("The starting-state problem"),
        p("Phase estimation returns the ground-state energy only with probability roughly equal to the overlap squared between your input and the true ground state. If your guess barely overlaps, you will most often read out an excited-state energy instead. For the Hubbard dimer the ground state is easy to describe, but for a large molecule with strong correlation, preparing a good approximation is itself a hard research problem."),
        h3("From orbitals to qubits"),
        p("In practice a chemistry package supplies the integrals describing the molecule, and a mapping such as Jordan–Wigner turns the fermionic Hamiltonian into Pauli strings. The Pauli terms are then used by VQE (as measurement groups) or by phase estimation (as a time-evolution circuit). My Hubbard calculation followed the same path on a miniature scale."),
      ],
    },
    {
      id: "state",
      heading: "What is established and what is not",
      blocks: [
        ul(
          "Established: the exact classical method scales exponentially with orbitals, as the table shows, and the Hubbard dimer’s mean-field error grows with the interaction.",
          "Established in small experiments: VQE has computed ground-state energies of tiny molecules to chemical accuracy, per the abstract of the 2013 paper.",
          "Open: whether any quantum method will beat the best classical chemistry methods on a problem of real industrial value. Preskill’s 2018 NISQ paper, whose abstract I opened, frames the near-term machines as roughly 50 to 100 qubits limited by noise, so the answer for current devices is not yet in.",
          "Open: how many qubits and gates are needed for targets such as nitrogenase. I did not obtain concrete figures from the Reiher paper in this session and do not quote any."
        ),
        p("The right way to think about quantum chemistry today is as a promising research direction with a clear physical motivation, strong small-scale demonstrations of the method, and large practical hurdles still ahead."),
      ],
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      blocks: [
        h3("Why not just use a bigger classical computer?"),
        p("Because exact storage doubles with every added orbital, as the scaling table shows. Classical approximate methods are strong, but their accuracy is not guaranteed for strongly correlated systems."),
        h3("What is chemical accuracy?"),
        p("An energy error of about 1 kcal/mol, which equals 1.5936 millihartree. It is the rough level needed to predict reaction rates and energies usefully."),
        h3("Is the Hubbard model used in real research?"),
        p("It is a standard model in condensed-matter physics and is often used as a benchmark for algorithms. I used it here because it is small enough to verify. I did not survey the research literature on it."),
        h3("Can I run this on my laptop?"),
        p("The two-site model, yes: it is a 16×16 matrix. The same method with a few more sites also works on a laptop, up to the memory limits shown in the VQE lesson."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["What is the correlation energy, in one sentence?", "The exact ground-state energy minus the mean-field energy: the part of the energy that comes from electrons avoiding each other."],
          ["For the two-site Hubbard model with t = 1 and U = 4, what is the exact ground energy?", "U/2 − √((U/2)² + 4) = 2 − √8 = −0.82843."],
          ["How many qubits does a 10-site Hubbard chain need under Jordan–Wigner, and how many states are in the full space?", "20 qubits and 4¹⁰ = 1,048,576 states."],
          ["Why does phase estimation need a good starting state?", "It returns the ground-state energy with probability about equal to the overlap squared with the input state."],
          ["Why is VQE called a near-term method?", "Its circuits are short, so noisy hardware can run them, unlike deep phase-estimation circuits."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "Electron–electron repulsion makes molecular states entangled, so exact classical simulation scales exponentially.",
          "Correlation energy is what mean-field methods miss; in the Hubbard dimer it grows from 0 at U = 0 to −2.47 at U = 8 (t = 1).",
          "State space grows as 4ᴸ for L sites; even the restricted count is 34 billion at 20 sites.",
          "Phase estimation is the fault-tolerant route; VQE is the near-term route.",
          "Quantum advantage in chemistry is still an open question."
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum computational chemistry", url: "https://arxiv.org/abs/1808.10402", publisher: "arXiv / Reviews of Modern Physics 92, 015003 (McArdle et al.)", note: "Opened the abstract. Review with a focus on near-term quantum computers for chemistry." },
    { title: "Elucidating reaction mechanisms on quantum computers", url: "https://arxiv.org/abs/1605.03590", publisher: "arXiv / PNAS (Reiher et al., 2016)", note: "Opened the abstract. Qualitative framing around the nitrogenase enzyme; no resource numbers collected." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al., 2013)", note: "Opened the abstract. He-H⁺ ground-state energy to chemical accuracy on a photonic processor." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve et al., 1997)", note: "Opened the abstract. Algorithms as instances of phase estimation." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "arXiv / Quantum (J. Preskill, 2018)", note: "Opened the abstract. 50 to 100 qubits, noise-limited." },
  ],
};
