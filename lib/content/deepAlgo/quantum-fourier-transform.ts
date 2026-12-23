import type { DeepProfile } from "../deepTypes";

export const quantumFourierTransform: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "Coppersmith’s 1994 construction: one-bit and two-bit operations on a power-of-two register",
      body: [
        "Coppersmith’s report writes the transform for a register of L bits as Y_c = (1/√(2^L)) Σₐ Xₐ exp(2πi·ac/2^L), which is the definition used on this site with N = 2^L. He builds it from two kinds of operation. P_J is a one-bit operation with matrix (1/√2)[[1, 1], [1, −1]], the gate now called the Hadamard. Q_JK is a two-bit operation that is diagonal in the computational basis: it multiplies by a phase only those basis states that have a 1 in both positions J and K, which is the gate now called a controlled phase. For four bits the report writes the whole transform as the product P₀ Q₀₁ Q₀₂ Q₀₃ P₁ Q₁₂ Q₁₃ P₂ Q₂₃ P₃, followed by reading the output bits in reverse order.",
        "The reason this works is the product formula. Write the output index in binary, y = Σₗ yₗ2ˡ. Then e^(2πijy/N) splits into one factor per output bit, and the factor for yₗ is e^(2πi·j·2ˡ/N). Only the fractional part of j·2ˡ/N matters, and that fractional part uses only the lowest n − l bits of j. So the QFT of a basis state is a product of single-qubit states, and the qubit of weight 2ˡ needs information from n − l input bits: a Hadamard for the first of them and one controlled phase for each of the others. Counting them gives n Hadamards and n(n − 1)/2 controlled phases.",
        "Why a power of two? Coppersmith explains that Shor’s 1994 manuscript chose a register size q that was a product of small prime powers so that a mixed-radix fast Fourier transform could be used, and that taking q = 2^L instead gives a radix-2 transform that serves factoring equally well. His cost comparison, in operations as a function of the number n being factored, is about (log n)³ for the mixed-radix approach, about (log n)² for the radix-2 transform, and about (log n)(log log n + log 1/ε) for the approximate transform at accuracy ε.",
        "The circuit is, in structure, the classical radix-2 fast Fourier transform: the same butterfly recursion that lets an FFT reuse partial sums lets the quantum circuit reuse qubits that already hold part of a binary fraction. The difference is where the work goes. The FFT touches each of N stored numbers about log₂ N times; the quantum circuit touches each of n qubits about n times and never stores the N numbers anywhere you can read them.",
      ],
    },
    {
      heading: "Tracing (|3⟩ + |7⟩)/√2 through a five-qubit QFT, amplitude by amplitude",
      body: [
        "The lesson The Quantum Fourier Transform works single basis states (|5⟩ on three qubits, |11⟩ on four) and periodic trains on four qubits; the Qiskit lesson uses the values 1, 3, 5, 7 on three qubits. This page uses five qubits and a two-term input, (|3⟩ + |7⟩)/√2, because it shows interference between exactly two components, the simplest case in which the output probabilities are not flat.",
        "Each input contributes a winding phase: |3⟩ gives ω^(3y)/√32 and |7⟩ gives ω^(7y)/√32, with ω = e^(2πi/32). Factor out the midpoint: ω^(3y) + ω^(7y) = ω^(5y)(ω^(−2y) + ω^(2y)) = 2ω^(5y)cos(2π·2y/32). Dividing by √2·√32 = 8 gives bᵧ = ω^(5y)·cos(πy/8)/4. The table lists the first nine outputs; the magnitudes then repeat with period 8, and the phase keeps advancing by 5/32 of a turn per step, with an extra half turn wherever the cosine is negative.",
      ],
      table: {
        caption: "QFT of (|3⟩ + |7⟩)/√2 on five qubits, outputs y = 0 to 8. QuantumAtlas calculation in NumPy 2.5.3, matched to Qiskit 2.6.3’s QFTGate and to numpy.fft.ifft with norm=\"ortho\"; 23 December 2026.",
        headers: ["y", "Amplitude bᵧ", "|bᵧ| exact", "|bᵧ|", "P(y)", "Phase (turns)"],
        rows: [
          ["0", "0.2500", "1/4", "0.2500", "0.06250", "0"],
          ["1", "0.1283 + 0.1920i", "cos(π/8)/4", "0.2310", "0.05335", "0.1562"],
          ["2", "−0.0676 + 0.1633i", "√2/8", "0.1768", "0.03125", "0.3125"],
          ["3", "−0.0938 + 0.0187i", "sin(π/8)/4", "0.0957", "0.00915", "0.4687"],
          ["4", "0", "0", "0", "0", "undefined"],
          ["5", "−0.0187 + 0.0938i", "sin(π/8)/4", "0.0957", "0.00915", "0.2813"],
          ["6", "−0.1633 + 0.0676i", "√2/8", "0.1768", "0.03125", "0.4375"],
          ["7", "−0.1920 − 0.1283i", "cos(π/8)/4", "0.2310", "0.05335", "0.5938"],
          ["8", "−0.2500i", "1/4", "0.2500", "0.06250", "0.7500"],
        ],
      },
      after: [
        "Exact probabilities: P = 1/16 at y ≡ 0 mod 8, (2 + √2)/64 at y ≡ ±1, 1/32 at y ≡ ±2, (2 − √2)/64 at y ≡ ±3, and 0 at y ≡ 4. Over all 32 outputs they sum to 1. The four peaks y = 0, 8, 16 and 24 share the same probability but carry phases of 0, 0.75, 0.5 and 0.25 of a turn: the midpoint 5 is recorded only in phases.",
        "The qubit picture explains the pattern. 3 = 00011 and 7 = 00111 differ only in bit 2, so the input is the product |0⟩₄|0⟩₃|+⟩₂|1⟩₁|1⟩₀. In the output, q₄ depends only on input bit 0 and q₃ on bits 0 and 1, which are the same in both components, so q₄ ends in (|0⟩ − |1⟩)/√2 (phase 0.5 turn) and q₃ in (|0⟩ − i|1⟩)/√2 (phase 0.75 turn), unentangled from the rest; the reduced purities are exactly 1. Qubits q₂, q₁ and q₀ depend on bit 2, which is in superposition, so they end up entangled with each other: their single-qubit purities are 0.713, 0.750 and 0.927. Those three low qubits carry the whole fringe pattern, P(y mod 8 = r) = cos²(πr/8)/4, that is 0.25, 0.2134, 0.125, 0.0366, 0, 0.0366, 0.125, 0.2134 for r = 0 to 7.",
      ],
      code: {
        caption: "Run on 23 December 2026 with Python 3.13, NumPy 2.5.3. It printed: matches closed form: True; same as numpy ifft(ortho): True; the nine rows of the table above (row 4 printed as −0.0000+0.0000i, P = 0.00000); zero outcomes: [4, 12, 20, 28]; total probability: 1.0.",
        lines: [
          "import numpy as np",
          "n = 5",
          "N = 2 ** n",
          "w = np.exp(2j * np.pi / N)",
          "F = np.array([[w ** (j * k) for j in range(N)] for k in range(N)]) / np.sqrt(N)",
          "psi = np.zeros(N, dtype=complex)",
          "psi[3] = psi[7] = 1 / np.sqrt(2)          # (|3> + |7>)/sqrt(2)",
          "out = F @ psi",
          "closed = np.array([w ** (5 * y) * np.cos(np.pi * y / 8) / 4 for y in range(N)])",
          "print(\"matches closed form:\", np.allclose(out, closed))",
          "print(\"same as numpy ifft(ortho):\", np.allclose(out, np.fft.ifft(psi, norm=\"ortho\")))",
          "P = np.abs(out) ** 2",
          "for y in range(9):",
          "    print(y, f\"{out[y].real:+.4f}{out[y].imag:+.4f}i\", f\"P = {P[y]:.5f}\")",
          "print(\"zero outcomes:\", [y for y in range(N) if P[y] < 1e-12])",
          "print(\"total probability:\", round(P.sum(), 12))",
        ],
      },
    },
    {
      heading: "How much accuracy the approximate QFT gives up on five qubits",
      body: [
        "Coppersmith’s approximate transform deletes every two-bit operation between bits m or more places apart. With m = 1 only Hadamards remain, which the report notes is the Hadamard transform suitably indexed; with m = L the full transform returns. The number of controlled phases kept is (2n − m)(m − 1)/2 for m ≤ n, a count checked here against generated circuits for every n ≤ 10 and every m ≤ n.",
        "Five qubits are small enough to compute everything exactly. The table applies each cutoff to the worked example and to all 32 basis states, and also gives the operator-norm distance ‖U − V‖ between the exact circuit U and the approximate one V (0 means identical, 2 is the largest possible).",
      ],
      table: {
        caption: "Approximate QFT on five qubits. Fidelity is |⟨Uψ|Vψ⟩|². Coppersmith’s bound 2πn/2^m bounds the phase error of each matrix entry, not the operator norm, so it can exceed 2. QuantumAtlas calculation in NumPy 2.5.3, 23 December 2026.",
        headers: ["Cutoff m", "Controlled phases kept", "Fidelity on (|3⟩ + |7⟩)/√2", "Mean fidelity over 32 basis inputs", "‖U − V‖", "Bound 2πn/2^m (rad)"],
        rows: [
          ["1", "0 of 10", "0.0935", "0.2088", "1.998", "15.71"],
          ["2", "4 of 10", "0.2938", "0.7012", "2.000", "7.85"],
          ["3", "7 of 10", "0.8809", "0.9489", "0.943", "3.93"],
          ["4", "9 of 10", "0.9904", "0.9952", "0.196", "1.96"],
          ["5", "10 of 10", "1.0000", "1.0000", "0", "0.98"],
        ],
      },
      after: [
        "Two points stand out. First, at five qubits the phase bound is too loose to be useful: it only drops below one radian at the full transform. Coppersmith’s argument is about large registers, where 2^m can be made much larger than n while m stays small; his own example is n = 500 and m = 20, giving 0.0030 rad. Second, the worked example suffers more than an average basis state at m = 2 and 3, because its information sits in the three low qubits, which is exactly where the long-range rotations act. Accuracy of an approximate QFT is input-dependent, so a single benchmark state can flatter or punish it.",
      ],
    },
    {
      heading: "Gate budgets from 16 to 4,096 qubits, exact against approximate",
      body: [
        "For large n the saving is large. The table fixes a target, Coppersmith’s phase bound at or below 0.01 rad, and picks the smallest cutoff that meets it, m = ⌈log₂(2πn/0.01)⌉ = ⌈log₂ n + 9.3⌉. CNOT figures assume 2 CNOTs per controlled phase and 3 per swap, before any routing on a chip; swaps are kept in both columns. Register sizes of 2,048 and 4,096 are shown as illustrations of the sizes discussed for factoring, not as a resource estimate for any specific attack.",
      ],
      table: {
        caption: "Exact and approximate QFT gate counts. QuantumAtlas calculation (Python 3.13), 23 December 2026; the kept-gate formula was cross-checked against generated circuits for n ≤ 10.",
        headers: ["n", "Exact controlled phases", "Exact CNOTs", "Cutoff m", "Phases kept", "Share kept", "Approximate CNOTs"],
        rows: [
          ["16", "120", "264", "14", "117", "97.5%", "258"],
          ["32", "496", "1,040", "15", "343", "69.2%", "734"],
          ["64", "2,016", "4,128", "16", "840", "41.7%", "1,776"],
          ["256", "32,640", "65,664", "18", "4,199", "12.9%", "8,782"],
          ["1,024", "523,776", "1,049,088", "20", "19,266", "3.7%", "40,068"],
          ["2,048", "2,096,128", "4,195,328", "21", "40,750", "1.9%", "84,572"],
          ["4,096", "8,386,560", "16,779,264", "22", "85,785", "1.0%", "177,714"],
        ],
      },
      after: [
        "The kept count grows like n·m, as Coppersmith’s “about Lm two-bit operations” says, while the exact count grows like n²/2. At 4,096 qubits the smallest rotation kept is π/2²¹ ≈ 1.5 × 10⁻⁶ rad, against π/2⁴⁰⁹⁵ in the exact circuit, a number with no physical meaning. Draper, citing Barenco and co-workers, puts the useful cutoff under decoherence near log₂ n, a much smaller m than the 0.01 rad target used here, so this table is on the cautious side.",
      ],
    },
    {
      heading: "Measuring as you go: the semiclassical QFT and its five-qubit decoding of 19/32",
      body: [
        "Griffiths and Niu observed that in Shor’s algorithms the Fourier transform comes right before the final measurement. A controlled phase is symmetric between its two qubits, so a qubit that has received its last Hadamard can act as the control for all of its remaining gates, and a measured control can be replaced by a classical bit. Their paper says the two-bit gates can all be replaced by a smaller number of one-bit gates controlled by classical signals. Coppersmith’s report had already noted that each output bit can be measured as soon as no later operation needs it.",
        "The cost of this is time order: a qubit cannot be measured until the previous result has arrived. Griffiths and Niu point out that if qubits decohere quickly this waiting could hurt, and suggest producing the more significant bits earlier in the computation. In return the transform needs no two-qubit gates, and a simulation done for this page confirms that the measurement statistics are unchanged: running the dynamic version on the worked example gives exactly the 32 probabilities in the table above.",
        "The inverse transform is where this matters most, because phase estimation ends with it. Take five counting qubits holding the phase θ = 19/32 = 0.10011 in binary; the qubit of weight 2ᵏ holds a relative phase of 2ᵏθ turns. Start with the qubit that holds only the last binary digit, then correct each later qubit by the digits already measured.",
      ],
      table: {
        caption: "Semiclassical inverse QFT decoding j = 19 on five qubits. Turns are fractions of a full phase rotation. Exact rational arithmetic in Python 3.13, 23 December 2026.",
        headers: ["Step", "Qubit holds (turns)", "Correction from earlier bits", "After correction", "Hadamard then measure", "Bit found"],
        rows: [
          ["1", "1/2 = 0.1₂", "none", "1/2", "1", "j₀ = 1"],
          ["2", "3/4 = 0.11₂", "−1/4", "1/2", "1", "j₁ = 1"],
          ["3", "3/8 = 0.011₂", "−3/8", "0", "0", "j₂ = 0"],
          ["4", "3/16 = 0.0011₂", "−3/16", "0", "0", "j₃ = 0"],
          ["5", "19/32 = 0.10011₂", "−3/32", "1/2", "1", "j₄ = 1"],
        ],
      },
      after: [
        "Reading the bits j₄j₃j₂j₁j₀ = 10011 gives 19 with certainty. Each correction is a single-qubit phase whose angle is known only after the earlier measurements, which is why the hardware needs feed-forward. When θ is not a multiple of 1/32 the corrections no longer land exactly on 0 or ½, and the outcome becomes random; for θ = 0.6 an exact branch-by-branch calculation of the semiclassical procedure gives 19 with probability 0.8753, 20 with 0.0548 and 18 with 0.0244, identical to the full inverse QFT followed by measurement. The worst case for the best estimate is the 4/π² ≈ 0.405 bound covered in the Quantum Phase Estimation lesson.",
        "The same idea, with one physical qubit reused for every counting bit, is the basis of iterative phase estimation, which has its own algorithm page on this site.",
      ],
    },
    {
      heading: "Adding without carries: Draper’s Fourier-basis adder, traced for 13 + 22 mod 32",
      body: [
        "Draper’s paper, written in 1998 and revised in 2000, starts from the observation that after a QFT the number a is stored entirely in phases: the qubit of weight 2ˡ holds a·2ˡ/N turns. Adding b then means turning each qubit by a further b·2ˡ/N turns, after which an inverse QFT returns |a + b mod N⟩. The rotations commute with each other, and if b is classical they need no second register at all. Draper notes that earlier adders used at least 3n qubits to add two n-bit numbers because of temporary carry bits, while his needs only the 2n qubits of the inputs, and that replacing the adder in Shor’s algorithm cuts the qubit count from 3n to 2n while the run time stays of order n³.",
        "Five qubits, a = 13, b = 22. The sum 35 overflows and should give 3.",
      ],
      table: {
        caption: "Phases on each qubit of QFT|13⟩ before and after adding 22, in turns. Exact rational arithmetic, and a full 32 × 32 matrix check that the inverse QFT then returns |3⟩ with probability 1; Python 3.13, NumPy 2.5.3, 23 December 2026.",
        headers: ["Qubit (weight)", "From a = 13", "Added by b = 22", "Sum mod 1", "Equals 3·2ˡ/32 mod 1"],
        rows: [
          ["q₀ (1)", "13/32", "11/16", "3/32", "3/32"],
          ["q₁ (2)", "13/16", "3/8", "3/16", "3/16"],
          ["q₂ (4)", "5/8", "3/4", "3/8", "3/8"],
          ["q₃ (8)", "1/4", "1/2", "3/4", "3/4"],
          ["q₄ (16)", "1/2", "0", "1/2", "1/2"],
        ],
      },
      after: [
        "The overflow is handled for free: whole turns vanish, so arithmetic is automatically modulo 32. With b held in a second quantum register, qubit l of the transformed a needs one controlled rotation from each bit k of b with k + l ≤ 4, because larger k add whole turns; that is 5 + 4 + 3 + 2 + 1 = 15 controlled rotations for n = 5, n(n + 1)/2 in general. Draper puts a full QFT at about ½n(n + 1) operations, an approximate one at about n log₂ n, and estimates that with the commuting gates run in parallel the addition takes about n + 1 time slices, or about log₂ n with the approximate method.",
      ],
    },
    {
      heading: "Layouts for limited connectivity: linear depth on a line and parity-based routing",
      body: [
        "Every qubit of the textbook circuit interacts with every other qubit, but real chips connect each qubit to only a few neighbours. Maslov’s 2007 paper (Physical Review A 76, 052310) shows that the QFT still runs in depth linear in n on a line, a 2D lattice or any bounded-degree graph, with no auxiliary qubits. On a line his circuit, which he notes is equivalent to one given earlier by Fowler, Devitt and Hollenberg, has depth 4n + O(1) built from swaps and controlled phases, and he proves lower bounds of 10n/3 + O(1) and 3n/2 + O(1) in two gate models, so the construction is within a factor 6/5 of optimal in the first. For n = 32 the leading term is 128 layers, against 496 controlled phases in the circuit; the parallelism is what keeps the depth down.",
        "Aumann and co-authors (ParityQC, arXiv April 2026) take a different route, Parity Twine, in which CNOT sequences move parity information between qubits instead of swapping qubit states. They report, as their own analysis, a two-qubit gate count lower by two thirds than the best prior swap-network methods on a line, and on IBM’s heavy-hex lattice a leading gate count reduced from n² to 5n²/6 at the price of depth growing from 4n to 5n. These are the authors’ claims, not independent measurements, and the paper gives no gate counts for individual sizes in its text.",
      ],
      bullets: [
        "Exact unitary QFT on all-to-all hardware: n(n − 1)/2 controlled phases plus ⌊n/2⌋ swaps or a relabelling.",
        "Exact unitary QFT on a line: depth 4n + O(1) (Maslov, 2007); the gates per layer rise to fill the depth.",
        "Approximate QFT: drop rotations below the cutoff; on a line this shortens the circuit, since distant pairs need the most routing.",
        "Semiclassical QFT: no two-qubit gates, so connectivity stops mattering, at the price of n sequential measurements with feed-forward.",
      ],
    },
    {
      heading: "Runs on real devices, 1999 to 2026, and what each one measured",
      body: [
        "A QFT on hardware is a benchmark, not a computation anyone needs: for small n the output is known in advance. The useful question is which metric each group reported, because the numbers below are not comparable with one another. All values are the authors’ reported figures.",
      ],
      table: {
        caption: "Selected QFT experiments with the metric each paper reports. Entries compiled from the papers listed in the references, opened 23 December 2026.",
        headers: ["Year", "Authors", "Platform", "Size and form", "Reported result"],
        rows: [
          ["1999 (arXiv), 2001 (PRL)", "Weinstein, Lloyd, Cory", "NMR, three ¹³C spins of alanine", "3 qubits, unitary", "Fidelity 87%; above 98% for the six gate operations after renormalising uniform decoherence"],
          ["2005", "Chiaverini et al. (NIST)", "Three ⁹Be⁺ ions in a segmented trap", "3 qubits, semiclassical with measurement-conditioned gates", "Several input periodicities tested; no fidelity in the abstract"],
          ["2017 (arXiv)", "Fu et al.", "IBM 5-qubit cloud device", "2-qubit semiclassical QFT over Z₈ vs 3-qubit standard QFT", "Squared statistical overlap 0.9952 vs 0.9355, input |000⟩"],
          ["2024", "Bäumer et al.", "IBM ibm_kyiv (127 qubits)", "Up to 37 qubits, dynamic circuits", "Process fidelity above 50% up to 16 qubits, above 1% up to 37; at 10 qubits 88% dynamic vs 6% unitary"],
          ["2024", "Mayer et al. (Quantinuum)", "H2-1 trapped ions, 28 physical qubits", "3 logical qubits in the [[7,1,3]] Steane code", "Average-fidelity lower bound 0.50(1), 0.69(2) with post-selection (ancilla-assisted method)"],
          ["2026 (arXiv)", "Aumann et al. (ParityQC)", "IBM ibm_boston, Heron r3", "Up to 50 qubits, unitary (Parity Twine)", "Process fidelity about 10⁻² at 50 qubits; best alternative stays above 10⁻² only to about 36"],
        ],
      },
      after: [
        "What these runs show: two-qubit gate errors and routing dominate the unitary QFT, so methods that remove two-qubit gates (semiclassical feed-forward) or reduce them (parity routing) score much higher at the same size. Bäumer and co-workers’ 10-qubit comparison, 88% against 6%, is the clearest single number. Mayer and co-workers run a three-qubit QFT entirely on logical qubits of an error-correcting code, where the controlled-T needed by the three-qubit QFT (its π/4 controlled phase) is the hard, non-Clifford gate; they state that their logical results are lower than an unencoded circuit would give.",
        "What they do not show: none of these runs computes anything unknown, none is fault tolerant at scale, and a process fidelity near 1% means the device output is mostly wrong for a typical input. Both IBM-based papers also report plurality-vote success rates near 100% at 38 to 52 qubits; Bäumer and co-workers state that this is not a valid fidelity measure, since it can look good even when the transform is poor. The 2024 and 2026 fidelity estimates use the same protocol, 20 random target bit strings with 2,000 shots each, which makes them closer to comparable than the older entries.",
      ],
    },
    {
      heading: "Why a short circuit does not mean faster Fourier analysis of data",
      body: [
        "The gate count invites a comparison with the FFT: for n = 20, an FFT on 2²⁰ stored numbers is on the order of 20 × 2²⁰ ≈ 2.1 × 10⁷ operations, while the exact QFT circuit has 220 gates. The comparison fails at both ends of the circuit.",
      ],
      bullets: [
        "Input. The 2²⁰ numbers have to become amplitudes first. A general state of that size needs a preparation circuit whose size grows with N, which already costs more than the FFT. The QFT pays off only when the input is made by another quantum step, such as modular exponentiation in Shor’s algorithm or controlled powers of U in phase estimation.",
        "Output. A run gives one 20-bit outcome. Estimating even one output probability of 1/32 to within ±0.005 at one standard deviation takes p(1 − p)/0.005² ≈ 1,211 runs, and the phases of the amplitudes, half of the Fourier data, do not appear in measurement counts at all.",
        "What is left. The QFT is valuable when the question has a short answer hidden in a structured state: a period, an eigenphase, or the sum in Draper’s adder. In each case a handful of samples, or one deterministic outcome, carries the whole answer.",
      ],
    },
    {
      heading: "How to read a QFT result in a paper or a press release",
      body: [
        "Most claims about the QFT fall into a few patterns, and each has a question that sorts it out.",
      ],
      bullets: [
        "Which QFT? Exact unitary, approximate (with what cutoff), or semiclassical with mid-circuit measurement. The last needs no two-qubit gates and is valid only when a measurement follows.",
        "Which metric? Process fidelity estimated over many inputs, a single-input overlap, or a plurality vote. The 2024 and 2026 IBM-based papers lead with process fidelity, and Bäumer and co-workers state that plurality voting is not a valid fidelity measure.",
        "Which inputs? A basis state input gives a flat output that hides phase errors in counts; in this page’s approximate-QFT table, cutoff 2 leaves the worked example at fidelity 0.2938 while the average basis input keeps 0.7012.",
        "Who says so? Results announced by the company that built the method or the chip are the maker’s claims until reproduced; this page labels them that way.",
        "What does it imply for factoring? Very little on its own. The QFT is the cheap end of Shor’s algorithm; the controlled arithmetic, run under error correction, sets the cost.",
      ],
    },
  ],
  refs: [
    { title: "An approximate Fourier transform useful in quantum factoring", url: "https://arxiv.org/pdf/quant-ph/0201067", publisher: "D. Coppersmith, IBM Research Report RC 19642 (June 1994), arXiv:quant-ph/0201067", note: "Opened 23 December 2026. Read the full PDF. Checked the definition Y_c = (1/√(2^L)) Σ Xₐ exp(2πi·ac/2^L), the one-bit operation P_J (Hadamard) and two-bit diagonal Q_JK, the four-bit product P₀Q₀₁Q₀₂Q₀₃P₁Q₁₂Q₁₃P₂Q₂₃P₃, the approximate transform with m = 1 giving the Hadamard transform and m = L the full one, the bound 2πL·2^(−m) with L = 500, m = 20 about 3/1000, the count of about Lm two-bit operations against L(L − 1)/2, the remark on Shor’s mixed-radix choice, the cost comparison (log n)³, (log n)² and (log n)(log log n + log 1/ε), and the note that output bits can be measured early." },
    { title: "Semiclassical Fourier Transform for Quantum Computation", url: "https://arxiv.org/pdf/quant-ph/9511007", publisher: "R. B. Griffiths, C.-S. Niu, arXiv:quant-ph/9511007 (submitted 7 November 1995), DOI 10.1103/PhysRevLett.76.3228", note: "Opened 23 December 2026. Read the abstract page and full PDF, version of 3 November 1995. Checked that the Fourier transform in Shor’s algorithms precedes the final measurement, that the two-bit gates can all be replaced by fewer one-bit gates controlled by classical signals, the four-bit illustration, and the caution that sequential measurement could hurt if bits decohere quickly." },
    { title: "Addition on a Quantum Computer", url: "https://arxiv.org/pdf/quant-ph/0008033", publisher: "T. G. Draper, arXiv:quant-ph/0008033 (written 1998, revised 2000)", note: "Opened 23 December 2026. Read the full PDF. Checked the method of evolving F(a) into F(a + b) with commuting conditional rotations, that b may be classical, the comparison of at least 3n qubits for earlier adders with 2n here, the estimates of about ½n(n + 1) operations for the QFT and about n log₂ n approximately, about n + 1 time slices in parallel (log₂ n approximately), the cutoff near log₂ n citing Barenco et al., and the remark that Shor’s run time stays O(n³)." },
    { title: "Linear Depth Stabilizer and Quantum Fourier Transformation Circuits with no Auxiliary Qubits in Finite Neighbor Quantum Architectures", url: "https://www.arxiv.org/abs/quant-ph/0703211", publisher: "D. Maslov, arXiv:quant-ph/0703211 (2007), Physical Review A 76, 052310", note: "Opened 23 December 2026. Read the abstract page, versions of 22 March and 15 November 2007, and the full PDF at arxiv.org/pdf/quant-ph/0703211v1. Checked linear depth on bounded-degree layouts without auxiliary qubits, the QFT depth 4n + O(1) on a nearest-neighbour line from swaps and controlled phases, lower bounds 10n/3 + O(1) and 3n/2 + O(1) in two models, the factor 6/5 from optimal, and the stated equivalence to Fowler, Devitt and Hollenberg’s circuit." },
    { title: "Implementation of the Quantum Fourier Transform", url: "https://arxiv.org/pdf/quant-ph/9906059", publisher: "Y. S. Weinstein, S. Lloyd, D. G. Cory, arXiv:quant-ph/9906059 (submitted 16 June 1999), Physical Review Letters 86, 1889 (2001)", note: "Opened 23 December 2026. Read the full PDF and abstract page. Checked the three-qubit NMR implementation on the three carbon-13 spins of alanine, the fidelity of 87% from reduced density matrices, and the statement that the operations themselves have fidelity above 98% over the six gates after renormalising the uniform decoherence attenuation." },
    { title: "Implementation of the semiclassical quantum Fourier transform in a scalable system", url: "https://www.nist.gov/node/645941", publisher: "J. Chiaverini et al., Science 308, 997–1000 (2005), NIST publication page", note: "Opened 23 December 2026. Checked the author list, the 2005 Science citation, and the abstract: a semiclassical QFT needing only single-qubit operations conditioned on measurement outcomes, implemented on three beryllium ion qubits in a segmented multi-zone trap and tested on inputs with different periodicities. The page gives no fidelity figure." },
    { title: "Realization of t-bit semiclassical quantum Fourier transform on IBM’s quantum cloud computer", url: "https://arxiv.org/pdf/1712.08424", publisher: "X.-Q. Fu, W.-S. Bao, H.-L. Huang et al., arXiv:1712.08424 (2017)", note: "Opened 23 December 2026. Read the full PDF. Checked the 2-bit semiclassical QFT over Z₈ with a recycled two-qubit register on IBM’s 5-qubit cloud device, the squared statistical overlaps 0.9952 for it and 0.9355 for the standard three-qubit QFT on input |000⟩, and 0.956 for a controlled-R₄ gate." },
    { title: "Quantum Fourier Transform using Dynamic Circuits", url: "https://arxiv.org/pdf/2403.09514", publisher: "E. Bäumer, V. Tripathi, A. Seif, D. Lidar, D. S. Wang, arXiv:2403.09514 (2024)", note: "Opened 23 December 2026. Read the abstract page and full PDF. Checked the device ibm_kyiv, the deferred-measurement construction with mid-circuit measurement and feed-forward, the certification with 20 random bit strings and 2,000 shots each, process fidelity above 50% up to 16 qubits and above 1% up to 37 qubits, 88% dynamic against 6% unitary at 10 qubits with dynamical decoupling, and the remark that plurality voting is not a valid fidelity measure." },
    { title: "Benchmarking logical three-qubit quantum Fourier transform encoded in the Steane code on a trapped-ion quantum computer", url: "https://arxiv.org/pdf/2404.08616", publisher: "K. Mayer, C. Ryan-Anderson, N. Brown et al. (Quantinuum), arXiv:2404.08616 (2024)", note: "Opened 23 December 2026. Read the abstract page and full PDF. Checked the H2-1 device, 28 physical qubits in four Steane-code blocks, the two logical control-T methods, the ancilla-assisted results F1 = 0.78(1), F2 = 0.66(1) and average-fidelity lower bound 0.50(1), 0.69(2) with post-selection, and the statement that logical results are lower than an unencoded circuit would give." },
    { title: "Demonstrating Record Fidelity for the Quantum Fourier Transform", url: "https://arxiv.org/pdf/2604.12465", publisher: "P. Aumann, M. Fellner, D. Alber et al. (ParityQC), arXiv:2604.12465 (April 2026)", note: "Opened 23 December 2026. Read the abstract page and full PDF. Checked the IBM Heron r3 device ibm_boston, process fidelity about 10⁻² at 50 qubits, the best alternative staying above 10⁻² only to about 36 qubits, the 20-state, 2,000-shot protocol, the claimed two-thirds gate reduction on a line and 5n²/6 leading count with depth 5n on heavy-hex, and plurality-vote results up to 52 qubits." },
  ],
};
