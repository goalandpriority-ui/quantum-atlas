import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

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
      id: "dimer-deeper",
      heading: "The Hubbard dimer, one level deeper",
      blocks: [
        p("The earlier section quoted the ground-state energy. Here we look inside the ground state, because that is where the physics lives. With two electrons of opposite spin and total spin zero, the six-state space shrinks to two states that matter. The first, which I call the covalent state, has one electron on each site in a spin-singlet combination, (|↑,↓⟩ − |↓,↑⟩)/√2. The second, the ionic state, has both electrons on the same site: (|↑↓,0⟩ + |0,↑↓⟩)/√2. In the basis {covalent, ionic} the Hamiltonian is a 2×2 matrix:"),
        math([
          "H  =  [  0   −2t  ]",
          "      [ −2t    U  ]",
        ], "The Hubbard dimer in the singlet sector. The off-diagonal element −2t is the hopping, which connects the two states; the entry U is the cost of the ionic state. I derived this by acting with the Hamiltonian on the two states and checked the eigenvalues numerically."),
        p("Its lower eigenvalue is U/2 − √((U/2)² + 4t²), which is the formula used earlier. The structure now explains it. With U = 0 the two states mix equally, and the electrons hop freely. As U grows the ionic state becomes expensive, and the ground state contains less of it. I computed the ground state of this matrix for several U with t = 1."),
        table(
          ["U", "Ground energy", "Weight of ionic state", "Overlap² with the mean-field state"],
          [
            ["0", "−2.0000", "0.5000", "1.0000"],
            ["1", "−1.5616", "0.3787", "0.9851"],
            ["2", "−1.2361", "0.2764", "0.9472"],
            ["4", "−0.8284", "0.1464", "0.8536"],
            ["8", "−0.4721", "0.0528", "0.7236"],
            ["16", "−0.2462", "0.0149", "0.6213"],
          ],
          "Two-site Hubbard model, t = 1. The mean-field state puts both electrons in the bonding orbital, which equals (covalent + ionic)/√2. All values are my own calculation."),
        p("Two columns deserve attention. The weight of the ionic state falls from 50% to 1.5% as U grows from 0 to 16, which is the electrons avoiding each other. The mean-field state, by contrast, has a fixed 50% ionic weight for every U, so it overweights the costly state more and more. That is the correlation error seen in the amplitudes instead of the energy."),
        p("The last column has a practical meaning for phase estimation. If you feed the mean-field state into phase estimation, the chance of reading out the ground-state energy equals the overlap squared. At U = 4 that is 85.4%, at U = 8 it is 72.4% and at U = 16 it is 62.1%. So the stronger the interaction, the worse the easy starting guess, which is the starting-state problem in numbers. For this two-electron toy, a better guess is cheap to build. For a large molecule it is not."),
        callout("A neat coincidence", "At U = 4 the ionic weight in the ground state is 0.1464 = sin²(π/8). A single rotation by the right angle prepares the exact ground state of the dimer. The browser widget below shows a circuit whose measured probability is that same number."),
      ],
    },
    {
      id: "qubit-form",
      heading: "What the Hamiltonian looks like to a quantum computer",
      blocks: [
        p("A quantum computer cannot use the Hamiltonian as written. It needs a sum of Pauli strings, such as Z⊗Z⊗I⊗I. I built the dimer Hamiltonian with the Jordan–Wigner mapping on four qubits (one per spin-orbital) and decomposed it by computing the overlap with each of the 4⁴ = 256 Pauli strings. This is my own calculation."),
        ul(
          "The number of non-zero Pauli strings at U = 4, t = 1 is 11.",
          "The identity term has coefficient 2.0.",
          "The single-Z terms each have coefficient −1.0 (four of them) and some two-Z products have +1.0.",
          "The sum of the absolute values of all coefficients is 10.0.",
        ),
        p("Eleven terms is tiny. The count grows quickly with system size: for a molecule with N spin-orbitals, the number of Pauli strings grows roughly like N⁴, which is the standard statement in the review literature (I quote it from general knowledge, not from a source I opened here). For a molecule with 100 spin-orbitals that is on the order of 10⁸ terms, which is why measuring all of them dominates the cost of VQE."),
        h3("A pitfall: the lowest eigenvalue of the full matrix is the wrong answer"),
        p("When I diagonalised the whole 16×16 matrix, the lowest eigenvalue was −1.0, not −0.8284. The reason is that the full space includes all particle numbers. A state with a single electron has energy −t = −1, which is lower than the two-electron ground state at U = 4. A naive search for the lowest eigenvalue would land on the wrong sector. In a real calculation one must restrict to the right number of electrons, either by building it into the starting state and the ansatz, or by adding a penalty term to the Hamiltonian. This is a typical trap for anyone coding a first VQE chemistry example, and it is the sort of detail that tutorials sometimes skip."),
      ],
    },
    {
      id: "vqe-dimer",
      heading: "A one-parameter VQE on the dimer",
      blocks: [
        p("Because the dimer reduces to two states, a one-parameter family reaches the exact answer: |ψ(θ)⟩ = cos θ |covalent⟩ + sin θ |ionic⟩. The energy is E(θ) = U sin²θ − 4t sinθ cosθ. For U = 4 and t = 1 I evaluated it:"),
        table(
          ["θ (radians)", "Energy E(θ)"],
          [
            ["0 (covalent only)", "0.0000"],
            ["0.30", "−0.7800"],
            ["0.3927 (π/8)", "−0.8284"],
            ["0.60", "−0.5888"],
            ["0.7854 (π/4, mean-field)", "0.0000"],
            ["0.90", "0.5067"],
            ["1.20", "2.1239"],
          ],
          "Energy landscape of the one-parameter ansatz on the Hubbard dimer, U = 4, t = 1. My own calculation; the minimum is at θ = π/8."),
        p("The landscape shows two things. The minimum sits at θ = π/8, where the energy equals the exact −0.8284. The mean-field point at θ = π/4 has energy exactly 0, matching the table in the earlier section (mean-field energy −2t + U/2 = 0 for U = 4). A VQE optimiser starting at the mean-field point would move downhill to the correct answer, and the improvement of 0.8284 is the whole correlation energy."),
        p("In practice the optimiser works from noisy estimates, so the question is how many shots the minimum needs. For a one-parameter problem the answer is modest, since the Hamiltonian has 11 terms and the landscape is smooth. For real molecules the cost grows with the number of terms, as the VQE lesson shows with its shot-noise table."),
      ],
    },
    {
      id: "chain-scaling",
      heading: "Experiment: from two sites to eight",
      blocks: [
        p("To see how the exact calculation grows, I extended the model to open chains of L sites at half filling (L/2 electrons of each spin), with U = 4 and t = 1. I built the Hamiltonian in the number-conserving basis and diagonalised it with SciPy. This is my own calculation."),
        table(
          ["Sites L", "States in the sector", "Ground energy", "Energy per site"],
          [
            ["2", "4", "−0.82843", "−0.41421"],
            ["4", "36", "−1.95315", "−0.48829"],
            ["6", "400", "−3.09257", "−0.51543"],
            ["8", "4,900", "−4.23581", "−0.52948"],
          ],
          "Exact ground energy of the open Hubbard chain, U = 4, t = 1. L = 2 matches the closed formula; larger L were computed by diagonalisation."),
        p("The energy per site changes by less each time, from −0.414 to −0.488 to −0.515 to −0.529, so a short chain already gives a decent estimate of the long-chain value. This is why classical methods can often work with modest-size pieces of a problem. The state count, meanwhile, goes from 4 to 4,900 and, by the earlier table, to 34 billion at 20 sites. Each added pair of sites multiplies the work by about 12 to 100. My calculation took a fraction of a second for L = 8 and would be out of reach on a laptop by about L = 16, where the sector has more than 165 million states."),
        callout("What this experiment is for", "It is a miniature of the central claim: exact classical methods run into exponential growth, and clever classical approximations make up for it in many cases. The Hubbard chain is also well studied in one dimension, where exact results exist, and I make no claim about the two-dimensional model, where the difficulty is real."),
      ],
    },
    {
      id: "classical-landscape",
      heading: "The classical competition",
      blocks: [
        p("Before asking what a quantum computer might add, it helps to know what classical chemists already do. The description below is from general knowledge of the field, and I did not open sources for it in this session."),
        ul(
          "Density functional theory is the workhorse for molecules and materials. It is cheap and often accurate, and it struggles with strongly correlated electrons.",
          "Coupled-cluster methods are highly accurate for many molecules at a cost that grows quickly with size.",
          "Density-matrix renormalisation group methods work very well on one-dimensional and some quasi-one-dimensional systems.",
          "Quantum Monte Carlo methods sample the wavefunction and can handle larger systems, with a sign problem in many fermionic cases.",
        ),
        p("The hope for quantum computers is concentrated on strongly correlated systems, where these methods are least reliable. Examples often mentioned include certain transition-metal catalysts and some materials. The Reiher paper on nitrogenase, whose abstract I opened, frames this kind of problem as a target. Whether the quantum calculations will deliver a better answer than the best classical ones, and at what cost, is the open question."),
        h3("How to judge a claimed chemistry advantage"),
        ol(
          "Which molecule, in which basis set, and how many orbitals? Small molecules are classically easy.",
          "What is the classical reference, and how accurate is it for this problem?",
          "What accuracy was reached, in which units, and how was it verified?",
          "Was it run on hardware or a simulator? A simulation of ten qubits is a classical computation.",
          "What are the resources: qubits, gates, shots and time? A result that needs a year of device time is not a practical method.",
        ),
      ],
    },
    {
      id: "run-chem",
      heading: "A circuit with the same number as the dimer",
      blocks: [
        p("The widget below runs H, then T, then H on one qubit. The probability of reading 1 is sin²(π/8) = 0.1464, which is also the ionic weight in the Hubbard dimer's ground state at U = 4. The coincidence is not deep, but it shows how a single rotation can set a probability to the value a chemistry problem needs. Predict, then run."),
        C.hth,
        p("A real chemistry circuit uses many such rotations on many qubits and measures many Pauli terms. The tiny example is useful only because every number can be checked by hand."),
      ],
    },
    {
      id: "dimer-time",
      heading: "Simulating the dimer in time: how many Trotter steps?",
      blocks: [
        p("Phase estimation needs the evolution operator e^(−iHt), and a quantum computer builds it from short steps. The Hamiltonian splits into a hopping part and an interaction part that do not commute, so the exact evolution is replaced by an alternating product, as in the Trotter lesson. I measured how well this works on the dimer with U = 4, t = 1, starting from the mean-field state, evolved for total time T = 1. The error is the length of the difference between the exact final state and the product-formula final state. This is my own NumPy calculation on the four-qubit matrices."),
        table(
          ["Steps r", "First-order error", "Second-order error"],
          [
            ["1", "1.6307", "1.4485"],
            ["2", "0.4362", "0.3031"],
            ["4", "0.1376", "0.0653"],
            ["8", "0.0581", "0.0157"],
            ["16", "0.0277", "0.00389"],
            ["32", "0.0137", "0.00097"],
          ],
          "State error of product formulas for the Hubbard dimer evolved for time 1, from the mean-field state. My own calculation."),
        p("Two features stand out. With a single step the error exceeds 1.4, which means the state is badly wrong, because the hopping and interaction terms are strongly non-commuting (the norm of their commutator is 8 in these units). Second, the large-r behaviour matches the general rule: doubling r halves the first-order error (0.0277 to 0.0137) and quarters the second-order error (0.00389 to 0.00097). A target accuracy of 0.001 needs about 32 second-order steps here, and a first-order formula would need far more than the 32 I tried."),
        p("This is a four-qubit toy with one time unit. A real molecule has thousands of Pauli terms and the evolution time needed for a precise energy is long, since the energy precision of phase estimation is roughly the inverse of the total time. The two factors multiply, which is why published resource estimates for useful molecules involve very large gate counts. I did not collect those figures in this session, so I quote none."),
      ],
    },
    {
      id: "units",
      heading: "Units and what 'chemical accuracy' means",
      blocks: [
        p("Our Hubbard numbers are in units of the hopping t, which is a model parameter. A real calculation has energies in hartree, the atomic unit of energy, and the traditional target is chemical accuracy, about 1.6 millihartree (roughly 1 kcal/mol). I state that value from general knowledge and did not check a source for it here. It is chosen because reaction rates change by a large factor for energy differences of that size at room temperature, so an error larger than this makes a prediction unreliable."),
        p("To see what this demands, use the shot-noise arithmetic from the VQE lesson. To get a standard error of 0.0016 on an energy whose single-shot spread is about 1 (in the same units), you need roughly 1/0.0016² = 390,625 shots for one measurement group. A molecule with many groups multiplies this. A practical lesson: the target accuracy is set by chemistry, not by what is convenient for the quantum device, and it is demanding."),
        h3("Why total energy is the wrong thing to compare"),
        p("Chemists rarely care about total energies. They care about differences: the energy of a product minus a reactant, or a bound pair minus its separated parts. Systematic errors often cancel in differences, so a method with a large total error can still give a good reaction energy. This is another reason that a headline 'we computed the energy of molecule X' is not a headline about usefulness. The relevant claim is about a difference that decides something."),
      ],
    },
    {
      id: "what-is-missing",
      heading: "What the toy model leaves out",
      blocks: [
        p("It is worth listing what separates the Hubbard dimer from a real molecule, so that the toy is not mistaken for the real thing."),
        ul(
          "Real molecules use a basis of orbitals centred on atoms, and the electron–electron repulsion has a more complicated form with up to four orbital indices, not a single on-site number U.",
          "The nuclei move. Reaction energies depend on geometry, so many calculations at different geometries are needed.",
          "Real systems have many more electrons and orbitals, so the state space is far larger than 16.",
          "Environment matters. Many reactions happen in solution or inside a protein, which adds more atoms and more approximations.",
          "Accuracy targets are tight, as the previous section explains.",
        ),
        p("Despite these differences the Hubbard dimer teaches the main structure: a Hamiltonian written as a few terms, a ground state that is a superposition of simple configurations, an easy mean-field guess that gets worse as interactions grow, and a correlation energy that a good method must capture. That is the content you carry to the next lesson on the variational eigensolver, and to the reading of any paper on quantum chemistry."),
        callout("A fair summary", "Quantum chemistry is one of the best-motivated applications of quantum computing, and also one where the advantage over strong classical methods remains to be shown on a problem of practical value. Both parts of that sentence are true."),
      ],
    },
    {
      id: "pe-budget",
      heading: "A phase-estimation budget for the dimer",
      blocks: [
        p("Phase estimation turns an energy into a binary fraction. For that, the energy must be mapped onto a phase between 0 and 1. For the dimer at U = 4, t = 1, the two-electron singlet energies are −0.8284 and 4.8284, so the spectrum spans a width of 5.657. If we choose the evolution time so that this width maps to one full turn, then t counting qubits resolve the energy to about 5.657 / 2ᵗ. This is my own arithmetic, and the mapping is a simplification that real implementations treat with more care."),
        table(
          ["Counting qubits t", "Energy resolution", "Controlled-U applications (2ᵗ − 1)"],
          [
            ["4", "0.354", "15"],
            ["6", "0.0884", "63"],
            ["8", "0.0221", "255"],
            ["10", "0.00552", "1,023"],
            ["12", "0.00138", "4,095"],
          ],
          "Resolution of phase estimation for a spectrum of width 5.657, with the window mapped to one turn. My own arithmetic."),
        p("To reach a resolution of 0.01 in these units you need t = 10, about a thousand applications of the evolution operator, each of which is itself a Trotter circuit with dozens of steps, as the previous table suggests. The cost multiplies. A thousand applications times 32 steps times 11 terms is about 350,000 elementary rotations for a four-qubit toy problem that a laptop solves instantly. The point is not that the toy is hard but that the cost of the method scales with the precision demanded, and the real problems need far more precision and far more terms."),
        h3("The cost of a poor starting state"),
        p("Using the overlaps from the table of the dimer, a single run of phase estimation returns the ground-state energy with probability equal to the overlap squared. If you can repeat the run and take the lowest energy seen, the expected number of runs needed to see the ground state at least once is about 1 divided by that overlap. Computed from the table:"),
        table(
          ["U", "Overlap²", "Runs needed on average"],
          [
            ["4", "0.8536", "1.2"],
            ["8", "0.7236", "1.4"],
            ["16", "0.6213", "1.6"],
            ["Hypothetical weak overlap", "0.01", "100"],
          ],
          "Expected number of phase-estimation runs to see the ground state, equal to 1 divided by the overlap squared. The last row is a hypothetical illustration, not a computed molecule."),
        p("For the dimer the cost is trivial. For a large molecule an overlap of 1% would mean about a hundred runs, each long. This is why work on preparing good approximate ground states is as important as work on the phase-estimation circuit itself. A method that improves the overlap from 0.01 to 0.5 cuts the cost by a factor of fifty, with no change to the hardware."),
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
