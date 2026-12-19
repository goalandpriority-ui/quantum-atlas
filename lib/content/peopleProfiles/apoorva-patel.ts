import type { Person } from "../people";

export const person: Person = {
  slug: "apoorva-patel",
  name: "Apoorva D. Patel",
  nationality: "Not stated in the sources we opened; his career has been based in India at IISc and ICTS Bangalore, after doctoral and postdoctoral years in the United States, Germany and Switzerland",
  field: "Theoretical physics: lattice gauge theory, quantum algorithms and quantum search, information theory of genetic languages",
  affiliations: [
    "Indian Institute of Science, Bangalore (Centre for High Energy Physics)",
    "International Centre for Theoretical Sciences (ICTS-TIFR), Bangalore",
    "CERN Theory Division, Geneva",
    "University of Wuppertal",
    "University of California, San Diego",
    "California Institute of Technology",
    "IIT Bombay",
  ],
  era: "algorithms",
  shortBio:
    "IISc theoretical physicist who trained in lattice QCD and later proposed that Grover’s quantum search explains why life uses 4 DNA bases and 20 amino acids.",
  whyTheyMatter:
    "Patel took Grover’s search algorithm out of the computer and asked where else it could run. In 2000 he noticed that the exact Grover condition for one query picks out a database of four items, and for three queries about twenty, the sizes of the DNA and protein alphabets. He turned that coincidence into a testable proposal about DNA replication, then showed that the same search works with classical waves and coupled oscillators, and built Dirac-operator quantum walks that search a lattice almost as fast as Grover does. His genetic-code proposal remains a hypothesis; the search results stand as ordinary quantum algorithms work.",
  life: [
    { year: "1975", event: "Begins a five-year integrated M.Sc. in physics at IIT Bombay." },
    { year: "1980", event: "Completes the M.Sc. and receives the President of India gold medal for topping the 1980 IIT class; starts a Ph.D. at Caltech." },
    { year: "1984", event: "Defends his Caltech thesis on the Monte-Carlo renormalisation group for lattice QCD (23 May); advisor Geoffrey C. Fox, committee including John Preskill and Richard Feynman." },
    { year: "1984", event: "Post-doctoral research fellow at the University of California, San Diego (1984–1986)." },
    { year: "1987", event: "Research fellow at the University of Wuppertal, then Scientific Associate in the CERN Theory Division (1987–1989)." },
    { year: "1989", event: "Joins the Indian Institute of Science, Bangalore, as Assistant Professor in the Centre for High Energy Physics." },
    { year: "1990", event: "Associate Member of the Indian Academy of Sciences (1990–1995)." },
    { year: "1995", event: "Promoted to Associate Professor at IISc." },
    { year: "1996", event: "Associate Member of ICTP, Trieste (1996–2003)." },
    { year: "1997", event: "Receives the Rajiv Gandhi research grant for innovative ideas from JNCASR, Bangalore." },
    { year: "2000", event: "Posts Quantum Algorithms and the Genetic Code on arXiv (14 February); it appears in Pramana in 2001." },
    { year: "2004", event: "Posts Optimal Database Search: Waves and Catalysis, a coupled-oscillator version of Grover search." },
    { year: "2006", event: "Promoted to Professor at IISc." },
    { year: "2010", event: "Publishes two Physical Review A papers, with Md. Aminoor Rahaman and K. S. Raghunathan, on lattice search by Dirac quantum walks." },
    { year: "2022", event: "Becomes Convener of the IISc Quantum Technology Initiative (2022–2024)." },
    { year: "2024", event: "Becomes Emeritus Professor at IISc and Visiting Professor at ICTS-TIFR, Bangalore; adds a Visiting Professorship at Quantum Research Park in 2025." },
  ],
  story: [
    {
      heading: "From IIT Bombay to a Caltech thesis on lattice QCD",
      paras: [
        "Patel’s IISc faculty page lists a five-year integrated M.Sc. in physics at IIT Bombay from 1975 to 1980, with a project on the Stark effect, the shifting of atomic energy levels in an electric field, supervised by Sharad H. Patil. The same page records the “President of India” gold medal for topping the 1980 class. The sources we opened do not give his date or place of birth, and they do not state his nationality.",
        "He went straight on to a doctorate at Caltech. The thesis repository lists his full name as Apoorva Dayaram Patel and the thesis as Monte-Carlo Renormalisation Group for Lattice QCD, defended on 23 May 1984. His advisor was Geoffrey C. Fox; the committee was chaired by John Preskill and included Richard Feynman and Frank C. Porter. In 1984 that committee was examining work on the strong nuclear force, not on qubits.",
        "Lattice QCD replaces space and time by a grid with spacing a, puts quark and gluon fields on its points and links, and samples typical field configurations by Monte Carlo. Physical answers must not depend on the artificial spacing, and the renormalisation group is the bookkeeping that says how the coupling must change as a shrinks; the function describing that change is the beta function. A real-space RG step averages a fine lattice into a coarser one. Patel’s abstract reports that a “√3 block transformation”, which changes the spacing by √3 instead of the usual factor of 2, was very efficient. With it he computed the non-perturbative beta function of SU(2) lattice gauge theory, built an improved action, compared it with Migdal-Kadanoff and Symanzik improvement, and ran a smaller SU(3) analysis.",
        "The abstract ends carefully: the Monte Carlo calculations of the day fell well short of confirming the expected asymptotic scaling, even without quarks. That habit of stating what a calculation has not shown recurs in his later work. Two tools from this period return twenty years later: the regular d-dimensional lattice where each site talks only to its neighbours, and staggered fermions, a standard way to put the Dirac equation on a lattice by spreading its components over neighbouring sites with position-dependent signs. In 2010 he used exactly that construction to build a quantum walk with no coin register.",
      ],
    },
    {
      heading: "Positions in Europe and three decades at IISc",
      paras: [
        "After the Caltech Ph.D., the IISc faculty page lists a post-doctoral fellowship at the University of California, San Diego from 1984 to 1986, a research fellowship in theoretical physics at the University of Wuppertal in 1987, and a post as Scientific Associate in the CERN Theory Division in Geneva from 1987 to 1989.",
        "In 1989 he joined the Indian Institute of Science in Bangalore as an Assistant Professor in what is now the Centre for High Energy Physics, becoming Associate Professor in 1995 and Professor from 2006 to 2024. He was an Associate Member of the Indian Academy of Sciences from 1990 to 1995 and of ICTP, Trieste, from 1996 to 2003, and in 1997 received the “Rajiv Gandhi” research grant for innovative ideas from JNCASR, Bangalore.",
        "From 2022 to 2024 he was Convener of the IISc Quantum Technology Initiative. In 2024 he became Emeritus Professor at IISc and Visiting Professor at ICTS-TIFR in Bangalore, and from 2025 he is also listed as a Visiting Professor at Quantum Research Park.",
        "His faculty page lists four honours: the IIT gold medal, the JNCASR grant and the two associate memberships. We list only those.",
      ],
      table: {
        caption: "Career positions as listed on Patel’s IISc Centre for High Energy Physics faculty page",
        head: ["Years", "Position", "Institution"],
        rows: [
          ["1975–1980", "Integrated M.Sc. student, physics", "IIT Bombay"],
          ["1980–1984", "Ph.D. student, theoretical high energy physics", "California Institute of Technology"],
          ["1984–1986", "Post-doctoral research fellow", "University of California, San Diego"],
          ["1987", "Research fellow, theoretical physics", "University of Wuppertal"],
          ["1987–1989", "Scientific Associate, Theory Division", "CERN, Geneva"],
          ["1989–1995", "Assistant Professor", "IISc, Bangalore"],
          ["1995–2006", "Associate Professor", "IISc, Bangalore"],
          ["2006–2024", "Professor", "IISc, Bangalore"],
          ["2022–2024", "Convener, Quantum Technology Initiative", "IISc, Bangalore"],
          ["2024–present", "Emeritus Professor; Visiting Professor", "IISc; ICTS-TIFR, Bangalore"],
        ],
      },
    },
    {
      heading: "How a search algorithm met the genetic code",
      paras: [
        "Grover’s search algorithm finds one marked item among N unsorted items using about (π/4)√N calls to a yes-or-no test (an oracle), against about N for a classical search. Patel’s 2000 arXiv paper, Quantum Algorithms and the Genetic Code, starts from a detail textbooks skip: the algorithm lands exactly on the target only when a particular equation has a whole-number solution.",
        "The condition is (2Q + 1) × arcsin(1/√N) = π/2, where Q is the number of oracle queries. One query gives exactly N = 4; three give N ≈ 20.2. Four and twenty are the sizes of two alphabets every known cell uses: nucleotide bases in DNA and amino acids in proteins.",
        "A numerical coincidence alone would not make a paper. Patel added a mapping between the algorithm and molecular assembly. A cell copies DNA one base at a time against a template, and the template base pairs with exactly one of four candidates. That pairing test, he argued, is a yes-or-no query of the kind Grover’s oracle provides, so “why four bases?” becomes “what is the largest alphabet a single pairing test can search perfectly?”, and the answer is four.",
        "For proteins the matching is done three bases at a time. A codon of three bases on the messenger RNA is matched against a transfer RNA carrying one amino acid. If the three-base comparison works as three queries on a single search, the Grover condition gives an alphabet of about twenty. The paper’s appendix explains why the count is not simply 4³ = 64: the transfer RNA and messenger RNA matching accepts or rejects the three-base group as one unit, so it behaves as a three-query search over amino acids, not as three independent one-base lookups.",
        "The paper appeared in Pramana – Journal of Physics in 2001 (volume 56, pages 367–381). Its abstract frames the claim as a proposal: it identifies parts of DNA that could implement the algorithm, suggests that enzymes help maintain quantum coherence, and lists experiments that could test the scenario.",
      ],
    },
    {
      heading: "Grover search explained with a two-dimensional picture",
      paras: [
        "To see why the Grover equation picks out N = 4, you need only one geometric picture. Start with a register in the uniform superposition |s⟩, in which each of the N items has amplitude 1/√N. The target item |t⟩ is one of those N directions. The angle between |s⟩ and the plane of non-target states is θ, where sin θ = 1/√N. For N = 4 that is sin θ = 1/2, so θ = 30 degrees, or π/6.",
        "Each Grover iteration is two reflections. The oracle reflects the state across the non-target plane by flipping the sign of the target’s amplitude. A second operation reflects the state across |s⟩, which is the “inversion about the average” step. Two reflections in a plane make a rotation by twice the angle between the mirrors, so each iteration rotates the state towards |t⟩ by 2θ. After Q iterations the angle from the non-target plane is (2Q + 1)θ. The search succeeds with certainty when this angle is exactly 90 degrees, or π/2, which is Patel’s equation.",
        "The success probability after Q steps is sin²((2Q + 1)θ). For large N, θ ≈ 1/√N, which gives the familiar Q ≈ (π/4)√N. Patel looked at the other end of the scale, where N is small and only a few values make the equation exact.",
        "The classical comparison in his paper matters for the biology. If a molecule tries random candidates and rejected ones go back into the pool, as happens with free bases floating near a replicating strand, the average number of tries to find the right one is N. For N = 4 that is four tries on average against one Grover query. Patel’s paper describes the gain for DNA replication as a factor of two in his comparison scheme, and he says plainly that the advantage at such small N is modest.",
      ],
      worked: {
        title: "Solving the exact Grover condition for small numbers of queries",
        steps: [
          "The condition is (2Q + 1) × arcsin(1/√N) = π/2. Rearranged: 1/√N = sin(π / (2(2Q + 1))), so N = 1 / sin²(π / (2(2Q + 1))).",
          "Q = 1: π/(2 × 3) = π/6 = 30°. sin 30° = 0.5. N = 1/0.25 = 4 exactly.",
          "Q = 2: π/10 = 18°. sin 18° ≈ 0.3090. N = 1/0.0955 ≈ 10.47.",
          "Q = 3: π/14 ≈ 12.86°. sin 12.86° ≈ 0.2225. N = 1/0.0495 ≈ 20.20.",
          "Check the Q = 3 case with a whole number: for N = 20, θ = arcsin(1/√20) ≈ 0.2255 rad, 7θ ≈ 1.5786 rad, and sin²(1.5786) ≈ 0.99994. Three queries find one of twenty items with probability above 99.99 per cent.",
          "For N = 21 (twenty amino acids plus a stop signal), θ ≈ 0.2200 rad, 7θ ≈ 1.5399 rad, and sin² ≈ 0.9990. Still above 99.9 per cent, so the small mismatch between 20.2 and 21 costs little.",
        ],
      },
    },
    {
      heading: "Why four and twenty: the counting argument and its fine print",
      paras: [
        "The table sets the first few solutions of the Grover condition beside the biological numbers Patel compared them with. The first row is the strongest: one query searching four items is exact, and DNA does use four bases chosen by a single complementary pairing. His 2021 paper notes that the four-letter alphabet has no other known explanation, while the twenty-letter one needs extra inputs.",
        "The third row is where the fine print starts. Three queries give 20.2, while the code carries 21 signals: twenty amino acids plus the stop instruction. Patel presents 20.2 as matching this, and a non-integer N costs very little success probability at this size, but the argument cannot say whether 20 or 21 is the right target. His 2000 paper also lists the degeneracy of the triplet code, several codons mapping to one amino acid, as unexplained.",
        "The second row, two queries and about ten items, turned out to matter. In the 2000 paper Patel wrote that he knew of no genetic code using Q = 2. By 2004 he had proposed that one existed in the past: a doublet code with about ten amino acids that later doubled into today’s triplet code with twenty. That idea is described in its own section below.",
        "A natural alternative is a purely classical binary search, which halves the candidates at each yes-or-no test and so handles N = 2^Q items with Q tests. That rule would predict alphabets of 2, 4 and 8, not 4, 10 and 20. In the 2021 paper Patel argues that the Grover sequence fits the observed alphabets better than the binary one. Both sequences contain 4, so it is the twenty-letter protein alphabet that separates them.",
      ],
      table: {
        caption: "Exact Grover solutions compared with genetic alphabets, as discussed in Patel’s 2001 Pramana paper and 2021 Quantum Information and Computation paper",
        head: ["Queries Q", "Exact N from (2Q+1)·arcsin(1/√N) = π/2", "Binary search 2^Q", "Biological count Patel compares"],
        rows: [
          ["1", "4.00", "2", "4 nucleotide bases (one base-pairing step)"],
          ["2", "10.47", "4", "About 10 amino acids in a proposed earlier doublet code"],
          ["3", "20.20", "8", "20 amino acids (21 signals with stop) read by triplet codons"],
          ["4", "33.16", "16", "None proposed"],
        ],
      },
    },
    {
      heading: "The proposed molecular mechanism and its timescales",
      paras: [
        "The most speculative part of the 2000 paper assigns each Grover operation a molecular counterpart. The oracle, which flips the sign of the target’s amplitude, is hydrogen-bond formation between the template base and the matching incoming base; he argues a two-step formation process supplies the required phase of minus one. The reflection about the average is assigned to base-independent processes along the sugar-phosphate backbone, whose phases he says factor out.",
        "The paper then describes a cycle. Free candidate bases relax into an equal superposition; hydrogen-bond formation suddenly applies the oracle; relaxation drives damped oscillations; and when the state reaches the target, departing energy quanta act as a measurement that confirms the pair and makes the step irreversible. As a physical analogy he cites the ammonia maser, where a short pulse sets off oscillations that a resonant field can drive.",
        "The timescales must be ordered: bond formation t_b much shorter than the oscillation time t_osc, itself much shorter than the relaxation time t_r. From ΔE × t ≈ ħ with a hydrogen-bond energy of about 7kT he gets t_b ≈ 4 × 10⁻¹⁵ s, and since replication adds roughly 1000 bases per second, t_r must be under about a millisecond. He states that he has no estimate for t_osc or for the transition matrix elements between bases, the quantities that decide whether the scheme is physically possible.",
        "He uses the same hydrogen-bond energy for a second, independent check. If the wrong base is held only by thermal fluctuations, the chance of an error is about exp(−7) ≈ 10⁻³. He says this “roughly explains” the raw replication error rate; the paper also gives the much lower hereditary error rate of about 10⁻⁷ per base pair, reached after proofreading, and about 10⁻⁴ per amino acid for protein synthesis.",
      ],
      worked: {
        title: "Checking the hydrogen-bond numbers in Patel’s 2000 paper",
        steps: [
          "Take body temperature T = 310 K and Boltzmann’s constant k = 1.381 × 10⁻²³ J/K. Then kT = 4.28 × 10⁻²¹ J.",
          "Patel’s hydrogen-bond energy is ΔE ≈ 7kT = 7 × 4.28 × 10⁻²¹ ≈ 3.0 × 10⁻²⁰ J (about 0.19 electronvolts).",
          "Bond-formation time from ΔE × t ≈ ħ, with ħ = 1.055 × 10⁻³⁴ J s: t ≈ 1.055 × 10⁻³⁴ / 3.0 × 10⁻²⁰ ≈ 3.5 × 10⁻¹⁵ s, the same order as Patel’s 4 × 10⁻¹⁵ s.",
          "Thermal error estimate: exp(−ΔE/kT) = exp(−7) ≈ 0.00091, or about 1 in 1100. This is the 10⁻³ figure he compares with the error rate before proofreading.",
          "Replication pace: about 1000 bases per second means about 10⁻³ s per base, roughly 3 × 10¹¹ times longer than t_b. Coherence has to survive over some part of that window, which is the open question in the scenario.",
        ],
      },
    },
    {
      heading: "Enzymes, decoherence and what the proposal did not show",
      paras: [
        "Any quantum account of molecules in a cell faces the same objection: the cell is warm and wet, and quantum superpositions are destroyed by collisions with surrounding molecules almost instantly. Patel’s 2000 paper quotes the relevant scales. The thermal time ħ/kT is about 10⁻¹⁴ seconds and molecular collision times are about 10⁻¹¹ seconds, whereas nuclear spin coherence in NMR can last around 10 seconds. His proposal is that enzymes shield the reacting molecules and extend coherence by a few orders of magnitude, which he argues would be enough.",
        "He offers a second role for enzymes: supplying the transition matrix elements that let one base change into another, so that a superposition of bases can form at all. His example is methylation, which converts uracil into thymine by swapping a hydrogen for a methyl group; classically such a cut-and-paste gives a mixture, quantum mechanically a superposition. He also links reversible coherent dynamics to proofreading by exonucleases.",
        "The paper presents a scenario and suggests tests, using X-ray diffraction, electron microscopy, NMR, radioactive tagging and femtosecond photography to observe intermediate stages of replication. It reports no such observation. It concedes that classical algorithms can do the job more slowly, that classical catalysis may suffice, and that if energy quanta leave at random moments the quantum advantage shrinks.",
        "By his 2021 account, direct observation of replication and translation intermediates is still not possible, so the proposal is untested. The fair summary: four and twenty fall naturally out of the mathematics of optimal search, which anyone can check, and Patel proposed a mechanism connecting that mathematics to molecules. Whether evolution used quantum search is open, and his papers say so.",
      ],
    },
    {
      heading: "A doublet code before the triplet code",
      paras: [
        "The two-query Grover solution, about ten items, had no biological match in 2000. In a 2004 preprint, published in 2005 in the Journal of Theoretical Biology (volume 233, pages 527–532), Patel proposed that it describes an earlier stage of life’s chemistry.",
        "The proposal is that the present triplet code, with twenty amino acids, arose by duplication from a simpler doublet code that used ten amino acids. Those ten are the class II amino acids, a grouping tied to the aminoacyl-tRNA synthetases, the enzymes that attach each amino acid to its transfer RNA. In the doublet stage, the abstract specifies codons of the form NNY and anticodons of the form GNN. In this notation N stands for any of the four bases and Y stands for a pyrimidine (C or U). Only the first two positions of the codon carry information, and the third is restricted, so the code behaves as a two-letter reading.",
        "Patel supports the scenario with three lines of evidence named in the abstract: the properties of the synthetase enzymes, the chemistry of the amino-acid side chains, and the properties of the nucleotide bases. The 2021 paper ties the threads together by listing three optimal Grover solutions side by side: N = 4 for bases, N = 10 for the doublet code and N = 20 for the triplet code, each corresponding to Q = 1, 2 and 3 queries.",
        "The paper places the number ten on the same optimal-search curve as four and twenty. It cannot supply direct evidence: no doublet-coding organism survives. Like the 2000 proposal, it is an argument from the structure of the present code.",
      ],
    },
    {
      heading: "Search with waves instead of qubits",
      paras: [
        "Patel’s 2004 paper Optimal Database Search: Waves and Catalysis asks what Grover’s algorithm actually needs. His answer is superposition and interference of waves, not entanglement: any system whose modes can be superposed and phase-shifted can run it.",
        "The model is N identical harmonic oscillators, each coupled identically to one large common oscillator, which plays the role of Grover’s uniform reflection. The oracle is a tap: when all displacements are zero, the target oscillator’s velocity is reversed. Patel shows the system reduces to three modes and gives mass and spring-constant choices for which repeated taps carry energy into the target. Each tap is one query, so about (π/4)√N taps are needed, and the target’s energy can grow up to N-fold.",
        "The price is space. N items need only about log₂N qubits but N oscillators, though the query count, about √N, is the same. The benefit is robustness: with no entanglement, Patel argues, the wave version is much more stable against decoherence, and weak damping mostly reduces the energy gain without destroying the phase relations that drive the search.",
        "The paper’s second idea is catalysis. Reactions with high barriers are slow because only a fraction exp(−E_b/kT) of molecules have enough energy. A catalyst acting like the large oscillator might focus vibrational energy from many modes into the one bond that must break, a different mechanism from the usual picture of a lowered barrier. Patel proposes isotope substitution as a test, since it changes masses without changing chemistry, and calls the mechanism’s presence in real catalysts an open question.",
      ],
      worked: {
        title: "Resources for searching 100 items three ways",
        steps: [
          "Classical random search with replacement: on average N = 100 tests.",
          "Grover with qubits: Q ≈ (π/4)√100 ≈ 7.85, so take Q = 7. θ = arcsin(0.1) ≈ 0.1002 rad and success probability = sin²(15 × 0.1002) ≈ 0.995. Register size: log₂100 ≈ 6.64, so 7 qubits.",
          "Grover with coupled oscillators (Patel 2004): the same 7 taps, but 100 small oscillators plus one large one, so 101 physical modes in place of 7 qubits.",
          "Energy focusing: with ideal tuning the target oscillator can collect up to N = 100 times its initial energy. If the process is stopped at a random moment instead, Patel shows the average gain is half the maximum, here about 50 times.",
          "Conclusion: waves keep the √N saving in time but lose the exponential saving in space, 101 modes against 7 qubits. For the small N of genetic alphabets the space cost is small, which is why Patel considers wave versions plausible in biology.",
        ],
      },
    },
    {
      heading: "Searching a lattice: Dirac quantum walks in three or more dimensions",
      paras: [
        "Grover’s algorithm assumes the reflection about the average acts on all N items at once. In a database spread over space, items interact only with neighbours. This is the spatial search problem: find a marked vertex on a d-dimensional grid when each step moves amplitude only between adjacent sites. Earlier work by Ambainis, Kempe and Rivosh, by Childs and Goldstone, and by others used quantum walks; Patel brought in a construction from lattice field theory.",
        "In a 2010 Physical Review A paper with Md. Aminoor Rahaman, he discretised the massless Dirac evolution operator using staggered fermions, as in lattice QCD. Position-dependent signs carry the Dirac structure in place of a coin register, so the walk needs a Hilbert space of size N, not 2^d × N. The search alternates t1 walk steps with one oracle reflection, repeated t2 times, and was simulated for d from 3 to 9 on lattices of 2⁸ to 2²⁷ sites.",
        "The results are in the table. The peak success probability P falls roughly as 2^−d, because the amplitude spreads over the 2^d corners of an elementary hypercube. The number of oracle calls t2 grows as √N. A fair cost measure combines the two: if one run succeeds with probability P, amplitude amplification needs about 1/√P repetitions, so the total effort scales as t2/√P. That constant tends towards Grover’s π/4 ≈ 0.785 as d grows. The abstract states that for d = 3 the scaling is about 25 per cent higher than the optimal d → ∞ value; the paper’s t1 = 3 fit gives a constant of 1.010, which is about 29 per cent above π/4.",
        "With several marked vertices at the same corner of the elementary hypercube, P falls by their number M and t2 by √M, matching Grover’s √(N/M); at different corners, P and t2 stay roughly as for one.",
      ],
      table: {
        caption: "Fitted large-lattice constants for Dirac-walk spatial search with t1 = 3 (Patel and Rahaman, Phys. Rev. A 82, 032330, 2010)",
        head: ["Dimension d", "Success probability a1", "Queries a2 (t2 ≈ a2√N)", "Effort a2/√a1 (Grover: 0.785)"],
        rows: [
          ["3", "0.0968", "0.3141", "1.010"],
          ["4", "0.0542", "0.2097", "0.901"],
          ["5", "0.0283", "0.1470", "0.874"],
          ["6", "0.0145", "0.1035", "0.860"],
          ["7", "0.0074", "0.0750", "0.872"],
          ["8", "0.0037", "0.0498", "0.819"],
          ["9", "0.0019", "0.0353", "0.810"],
        ],
      },
      worked: {
        title: "What the d = 3 constants mean for a 64 × 64 × 64 lattice",
        steps: [
          "N = 64³ = 262,144 sites, so √N = 512.",
          "One run of the walk: t2 ≈ 0.3141 × 512 ≈ 161 oracle calls, ending with success probability P ≈ 0.0968, about 1 in 10.",
          "Boosting to near-certainty with amplitude amplification multiplies the cost by about 1/√P = 1/√0.0968 ≈ 3.21. Total effort ≈ 1.010 × 512 ≈ 517 oracle calls.",
          "Ideal Grover with no locality restriction: (π/4) × 512 ≈ 402 oracle calls.",
          "Ratio 517/402 ≈ 1.29. Being forced to move only between neighbouring sites costs under 30 per cent extra, against a classical search that would need on the order of 262,144 checks.",
        ],
      },
    },
    {
      heading: "Two dimensions: the critical case",
      paras: [
        "On a square grid the story changes. The companion paper by Patel, K. S. Raghunathan and Rahaman (Physical Review A 82, 032331, 2010) identifies d = 2 as the critical dimension, where an infrared divergence of the evolution operator adds logarithmic factors to the scaling. Roughly, a sum over long-wavelength modes that converges in three or more dimensions grows like the logarithm of the lattice size on a plane, and that logarithm shows up in the cost.",
        "With the construction from the d > 2 paper unchanged, the total effort scales as √N × ln N, which is not optimal. The paper then follows a proposal by Tulsi (Phys. Rev. A 78, 012310, 2008): an extra ancilla qubit controls the massless Dirac operator. Patel’s group reinterpreted the ancilla control as giving the walk an effective mass at the marked vertex. A mass term in a Dirac equation is what turns a freely spreading wave into a localised bound state, so the reinterpretation connects the algorithmic trick to familiar physics. With it the success probability approaches a constant and the number of oracle calls scales as √(N ln N).",
        "The numerical work used square lattices with N from 2¹² to 2²⁶ sites. Without the ancilla, the success probability decays as 1/ln N. With it and a control angle set by cos δ = √(8/ln N), the fitted asymptotic success probability is about 0.13. The authors’ best estimate for the total effort is about 0.45 × √(N log₂N), and they report that their numbers agree with Tulsi’s analytic predictions, which supports his assumption that the evolution stays mostly in a two-dimensional subspace.",
        "The 2021 paper sums up the lesson: with reduced connectivity a quantum walk is needed, the square-root speed-up survives above two effective dimensions, and two dimensions carry a logarithmic overhead. On any device laid out as a flat grid with only nearest-neighbour coupling, moving amplitude across the grid would face that penalty unless tricks such as Tulsi’s ancilla are used.",
      ],
    },
    {
      heading: "Weak measurements and the Born rule",
      paras: [
        "A textbook projective measurement is instantaneous: the state jumps to one eigenstate, and the Born rule gives only outcome frequencies over many runs, not which outcome a given run produces. In a 2015 arXiv paper with Parveen Kumar, revised in 2017, Patel studied weak measurements, in which the apparatus couples gently and the state changes gradually.",
        "Their framework builds on quantum trajectory theory, which treats measurement as a continuous, nonlinear, stochastic process. Each run follows a path fluctuating randomly around a geodesic, the shortest route in state space, that pulls the state towards one measured eigenstate; the ensemble of runs is what they analyse.",
        "Their central result is a condition. Projective measurement is recovered, and the Born rule holds, only when the strength of the random noise and the strength of the attraction towards eigenstates are tied together in a specific way. The abstract likens this to a fluctuation-dissipation relation, the principle in statistical physics linking the random kicks a system receives to the friction it feels. The authors read this as a sign that both effects come from the same system-apparatus interaction. They analysed two cases, quantum diffusion and binary quantum jumps, found that a single evolution parameter fixes the distribution of outcomes, and proposed that this distribution can be tested in weak-measurement experiments.",
        "The link to his search work is the threshold. Grover search needs a final step that stops the evolution at the right moment, and his 2021 paper lists a threshold trigger as one of the algorithm’s four ingredients; in the DNA scenario, departing energy quanta play that role. Like the biology, the measurement paper is a proposal with a stated experimental test, not a settled result.",
      ],
    },
    {
      heading: "Grover search in natural settings, two decades on",
      paras: [
        "In 2020 Patel posted Grover’s Algorithm in Natural Settings, published in Quantum Information and Computation in 2021 (volume 21, pages 945–954). It reduces the algorithm to four ingredients: an initial state whose wave modes are correlated in phase, a reflection oracle, coherent oscillations about the initial direction, and a threshold trigger that stops the process. It stresses robustness, since changes in the strength of the potential or kinetic term can be offset by changing the number of queries, and optimality, since reflections are the largest unitary steps and the evolution follows the shortest path in a two-dimensional subspace.",
        "It then surveys candidate systems: pendulums on a shared wall that synchronise and so prepare a phase-correlated start; coupled oscillators, as in his 2004 model, which a high-school project demonstrated; electrons in disordered materials, where an impurity creates a bound state at one site as a target potential does in Grover search; and energy transfer in photosynthesis, with the reaction centre as the marked site, though existing models do not fully account for environmental noise.",
        "For genetics, the paper compares the N = 4 case three ways, shown in the table: Boolean search doubles the time and classical wave search doubles the space. Since time is the scarcer resource for a growing organism, Patel argues even the wave version would pay, and suggests a primitive organism may have found Grover-type search by trial and error and built it into its information processing.",
        "The paper is direct about limits. The genetic link is speculative; replication and translation intermediates cannot yet be observed directly; classical versions need more space; and in classical settings the squared amplitude represents energy, not probability. That is where the proposal stood at its most recent statement in the sources we opened.",
      ],
      table: {
        caption: "Resources to find one of N = 4 items, as compared in Patel’s 2021 paper",
        head: ["Method", "Oracle queries", "Physical resources", "Cost relative to quantum"],
        rows: [
          ["Quantum Grover search", "1", "2 qubits", "Baseline"],
          ["Boolean (binary) search", "2", "2 bits", "Twice the time"],
          ["Classical wave Grover search", "1", "4 wave modes", "Twice the space"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Grover’s algorithm and the sizes of genetic alphabets",
      year: "2000",
      description:
        "Patel noticed that the exact Grover condition (2Q+1)·arcsin(1/√N) = π/2 gives N = 4 for one query and N ≈ 20.2 for three, matching the four DNA bases and twenty amino acids. He proposed base-pairing as the oracle and sketched how hydrogen bonding and enzymes might run the search. Published in Pramana in 2001, it remains an untested hypothesis with suggested experiments.",
    },
    {
      title: "Wave and oscillator implementations of Grover search",
      year: "2004",
      description:
        "He showed that Grover search needs superposition and interference, not entanglement, using an exactly solvable model of N coupled oscillators in which timed taps focus energy into a target in about (π/4)√N steps. The wave version needs N modes instead of log₂N qubits but tolerates decoherence far better. He also proposed energy focusing as a catalysis mechanism testable by isotope substitution.",
    },
    {
      title: "Doublet predecessor of the triplet genetic code",
      year: "2005",
      description:
        "He proposed that today’s twenty amino acids and triplet code grew by duplication from ten class II amino acids read by a doublet code with NNY codons and GNN anticodons. This gave the two-query Grover solution of about ten, left unmatched in 2000, a place in evolutionary history, supported by evidence from synthetases, side chains and bases.",
    },
    {
      title: "Coinless Dirac quantum walks for spatial search",
      year: "2010",
      description:
        "With Md. Aminoor Rahaman and K. S. Raghunathan he built quantum walks from staggered-fermion Dirac operators and simulated lattice search for d = 2 to 9. For d ≥ 3 the effort scales as √N with a constant approaching Grover’s π/4; at the critical d = 2, an ancilla read as an effective mass gives √(N ln N) oracle calls with constant success probability.",
    },
    {
      title: "Weak measurement and a condition for the Born rule",
      year: "2015–2017",
      description:
        "With Parveen Kumar he modelled weak measurements as noisy evolution around geodesics in state space, building on quantum trajectory theory. They found that projective measurement and the Born rule emerge only when noise and attraction obey a fluctuation-dissipation-like relation, and proposed a one-parameter outcome distribution as an experimental test.",
    },
  ],
  honors: [
    { year: "1980", name: "President of India gold medal for topping the IIT class of 1980" },
    { year: "1990", name: "Associate Member, Indian Academy of Sciences (1990–1995)" },
    { year: "1996", name: "Associate Member, ICTP, Trieste (1996–2003)" },
    { year: "1997", name: "Rajiv Gandhi research grant for innovative ideas, JNCASR, Bangalore" },
  ],
  publications: [
    { title: "Monte-Carlo Renormalisation Group for Lattice QCD (Ph.D. thesis)", year: "1984", venue: "California Institute of Technology", url: "https://thesis.library.caltech.edu/11260" },
    { title: "Quantum algorithms and the genetic code", year: "2001", venue: "Pramana – Journal of Physics 56, 367–381", url: "https://link.springer.com/doi/10.1007/s12043-001-0131-8" },
    { title: "Optimal Database Search: Waves and Catalysis", year: "2004", venue: "arXiv:quant-ph/0401154", url: "https://arxiv.org/abs/quant-ph/0401154" },
    { title: "The triplet genetic code had a doublet predecessor", year: "2005", venue: "Journal of Theoretical Biology 233, 527–532", url: "https://eprints.iisc.ac.in/5670/" },
    { title: "Search on a Hypercubic Lattice using a Quantum Random Walk: I. d>2 (with M. A. Rahaman)", year: "2010", venue: "Physical Review A 82, 032330", url: "https://arxiv.org/abs/1003.0065v1" },
    { title: "Search on a hypercubic lattice using a quantum random walk. II. d = 2 (with K. S. Raghunathan and M. A. Rahaman)", year: "2010", venue: "Physical Review A 82, 032331", url: "https://eprints.iisc.ac.in/33267/" },
    { title: "Weak Measurements, Quantum State Collapse and the Born Rule (with P. Kumar)", year: "2017", venue: "arXiv:1509.08253", url: "https://arxiv.org/abs/1509.08253v4" },
    { title: "Grover’s algorithm in natural settings", year: "2021", venue: "Quantum Information and Computation 21, 945–954", url: "https://eprints.iisc.ac.in/81737/" },
  ],
  legacy: [
    "Patel’s best-known idea is a sharpened question: why does life use exactly four bases and twenty amino acids? By showing that these are among the few sizes for which Grover search is exact or nearly exact, he gave it a precise mathematical form. The arithmetic is not in dispute. The physical claim that cells actually perform such a search is unproven, and his 2021 paper still calls it speculative.",
    "For quantum computing proper, his oscillator model and 2021 survey separate Grover’s two resources: interference, which saves time by a square root, and the qubit register, which saves space exponentially. Wave systems keep the first and lose the second, a useful check on any claim that a classical optical or acoustic device performs “quantum” search.",
    "The 2010 lattice papers are standard quantum algorithms results. They brought staggered fermions from lattice QCD into quantum walk search, gave fitted constants for d = 3 to 9 from lattices of up to 2²⁷ sites, and confirmed Tulsi’s two-dimensional ancilla method while reading it as an effective mass.",
    "Institutionally, Patel spent his career from 1989 at IISc, moving from particle theory towards quantum information, and convened its Quantum Technology Initiative from 2022 to 2024. His listed interests still run from lattice gauge theory to black hole thermodynamics, a breadth visible in how freely his papers borrow tools across fields.",
  ],
  misconceptions: [
    {
      myth: "Patel showed that DNA replication runs Grover’s quantum search algorithm.",
      fact: "He proposed it. His papers show that the Grover condition gives 4 and about 20, suggest a molecular mechanism, and list experiments that could test it. None of the sources we opened reports such an experiment, and his 2021 paper calls the genetic link speculative.",
    },
    {
      myth: "The Grover numbers match the genetic code exactly.",
      fact: "Only the one-query case is exact: N = 4. Three queries give N ≈ 20.2, while the code carries 20 amino acids plus a stop signal. The small mismatch costs little success probability, but the argument does not explain why several codons map onto the same amino acid, which Patel lists as unexplained.",
    },
    {
      myth: "Grover search needs entanglement, so it can only run on a quantum computer.",
      fact: "Patel’s 2004 and 2021 papers show that superposition and interference of waves are enough, for example in coupled oscillators. The catch is space: a wave system needs one mode per item, N modes against about log₂N qubits, though the number of queries is the same.",
    },
    {
      myth: "If a search can only move between neighbouring sites, the quantum speed-up is lost.",
      fact: "For d ≥ 3, Patel and Rahaman’s Dirac walk keeps √N scaling, under 30 per cent above Grover in three dimensions. Only at d = 2 do logarithmic factors appear.",
    },
  ],
  faq: [
    {
      q: "Who is Apoorva D. Patel?",
      a: "A theoretical physicist at the Indian Institute of Science in Bangalore, on its faculty from 1989, Professor from 2006 and Emeritus Professor from 2024, and a Visiting Professor at ICTS-TIFR. He trained in lattice QCD at Caltech, later worked on quantum search, quantum walks, weak measurement and genetic languages, and convened IISc’s Quantum Technology Initiative from 2022 to 2024.",
    },
    {
      q: "What is Patel’s idea about Grover’s algorithm and the genetic code?",
      a: "Grover’s algorithm lands exactly on its target only when (2Q+1)·arcsin(1/√N) = π/2. One query gives N = 4 and three give N ≈ 20.2. Patel proposed in 2000 that DNA base-pairing acts as Grover’s oracle, so one pairing step optimally picks among four bases and a three-base codon match among about twenty amino acids, with enzymes possibly preserving coherence. It is a hypothesis with proposed tests.",
    },
    {
      q: "Has the genetic-code hypothesis been confirmed by experiment?",
      a: "Not in any source we opened. The 2000 paper suggested X-ray diffraction, NMR, electron microscopy, radioactive tagging and femtosecond photography to observe intermediate stages of replication. In 2021 Patel wrote that such direct observation is still not possible and called the genetic link speculative. The numerical match is a mathematical fact; whether evolution exploited it is open.",
    },
    {
      q: "What was the doublet-code proposal?",
      a: "In a 2005 Journal of Theoretical Biology paper, Patel proposed that the triplet code and its twenty amino acids grew by duplication from a doublet code using ten class II amino acids, with NNY codons and GNN anticodons. That matches the two-query Grover solution of about ten. He cited evidence from synthetase enzymes, side chains and bases; no surviving organism uses a doublet code.",
    },
    {
      q: "Can Grover search work without a quantum computer?",
      a: "In a limited sense, yes. Patel’s 2004 model of coupled harmonic oscillators uses timed taps to move energy into a chosen oscillator after about (π/4)√N taps, the same count as Grover’s queries. It needs N physical modes instead of about log₂N qubits, so the exponential saving in space is lost, but with no entanglement it tolerates noise much better.",
    },
    {
      q: "What did Patel find about searching a lattice with a quantum walk?",
      a: "With Md. Aminoor Rahaman he built a coinless walk from a staggered-fermion version of the Dirac operator. On lattices of dimension 3 to 9 the total effort scales as √N, with a constant that approaches Grover’s 0.785 as d grows; in three dimensions the fitted constant is 1.010. In two dimensions logarithmic factors appear, reduced to √(N ln N) with an ancilla.",
    },
    {
      q: "What is the weak measurement work about?",
      a: "With Parveen Kumar, Patel modelled a weak measurement as a noisy path fluctuating around a geodesic that pulls the state towards an eigenstate. They found that projective measurement and the Born rule are recovered only when noise and attraction are linked by a relation resembling fluctuation-dissipation, and proposed a one-parameter outcome distribution that weak-measurement experiments could test.",
    },
    {
      q: "What is Patel’s nationality, and where was he born?",
      a: "The sources we opened do not state his nationality, date of birth or birthplace, so we do not give them. They show where his career took place: an M.Sc. at IIT Bombay, a Ph.D. at Caltech, postdoctoral posts at UC San Diego, Wuppertal and CERN, and from 1989 the Indian Institute of Science in Bangalore, followed by a visiting post at ICTS-TIFR.",
    },
  ],
  related: [
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Learn Grover’s algorithm step by step", href: "/learn/grovers-algorithm" },
    { label: "Amplitude amplification", href: "/algorithms/quantum-amplitude-amplification" },
    { label: "Quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Weak measurement", href: "/dictionary/weak-measurement" },
    { label: "Born rule", href: "/dictionary/born-rule" },
    { label: "Lattice gauge theory simulation", href: "/dictionary/lattice-gauge-theory-simulation" },
    { label: "India’s National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
  ],
  relatedPeople: ["lov-grover", "andris-ambainis", "julia-kempe", "andrew-childs", "john-preskill", "richard-feynman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Apoorva D Patel, Centre for High Energy Physics, Indian Institute of Science",
      url: "https://chep.iisc.ac.in/Personnel/adpatel.html",
      note: "Faculty page: education at IIT Bombay and Caltech, all positions with years, Quantum Technology Initiative convenership, emeritus and visiting posts, research interests and the listed honours. Gives no birth date, birthplace or nationality.",
    },
    {
      title: "Monte-Carlo Renormalisation Group for Lattice QCD, Caltech thesis record",
      url: "https://thesis.library.caltech.edu/11260",
      note: "Full name, degree, defence date of 23 May 1984, advisor Geoffrey C. Fox, committee (Preskill as chair, Feynman, Porter, Fox) and the thesis abstract.",
    },
    {
      title: "Quantum algorithms and the genetic code, Pramana – Journal of Physics (Springer)",
      url: "https://link.springer.com/doi/10.1007/s12043-001-0131-8",
      note: "Journal citation (volume 56, pages 367–381, 2001) and abstract of the genetic-code proposal.",
    },
    {
      title: "Quantum Algorithms and the Genetic Code, arXiv:quant-ph/0002037",
      url: "https://arxiv.org/abs/quant-ph/0002037",
      note: "Submission date of 14 February 2000 and abstract; full text read in arXiv’s HTML rendering for the Grover condition, the base-pairing oracle, hydrogen-bond energy and timescale estimates, error rates, enzyme hypotheses and stated caveats.",
    },
    {
      title: "Optimal Database Search: Waves and Catalysis, arXiv:quant-ph/0401154",
      url: "https://arxiv.org/abs/quant-ph/0401154",
      note: "Submission date (January 2004) and abstract; full text read for the coupled-oscillator model, the tapping oracle, the N-fold energy gain, resource comparison with qubits, and the catalysis and isotope-test proposal.",
    },
    {
      title: "The triplet genetic code had a doublet predecessor, ePrints@IISc",
      url: "https://eprints.iisc.ac.in/5670/",
      note: "Citation in the Journal of Theoretical Biology 233(4), 527–532 (2005) and abstract: ten class II amino acids, NNY codons and GNN anticodons.",
    },
    {
      title: "The Triplet Genetic Code had a Doublet Predecessor, arXiv:q-bio/0403036",
      url: "https://arxiv.org/abs/q-bio/0403036v2",
      note: "Preprint dates (March and October 2004) and abstract, checked against the journal record.",
    },
    {
      title: "Search on a Hypercubic Lattice using a Quantum Random Walk: I. d>2, arXiv:1003.0065",
      url: "https://arxiv.org/abs/1003.0065v1",
      note: "Abstract and DOI for Phys. Rev. A 82, 032330; full text read for the staggered-fermion walk, lattice sizes, the fitted constants for d = 3 to 9 used in our table, and the multiple-marked-vertex results.",
    },
    {
      title: "Search on a hypercubic lattice using a quantum random walk. II. d = 2, ePrints@IISc",
      url: "https://eprints.iisc.ac.in/33267/",
      note: "Authors, citation as Phys. Rev. A 82, 032331 (2010), and abstract describing d = 2 as the critical dimension and the ancilla control reinterpreted as an effective mass.",
    },
    {
      title: "Search on a Hypercubic Lattice through a Quantum Random Walk: II. d=2, arXiv:1003.5564 (full text)",
      url: "https://arxiv.org/pdf/1003.5564",
      note: "Scalings √N ln N and √(N ln N), lattice sizes from 2¹² to 2²⁶, fitted success probabilities and the estimated effort constant of about 0.45, and comparison with Tulsi’s predictions.",
    },
    {
      title: "Weak Measurements, Quantum State Collapse and the Born Rule, arXiv:1509.08253",
      url: "https://arxiv.org/abs/1509.08253v4",
      note: "Authors (Patel and Parveen Kumar), dates from September 2015 to August 2017, and abstract on geodesic trajectories and the fluctuation-dissipation-type condition for the Born rule.",
    },
    {
      title: "Grover’s algorithm in natural settings, ePrints@IISc",
      url: "https://eprints.iisc.ac.in/81737/",
      note: "Citation in Quantum Information and Computation 21(9-10), 945–954 (2021) and abstract; the full text was read at arXiv:2001.00214 for the four ingredients, the candidate natural systems, the N = 4 resource comparison and the stated caveats.",
    },
  ],
};
