import type { Person } from "../people";

export const person: Person = {
  slug: "emanuel-knill",
  name: "Emanuel Knill",
  nationality: "Works in the United States (NIST, Boulder, Colorado)",
  field: "Quantum information theory, quantum error correction, quantum benchmarking",
  affiliations: [
    "University of Colorado at Boulder (PhD in mathematics, 1991)",
    "Los Alamos National Laboratory (address on his 1996–2001 papers)",
    "National Institute of Standards and Technology, Boulder (Mathematical and Computational Sciences Division; later NIST Fellow in the Applied and Computational Mathematics Division)",
    "NIST Quantum Information Group (current staff listing)",
  ],
  era: "algorithms",
  shortBio:
    "NIST mathematician who, mostly with Raymond Laflamme, set out when quantum codes work, how noisy gates can still compute, and how to measure gate errors honestly.",
  whyTheyMatter:
    "Emanuel Knill turned several hopes of 1990s quantum computing into statements that could be checked. With Raymond Laflamme he wrote down the exact conditions a quantum code must meet, now called the Knill–Laflamme conditions. With Laflamme and Wojciech Zurek he showed that computations of any length are possible once the error per operation falls below a threshold. With Laflamme and Gerard Milburn he showed that photons, beam splitters and detectors are enough for a quantum computer. At NIST he proposed an architecture claimed to tolerate about 3 percent error per gate and led the first randomized benchmarking experiment, the method most hardware groups now use to quote gate errors.",
  life: [
    { year: "1991", event: "Receives a PhD from the University of Colorado at Boulder for a dissertation titled “Topics in Combinatorics”, supervised by Richard Joseph Laver." },
    { year: "1996", event: "On 26 April, posts “A Theory of Quantum Error-Correcting Codes” with Raymond Laflamme from Los Alamos; it appears in Physical Review A in February 1997." },
    { year: "1997", event: "On 26 February, posts “Resilient Quantum Computation: Error Models and Thresholds” with Laflamme and Wojciech Zurek, later published by the Royal Society." },
    { year: "1998", event: "On 12 February, posts “On the Power of One Bit of Quantum Information” with Laflamme, the paper that defines the one-clean-qubit model; it appears in Physical Review Letters volume 81." },
    { year: "2000", event: "On 20 June, posts “Efficient Linear Optics Quantum Computation” with Laflamme and Gerard Milburn." },
    { year: "2001", event: "On 4 January, Nature publishes the linear-optics scheme as “A scheme for efficient quantum computation with linear optics” (volume 409, pages 46–52)." },
    { year: "2004", event: "On 25 October, posts “Quantum Computing with Very Noisy Devices” from NIST’s Mathematical and Computational Sciences Division in Boulder." },
    { year: "2005", event: "The noisy-devices architecture appears in the 3 March issue of Nature; a NIST highlight reports that it may tolerate gate errors of about 3 percent." },
    { year: "2006", event: "Elected a Fellow of the American Physical Society at its March meeting, on the nomination of the Division of Atomic, Molecular and Optical Physics." },
    { year: "2007", event: "On 6 July, posts “Randomized Benchmarking of Quantum Gates” with David Wineland’s ion-trap team at NIST, later Physical Review A 77, 012307." },
    { year: "2014", event: "In June, NIST announces that he has received a 2013 Arthur S. Flemming Award; the citation describes him as a NIST Fellow." },
    { year: "2015", event: "On 10 November, a 34-author NIST-led team including Knill posts “A strong loophole-free test of local realism”, published in Physical Review Letters 115, 250402." },
    { year: "2018", event: "Co-authors a Nature paper reporting 1024 random bits certified by a loophole-free Bell experiment." },
    { year: "2025–2026", event: "His NIST staff page lists recent papers on continuous-variable light measurement, the latest dated 23 September 2026." },
  ],
  story: [
    {
      heading: "A combinatorics doctorate in Boulder",
      paras: [
        "Emanuel Knill came to quantum computing as a mathematician rather than a physicist. The Mathematics Genealogy Project records a PhD from the University of Colorado at Boulder in 1991, with a dissertation called “Topics in Combinatorics” and Richard Joseph Laver as adviser. The record spells his first name “Emmanuel”; NIST pages and his papers use “Emanuel”, and NIST highlights add the nickname Manny and the middle initial H.",
        "None of the pages we opened gives his date or place of birth, so this profile leaves both out and describes him by where he works. We also found no page that states the year he moved from Los Alamos to NIST. His papers bracket it: the linear-optics paper of 2000 gives a Los Alamos address, and the noisy-devices paper posted in October 2004 gives NIST’s Mathematical and Computational Sciences Division in Boulder.",
        "A mathematician’s habits show in his best-known work. The 1996 error-correction paper does not start from a favourite code. It asks when any recovery procedure exists at all, and answers only in terms of the code and the errors. The one-clean-qubit paper defines a model precisely before asking what it can do, and the benchmarking paper begins by listing what process tomography cannot measure.",
      ],
    },
    {
      heading: "Los Alamos and a long partnership with Raymond Laflamme",
      paras: [
        "The papers that made Knill’s name were written at Los Alamos National Laboratory in New Mexico. The government record for the 1997 journal version of the code theory gives the address as group CIC-3, Mail Stop B265, and the 2001 linear-optics paper lists the same mail stop for Knill and Raymond Laflamme. From 1996 to 2001 Laflamme co-wrote every major paper discussed here.",
        "Milburn, the third author of the linear-optics paper, was at the Centre for Quantum Computer Technology at the University of Queensland, according to the Nature paper; Zurek, the third author of the threshold paper, was a Los Alamos colleague.",
        "After the move to NIST in Boulder his collaborators became David Wineland’s trapped-ion group, NIST’s photon-counting and quantum optics researchers, and later the team behind the loophole-free Bell test. The questions moved from what is possible in principle to how one proves, from data, that a device does what is claimed.",
      ],
    },
    {
      heading: "The question a code has to answer",
      paras: [
        "By early 1996 a few specific quantum error-correcting codes existed, each with its own hand-made recovery procedure. What was missing was a rule saying, for any proposed code and any list of errors, whether recovery is possible. Knill and Laflamme posted their answer on 26 April 1996; the journal version appeared in Physical Review A in February 1997.",
        "The setting is simple. A code is a subspace: k logical qubits stored in n physical qubits, so a 2^k-dimensional subspace inside a 2^n-dimensional space. Noise is a set of operators E_a, one for each thing that can happen, such as “nothing”, “bit flip on qubit 2” or “phase flip on qubit 5”. Recovery means a physical operation that returns every corrupted state to the original encoded state, whatever logical state was stored.",
        "Two things can go wrong. Different errors might push two different logical states onto the same physical state, and then the information is simply gone. And, specific to quantum mechanics, a measurement that identifies the error might also reveal something about the stored superposition, which would disturb it. A good code lets you learn which error happened while learning nothing about what is stored.",
        "The paper’s abstract gives several equivalent forms of the answer, including perfect recovery of a fully entangled state and an information-theoretic identity. It adds fidelity measures for imperfect recovery and, for qubits with independent errors, lower bounds on how many physical qubits are needed to correct a given number of errors.",
      ],
    },
    {
      heading: "The Knill–Laflamme conditions",
      paras: [
        "The condition that now carries their names fits on one line. Let |i⟩ and |j⟩ be any two basis codewords, and let E_a and E_b be any two errors from the list. The code can correct every error in the list exactly when ⟨i| E_a† E_b |j⟩ = c_ab δ_ij, where δ_ij is 1 if i = j and 0 otherwise, and the numbers c_ab may depend on the pair of errors but not on the codeword. An equivalent form uses the projector P onto the code: P E_a† E_b P = c_ab P.",
        "Each half of the condition matches one of the two dangers. The δ_ij part says that different codewords stay orthogonal even after different errors have acted, so they remain perfectly distinguishable. The requirement that c_ab is the same for every codeword says that the errors affect every logical state in the same way, so the pattern of errors is a property of the noise alone and tells the environment nothing about the data. If both hold, a recovery map can be written down explicitly; if either fails, no recovery exists.",
        "Two consequences are easy to miss. The matrix c_ab need not be diagonal. Two different errors may act identically on the code, as with degenerate codes, and then recovery does not need to tell them apart. Second, if a code corrects every error in a set, it also corrects every linear combination of them. That is why correcting the four single-qubit Pauli operators on each qubit is enough to correct any single-qubit error, including small unwanted rotations: the rotation is a sum of Paulis, and the syndrome measurement projects it onto one of them.",
      ],
      worked: {
        title: "Checking the condition for the three-qubit bit-flip code",
        steps: [
          "The code has two codewords, |0_L⟩ = |000⟩ and |1_L⟩ = |111⟩. The error list is {I, X₁, X₂, X₃}: no error, or a bit flip on one of the three qubits.",
          "Every product E_a†E_b of two errors from the list is one of seven operators: I, X₁, X₂, X₃, X₁X₂, X₁X₃ or X₂X₃. (Each X is its own inverse, so X₁X₁ = I.)",
          "Diagonal terms. ⟨000|P|000⟩ is 1 if P = I, and 0 for the six others, because each of them flips at least one bit and |000⟩ is orthogonal to any string with a 1 in it. The same holds for ⟨111|P|111⟩. So c_ab = 1 if a = b and 0 otherwise, the same for both codewords.",
          "Off-diagonal terms. ⟨000|P|111⟩ could be non-zero only if P flips all three bits, that is P = X₁X₂X₃. That operator is not among the seven, so every off-diagonal term is 0. Both parts of the condition hold: the code corrects any single bit flip.",
          "Now enlarge the list by adding X₁X₂. The product (X₁X₂)†X₃ = X₁X₂X₃ appears, and ⟨000|X₁X₂X₃|111⟩ = 1, not 0. The condition fails, as it must: a double flip on qubits 1 and 2 turns |000⟩ into |110⟩, which looks like a single flip on qubit 3 of |111⟩.",
          "Finally test a phase flip Z₁ with the original list. ⟨000|Z₁|000⟩ = +1 but ⟨111|Z₁|111⟩ = −1. The number depends on the codeword, so the second half of the condition fails: a Z error changes the relative sign of the superposition, and this code cannot see it. That is why codes such as Shor’s nine-qubit code stack bit-flip and phase-flip protection.",
        ],
      },
    },
    {
      heading: "Thresholds: why long computations are possible at all",
      paras: [
        "Correcting one error in a stored qubit is not the same as computing. Gates act on encoded data, syndrome measurements are made with faulty gates, and two-qubit gates spread errors between qubits. Each round of correction adds gates, and every gate is another chance to fail, so in 1996 it was not obvious that the race could be won.",
        "Knill, Laflamme and Zurek posted “Resilient Quantum Computation: Error Models and Thresholds” on 26 February 1997; the Royal Society published it in its Proceedings A. The abstract states the main result plainly: arbitrarily accurate quantum computation is possible if the error per operation is below a threshold value, and the result holds under physically realistic assumptions about errors. It names the four ingredients: quantum error correction, fault-tolerant recovery of the encoded state, fault-tolerant encoding of the operations themselves, and concatenation.",
        "Concatenation is the step that makes the arithmetic work. Encode each qubit in a code. Then treat each encoded qubit as a physical qubit and encode it again, and again. If a single level turns a physical error rate ε into a logical error rate of roughly c·ε², where c counts the ways two faults can combine into a failure, then each level squares the ratio ε/(1/c). Below ε = 1/c that ratio shrinks to zero extremely fast; above it, each level makes things worse. The point 1/c is the threshold.",
        "A quick illustration with made-up numbers shows the speed. Take c = 100 and ε = 0.001, so ε is ten times below the threshold of 0.01. One level gives 100 × (0.001)² = 10⁻⁴. Two levels give 100 × (10⁻⁴)² = 10⁻⁶. Three levels give 100 × (10⁻⁶)² = 10⁻¹⁰. The number of physical qubits grows only by a constant factor per level, so it grows polynomially in the logarithm of the computation length, while the error falls doubly exponentially.",
        "The abstract does not quote a numerical threshold; the real value depends on the code, the gate set, the error model and circuit design. Other groups proved threshold theorems by different routes at about the same time, and this profile does not survey them.",
      ],
    },
    {
      heading: "What one clean qubit can do",
      paras: [
        "The NMR quantum computers of the late 1990s used nuclear spins in a liquid at room temperature. Each molecule was almost completely random, with only a tiny bias towards the low-energy state, and the readout was an average over the whole sample. Preparing effectively pure “pseudo-pure” states costs a factor that grows exponentially with the number of qubits.",
        "Knill and Laflamme asked a cleaner question in a paper posted on 12 February 1998 and published in Physical Review Letters volume 81. Suppose the input is highly mixed and the only output is the average of σz on one qubit, measured to a fixed precision. What can such a device compute? Their abstract says that this model, now called DQC1 (deterministic quantum computation with one clean qubit), can perform physics simulations with no known efficient classical algorithm, even though, relative to oracles, it is weaker than standard quantum computing.",
        "The usual way to see its power is trace estimation. Put the one clean qubit in |0⟩ and the other n qubits in the maximally mixed state. Apply a Hadamard to the clean qubit, then a unitary U on the n qubits controlled by the clean one, then measure the clean qubit in the X basis. The average outcome equals the real part of Tr(U)/2^n, the normalised trace of U. Classically, that trace is a sum over 2^n diagonal entries, believed hard for a general circuit.",
        "The original paper is short. Its lasting contribution is a precise model, weaker than a full quantum computer yet apparently beyond classical reach, that gave people something exact to argue about.",
      ],
      worked: {
        title: "How many runs a one-clean-qubit trace estimate needs",
        steps: [
          "Each run of the circuit gives an outcome of +1 or −1 for the clean qubit. The average of many runs estimates Re Tr(U)/2^n, a number between −1 and +1.",
          "An outcome that is +1 or −1 has a variance of at most 1, so the standard error after N runs is at most 1/√N. To reach a target precision ε we need about N = 1/ε² runs.",
          "For ε = 0.1 that is 100 runs. For ε = 0.03 it is about 1,111. For ε = 0.01 it is 10,000. For ε = 0.001 it is 1,000,000.",
          "None of these numbers depends on n. The register could have 10 qubits or 1,000; the cost is set only by the precision. That is the sense in which the model is efficient: polynomial work for additive precision.",
          "The limit is also visible. For a random U on many qubits, Tr(U)/2^n is typically close to 0, of order 2^(−n/2). An additive precision of 0.01 then cannot distinguish it from 0. The model gives useful answers only when the quantity of interest is not exponentially small.",
        ],
      },
    },
    {
      heading: "Computing with beam splitters: the KLM scheme",
      paras: [
        "Photons make attractive qubits: they barely interact with their surroundings and can be guided in fibre or on a chip. In the usual encoding one photon shared between two optical modes is the qubit, and single-qubit gates are just beam splitters and phase shifters. The difficulty is two-qubit gates, because photons do not interact with each other in linear optics and nonlinear materials are far too weak at the single-photon level.",
        "Knill, Laflamme and Milburn posted their answer on 20 June 2000; Nature received it on 24 July, accepted it on 13 November and published it on 4 January 2001 (volume 409, pages 46–52). The claim: single-photon sources, passive linear optics and photodetectors suffice for efficient quantum computing, provided detector results are fed forward to control later elements. Without feedback the same parts still give non-deterministic computation.",
        "The key element is a measurement-induced nonlinearity. Send a mode holding 0, 1 or 2 photons into a small network of beam splitters together with extra “ancilla” photons, then count photons at the outputs. For one particular detector pattern, the gate the paper calls NS₁ has acted on the mode: the amplitude of the two-photon component changes sign while the zero- and one-photon amplitudes are unchanged. According to the paper this happens with probability 1/4, and the detectors announce whether it did.",
        "A controlled sign flip between two photonic qubits then follows from a standard trick. Interfere the two relevant modes on a 50:50 beam splitter, so that the |11⟩ input becomes a superposition of two photons in one mode or the other, apply NS₁ to both modes, and undo the beam splitter. Only the |11⟩ input acquires a minus sign. Because two NS₁ gates must both succeed, the paper gives the success probability of this controlled sign as 1/16. A gate that works one time in sixteen cannot be used directly inside a long computation. The rest of the scheme is about fixing that.",
      ],
    },
    {
      heading: "Teleportation turns a gamble into near certainty",
      paras: [
        "The fix uses gate teleportation. Instead of applying a risky gate to the precious data, apply it in advance to an entangled resource state, as often as needed until it succeeds, and only then teleport the data through the prepared resource. Failures during preparation cost resources but never touch the data.",
        "Teleportation itself is the next obstacle, because a complete Bell measurement is impossible with linear optics alone. KLM build a family of entangled resource states, written |t_n⟩ in the paper, with a size parameter n. Teleporting a qubit through |t_n⟩ with only beam splitters and photon counting fails with probability 1/(n+1), so it succeeds with probability n/(n+1). A failure is not silent: it is heralded by the detectors and amounts to an unintended measurement of the qubit in the computational basis, so the location and type of the damage are known.",
        "Known damage of this kind is an erasure, and erasures are the easiest errors to correct. KLM combine near-deterministic teleportation with a code that protects against such erasures and against photon loss, and argue that the overall overhead is modest enough to make the scheme a realistic alternative. The Nature abstract also states that the scheme tolerates photon loss and detector inefficiency.",
        "The scheme has clear costs: single photons on demand, efficient photon-counting detectors, optical delays while results are processed, fast switching, and many attempts to prepare the large resource states. Later proposals cut these costs, including the cluster-state approach in our Michael Nielsen profile, but they keep the central KLM insight that measurement and feed-forward can stand in for the photon–photon interaction that nature does not provide.",
      ],
      worked: {
        title: "From 1 in 16 to better than 9 in 10",
        steps: [
          "Direct controlled sign from two NS₁ gates: each succeeds with probability 1/4, so both succeed with probability 1/4 × 1/4 = 1/16. On average 16 attempts are needed for one success, and each failure would damage data used directly.",
          "Teleported qubit through the resource |t_n⟩: failure probability 1/(n+1), so success probability n/(n+1). For n = 1 that is 1/2; for n = 3 it is 3/4; for n = 9 it is 9/10; for n = 24 it is 24/25 = 0.96.",
          "A teleported two-qubit gate sends two qubits through resources, so, treating the two steps as independent, both succeed with probability (n/(n+1))². This squared form is our own arithmetic from the paper’s single-step figure.",
          "For n = 1: (1/2)² = 0.25. For n = 3: (3/4)² = 0.5625. For n = 9: (0.9)² = 0.81. For n = 24: (0.96)² ≈ 0.922. For n = 99: (0.99)² ≈ 0.980.",
          "Expected attempts per success are the inverse: 4 for n = 1, about 1.78 for n = 3, about 1.23 for n = 9 and about 1.09 for n = 24. Larger n costs more photons in the resource state, so the design trades resource size against the rate of heralded failures that the erasure code must absorb.",
        ],
      },
    },
    {
      heading: "NIST and the 3 percent architecture",
      paras: [
        "By the mid-2000s the commonly quoted target for fault tolerance was about 10⁻⁴ error per gate, a figure the 2007 benchmarking paper still calls the consensus. In a single-author paper posted on 25 October 2004, Knill, now at NIST in Boulder, gave evidence that accurate quantum computing is possible above 3 percent error per gate. Nature published it on 3 March 2005; a NIST highlight called it several hundred times more error than had been thought acceptable.",
        "The architecture is built from two small error-detecting codes. The first, C4, uses four physical qubits to hold a pair of logical qubits; its two check operators are XXXX and ZZZZ, so it can detect, but not locate, any single-qubit error. The second, C6, works on three pairs at a time. Its four checks, XIIXXX, XXXIIX, ZIIZZZ and ZZZIIZ in the paper’s notation, detect any error affecting one of the three pairs. C4 is used once at the bottom; C6 is stacked above it as many times as needed.",
        "Two further ideas make this work. Error correction is done by teleportation: the data block and an encoded Bell pair undergo a transversal Bell measurement, which moves the data onto fresh, pre-checked qubits and reveals the syndrome in a single step, where Steane’s method of syndrome extraction needs at least two. And corrections are never physically applied. The computer keeps track of a “Pauli frame”, a classical record of which Pauli operators are owed, and adjusts the interpretation of later results instead.",
        "The paper distinguishes two modes. In post-selected computing, any detected error causes the attempt to be discarded and restarted; Knill uses this mainly to prepare the encoded ancilla states the machine consumes. In the full error-correcting architecture, detection at lower levels is combined with correction at higher ones, since from level two the C6 syndrome can locate and fix an error in one level-one pair. In the NIST highlight’s example, 36 qubits pass through three levels of checking to produce one corrected pair.",
      ],
      table: {
        caption: "Physical qubits in one encoded pair of the C4/C6 hierarchy, from the paper’s formula 4 × 3^(l−1)",
        head: ["Level l", "Code added at this level", "Physical qubits per encoded pair"],
        rows: [
          ["1", "C4 (checks XXXX, ZZZZ)", "4"],
          ["2", "C6 on three level-1 pairs", "12"],
          ["3", "C6 on three level-2 pairs", "36"],
          ["4", "C6 on three level-3 pairs", "108"],
        ],
      },
    },
    {
      heading: "What the 3 percent figure did and did not show",
      paras: [
        "The 3 percent result is often quoted without its conditions. The noise model is independent depolarizing noise: each CNOT is followed by one of the 15 non-identity two-qubit Pauli products, each with probability γ/15, so the CNOT error is γ; preparations and measurements fail with probability 4γ/15 and Hadamards with 4γ/5. The paper notes that real devices also suffer coherent errors, correlated errors and leakage, which this model omits.",
        "Second, the numbers mean different things. The 3 percent figure is for post-selected computing, where simulations extrapolate even higher; the full error-correcting architecture has a stated threshold above 0.01, with an argument for 0.03 or more using a better top-level code. The NIST highlight is explicit that the work rested on calculation and simulation, not proof or laboratory tests.",
        "Third, the overhead near threshold is enormous. The abstract says so directly: resources at such error rates are excessive, though they fall quickly as errors decrease. The paper’s own example makes the point concrete. At γ = 0.01, a computation with 100 logical qubits and 1,000 preparations of the special π/8 state needs about 1.23 × 10¹⁴ physical CNOTs, with a residual output error of about 0.02. At γ = 10⁻⁴, by contrast, level three of the C4/C6 scheme reaches a detected error of 5.5 × 10⁻⁹ for about 2,100 CNOTs per qubit per gate.",
        "What the work did show is that the threshold is a property of designs, not a fixed law at 10⁻⁴, and that a clever design could raise it a hundredfold. That question, how much error a well-chosen design can tolerate, is the one later high-threshold codes and today’s hardware roadmaps keep answering. The NIST highlight also notes that the work was partly funded by the Defense Advanced Research Projects Agency.",
      ],
      table: {
        caption: "Selected numbers from “Quantum Computing with Very Noisy Devices” (Knill, 2004–2005)",
        head: ["Quantity", "Value in the paper", "Condition"],
        rows: [
          ["Post-selected threshold, analysis", "above 0.03", "independent depolarizing noise, error γ per CNOT"],
          ["Post-selected threshold, simulation extrapolation", "above 0.06", "same model"],
          ["Error-correcting architecture threshold", "above 0.01", "C4/C6 with detection and correction"],
          ["Physical CNOTs for 100 logical qubits, 1,000 π/8 states", "about 1.23 × 10¹⁴", "γ = 0.01, output error about 0.02"],
          ["Detected error per gate, level 3", "5.5 × 10⁻⁹", "γ = 10⁻⁴, about 2,100 CNOTs per qubit"],
          ["Detected error per gate, level 4", "6 × 10⁻¹⁴", "γ = 10⁻⁴, about 2.6 × 10⁴ CNOTs per qubit"],
        ],
      },
    },
    {
      heading: "Randomized benchmarking: measuring errors without trusting the ruler",
      paras: [
        "Thresholds talk about error per gate, so someone has to measure it. The 2007 paper by Knill, Dietrich Leibfried, Rainer Reichle and seven colleagues in David Wineland’s NIST group explains why process tomography is not enough: it relies on the very preparations, measurements and single-qubit gates it is trying to judge, its cost grows quickly with qubit number, it misses error build-up in long sequences, and targets of order 10⁻⁴ are below what it can easily resolve.",
        "Randomized benchmarking avoids these problems by asking a simpler question. Apply a long sequence of randomly chosen gates whose ideal combined effect is known, measure whether the qubit ends where it should, and repeat for many sequences and many lengths. Errors in state preparation and measurement affect every sequence equally and shift the curve up or down, while errors in the gates make the success probability decay with length. The decay rate measures the average gate error, and because the sequences are long, a steady decay also shows that errors do not compound badly.",
        "The experiment used one ⁹Be⁺ ion in a linear Paul trap, with the qubit in two hyperfine ground levels driven by Raman transitions. The computational gates were π/2 pulses about x or y. Each was surrounded by randomly chosen π pulses, the “Pauli randomization”, which turns coherent errors into random ones. The team generated 4 random sequences, cut each to 17 lengths from 2 to 96 gates, and randomized each truncated sequence 8 times: 544 sequences, each run 8,160 times. The fit model was an error probability of (1 − (1 − d_if)(1 − d)^l)/2 after l gates, with error per gate d/2.",
        "The result was an average error of 0.00482(17) per randomized computational gate, against fault-tolerance requirements well below 10⁻² and a consensus target near 10⁻⁴; the authors expected straightforward technical changes to improve it. The version most often used today draws its random gates from the Clifford group; the arithmetic below uses that general form, which reduces to the paper’s d/2 for one qubit.",
      ],
      worked: {
        title: "From decay parameter to error per gate, and the NIST 2007 numbers",
        steps: [
          "Model the average effect of one random gate as a depolarizing channel: with probability p the state is untouched, otherwise it is replaced by the maximally mixed state. In dimension D = 2^n the average fidelity of one gate is then p + (1 − p)/D, so the error per gate is r = 1 − F = (1 − p)(D − 1)/D.",
          "One qubit, D = 2: r = (1 − p)/2. If the fitted decay is p = 0.99, r = 0.01/2 = 0.005. In the 2007 notation p = 1 − d, so r = d/2, the paper’s own formula.",
          "Two qubits, D = 4: r = 3(1 − p)/4. The same p = 0.99 gives r = 0.0075, larger than the one-qubit value because more of the state space is available for errors to scatter into.",
          "NIST 2007: r = 0.00482 per gate means d = 2 × 0.00482 = 0.00964, so p = 0.99036 per gate.",
          "Survival after l gates, ignoring preparation error: (1 + p^l)/2. After 16 gates, p^16 ≈ 0.856, so about 92.8 percent success. After 96 gates, the longest length used, p^96 ≈ 0.395, so about 69.7 percent success. The curve between these points is what the fit measures.",
        ],
      },
      table: {
        caption: "Error per gate r = (1 − p)(D − 1)/D for one qubit (D = 2) and two qubits (D = 4), our arithmetic",
        head: ["Fitted decay p", "One qubit, r", "Two qubits, r"],
        rows: [
          ["0.98", "0.0100", "0.0150"],
          ["0.99", "0.0050", "0.0075"],
          ["0.99036 (NIST 2007, one qubit)", "0.00482", "not measured"],
          ["0.999", "0.0005", "0.00075"],
          ["0.9999", "0.00005", "0.000075"],
        ],
      },
    },
    {
      heading: "Bell tests and randomness that can be certified",
      paras: [
        "Certification also links Knill’s later work on Bell tests. On 10 November 2015 a NIST-led team of 34 authors, Knill among them, posted “A strong loophole-free test of local realism”, published in Physical Review Letters 115, 250402. It used entangled photon pairs, stations far enough apart for the relevant events to be spacelike separated, fast random setting choices and high-efficiency, low-noise detectors.",
        "Instead of quoting a violation in standard deviations, the paper reports a p-value: the probability that a local realistic model could have produced data at least this extreme. The smallest was 5.9 × 10⁻⁹, or 2.3 × 10⁻⁷ after allowing for partial predictability of the setting choices. The arXiv page does not say which part of the work each author did, so we assign Knill no particular role.",
        "A Bell violation can be turned into a source of randomness. If the outcomes violate a Bell inequality, they cannot have been fixed in advance by any hidden plan, provided signals cannot travel faster than light and the setting choices are independent. A 12-author paper led by Peter Bierhorst, with Knill as second author and published in Nature in 2018, used this idea on a photonic loophole-free Bell experiment. It extracted 1024 random bits, uniform to within 10⁻¹², and introduced a protocol designed for experiments in which each trial shows only a tiny Bell violation.",
        "The randomness is certified relative to stated assumptions, chiefly no faster-than-light signalling and freely chosen settings, not absolutely, and the abstract presents Bell-test randomness generators as a future aid to cryptographic trust rather than a finished product.",
      ],
    },
    {
      heading: "Where the work stands in 2026",
      paras: [
        "Most of Knill’s results have passed from research into the standard vocabulary. The Knill–Laflamme conditions are the definition used in textbooks to say what a quantum code is, and every new family, from subsystem codes to quantum low-density parity-check codes, is checked against them. The threshold theorem is the reason anyone builds fault-tolerant hardware. Randomized benchmarking and its descendants, including interleaved and cycle benchmarking, are how gate errors are usually reported in papers and on company specification sheets.",
        "The engineering pieces have aged differently. The C4/C6 architecture did not become the leading design, and top-level post-selection is impractical for long algorithms, but Pauli frames, teleportation-based correction and post-selected error detection all reappear in later work. Photonic efforts have moved from the original KLM circuits to measurement-based and fusion-based schemes that still rest on heralded, measurement-driven gates.",
        "His staff page, last updated on 8 December 2022, lists the Quantum Information Group, and its recent publications turn to continuous-variable measurement: Gaussian state analysis with a bounded photon counter, broadband quadrature measurements with calorimeters, and the convergence of general homodyne measurements.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Knill–Laflamme conditions for quantum error correction",
      year: "1996–1997",
      description:
        "With Raymond Laflamme, gave necessary and sufficient conditions for a code to correct a set of errors: ⟨i|E_a†E_b|j⟩ = c_ab δ_ij for all codewords and errors. The conditions refer only to the code and the noise, not to any recovery procedure, and the paper adds equivalent formulations, fidelity measures for imperfect recovery and lower bounds on code size.",
    },
    {
      title: "Threshold theorem with Laflamme and Zurek",
      year: "1997–1998",
      description:
        "Showed that computations of any length can be made arbitrarily accurate if the error per operation is below a threshold, under realistic error assumptions. The argument combines error correction, fault-tolerant recovery, fault-tolerant encoded operations and concatenation, where each level of encoding roughly squares the error ratio below threshold. Published in the Proceedings of the Royal Society A.",
    },
    {
      title: "One clean qubit (DQC1)",
      year: "1998",
      description:
        "Defined the model in which one qubit starts pure, the rest are maximally mixed, and the output is the average of σz on that qubit to fixed precision. Motivated by room-temperature NMR, it can estimate normalised traces of large unitaries and simulate physics with no known efficient classical method, while being weaker than full quantum computing relative to oracles.",
    },
    {
      title: "KLM linear optics quantum computing",
      year: "2000–2001",
      description:
        "With Laflamme and Gerard Milburn, showed that single photons, linear optics and photodetectors, with feed-forward of detector results, suffice for efficient quantum computing. Heralded sign gates (success 1/4, controlled sign 1/16) are boosted by gate teleportation whose heralded failure probability is 1/(n+1), and erasure codes absorb the rest. Published in Nature in January 2001.",
    },
    {
      title: "Fault tolerance with very noisy devices (C4/C6)",
      year: "2004–2005",
      description:
        "Proposed concatenated error-detecting codes with teleportation-based correction and Pauli frames, and gave evidence that accurate computation is possible above 3 percent error per gate under independent depolarizing noise, at very high resource cost. Thresholds were above 0.03 for post-selected computing and above 0.01 for the error-correcting version. Published in Nature in March 2005.",
    },
    {
      title: "Randomized benchmarking",
      year: "2007–2008",
      description:
        "With David Wineland’s NIST ion-trap group, introduced and demonstrated a method that estimates average gate error from the decay of success probability over long random gate sequences, insensitive to preparation and measurement errors. On one ⁹Be⁺ ion it gave 0.00482(17) error per randomized π/2 pulse. Its descendants are now the usual way to report gate errors.",
    },
  ],
  honors: [
    { year: "2006", name: "Fellow of the American Physical Society, nominated by the Division of Atomic, Molecular and Optical Physics" },
    { year: "2013", name: "Arthur S. Flemming Award (announced by NIST in June 2014)" },
    { year: "By 2014", name: "NIST Fellow, Applied and Computational Mathematics Division, Information Technology Laboratory" },
  ],
  publications: [
    { title: "A Theory of Quantum Error-Correcting Codes (with R. Laflamme)", year: "1996", venue: "arXiv quant-ph/9604034; Physical Review A 55 (1997)", url: "https://arxiv.org/abs/quant-ph/9604034" },
    { title: "Resilient Quantum Computation: Error Models and Thresholds (with R. Laflamme and W. H. Zurek)", year: "1997", venue: "arXiv quant-ph/9702058; Proceedings of the Royal Society A (DOI 10.1098/rspa.1998.0166)", url: "https://arxiv.org/abs/quant-ph/9702058" },
    { title: "On the Power of One Bit of Quantum Information (with R. Laflamme)", year: "1998", venue: "Physical Review Letters 81, 5672; arXiv quant-ph/9802037", url: "https://arxiv.org/abs/quant-ph/9802037" },
    { title: "A scheme for efficient quantum computation with linear optics (with R. Laflamme and G. J. Milburn)", year: "2001", venue: "Nature 409, 46–52", url: "https://www.nature.com/articles/35051009" },
    { title: "Quantum Computing with Very Noisy Devices", year: "2005", venue: "Nature (DOI 10.1038/nature03350); arXiv quant-ph/0410199", url: "https://arxiv.org/abs/quant-ph/0410199" },
    { title: "Randomized Benchmarking of Quantum Gates (with D. Leibfried, D. J. Wineland and others)", year: "2007", venue: "Physical Review A 77, 012307; arXiv 0707.0963", url: "https://arxiv.org/abs/0707.0963" },
    { title: "A strong loophole-free test of local realism (L. K. Shalm et al.)", year: "2015", venue: "Physical Review Letters 115, 250402; arXiv 1511.03189", url: "https://arxiv.org/abs/1511.03189" },
    { title: "Experimentally Generated Randomness Certified by the Impossibility of Superluminal Signals (P. Bierhorst et al.)", year: "2018", venue: "Nature (DOI 10.1038/s41586-018-0019-0); arXiv 1803.06219", url: "https://arxiv.org/abs/1803.06219" },
  ],
  legacy: [
    "The Knill–Laflamme conditions turned quantum error correction from a collection of clever examples into a theory. Anyone proposing a new code can test it against one line of algebra, and the conditions also explain why correcting a finite set of Pauli errors is enough to correct continuous errors.",
    "The threshold paper with Laflamme and Zurek is one of the results that turned fault-tolerant quantum computing into a concrete engineering goal. Its claim that accurate computation of any length is possible below a fixed error rate is the premise behind every error-corrected hardware roadmap.",
    "The KLM paper made linear optical quantum computing a serious hardware option. It showed that measurement and feed-forward can replace the photon–photon interaction that optics lacks, and later cluster-state and fusion-based designs keep that core idea while cutting its costs.",
    "His 2005 architecture showed that tolerable error rates depend on design and can be far higher than once assumed, while being candid about overhead. Randomized benchmarking, developed with NIST’s ion-trap group, gave experimenters a common, assumption-light way to report gate errors, which is how most of the field now states progress.",
  ],
  misconceptions: [
    {
      myth: "Knill’s 2005 paper proved that quantum computers work with 3 percent gate errors.",
      fact: "It gave evidence from analysis and simulation, under independent depolarizing noise, that post-selected computing works above 3 percent error per gate, with a threshold above 1 percent for the error-correcting version. NIST’s highlight says it had not been validated by proof or experiment, and the paper calls the resources needed near that error rate excessive.",
    },
    {
      myth: "The Knill–Laflamme conditions only cover the listed errors, so small over-rotations need separate codes.",
      fact: "A code that corrects every error in a set also corrects every linear combination of them. A small rotation is a combination of Pauli operators, so a code satisfying the conditions for single-qubit Paulis corrects any single-qubit error; syndrome measurement projects the rotation onto one Pauli term.",
    },
    {
      myth: "Randomized benchmarking measures the fidelity of one particular gate.",
      fact: "The 2007 method measures an average error over randomly chosen gates combined with Pauli randomization. Its value is insensitivity to preparation and measurement errors and the test of long sequences; singling out one gate needs later variants such as interleaved benchmarking.",
    },
    {
      myth: "The KLM scheme makes optical quantum computing easy because it needs only beam splitters.",
      fact: "Besides linear optics it needs on-demand single photons, efficient photon-counting detectors, delays and fast feed-forward switching. Its basic controlled sign succeeds one time in sixteen, and boosting it requires large entangled resource states and error-correcting codes.",
    },
  ],
  faq: [
    {
      q: "What are the Knill–Laflamme conditions in plain words?",
      a: "They are a test a code must pass to fix a given list of errors. After any two errors from the list, different codewords must stay perfectly distinguishable, and the errors must affect every codeword in the same way, so that learning which error happened reveals nothing about the data. In symbols, ⟨i|E_a†E_b|j⟩ = c_ab δ_ij. If the test passes a recovery exists; if it fails, none does.",
    },
    {
      q: "Did Knill invent the threshold theorem?",
      a: "He was one of several people who proved threshold results in 1996–1997. His version, with Raymond Laflamme and Wojciech Zurek, was posted in February 1997 and published by the Royal Society. It combines error correction, fault-tolerant recovery, fault-tolerant encoded operations and concatenation. Other groups reached threshold theorems by different routes at about the same time, so no single paper owns the result.",
    },
    {
      q: "What does KLM stand for?",
      a: "KLM is the initials of Emanuel Knill, Raymond Laflamme and Gerard Milburn, authors of the 2001 Nature paper “A scheme for efficient quantum computation with linear optics”. Knill and Laflamme were at Los Alamos, Milburn at the University of Queensland. The scheme performs quantum logic with single photons, beam splitters, phase shifters, photodetectors and feed-forward of detector results.",
    },
    {
      q: "Why does a KLM gate succeed only one time in sixteen, and why is that acceptable?",
      a: "The basic sign-flip gate, NS₁, works with probability 1/4, as announced by the detectors. A controlled sign uses two of them, so it succeeds with probability 1/16. KLM therefore apply gates offline to entangled resource states and teleport the data through them. Teleportation through a resource of size n fails with probability 1/(n+1), and the heralded failures are handled by erasure codes.",
    },
    {
      q: "What is DQC1 and why does it matter?",
      a: "DQC1, defined by Knill and Laflamme in 1998, is a model in which one qubit starts pure, all others are completely random, and the only output is the average of that qubit’s σz measurement. Inspired by room-temperature NMR, it can still estimate the normalised trace of large unitary circuits, a task with no known efficient classical algorithm, which makes it a test case for what produces quantum speed-ups.",
    },
    {
      q: "What did the 3 percent threshold claim actually rely on?",
      a: "It relied on independent depolarizing noise: each CNOT fails with probability γ through a random Pauli error, with fixed fractions of γ for preparation, measurement and Hadamard gates. It used concatenated C4 and C6 error-detecting codes, teleportation-based correction and Pauli frames, supported by analysis and simulation rather than proof. Post-selected computing had a threshold above 0.03; the error-correcting version above 0.01.",
    },
    {
      q: "Was Knill involved in the NIST loophole-free Bell test?",
      a: "Yes. He is one of the 34 authors of “A strong loophole-free test of local realism”, posted in November 2015 and published in Physical Review Letters 115, 250402, which reported p-values as small as 5.9 × 10⁻⁹ against local realism. The paper does not assign individual roles. He was also second author of the 2018 Nature paper that used such an experiment to certify 1024 random bits.",
    },
    {
      q: "What is he working on recently?",
      a: "His NIST staff page lists three recent papers on measuring light in the continuous-variable regime: Gaussian state analysis with one bounded photon counter (2025), broadband pulsed quadrature measurements with calorimeters (December 2025), and the convergence of general homodyne measurements, with applications to continuous-variable quantum computing (September 2026). The thread linking them to his earlier work is what a measurement can reliably establish.",
    },
  ],
  related: [
    { label: "Knill–Laflamme conditions", href: "/dictionary/knill-laflamme-conditions" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Concatenated code", href: "/dictionary/concatenated-code" },
    { label: "Bit-flip code", href: "/dictionary/bit-flip-code" },
    { label: "Linear optical quantum computing", href: "/dictionary/linear-optical-quantum-computing" },
    { label: "Randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
    { label: "Randomized benchmarking lab", href: "/randomized-benchmarking-lab" },
    { label: "Pauli frame", href: "/dictionary/pauli-frame" },
    { label: "NMR quantum computing", href: "/dictionary/nmr-quantum-computing" },
    { label: "Quantum error correction lesson", href: "/learn/quantum-error-correction" },
  ],
  relatedPeople: ["raymond-laflamme", "david-wineland", "michael-nielsen", "john-preskill", "andrew-steane", "peter-shor"],
  reviewed: "December 2026",
  sources: [
    { title: "NIST staff page: Emanuel Knill", url: "https://www.nist.gov/node/1160791", note: "Membership of the Quantum Information Group, profile update date of 8 December 2022, and the three recent publications on homodyne convergence (23 September 2026), calorimeter quadrature measurements (December 2025) and Gaussian state analysis (March 2025)." },
    { title: "Mathematics Genealogy Project: Emmanuel Knill", url: "https://www.mathgenealogy.org/id.php?id=85017", note: "PhD from the University of Colorado at Boulder in 1991, dissertation title “Topics in Combinatorics”, adviser Richard Joseph Laver, and the spelling of the first name on the record." },
    { title: "arXiv: Knill and Laflamme, A Theory of Quantum Error-Correcting Codes", url: "https://arxiv.org/abs/quant-ph/9604034", note: "Authors, 26 April 1996 submission, and the abstract: necessary and sufficient conditions for recovery, recovery-independent definition, four equivalent formulations, two fidelity measures and the linear bound, and qubit lower bounds. The DOI shown on the page did not match the 1997 journal version, so we did not use it." },
    { title: "OSTI record: Theory of quantum error-correcting codes", url: "https://www.osti.gov/biblio/450305", note: "Journal version in Physical Review A, volume 55, issue 2, February 1997, and the Los Alamos address (CIC-3, Mail Stop B265)." },
    { title: "arXiv: Knill, Laflamme and Zurek, Resilient Quantum Computation: Error Models and Thresholds", url: "https://arxiv.org/abs/quant-ph/9702058", note: "Authors, 26 February 1997 submission, Royal Society DOI 10.1098/rspa.1998.0166, and the abstract’s statement of the threshold result, its four ingredients and the realistic-error assumption; no numerical threshold is given there." },
    { title: "arXiv: Knill and Laflamme, On the Power of One Bit of Quantum Information", url: "https://arxiv.org/abs/quant-ph/9802037", note: "Submission on 12 February 1998, DOI for Physical Review Letters 81, 5672, and the abstract defining the highly mixed input and σz readout, the link to high-temperature ensemble computing and the claims about simulations and oracles." },
    { title: "arXiv: Knill, Laflamme and Milburn, Efficient Linear Optics Quantum Computation (abstract and full text)", url: "https://arxiv.org/abs/quant-ph/0006088", note: "Submission on 20 June 2000 and abstract (feedback requirement, non-deterministic computation without it, squeezer-based photon source); in the full text, NS₁ success 1/4, controlled sign 1/16, teleportation failure probability 1/(n+1), erasure-code discussion and author affiliations." },
    { title: "Nature: A scheme for efficient quantum computation with linear optics", url: "https://www.nature.com/articles/35051009", note: "Volume 409, issue 6816, pages 46–52; received 24 July 2000, accepted 13 November 2000, published 4 January 2001; affiliations at Los Alamos and the University of Queensland; tolerance of photon loss and detector inefficiency." },
    { title: "arXiv: Knill, Quantum Computing with Very Noisy Devices (abstract and full text)", url: "https://arxiv.org/abs/quant-ph/0410199", note: "Submission dates 25 October and 2 November 2004, Nature DOI, the 3 percent and 1 percent claims; in the full text, NIST Boulder affiliation, C4 and C6 check operators, block sizes 4 × 3^(l−1), error model fractions, thresholds, resource example and level-3 and level-4 figures." },
    { title: "NIST Applied and Computational Mathematics highlight: quantum computing with noisy devices (March 2005)", url: "https://math.nist.gov/mcsd/highlights/knill-qc-noisydevices.html", note: "Publication in the 3 March 2005 Nature issue, about 3 percent tolerance, several hundred times more error than thought acceptable, 36 qubits through three levels, no proof or lab test yet, DARPA part-funding, and his description as a mathematician." },
    { title: "arXiv: Knill et al., Randomized Benchmarking of Quantum Gates (abstract and full text)", url: "https://arxiv.org/abs/0707.0963", note: "Ten authors, 6 July 2007 submission, DOI for Physical Review A 77, 012307, abstract’s critique of process tomography and the 0.00482(17) result; in the full text, ⁹Be⁺ qubit, π/2 gates, Pauli randomization, 4 × 17 × 8 sequences of length 2 to 96, 8,160 repetitions and the fit formula." },
    { title: "NIST Mathematical and Computational Sciences Division highlight: Knill named APS Fellow", url: "https://math.nist.gov/mcsd/highlights/knill-aps.html", note: "Fellowship conferred at the March 2006 APS meeting, nomination by the Division of Atomic, Molecular and Optical Physics, and the topics named in the citation." },
    { title: "NIST news: Two NIST researchers honored with Flemming Awards (June 2014)", url: "https://www.nist.gov/news-events/news/2014/06/two-nist-researchers-honored-flemming-awards", note: "2013 Arthur S. Flemming Award announced 9 June 2014, his title as NIST Fellow in the Applied and Computational Mathematics Division, and the research areas listed in the citation." },
    { title: "arXiv: Shalm et al., A strong loophole-free test of local realism", url: "https://arxiv.org/abs/1511.03189", note: "Author list including Emanuel Knill (34 names), 10 November 2015 submission, Physical Review Letters DOI, spacelike separation and fast random settings, p-values 5.9 × 10⁻⁹ and adjusted 2.3 × 10⁻⁷." },
    { title: "arXiv: Bierhorst et al., Experimentally Generated Randomness Certified by the Impossibility of Superluminal Signals", url: "https://arxiv.org/abs/1803.06219", note: "Twelve authors with Knill second, Nature DOI, 1024 random bits uniform to within 10⁻¹², assumptions of no superluminal signalling and independent settings, and the new protocol for low per-trial violation." },
  ],
};
