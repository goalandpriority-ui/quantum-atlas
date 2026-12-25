import type { DeepProfile } from "../deepTypes";

export const quantumBeliefPropagation: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "Three algorithms that share one name",
      body: [
        "Papers called “quantum belief propagation” share little beyond the message-passing idea. The table sorts the meanings by input, output and what the authors showed. All run on classical computers.",
      ],
      table: {
        caption: "The three meanings of quantum belief propagation, as described in the papers opened for this page (25 December 2026).",
        headers: ["Meaning", "First papers", "Input", "Messages", "Output", "What was shown"],
        rows: [
          ["Thermal-state QBP for chains", "Hastings, arXiv June 2007, Phys. Rev. B 2007", "A one-dimensional Hamiltonian and an inverse temperature β", "Reduced density matrices on a window of l₀ sites", "Free energy and local thermal quantities", "Numerical accuracy on the Heisenberg chain; locality argued, not proved for all β"],
          ["Quantum graphical models", "Leifer and Poulin, arXiv August 2007, Annals of Physics; Poulin and Bilgin, Phys. Rev. A 2008", "A quantum state or channel written as a network of local operators", "Positive operators on each node’s Hilbert space", "Approximate reduced states of nodes and edges", "Exact on trees under a quantum Markov condition; loopy version tested at high temperature"],
          ["BP decoders for quantum codes", "Poulin and Chung 2008; Panteleev and Kalachev 2019; Roffe and colleagues 2020; Müller and colleagues 2025", "A check matrix, a measured syndrome, and error probabilities", "Classical log-likelihood ratios on Tanner-graph edges", "A proposed correction", "Works with repairs; fails alone on degenerate codes such as the toric code"],
          ["BP for tensor networks", "Tindall and Fishman 2023; Tindall, Fishman, Stoudenmire and Sels 2023", "A tensor network for a quantum state or circuit", "Matrices living on network bonds", "Gauge transformations and environments for local expectation values", "Faster gauging; accurate simulation of IBM’s 127-qubit kicked Ising experiment"],
        ],
      },
    },
    {
      heading: "Operator messages and the tree theorem of Leifer and Poulin",
      body: [
        "Leifer and Poulin start from the observation that quantum theory can be read as a noncommutative generalisation of probability: density operators play the role of distributions, and partial trace plays the role of summing out a variable. The difficulty is conditioning. Classically, the joint distribution of a Markov chain A–B–C factors as p(a, b) p(c | b), and belief propagation exploits exactly this factorisation. Quantum operators on overlapping subsystems need not commute, so the analogous product of operators is not even positive in general.",
        "Their fix has two parts. First, they define quantum conditional independence of A and C given B as the vanishing of the quantum conditional mutual information I(A:C|B) = S(AB) + S(BC) − S(B) − S(ABC), which they note is the equality case of strong subadditivity. The structure theorem of Hayden, Jozsa, Petz and Winter, which they use, says that such states split B into blocks on which the state is a mixture of products. Second, they replace the ordinary product of operators by symmetrised products: A ⋆ B = A^(1/2) B A^(1/2), and in the limit they call ⊙, A ⊙ B = exp(log A + log B). Both agree with ordinary multiplication when A and B commute.",
        "The message from node u to node v is a positive operator on v’s Hilbert space, initialised to the identity (their equation 103). An update multiplies u’s local operator with the incoming messages from u’s other neighbours and the edge operator, using the ⋆ product, and then takes the partial trace over u. Beliefs, the approximate reduced states, come from combining a node’s local operator with all its incoming messages.",
      ],
      bullets: [
        "Lemma 5.3: on a tree, messages stop changing after a number of rounds equal to the depth of the relevant subtree.",
        "Theorem 5.6: for their n-bifactor networks on a tree that are also quantum Markov networks, beliefs equal the true reduced states for all rounds t ≥ diameter of the tree.",
        "Corollary 5.7: for 1-bifactor networks on trees, the same holds with no independence assumption.",
        "Section 7.1: syndrome decoding of a stabilizer code can be cast as inference on a 1-bifactor network, but its graph generally has loops, so decoding needs the loopy version.",
        "Section 7.2: a Gibbs state with pairwise interactions is an ∞-bifactor state; exactness on a tree then needs a Markov condition that the authors describe as hard to test.",
      ],
    },
    {
      heading: "How Markov is a quantum thermal state? A computed check",
      body: [
        "Every exactness result above needs I(A:C|B) = 0 for regions A and C separated by a buffer B. For a classical chain with nearest-neighbour couplings this holds exactly with a one-site buffer. For a quantum chain with noncommuting terms it fails, but it may fail only by a small amount that shrinks as the buffer widens. Hastings’s method and Poulin and Bilgin’s high-temperature results both rely on that shrinkage.",
        "We computed the conditional mutual information for the thermal state of an eight-site open transverse-field Ising chain, H = −Σ ZᵢZᵢ₊₁ − g Σ Xᵢ with g = 1, by exact diagonalisation. Region A is site 1, region B is the next w sites, and region C is the single site after B. The setting g = 1 and the chain length are illustrative choices for this page, not taken from a paper.",
      ],
      table: {
        caption: "Quantum conditional mutual information I(A:C|B) in bits for the thermal state of an 8-site transverse-field Ising chain (J = 1, g = 1), A = site 1, B = sites 2 to w + 1, C = site w + 2. QuantumAtlas calculation in NumPy, 25 December 2026. At g = 0 (commuting terms) the value is exactly 0.",
        headers: ["Inverse temperature β", "w = 1", "w = 2", "w = 3", "w = 4"],
        rows: [
          ["0.5", "5.47 × 10⁻⁴", "2.21 × 10⁻⁶", "1.21 × 10⁻⁸", "7.39 × 10⁻¹¹"],
          ["1.0", "9.53 × 10⁻³", "3.47 × 10⁻⁴", "1.55 × 10⁻⁵", "7.52 × 10⁻⁷"],
          ["2.0", "4.53 × 10⁻²", "7.55 × 10⁻³", "1.43 × 10⁻³", "2.84 × 10⁻⁴"],
        ],
      },
      after: [
        "Two patterns are visible. Each extra buffer site divides the violation by a roughly constant factor, between about 160 and 250 at β = 0.5, about 20 to 27 at β = 1 and about 5 to 6 at β = 2, so the decay is exponential in the buffer width. And the factor shrinks as the temperature falls, so a fixed buffer that is nearly exact at high temperature is far from exact at low temperature. Hence Hastings’s window l₀ must grow with β.",
      ],
    },
    {
      heading: "Hastings’s 2007 construction for chains at finite temperature",
      body: [
        "Hastings’s paper takes a different route to the same goal. Write the Hamiltonian of the first N spins as H and the coupling to spin N + 1 as A, and interpolate H_s = H + sA. The derivative of exp(−βH_s) with respect to s can be written exactly as η exp(−βH_s) + exp(−βH_s) η†, where η is built from the components of A that change the energy by ω, the Bohr frequencies of H. The derivative splits into an anticommutator, which Hastings calls the classical term and which alone survives when A commutes with H, giving classical belief propagation, and a quantum term carrying the weight F(ω) = −coth(βω/2)/2 + 1/(βω), which is odd in ω and vanishes at ω = 0. We checked numerically that F(ω) is odd and tends to 0 as ω → 0 (F = −8.3 × 10⁻⁶ at βω = 10⁻⁴).",
        "Because η is local when correlations are short-ranged, adding one site changes the reduced state only near the end of the chain. The algorithm therefore keeps a reduced density matrix of the last l₀ sites, adds a site, applies the update, traces out the leftmost site, and repeats until it reaches a fixed point, from which the free energy per site follows. Locality of η is argued with a Lieb–Robinson bound; a footnote notes that the simple power-series argument fails at larger β.",
        "The reported numbers on the spin-½ Heisenberg chain: a minimal version that diagonalises only 10 × 10 matrices reproduces the peak susceptibility with relative error below 10⁻⁵; with l₀ = 5 the susceptibility error is about 5 × 10⁻⁶ and with l₀ = 9 about 2 × 10⁻⁷. The cost is exponential in l₀, since matrices of size 2^l₀ (32 at l₀ = 5, 512 at l₀ = 9) are diagonalised, and the iterations needed reportedly grow roughly linearly with l₀ and β. The paper makes no polynomial-time claim.",
      ],
    },
    {
      heading: "Worked example on Shor’s code, part 1: bit flips on a tree",
      body: [
        "The lessons on this site trace BP on a five-bit classical chain and show degeneracy on an 18-qubit toric code; Poulin and Chung’s illustration uses a two-qubit code with checks XX and ZZ. This page uses Shor’s nine-qubit code because one code shows both outcomes: its bit-flip checks form a tree, its phase-flip checks a loopy, degenerate graph. Errors are independent bit flips and phase flips with p = 0.05 each, decoded separately, an illustrative code-capacity model.",
        "Each qubit starts with log-likelihood ratio L₀ = ln((1 − p)/p) = ln 19 = 2.944; positive means “probably not flipped”. A check with syndrome bit s sends to each of its qubits the value (−1)^s × 2 artanh of the product of tanh(m/2) over the messages m from its other qubits. Here tanh(L₀/2) = 1 − 2p = 0.9 exactly. A qubit’s posterior is L₀ plus all incoming check messages, and its flip probability is 1/(1 + e^L).",
        "An X error on qubit 2 fires checks Z₁Z₂ and Z₂Z₃ and no others. In round one each fired check has only one other qubit, so it sends −2 artanh(0.9) = −2.944 to qubit 2, which totals 2.944 − 5.889 = −2.944, flip probability 0.95. Qubits 1 and 3 receive −2.944 from one check and, in round one, 0 from the other, so they sit at L = 0 and probability 0.5. In round two they settle at 0.05.",
      ],
      table: {
        caption: "Sum-product BP on the bit-flip checks of Shor’s code, X error on qubit 2, p = 0.05. Flip probabilities per round against exact enumeration of all 2⁹ error patterns. QuantumAtlas calculation in NumPy, 25 December 2026.",
        headers: ["Round", "Qubit 1", "Qubit 2", "Qubit 3", "Qubits 4 to 9"],
        rows: [
          ["1", "0.5000", "0.9500", "0.5000", "0.002762 (block ends), 0.000146 (block middles)"],
          ["2", "0.0500", "0.9500", "0.0500", "0.000146"],
          ["3 and later", "0.0500", "0.9500", "0.0500", "0.000146"],
          ["Exact", "0.0500", "0.9500", "0.0500", "0.000146"],
        ],
      },
      after: [
        "The value 0.000146 for qubits 4 to 9 is p³/((1 − p)³ + p³): with a zero syndrome in a three-qubit block, the only alternative to “no flips” is “all three flipped”. Rounding gives the correction X₂, which matches the syndrome. On a tree BP reached the exact answer in two rounds, as the Leifer–Poulin lemma on tree depth predicts for its classical special case.",
      ],
    },
    {
      heading: "Worked example on Shor’s code, part 2: phase flips, loops and degeneracy",
      body: [
        "Phase flips are detected by two weight-six X checks, X₁X₂X₃X₄X₅X₆ and X₄X₅X₆X₇X₈X₉. Qubits 4, 5 and 6 belong to both, so check 1, qubit 4, check 2, qubit 5 is a loop of length four. A Z error on qubit 1 gives syndrome (1, 0). Of the 512 phase-flip patterns, 128 give this syndrome, 3 of them of weight one (Z₁, Z₂, Z₃) and 9 of weight two.",
        "Round one by hand: check 1 fired, so it sends qubit 1 the value −2 artanh(0.9⁵) = −2 artanh(0.59049) = −1.357. Qubit 1 then has L = 2.944 − 1.357 = 1.588 and flip probability 0.1697. Check 2 did not fire and sends +1.357 to qubits 7 to 9, giving 0.0134. Qubits 4 to 6 receive −1.357 and +1.357, which cancel, leaving the prior 0.05. Later rounds feed these values back round the four-cycles.",
      ],
      table: {
        caption: "Sum-product BP on the phase-flip checks of Shor’s code, Z error on qubit 1, p = 0.05. Flip probabilities by group (qubits within a group are symmetric). QuantumAtlas calculation in NumPy, 25 December 2026.",
        headers: ["Round", "Qubits 1 to 3", "Qubits 4 to 6", "Qubits 7 to 9", "Rounded correction"],
        rows: [
          ["1", "0.1697", "0.0500", "0.0134", "none"],
          ["2", "0.2663", "0.1295", "0.0317", "none"],
          ["3", "0.2216", "0.1377", "0.0384", "none"],
          ["5", "0.2122", "0.1213", "0.0347", "none"],
          ["10", "0.2135", "0.1235", "0.0352", "none"],
          ["30", "0.2135", "0.1235", "0.0352", "none"],
          ["Exact marginals", "0.2894", "0.0500", "0.0500", "none"],
        ],
      },
      code: {
        caption: "The phase-flip decoder of this example in 17 lines. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output: P(flip): [0.2135 0.2135 0.2135 0.1235 0.1235 0.1235 0.0352 0.0352 0.0352]; hard decision: [0 0 0 0 0 0 0 0 0], its syndrome: [0 0].",
        lines: [
          "import numpy as np",
          "H = np.array([[1,1,1,1,1,1,0,0,0], [0,0,0,1,1,1,1,1,1]])",
          "s = np.array([1, 0]); p = 0.05; L0 = np.log((1 - p) / p)",
          "q = H * L0                       # qubit-to-check messages",
          "for t in range(30):",
          "    r = np.zeros(H.shape)        # check-to-qubit messages",
          "    for i in range(2):",
          "        for j in np.flatnonzero(H[i]):",
          "            others = [k for k in np.flatnonzero(H[i]) if k != j]",
          "            prod = np.prod(np.tanh(q[i, others] / 2))",
          "            r[i, j] = (-1) ** s[i] * 2 * np.arctanh(prod)",
          "    post = L0 + r.sum(axis=0)    # posterior per qubit",
          "    q = H * (post - r)           # exclude the receiving check",
          "P = 1 / (1 + np.exp(post))",
          "print(\"P(flip):\", np.round(P, 4))",
          "guess = (P > 0.5).astype(int)",
          "print(\"hard decision:\", guess, \"its syndrome:\", H @ guess % 2)",
        ],
      },
      after: [
        "Three failures are visible. The estimates oscillate before settling (0.170, 0.266, 0.222). The loops inflate qubits 4 to 6 to 0.1235 when the exact value is 0.05, because each fired-check message returns through the shared qubits and is counted again. And the decision fails: no qubit exceeds ½, the rounded correction is “no error”, and its syndrome (0, 0) does not match (1, 0).",
        "The third failure would happen even with exact marginals. The three likeliest explanations, Z₁, Z₂ and Z₃, each have probability p(1 − p)⁸ = 0.0332 and are equivalent, since Z₁Z₂ and Z₂Z₃ are stabilizers. A qubit-wise rule splits 0.0995 of probability three ways and none of the parts reaches ½. What matters for the logical qubit is which class of errors occurred. Summing over all 64 Z-type stabilizers, the class of Z₁ has unnormalised weight 0.10127 and the class of Z₄Z₇ = Z₁ × Z₁Z₄Z₇ (Z₁Z₄Z₇ is a logical operator) has 0.01587. Given the syndrome, the first class has probability 0.8645, so any member of it is the right correction.",
        "Ordered statistics decoding gets there without summing classes. It sorts qubits by BP’s posterior, most suspicious first (qubits 1 to 3 tie; ties here go by index), finds the first two independent columns of the check matrix in that order (qubits 1 and 4), sets every other qubit to zero and solves the two parity equations. The solution is Z₁, whose syndrome is (1, 0) and which lies in the likelier class. Poulin and Chung’s freezing or random perturbation breaks the same symmetry differently.",
      ],
    },
    {
      heading: "Repairing BP decoders: published results from 2008 to 2025",
      body: [
        "Poulin and Chung tested their symmetry-breaking heuristics on a bicycle code with 400 logical qubits in 800 physical qubits, check degree 30, under depolarizing noise, with up to 90 iterations and a perturbation every 6 iterations. They report a gain they describe as 10 dB at depolarizing strength 0.01, and that the noise level at which decoding error stays below 10⁻⁴ rises from about 0.01 to about 0.014. In the cases they studied, failures were detected errors (outputs not matching the syndrome) rather than silent logical errors.",
        "Ordered statistics decoding made BP practical. Roffe, White, Burton and Campbell use min-sum BP with a scaling factor, stop at convergence or after a number of iterations equal to the block length, and pass failures to OSD-0 or to the combination sweep OSD-CS, which tries all weight-one settings of non-basis bits and all weight-two settings among the first λ = 60 ranked bits. Their noise model is code capacity: independent bit flips, with only X errors simulated.",
      ],
      table: {
        caption: "Published decoder results, as reported by the authors in the papers opened on 25 December 2026. Noise models differ between rows, so numbers are not directly comparable across rows.",
        headers: ["Paper", "Codes", "Noise model", "Decoder compared", "Reported result"],
        rows: [
          ["Poulin and Chung, 2008", "Bicycle code, 800 qubits, 400 logical", "Depolarizing", "BP against BP with freezing or random perturbation", "About 10 dB gain at 0.01; 10⁻⁴ point moves from about 0.01 to about 0.014"],
          ["Panteleev and Kalachev, arXiv 2019, Quantum 2021", "Hypergraph product, hyperbicycle, homological product, Haah’s cubic, new generalised bicycle codes", "Depolarizing", "BP against BP-OSD", "OSD-like post-processing improves BP by several orders of magnitude on many codes"],
          ["Roffe and colleagues, 2020", "Toric code", "Code capacity, bit flips", "BP; BP+OSD-0; BP+OSD-CS", "No BP threshold; 9.2 ± 0.2%; 9.9 ± 0.2%"],
          ["Roffe and colleagues, 2020", "Semi-topological codes", "Code capacity, bit flips", "BP; BP+OSD-0; BP+OSD-CS", "No BP threshold; 9.1 ± 0.2%; 9.7 ± 0.2%"],
          ["Roffe and colleagues, 2020", "Random hypergraph-product codes", "Code capacity, bit flips", "BP; BP+OSD-0; BP+OSD-CS", "6.5 ± 0.1%; 6.7 ± 0.1%; 7.1 ± 0.1%"],
          ["Müller and colleagues, 2025", "Gross code [[144,12,12]]", "Circuit noise, p = 3 × 10⁻³, d noisy cycles", "Relay-BP against BP+OSD+CS-10", "About one (Relay-BP-5) and two (XYZ-Relay-BP-5) orders of magnitude lower logical error"],
        ],
      },
      after: [
        "Relay-BP replaces OSD with more BP. Müller and colleagues add memory terms with strengths that are disordered, drawn at random from an interval that includes negative values (for the gross code, [−0.24, 0.66] after a first leg with uniform strength 0.125), and adjust them leg by leg in a relay so that the decoder can reach several valid corrections in sequence and keep the best. The first leg runs at most 80 iterations and later legs at most 60. In an ensembling test on the gross code at p = 3 × 10⁻³, relaying gave a logical error of (7 ± 1) × 10⁻⁶ in 330.8 iterations on average, against (1.4 ± 0.2) × 10⁻⁵ in 578 iterations for independent restarts.",
        "Their real-time argument is arithmetic we checked: a 12-cycle memory at 1 µs per cycle lasts 12 µs, and at an assumed 20 ns per fully parallel iteration that allows 12 µs ÷ 20 ns = 600 iterations. The 20 ns comes from a cited FPGA design for a simpler problem; the authors list an FPGA implementation of Relay-BP as open.",
      ],
    },
    {
      heading: "Belief propagation as a tensor-network tool, and the 127-qubit test",
      body: [
        "A tensor network for a quantum state on a lattice has one tensor per site and one bond per edge. Computing a local expectation value requires the environment of a site, the contraction of everything else, which is exponentially costly in general on a lattice with loops. Tindall and Fishman observe that BP messages, now matrices on bonds, give an approximate environment that is exact on trees, and that the fixed point can be used to put the network in a canonical gauge. They describe it as closely related to known gauging methods, built only from contractions, and faster.",
        "The loop problem is the same as in decoding, and a small classical calculation shows its scale. On a ring of L Ising spins (J = 1, field h = 0.2, β = 1, illustrative values), every site looks locally the same, so BP gives one magnetisation for every L, equal to the exact value for an infinite chain. The exact ring magnetisation approaches it as L grows.",
      ],
      table: {
        caption: "Magnetisation of a classical Ising ring of L spins (J = 1, h = 0.2, β = 1): exact enumeration against BP. QuantumAtlas calculation in NumPy, 25 December 2026.",
        headers: ["Ring length L", "Exact", "BP", "Absolute error"],
        rows: [
          ["3", "0.5158", "0.8299", "0.314"],
          ["4", "0.6213", "0.8299", "0.209"],
          ["6", "0.7441", "0.8299", "0.0858"],
          ["8", "0.7963", "0.8299", "0.0336"],
          ["12", "0.8250", "0.8299", "0.00492"],
          ["16", "0.8292", "0.8299", "0.000708"],
        ],
      },
      after: [
        "From L = 8 to 12 and from 12 to 16 the error falls by a factor of about 0.146 and 0.144 per four extra sites, an exponential decay in loop length. Tindall, Fishman, Stoudenmire and Sels make the same argument for tensor-network BP, that the error generically decays exponentially in the smallest loop size, and the heavy-hex layout of IBM’s Eagle chip has long loops: each hexagonal cell has qubits at its six corners and six more on its edges.",
        "The experiment they simulated is Kim and colleagues’ 2023 Nature paper. As reported there: 127 qubits on IBM’s Eagle processor ibm_kyiv; Trotterised dynamics of a transverse-field Ising model with R_ZZ(−π/2) couplings, so one CNOT per coupling; up to 60 layers of two-qubit gates and 2,880 CNOTs, 48 per layer; zero-noise extrapolation with noise gains such as 1, 1.2 and 1.6; quantum wall-clock times of about 4 h and 9.5 h for two figures, and an estimated 5 min 7 s of device time for 614,400 samples at 2 kHz (614,400 ÷ 2,000 = 307.2 s). Their own MPS simulations at χ = 1,024 lost accuracy near the strongly entangling point θ_h = π/2.",
      ],
    },
    {
      heading: "What the 127-qubit simulation showed, and what it did not",
      body: [
        "Tindall and colleagues report: the average magnetisation of the 127-qubit circuit agreeing with exact results to about 10⁻¹⁴ in under 10 seconds on a laptop (a Macbook M1 Pro, per the paper); higher-weight observables in under 4 minutes with at most 0.3 GB of memory; the weight-17 observable after 6 steps within 10⁻⁴ of exact at χ = 500; 20-step results from χ = 200 and 500 extrapolated in 1/χ; and an extension to an infinite lattice with a five-site unit cell whose magnetisation closely matched the finite lattice. The cost per Trotter step is O(Lχ⁴); for L = 127, χ⁴ grows by (500/200)⁴ ≈ 39 between their two bond dimensions.",
      ],
      table: {
        caption: "The 127-qubit kicked Ising comparison, values as reported by the authors. Sources: Kim and colleagues (Nature, June 2023) and Tindall, Fishman, Stoudenmire and Sels (arXiv June 2023, PRX Quantum 2024).",
        headers: ["Quantity", "Quantum processor with ZNE (Kim and colleagues)", "BP-gauged tensor network (Tindall and colleagues)"],
        rows: [
          ["Hardware", "127-qubit Eagle, ibm_kyiv", "Laptop for small cases; one cluster node for main runs"],
          ["Time", "About 4 h and 9.5 h wall clock; about 5 min device time estimated", "Under 10 s (magnetisation), under 4 min (higher-weight observables)"],
          ["Accuracy statement", "Mitigated values agree with exact values where these are known", "Magnetisation to about 10⁻¹⁴; weight-17 observable within 10⁻⁴ at χ = 500"],
          ["Scaling handle", "Noise gains and extrapolation", "Bond dimension χ, cost O(Lχ⁴) per step"],
          ["Where it struggles", "Bias from extrapolation; sampling cost", "Loops and growing entanglement at long times"],
        ],
      },
      after: [
        "What it showed: this circuit family, at this size and depth, has tree-like correlations that a lattice-shaped tensor network with BP can exploit, so the experiment did not demonstrate a task beyond classical reach. It did not show that BP can simulate any 127-qubit circuit, or that error mitigation is useless. BP is now one of the standard classical baselines.",
      ],
    },
    {
      heading: "Open problems and how to read new claims",
      body: [
        "Open questions from the papers, and checks for news items.",
      ],
      bullets: [
        "Decoders: whether BP-family decoders can run at hardware speed on real qLDPC hardware with circuit-level noise; Müller and colleagues list an FPGA implementation of Relay-BP as open.",
        "Decoders: how far BP variants close the gap to degeneracy-aware maximum-likelihood decoding, which the worked example shows is the right target.",
        "Many-body: conditions under which loopy QBP converges for thermal states in two dimensions; Leifer and Poulin call the needed Markov condition hard to test, and the computed table shows it degrading at low temperature.",
        "Tensor networks: systematic loop corrections beyond plain BP for lattices with short loops or strong entanglement.",
        "Reading a decoder claim: check the noise model (code capacity, phenomenological or circuit-level), the post-processing step and its cost, and whether timing was measured or estimated.",
        "Reading a simulation claim: check the lattice’s shortest loop, the bond dimension used, and whether accuracy was checked against exact values at verifiable points.",
        "Reading a “quantum belief propagation” headline: ask which of the three meanings is involved. None of them is a quantum speedup.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Belief Propagation", url: "https://arxiv.org/abs/0706.4094", publisher: "arXiv (M. B. Hastings), Phys. Rev. B 76, 201102 (2007), DOI 10.1103/PhysRevB.76.201102", note: "Opened 25 December 2026. Abstract page and full text at arxiv.org/pdf/0706.4094 read. Checked: first submitted 28 June 2007, DOI; a method for one-dimensional quantum chains at nonzero temperature; the derivative identity for exp(−βH_s) and the weight function of the Bohr frequency; reduction to classical BP when the coupling commutes; the l₀-site window iterated to a fixed point; Heisenberg chain errors below 10⁻⁵ with 10 × 10 matrices, about 5 × 10⁻⁶ at l₀ = 5 and 2 × 10⁻⁷ at l₀ = 9; the footnote on locality at larger β." },
    { title: "Quantum Graphical Models and Belief Propagation", url: "https://arxiv.org/abs/0708.1337v1", publisher: "arXiv (M. S. Leifer and D. Poulin), Annals of Physics, DOI 10.1016/j.aop.2007.10.001", note: "Opened 25 December 2026. Abstract page and full text at arxiv.org/pdf/0708.1337 read. Checked: submitted 9 August 2007; conditional independence as vanishing conditional mutual information and the equality case of strong subadditivity; the ⋆ and ⊙ products; messages initialised to the identity (eq. 103); Lemma 5.3, Theorem 5.6, Corollary 5.7 and convergence linear in tree diameter; sections 7.1 and 7.2 on decoding and Gibbs states." },
    { title: "Belief propagation algorithm for computing correlation functions in finite-temperature quantum many-body systems on loopy graphs", url: "https://www.arxiv.org/abs/0710.4304", publisher: "arXiv (D. Poulin and E. Bilgin), Phys. Rev. A 77, 052318 (2008)", note: "Opened 25 December 2026. Abstract page only. Checked: submitted 23 October 2007; loopy QBP benchmarked on finite-temperature systems; reliable high-temperature correlation functions when typical loops are large; spin glasses on Bethe lattices and sparse quantum codes named as applications." },
    { title: "On the iterative decoding of sparse quantum codes", url: "https://arxiv.org/pdf/0801.1241", publisher: "arXiv (D. Poulin and Y. Chung), 2008", note: "Opened 25 December 2026. Full text read. Checked: degeneracy and mandatory four-cycles as reasons BP underperforms; the two-qubit XX, ZZ illustration; freezing, random perturbation and collision heuristics; the 800-qubit, 400-logical bicycle code test with 90 iterations; the reported 10 dB gain and the shift from about 0.01 to 0.014; failures being detected errors." },
    { title: "Degenerate Quantum LDPC Codes With Good Finite Length Performance", url: "https://arxiv.org/abs/1904.02703", publisher: "arXiv (P. Panteleev and G. Kalachev), Quantum (2021), DOI 10.22331/q-2021-11-22-585", note: "Opened 25 December 2026. Abstract page only. Checked: submitted 4 April 2019; OSD-like post-processing improving BP by several orders of magnitude on many qLDPC codes under depolarizing noise; the code families tested; the claim that some codes with BP-OSD beat a larger surface code with a near-optimal decoder." },
    { title: "Decoding Across the Quantum LDPC Code Landscape", url: "https://arxiv.org/pdf/2005.07016", publisher: "arXiv (J. Roffe, D. R. White, S. Burton and E. T. Campbell), 2020", note: "Opened 25 December 2026. Full text read. Checked: split beliefs and girth-four factor graphs; the OSD-0 steps and OSD-CS with λ = 60; min-sum BP with iterations up to the block length; code-capacity bit-flip noise; Table III thresholds for toric, semi-topological and random codes." },
    { title: "Improved belief propagation is sufficient for real-time decoding of quantum memory", url: "https://arxiv.org/abs/2506.01779", publisher: "arXiv (T. Müller, T. Alexander, M. E. Beverland, M. Bühler, B. R. Johnson, T. Maurer and D. Vandeth), 2025", note: "Opened 25 December 2026. Abstract page and full text at arxiv.org/pdf/2506.01779 read. Checked: disordered memory strengths including negative values; relay legs with 80 and 60 iteration limits; gross and two-gross codes at p = 3 × 10⁻³; one and two orders of magnitude over BP+OSD+CS-10; ensembling results (7 ± 1) × 10⁻⁶ against (1.4 ± 0.2) × 10⁻⁵; the 600-iteration, 20 ns real-time estimate; FPGA implementation left open." },
    { title: "Gauging tensor networks with belief propagation", url: "https://arxiv.org/abs/2306.17837v4", publisher: "arXiv (J. Tindall and M. Fishman), SciPost Phys. 15, 222 (2023)", note: "Opened 25 December 2026. Abstract page only. Checked: submitted 30 June 2023; BP used to gauge tensor networks; described as closely related to known gauging methods and built only from contractions; numerical evidence of speed; structured, unstructured and infinite networks; improved simple-update accuracy." },
    { title: "Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment", url: "https://arxiv.org/abs/2306.14887", publisher: "arXiv (J. Tindall, M. Fishman, M. Stoudenmire and D. Sels), PRX Quantum 5, 010308 (2024)", note: "Opened 25 December 2026. Abstract page and full text at arxiv.org/pdf/2306.14887 read. Checked: submitted 26 June 2023; heavy-hex tensor network with BP regauging after each Trotter step; magnetisation to about 10⁻¹⁴ in under 10 s on a laptop; under 4 min and 0.3 GB for higher-weight observables; χ = 500 within 10⁻⁴ for the weight-17 observable at 6 steps; O(Lχ⁴) per step; error decaying with smallest loop size; infinite-lattice results." },
    { title: "Evidence for the utility of quantum computing before fault tolerance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970", publisher: "Nature 618, 500–505 (2023), Kim and colleagues, PubMed Central full text", note: "Opened 25 December 2026. Full text read. Checked: 127 qubits on ibm_kyiv; R_X(θ_h) and R_ZZ(−π/2) Trotter steps; up to 60 layers and 2,880 CNOTs; zero-noise extrapolation gains 1, 1.2 and 1.6; quantum wall-clock about 4 h and 9.5 h; 614,400 samples at 2 kHz, about 5 min 7 s; MPS at χ = 1,024 breaking down near θ_h = π/2." },
  ],
};
