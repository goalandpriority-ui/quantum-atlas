import type { DeepProfile } from "../deepTypes";

export const leeEvidenceExponentialAdvantageChemistry2023Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The hypothesis, written as a ratio of two costs",
      body: [
        "The paper’s most useful move is to turn a slogan into something that can be checked. An exponential quantum advantage (EQA) for ground-state energies would mean that the ratio of the best classical cost to the quantum cost grows exponentially with system size. Equation 1 of the paper gives the quantum cost to precision ε as poly(1/S) × [poly(L)poly(1/ε) + C]. The bracket holds the phase-estimation circuit, which is polynomial in the basis size L and in 1/ε, and C, the cost of preparing the starting state. The factor in front is the repetition count, 1/S² for textbook phase estimation, where S is the overlap of the prepared state with the true ground state.",
        "Read that way, the familiar claim that phase estimation gives an exponential speedup already assumes two things: that S does not shrink exponentially with L, and that C stays polynomial. The authors call the version they test the specific EQA hypothesis: for generic chemical Hamiltonians, quantum state preparation is polynomially easy while the best classical heuristics are exponentially hard. Both halves must hold. If the quantum side is exponential, there is no advantage to speak of; if the classical side is polynomial, the advantage is at most polynomial.",
        "Two definitions keep the test honest. First, the target error is taken per unit of system (per metal atom, per carbon, per lattice site), because a molecule twice as big has roughly twice the energy, and demanding the same total error makes the problem harder for every method alike. Second, the classical competitor is the best heuristic in actual use, not exact diagonalisation. A method with no error guarantee still counts if, in practice, its error per unit stays fixed while its cost grows polynomially.",
      ],
      bullets: [
        "Quantum side, tested: overlap of simple ansatz states with the ground state, and adiabatic preparation time, in iron–sulfur clusters.",
        "Classical side, tested: cost against size and accuracy for coupled cluster, DMRG, PEPS tensor networks and quantum embedding, in molecules and lattice models.",
        "Not tested: excited states, dynamics, finite-temperature properties, or any task other than the ground-state energy.",
      ],
    },
    {
      heading: "Worked example: how a product state loses weight in a chain of free fermions",
      body: [
        "The orthogonality catastrophe sits at the centre of the paper’s state-preparation argument, and it can be seen exactly in a model chosen for this page: spinless fermions hopping on an open chain of L sites, with hopping amplitude 1 and L/2 particles. Without interactions, every ground state is a single Slater determinant, so the overlap between two of them is the determinant of the L/2 × L/2 matrix of overlaps between their occupied orbitals. That makes the numbers exact at any size, something no interacting molecule allows.",
        "Take as the starting state the ground state of the uniform chain, a stand-in for a mean-field guess. Compare it with the ground state of two changed chains. In the local case, one site in the middle has its energy raised by 1. In the global case, every site gets a potential of +0.5 or −0.5, alternating along the chain. The weight |⟨start|target⟩|² is what phase estimation would need, and 1/weight is the expected number of runs to land on the target ground state once.",
        "The table shows the result. The local change costs almost nothing: the weight drifts from 0.944 at 8 sites to 0.873 at 256 sites, and at 512 sites (not shown) it is 0.860. A straight-line fit of log weight against log L over 16 to 512 sites gives an exponent of about −0.022, the slow power law known as Anderson’s orthogonality catastrophe. The global change is another story. The weight halves between 8 and 16 sites, then keeps falling ever faster, reaching 1.04 × 10⁻⁵ at 256 sites, at which point phase estimation would need about 97,000 runs. At 512 sites the weight is 1.1 × 10⁻¹⁰, about nine billion runs.",
      ],
      table: {
        caption: "Weight of the uniform-chain ground state on the ground state of a chain with one site changed (local) or every site changed by ±0.5 (global), and the expected phase-estimation runs 1/weight for the global case. Spinless fermions at half filling, open chain. Computed for this page with NumPy 2.5.3.",
        headers: ["Sites L", "Local weight", "Global weight", "Runs, global"],
        rows: [
          ["8", "0.9438", "0.7132", "1.4"],
          ["16", "0.9287", "0.4863", "2.1"],
          ["32", "0.9142", "0.2342", "4.3"],
          ["64", "0.9003", "0.05559", "18"],
          ["128", "0.8867", "0.003169", "316"],
          ["256", "0.8733", "1.036 × 10⁻⁵", "96,500"],
        ],
      },
      code: {
        caption: "The calculation behind the table. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; the comment lines show the output it printed.",
        lines: [
          "import numpy as np",
          "def ground_orbitals(L, onsite):",
          "    H = np.diag(onsite) - np.eye(L, k=1) - np.eye(L, k=-1)",
          "    return np.linalg.eigh(H)[1][:, :L // 2]   # fill the lowest L/2 levels",
          "def weight(A, B):",
          "    return np.linalg.det(A.T @ B) ** 2        # |<Slater A|Slater B>|^2",
          "for L in [8, 16, 32, 64, 128, 256]:",
          "    ref = ground_orbitals(L, np.zeros(L))",
          "    imp = np.zeros(L); imp[L // 2] = 1.0     # one site changed",
          "    stag = 0.5 * (-1.0) ** np.arange(L)    # every site changed",
          "    wl = weight(ref, ground_orbitals(L, imp))",
          "    wg = weight(ref, ground_orbitals(L, stag))",
          "    print(f\"{L:3d}   {wl:.4f}   {wg:.3e}   {1 / wg:.3g}\")",
          "# output, columns L, local weight, global weight, runs:",
          "#   8   0.9438   7.132e-01   1.4",
          "#  16   0.9287   4.863e-01   2.06",
          "#  32   0.9142   2.342e-01   4.27",
          "#  64   0.9003   5.559e-02   18",
          "# 128   0.8867   3.169e-03   316",
          "# 256   0.8733   1.036e-05   9.65e+04",
        ],
      },
      after: [
        "Electrons have spin. If spin-up and spin-down fermions each fill the same chain independently, the weight of the combined state is the square of the spinless weight, so the 128-site global case drops from 3.2 × 10⁻³ to 1.0 × 10⁻⁵ (computed for this page). Doubling the number of independent species squares the problem, which is the s to the power O(L) behaviour the paper describes for non-interacting subsystems.",
        "The example also carries the paper’s deeper lesson. Here every overlap was cheap to compute because the model is classically easy: the exact ground state is a single determinant found by diagonalising an L × L matrix. Whenever a starting state is known to have a large overlap, someone usually had a good classical description of the ground state, and the energy may be within reach of that same description. That is the trap the authors point to in the real molecules.",
      ],
    },
    {
      heading: "From a per-site loss to a repetition count",
      body: [
        "The global case loses a fixed fraction of weight per site once the chain is long. Comparing 128 and 256 sites gives a per-site factor of 0.9563, a loss of about 4.4% per added site; comparing 64 and 128 gives 0.9562, so the rate has settled. At that rate the weight falls by a factor of 10 every 51.5 sites. The table repeats the measurement for four strengths of the alternating potential. Even a potential of ±0.1, a tenth of the hopping energy, loses a factor of 10 every 251 sites. The decay is slower for weaker changes, but it is still exponential: a large enough system defeats any fixed per-site mismatch.",
      ],
      table: {
        caption: "Per-site weight factor (from the 128- and 256-site weights) and sites needed to lose a factor of 10 in weight, for alternating potentials of different strength on the free-fermion chain. Computed for this page with NumPy 2.5.3.",
        headers: ["Potential ±δ", "Weight at 128 sites", "Weight at 256 sites", "Per-site factor", "Sites per factor of 10"],
        rows: [
          ["0.1", "0.3165", "0.09801", "0.9909", "251"],
          ["0.25", "0.05460", "0.003007", "0.9776", "102"],
          ["0.5", "0.003169", "1.036 × 10⁻⁵", "0.9563", "51.5"],
          ["1.0", "1.666 × 10⁻⁵", "2.93 × 10⁻¹⁰", "0.9180", "26.9"],
        ],
      },
      after: [
        "The same arithmetic for molecules: suppose a starting state keeps a weight q on each of n roughly independent fragments, so that the total weight is qⁿ and phase estimation needs q⁻ⁿ runs. With q = 0.9, 10 fragments need about 2.9 runs, 40 need about 68 and 80 need about 4,600. With q = 0.5 the counts are 1,024, about 10¹² and about 1.2 × 10²⁴. If instead a cleverer state kept a weight of 1/n, the runs would grow only as n: 10, 40, 80. These are illustrations computed for this page, and they show why the paper treats the scaling of S, not its value at one size, as the deciding question.",
      ],
    },
    {
      heading: "The iron–sulfur overlaps in Table S3, read as run counts",
      body: [
        "The paper’s Figure 1B plots weights against the number of metal centres; the supplementary Table S3 lists the underlying overlaps S of the best single determinant and the best single configuration state function (CSF) with the DMRG ground state, extrapolated to infinite bond dimension. Squaring them and inverting gives the expected number of phase-estimation runs per successful projection. Those last two columns are computed for this page; the overlaps and active spaces are the authors’ reported values.",
        "Three patterns stand out. The CSF, which respects the total spin of the cluster, beats the single determinant by a factor of about 1.6 to 11 in weight, so spin adaptation is worth having. The eight-metal P-cluster states need between about 21,000 and 482,000 determinant runs, against 2,800 and 46,000 for the two four-iron states. And the oxidation state matters almost as much as size: the two four-iron clusters differ by a factor of about 17 in determinant runs. For FeMo-co the authors give a determinant weight of about 10⁻⁷ in the main text, about ten million runs; the FeMo-co rows of Table S3 are reported at finite bond dimension only, so they are not repeated here.",
      ],
      table: {
        caption: "Extrapolated overlaps S from Table S3 of Lee et al. (2023), active spaces from their Section S3.1, and weights S² and runs 1/S² computed for this page. CAS(ne,mo) means n electrons in m orbitals, 2m qubits.",
        headers: ["Cluster (oxidation states)", "Active space", "S, determinant", "Runs, determinant", "S, CSF", "Runs, CSF"],
        rows: [
          ["[4Fe-4S] (2 Fe(II), 2 Fe(III))", "CAS(54e,36o)", "4.65 × 10⁻³", "46,000", "1.47 × 10⁻²", "4,600"],
          ["[4Fe-4S] (4 Fe(III))", "CAS(52e,36o)", "1.90 × 10⁻²", "2,800", "6.34 × 10⁻²", "250"],
          ["P-cluster, P^N", "CAS(114e,73o)", "6.83 × 10⁻³", "21,000", "8.63 × 10⁻³", "13,000"],
          ["P-cluster, P^syn", "CAS(108e,71o)", "1.92 × 10⁻³", "271,000", "3.15 × 10⁻³", "101,000"],
          ["P-cluster, P^ox", "CAS(120e,77o)", "1.44 × 10⁻³", "482,000", "4.72 × 10⁻³", "45,000"],
        ],
      },
      after: [
        "A run count of 10⁴ or 10⁵ is not by itself a disaster for a fault-tolerant machine; it multiplies the runtime but does not make it exponential. The paper’s concern is the trend. If the weight per added metal centre keeps falling at the rate seen between four and eight centres, larger multi-metal systems would need run counts that grow without any polynomial bound, unless a better state is supplied, and supplying that state is a classical-heuristic problem.",
      ],
    },
    {
      heading: "Adiabatic preparation behaves like a search problem",
      body: [
        "Adiabatic state preparation avoids repetitions altogether: start in the ground state of an easy Hamiltonian H(0), interpolate slowly to the molecular H(1), and the adiabatic theorem keeps the system in the instantaneous ground state if the change is slow compared with the inverse square of the gap. Its cost is therefore set by the smallest gap along the path. The authors simulated this exactly for a 24-qubit [2Fe-2S] model, CAS(14e,12o), so that the gap and the time could be compared with an estimate built from the gap along the path; the two agreed to within a factor of order one across their examples.",
        "In their 17 runs from mean-field starting Hamiltonians, the initial ground state had a weight on the target between 4 × 10⁻⁹ and 3 × 10⁻², a spread of almost seven orders of magnitude. The adiabatic time spread over eight orders of magnitude. The inverse minimum gap followed a polynomial in the inverse initial overlap, the same relation as Grover-style unstructured search, so a poor starting Hamiltonian gave no hidden shortcut. In one worked case in the supplement, an initial weight of 2 × 10⁻⁴ gave an estimated time of 660 inverse hartree, and the simulated time to reach 75% final weight was about twice that.",
        "The most telling comparison is with phase estimation from the same starting point. From the lowest-energy mean-field H(0), the adiabatic path was slower than simply running phase estimation on the mean-field state and repeating. Starting Hamiltonians that already included interactions helped, but only once they covered about 20 of the 24 qubits, that is, once most of the hard problem had been solved by whoever chose H(0).",
      ],
      bullets: [
        "If one used the 17 mean-field states directly as phase-estimation inputs, the expected runs would range from about 33 (weight 3 × 10⁻²) to about 2.5 × 10⁸ (weight 4 × 10⁻⁹), computed for this page.",
        "The adiabatic route converts a small overlap into a long evolution time instead of many short runs; it does not remove the dependence on the overlap.",
      ],
    },
    {
      heading: "The classical half: what error per unit looked like in practice",
      body: [
        "The classical tests ask a narrow question: for a fixed error per unit, does cost grow polynomially with size, and for a fixed size, does cost grow polynomially with 1/ε? The authors chose systems where each heuristic is used in practice. For coupled cluster on the N₂ molecule, error fell as a polynomial in cost. For local CCSD(T) on n-alkanes, timings from 20 to 120 carbons grew nearly linearly; the supplement notes that the effective exponent between the 100- and 120-carbon chains is about 1.38, and the error per carbon in reaction enthalpies against experiment stayed constant from 2 to 20 carbons.",
        "For DMRG on the iron–sulfur clusters, the energy error shrank faster than any power of the inverse cost: the supplement reports an empirical relation log(1/ε̄) ∼ (log T)², with T the bond dimension cubed as a cost proxy, which the authors describe as superpolynomial convergence. The remaining extrapolation distance was about 3 to 5 millihartree for [4Fe-4S], about 1 per iron, and from about 10 millihartree for P^ox to more than 80 for FeMo-co, about 1 to 10 per metal atom. That is far from chemical accuracy for the largest cluster, which is why the later 2026 FeMoco calculation is significant.",
        "For PEPS, the 3D Heisenberg model from 27 to 1000 sites at bond dimension 4 showed cost close to linear in the number of sites with near-constant error per site, though the authors caution that the accessible bond dimensions were too small to study the error scaling in 3D. For the 2D Hubbard model, at half filling on a 4 × 4 lattice and at 1/8 doping on 4 × 4, 8 × 4 and 16 × 4 lattices, the error per site fell roughly as an inverse power of bond dimension. Quantum embedding on hydrogen lattices up to 10 × 10 × 10 atoms showed polynomial time per atom and an error of about 2 millihartree per atom on 2D lattices.",
      ],
      after: [
        "None of this shows that classical heuristics are polynomial in general. It shows that, on the problems examined, nobody has observed the exponential wall that an EQA would need. The authors add that the barrier may be polynomial but impractically large, which is exactly where a polynomial quantum speedup could still pay off.",
      ],
    },
    {
      heading: "Follow-up record: state preparation and classical FeMoco since 2023",
      body: [
        "The paper set an agenda that both sides took up. The table collects the later results opened for this page, with each number as reported by its authors. Read the overlaps carefully: they are measured against different reference states, in different orbital bases and sometimes in different models, so they are not a single series that can be plotted on one axis.",
      ],
      table: {
        caption: "Results after Lee et al. (2023) on state preparation and on the classical side, as reported by the authors of each paper; repetition counts are not given where they would need assumptions.",
        headers: ["Year", "Authors", "What was done", "Reported number"],
        rows: [
          ["2023", "Lee, Chan and co-workers", "Best single determinant, FeMo-co model", "weight about 10⁻⁷"],
          ["2024", "Fomichev, Arrazola and co-workers (Xanadu)", "Compressed state for a [4Fe-4S] core", "success probability 0.47 against 0.002 for best product state"],
          ["2024–2025", "Berry, Tong, Lee, Chan, Babbush, Rubin and others", "Matrix-product-state preparation for FeMoco", "overlap squared about 0.9 at bond dimension 4000; about 7.3 × 10¹⁰ Toffolis in total"],
          ["2026", "Zhai, Li, Zhang, Li, Lee, Chan", "Classical energy of the 76-orbital FeMoco model", "−22140.4106 ± 0.0005 hartree"],
          ["2026", "Zhai and co-authors", "Overlap of a filtered broken-symmetry determinant with a bond-dimension-18,000 DMRG state", "0.4468"],
          ["2026", "Zhai and co-authors", "Total DMRG cost including extrapolation data", "2,768,994 CPU core-hours"],
        ],
      },
      after: [
        "Two results can look contradictory. The 2023 paper’s determinant weight of about 10⁻⁷ and the 2026 paper’s determinant overlap of 0.4468 refer to different determinants and different target states: Zhai and co-authors build their determinant by a filtering search over broken-symmetry states and compare it with an unrestricted DMRG state, and they read the overlap as overlap with the set of states within 1 kcal/mol of the ground state. The 2026 result does not overturn the 2023 one; it shows that a carefully searched classical state does much better than a generic one, which is the classical-heuristic route the 2023 paper predicted any good state preparation would need.",
        "The total DMRG cost of the 2026 calculation, 2,768,994 core-hours, is about 316 core-years (computed for this page). Zhai and co-authors also give an idealised wall time of 22.9 hours on the Frontier supercomputer for one of their classical routes and set it beside a published quantum estimate of 8.6 hours by Low and co-workers that assumes an O(1) overlap; they call both numbers upper bounds and the comparison a snapshot that will change as both sides improve.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it says",
      body: [
        "Because the conclusion is negative in tone, it gets stretched in both directions. A short list of the common misreadings, checked against the paper’s text:",
      ],
      bullets: [
        "“Quantum computers are useless for chemistry.” The authors say the opposite: quantum computers may still be useful for chemistry, and polynomial speedups are not ruled out.",
        "“It proves there is no exponential advantage.” It reports numerical evidence on selected systems and says that numerics are not proofs and that generic chemistry is not a precise class.",
        "“The overlap problem kills phase estimation.” The paper shows that simple overlaps decay, then argues that better states can be built, but that building them leans on classical heuristics; the point is about where the difficulty sits, not that the algorithm fails.",
        "“FeMoco is now solved, so the question is closed.” The 2026 classical result is for a 76-orbital model of the resting-state cluster, not the enzyme or its mechanism, and it was posted after this paper; it supports the paper’s view without being part of it.",
        "“Only chemists believe this.” The author list includes Google Quantum AI, AWS and Riverlane researchers who write quantum resource estimates, and John Preskill.",
      ],
      after: [
        "The safest one-line summary is the authors’ own framing: across the chemical problems they could test, the evidence does not support assuming an exponential quantum speedup for ground-state energies, so claims of such a speedup should come with an argument about state preparation and about the best classical competitor.",
      ],
    },
    {
      heading: "Open questions after the FeMoco results",
      body: [
        "The clearest open question is whether any chemically relevant family exists where good starting states are cheap to find but improving them to chemical accuracy is exponentially hard classically. Chan’s 2024 Faraday Discussions essay frames this as a question about the classical cost of chemistry problems, offering a conjectured form for it and a classification of avenues for quantum advantage, and invites quantum information theorists to analyse it. Writing on Quantum Frontiers in March 2026, Chan argued that FeMoco is not such a case, because its difficulty lies in finding the competing low-lying states, a search that a quantum algorithm also needs.",
        "The second question is the size of a polynomial advantage. Quantum phase estimation offers an error guarantee that extrapolated classical methods lack, and a guaranteed answer at chemical accuracy may be worth paying for even if a classical method is polynomially cheaper on paper. Measuring that trade-off needs the kind of side-by-side cost accounting that Zhai and co-authors began in 2026, done on many systems, with both sides’ costs given as upper bounds and updated over time.",
        "The third is hardware. Error-corrected chemistry has only just started: Quantinuum’s 2023 run of Bayesian phase estimation with error detection reached within 6 × 10⁻³ hartree of the exact energy of H₂, and the 2025 run with a [[7,1,3]] colour code on the H2-2 machine reported an error of 0.001 hartree with an uncertainty of 0.013, which is about eight times larger than chemical accuracy (computed for this page). These runs use two-qubit Hamiltonians, where the overlap question does not arise. The questions this paper raised will be tested on hardware only when machines can run phase estimation on systems large enough for the starting state to matter.",
      ],
    },
  ],
  refs: [
    {
      title: "Is there evidence for exponential quantum advantage in quantum chemistry? (arXiv:2208.02199)",
      url: "https://arxiv.org/abs/2208.02199",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the preprint title, the 18 authors, the three versions (3 and 5 August 2022, 14 November 2022), the journal reference Nat Commun 14, 1952 (2023) and the DOI 10.1038/s41467-023-37587-6.",
    },
    {
      title: "Is there evidence for exponential quantum advantage in quantum chemistry? (full text with supplementary information)",
      url: "https://arxiv.org/pdf/2208.02199",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read. Checked equation 1 and the 1/S² repetition factor, the qubit counts (40, 72, 154), Table S3 overlaps and the extrapolation S(D) = c/D + S(∞), the Section S3.1 active spaces, the 24-qubit CAS(14e,12o) adiabatic model, the 17 runs with initial weights 4 × 10⁻⁹ to 3 × 10⁻², the 660 inverse hartree example, the DMRG extrapolation distances, the CCSD(T) exponent of about 1.38, the PEPS sizes and the affiliations.",
    },
    {
      title: "Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry",
      url: "https://www.nature.com/articles/s41467-023-37587-6",
      publisher: "Nature Communications",
      note: "Opened 29 December 2026. Checked that the published text defines the weight as the squared overlap, gives the FeMo-co determinant weight as about 10⁻⁷, reports the eight-orders-of-magnitude spread in adiabatic times and the 20-of-24-qubit threshold.",
    },
    {
      title: "Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry (PubMed Central copy)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10082187/",
      publisher: "PubMed Central, US National Library of Medicine",
      note: "Opened 29 December 2026. Checked the journal title, publication date 7 April 2023, received 31 January 2023 and accepted 22 March 2023, the section order, the orthogonality-catastrophe statement s^O(L) for non-interacting subsystems, and the Discussion’s remarks on polynomial speedups.",
    },
    {
      title: "Rapid initial state preparation for the quantum simulation of strongly correlated molecules (arXiv:2409.11748)",
      url: "https://arxiv.org/abs/2409.11748",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the author list (Berry, Tong, Khattar, White, Kim, Boixo, Lin, Lee, Chan, Babbush, Rubin), submission on 18 September 2024, the PRX Quantum DOI 10.1103/PRXQuantum.6.020327, the FeMoco overlap squared of about 0.9 at bond dimension 4000 and the total of about 7.3 × 10¹⁰ Toffoli gates.",
    },
    {
      title: "Initial state preparation for quantum chemistry on quantum computers (arXiv:2310.18410)",
      url: "https://arxiv.org/pdf/2310.18410",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Abstract page and full text read. Checked the authors (Fomichev, Arrazola and co-workers), the PRX Quantum DOI 10.1103/PRXQuantum.5.040339, and the [4Fe-4S] result: success probability 0.47 for the compressed state against 0.002 for the best single product state, described by the authors as more than two orders of magnitude in savings.",
    },
    {
      title: "Classical computational simulation of the FeMo-cofactor model to chemical accuracy and its implications (arXiv:2601.04621)",
      url: "https://arxiv.org/pdf/2601.04621",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Abstract page and full text read. Checked the authors (Zhai, Li, Zhang, Li, Lee, Chan), dates 8 January 2026 and 22 June 2026, the 76-orbital LLDUC model, the consensus energy −22140.4106 ± 0.0005 hartree, the 0.4468 overlap with the bond-dimension-18,000 unrestricted DMRG state, the 2,768,994 core-hour DMRG total, and the 22.9-hour against 8.6-hour comparison with Low and co-workers.",
    },
    {
      title: "The FeMo-cofactor and classical and quantum computing",
      url: "https://quantumfrontiers.com/2026/03/12/the-femo-cofactor-and-classical-and-quantum-computing/",
      publisher: "Quantum Frontiers blog, Institute for Quantum Information and Matter, Caltech",
      note: "Opened 29 December 2026. Checked that Garnet Chan wrote it on 12 March 2026, that it cites Lee et al. 2023, and his argument that FeMoco’s difficulty lies in classical state preparation, along with his view that error guarantees and polynomial speedups still make quantum computers interesting for chemistry. Labelled in the text as the author’s view.",
    },
    {
      title: "Quantum chemistry, classical heuristics, and quantum advantage (arXiv:2407.11235)",
      url: "https://arxiv.org/abs/2407.11235",
      publisher: "arXiv",
      note: "Opened 29 December 2026. The HTML full text was also opened for its section list. Checked the single author (Garnet Kin-Lic Chan), submission on 15 July 2024, and the abstract’s stated aims: a conjectured form of the classical complexity of quantum chemistry problems and a classification of avenues for quantum advantage. Only these abstract-level points are used here.",
    },
    {
      title: "Quantum error-corrected computation of molecular energies (arXiv:2505.09133)",
      url: "https://arxiv.org/abs/2505.09133",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the Quantinuum author list led by Yamamoto, the H2-2 trapped-ion machine, phase estimation for H₂ with the [[7,1,3]] colour code, and the reported error E − E_FCI = 0.001(13) hartree.",
    },
    {
      title: "Demonstrating Bayesian quantum phase estimation with quantum error detection (arXiv:2306.16608)",
      url: "https://arxiv.org/abs/2306.16608",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the authors (Yamamoto, Duffield, Kikuchi, Muñoz Ramo), the Physical Review Research DOI 10.1103/PhysRevResearch.6.013221, the two-qubit H₂ Hamiltonian, and the reported accuracy of within 6 × 10⁻³ hartree of the exact energy.",
    },
  ],
};
