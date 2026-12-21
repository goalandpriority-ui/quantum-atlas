import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const gateFidelityAndBenchmarkingLesson: Lesson = {
  slug: "gate-fidelity-and-benchmarking",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Gate Fidelity and Benchmarking",
  seoTitle: "Gate Fidelity and Benchmarking: State, Process and Average Gate Fidelity, Randomised Benchmarking Simulated in NumPy, Interleaved RB, XEB, Quantum Volume, Layer Fidelity and EPLG",
  description:
    "What a reported gate fidelity actually measures and how it is obtained: state fidelity, process fidelity and average gate fidelity with the formula F_avg = (d·F_pro + 1)/(d + 1) checked for depolarising, over-rotation and amplitude-damping errors; why 99.9% gates leave only 37% of 1,000-gate circuits error-free; coherent errors that grow quadratically; single-qubit randomised benchmarking simulated in NumPy and fitted; interleaved RB and its error bound; cross-entropy benchmarking with Google’s 2019 error table; quantum volume and heavy outputs; IBM’s layer fidelity and EPLG; gate set tomography; and how to read fidelity claims from different platforms.",
  intro: [
    "Every hardware announcement quotes a gate fidelity: 99.5% for a two-qubit gate here, ‘greater than 99.9%’ there. These numbers decide whether error correction can work and how deep a useful circuit can be, so it matters what they mean. A fidelity is an average over something, measured by some protocol, under some assumptions about the noise. Two numbers that both say 99.9% can describe very different machines.",
    "This lesson builds the definitions from the bottom up. It starts with the fidelity between two states, moves to the fidelity of a whole operation, and proves numerically the relation between process fidelity and average gate fidelity. It then shows how quickly small errors compound over a circuit, and why a coherent error (a slightly wrong rotation angle) is far more dangerous over many gates than a random error of the same size.",
    "The second half covers how fidelities are measured on real devices: randomised benchmarking, simulated here in NumPy and fitted to recover the true error rate; interleaved benchmarking for one specific gate; cross-entropy benchmarking from Google’s 2019 experiment; quantum volume and the newer layer fidelity and EPLG; and gate set tomography. It ends with dated, attributed numbers from several platforms.",
  ],
  youWillLearn: [
    "How state fidelity, process (entanglement) fidelity and average gate fidelity are defined, and how they differ for the same error.",
    "The formula F_avg = (d·F_pro + 1)/(d + 1), and how to check it numerically for depolarising, over-rotation and amplitude-damping errors.",
    "Why a 99.9% gate does not mean one failed circuit in a thousand, and how fidelity compounds as Fⁿ.",
    "Why coherent errors add in amplitude and grow quadratically with circuit depth, while random errors grow linearly.",
    "How randomised benchmarking works, why it is insensitive to preparation and measurement errors, and how to fit F(m) = A·pᵐ + B and turn p into an error per Clifford.",
    "What interleaved benchmarking, cross-entropy benchmarking, quantum volume, layer fidelity and EPLG each measure, with worked numbers from the original papers.",
    "Where gate set tomography fits, and a checklist for reading fidelity claims from any company or lab.",
  ],
  prerequisites: [
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "density-matrices-mixed-states", title: "Density Matrices and Mixed States" },
  ],
  next: [
    { slug: "readout-and-measurement-errors", title: "Readout and Measurement Errors" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "path-to-fault-tolerance", title: "Path to Fault Tolerance" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Fidelities of channels, the compounding tables, the coherent-error comparison, the randomised and interleaved benchmarking runs, the XEB and heavy-output statistics and the EPLG conversions were all computed in NumPy 2.5.3 (QuantumAtlas calculation); noise strengths in those simulations are illustrations chosen for this page. Circuit widgets are QuantumAtlas simulations of ideal, noiseless circuits. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures are the authors’ or companies’ reported values at the date of the source and will change as devices improve.",
  sections: [
    {
      id: "what-fidelity-says",
      heading: "What a fidelity number is trying to say",
      blocks: [
        p("A quantum gate is supposed to apply a specific unitary U. The real hardware applies some physical process E instead: mostly U, plus a little relaxation, a little dephasing, a slightly wrong pulse amplitude, a stray interaction with a neighbouring qubit. A fidelity is a single number between 0 and 1 that summarises how close E is to U. Each kind of fidelity throws away different information."),
        p("Three questions are worth asking about any fidelity figure. First, fidelity of what: a prepared state, a single gate, a layer of gates, a whole circuit? Second, averaged over what: all input states, a particular input, random gate sequences, many qubit pairs? Third, measured how: by reconstructing the process (tomography), by watching a decay over long random sequences (benchmarking), or by comparing outputs with a classical simulation (cross-entropy)?"),
        table(
          ["Quantity", "What it compares", "Typical source of the number"],
          [
            ["State fidelity", "A prepared state with the intended state", "State tomography; a single input"],
            ["Process (entanglement) fidelity F_pro", "A channel with the intended unitary, via a maximally entangled probe", "Process tomography, or converted from RB"],
            ["Average gate fidelity F_avg", "Output with ideal output, averaged over all pure inputs", "Randomised benchmarking"],
            ["Error per Clifford r", "1 − F_avg for an average Clifford gate", "Standard RB decay"],
            ["Interleaved gate error", "1 − F_avg for one named gate, with bounds", "Interleaved RB"],
            ["XEB fidelity", "Sampled bitstrings with ideal output probabilities of a whole circuit", "Random circuits plus classical simulation"],
            ["Quantum volume", "Largest square random circuit that passes a heavy-output test", "Model circuits up to about 50 qubits"],
            ["Layer fidelity and EPLG", "A full layer of two-qubit gates across a chain of N qubits", "Simultaneous direct RB on disjoint layers"],
          ],
          "The fidelity-type numbers met in hardware papers and data sheets, from the smallest object to the largest."
        ),
        callout("Fidelity and error are two sides of one number", "Papers often quote the error or infidelity 1 − F instead of F. A two-qubit fidelity of 99.5% is an error of 0.5% or 5 × 10⁻³. Errors are easier to compare: going from 99% to 99.9% looks like a small step, but it is a tenfold reduction of the error, from 10⁻² to 10⁻³."),
      ],
    },
    {
      id: "state-fidelity",
      heading: "State fidelity: comparing two states",
      blocks: [
        p("The simplest case compares a state that was actually prepared with the one that was intended. If both are pure, |ψ⟩ and |φ⟩, the fidelity is the overlap squared, F = |⟨ψ|φ⟩|². It is the probability that a measurement asking ‘is the system in |ψ⟩?’ answers yes when the system is really in |φ⟩. It is 1 for identical states and 0 for orthogonal ones."),
        p("Real preparations give mixed states, described by a density matrix ρ, as explained in the lesson on density matrices. When the target is pure, F = ⟨ψ|ρ|ψ⟩, still the probability of passing the ‘is it |ψ⟩?’ test. When both states are mixed, the general definition is Uhlmann’s fidelity, F(ρ, σ) = (tr √(√ρ·σ·√ρ))². Some authors use the same expression without the square; always check which convention a paper uses, because 0.99 and 0.995 can be the same result written two ways."),
        math([
          "pure states: F(ψ, φ) = |⟨ψ|φ⟩|²",
          "pure target, mixed state: F(ψ, ρ) = ⟨ψ|ρ|ψ⟩",
          "general: F(ρ, σ) = (tr √(√ρ σ √ρ))²",
        ], "Three forms of state fidelity. For diagonal ρ = diag(a₀, a₁) and σ = diag(b₀, b₁) the general form reduces to (√(a₀b₀) + √(a₁b₁))², which NumPy confirms for a = (0.97, 0.03), b = (0.9, 0.1): F = 0.97835."),
        example(
          "A slightly mis-rotated state",
          "Intended state: |0⟩. Prepared state: Ry(0.1)|0⟩, a rotation by 0.1 rad that should not have happened.",
          "Overlap: ⟨0|Ry(0.1)|0⟩ = cos(0.05), so F = cos²(0.05) = 0.997502.",
          "The infidelity is 1 − F = sin²(0.05) = 0.0025. A rotation error of 0.1 rad (5.7°) costs only a quarter of a percent in fidelity, because fidelity depends on the square of the small angle.",
          "QuantumAtlas calculation; the NumPy overlap gives 0.997502 to six places.",
        ),
        example(
          "The same mixed state, two different targets",
          "Suppose relaxation leaves the state ρ = diag(0.97, 0.03): 97% in |0⟩, 3% in |1⟩, no coherence between them.",
          "Against the target |0⟩: F = ⟨0|ρ|0⟩ = 0.97.",
          "Against the target |+⟩ = (|0⟩ + |1⟩)/√2: F = ⟨+|ρ|+⟩ = (0.97 + 0.03)/2 = 0.50.",
          "The same physical state is excellent for one purpose and useless for another. A single state fidelity never describes a gate; it describes one input to that gate. That is why gate quality needs an average over inputs, which is the next section.",
        ),
      ],
    },
    {
      id: "process-and-average",
      heading: "Process fidelity and average gate fidelity",
      blocks: [
        p("To grade a gate rather than one output, we need a number that covers every input. Two standard choices exist. The average gate fidelity takes the state fidelity of the output, ⟨ψ|U†E(ψ)U|ψ⟩, and averages it over all pure input states |ψ⟩ with the uniform (Haar) measure. Nielsen’s 2002 paper defines it in exactly this way, as an integral over state space normalised to one. The process fidelity, also called entanglement fidelity, instead feeds the gate one half of a maximally entangled pair |Φ⟩ = (1/√d)·Σ|i⟩|i⟩ and asks how well the entanglement survives."),
        p("The two are tied together by a simple formula, which Nielsen’s paper attributes to Horodecki and co-authors and re-proves: F_avg = (d·F_pro + 1)/(d + 1), where d is the dimension (2 for one qubit, 4 for two qubits). Turned around, the errors obey 1 − F_avg = d(1 − F_pro)/(d + 1). So for one qubit the average-gate error is two thirds of the process error, and for two qubits it is four fifths. This factor appears again later in IBM’s EPLG formula."),
        math([
          "F_avg = ∫ dψ ⟨ψ| U† E(|ψ⟩⟨ψ|) U |ψ⟩",
          "F_pro = ⟨Φ| (I ⊗ U†E)(|Φ⟩⟨Φ|) |Φ⟩,  |Φ⟩ = (1/√d) Σᵢ |i⟩|i⟩",
          "F_avg = (d·F_pro + 1)/(d + 1)",
          "1 − F_avg = d·(1 − F_pro)/(d + 1)",
          "unitary error V instead of U: F_pro = |tr(U†V)|²/d²",
        ], "Definitions and the Horodecki–Nielsen relation. The last line holds when the error is a pure unitary mistake."),
        h3("Checking the formula numerically"),
        p("I checked the relation three ways in NumPy for each error model below: the formula applied to F_pro computed from the entangled probe, a Monte Carlo average over 200,000 random pure states, and an exact average over the six states |0⟩, |1⟩, |±⟩, |±i⟩. The six-state average is exact because those states form a 2-design: for any quantity that is quadratic in the state, such as this fidelity, averaging over them gives the same answer as averaging over the whole Bloch sphere. All three methods agreed to six decimal places."),
        example(
          "Depolarising error",
          "Model: with probability λ the qubit is replaced by the maximally mixed state, E(ρ) = (1 − λ)ρ + λ·I/2.",
          "Process fidelity: F_pro = 1 − 3λ/4. For λ = 0.01 this is 0.9925.",
          "Formula: F_avg = (2 × 0.9925 + 1)/3 = 0.995, which equals 1 − λ/2.",
          "Six-state average and Haar Monte Carlo both give 0.995000. For λ = 0.002 every method gives 0.999000.",
          "QuantumAtlas calculation.",
        ),
        example(
          "A coherent over-rotation",
          "Model: the gate should be the identity but applies Rx(ε), a small unwanted rotation. Take ε = 0.05 rad.",
          "Process fidelity: F_pro = |tr(Rx(ε))|²/4 = cos²(ε/2) = 0.999375.",
          "Formula: F_avg = (2 × 0.999375 + 1)/3 = 0.999583, so the average infidelity is 4.17 × 10⁻⁴, close to the small-angle form ε²/6 = 4.17 × 10⁻⁴.",
          "Note the spread hidden by the average: on the input |0⟩ the infidelity is sin²(ε/2) = 6.25 × 10⁻⁴, while on |+⟩ (an eigenstate of X) it is zero. The average lies in between.",
          "Both averaging methods give 0.999583. For ε = 0.1 rad they give 0.998335. QuantumAtlas calculation.",
        ),
        example(
          "Amplitude damping (T1 relaxation)",
          "Model: the excited state decays with probability γ during the gate, the standard description of T1 relaxation.",
          "Process fidelity: F_pro = ((1 + √(1 − γ))/2)². For γ = 0.01 this is 0.994994.",
          "Formula: F_avg = (2 × 0.994994 + 1)/3 = 0.996662, so the infidelity is 3.34 × 10⁻³, close to γ/3.",
          "Illustration: a 50 ns gate on a qubit with T1 = 100 µs has γ = 1 − e^(−50 ns/100 µs) = 5.0 × 10⁻⁴, and so an average infidelity of 1.67 × 10⁻⁴ from relaxation alone. These T1 and gate-time values are chosen for illustration, not quoted from a device.",
          "The six-state and Haar averages match the formula to six places. QuantumAtlas calculation.",
        ),
        table(
          ["Error model", "Strength", "F_pro", "F_avg", "1 − F_avg"],
          [
            ["Depolarising", "λ = 0.01", "0.992500", "0.995000", "5.00 × 10⁻³"],
            ["Depolarising", "λ = 0.002", "0.998500", "0.999000", "1.00 × 10⁻³"],
            ["Over-rotation Rx(ε)", "ε = 0.05 rad", "0.999375", "0.999583", "4.17 × 10⁻⁴"],
            ["Over-rotation Rx(ε)", "ε = 0.1 rad", "0.997502", "0.998335", "1.67 × 10⁻³"],
            ["Amplitude damping", "γ = 0.01", "0.994994", "0.996662", "3.34 × 10⁻³"],
            ["Depolarising + Rz(δ)", "λ = 0.004, δ = 0.03 rad", "0.996776", "0.997851", "2.15 × 10⁻³"],
          ],
          "Single-qubit (d = 2) fidelities computed in NumPy. The last row is the error model used in the benchmarking simulation later in this lesson."
        ),
        callout("Which one is quoted?", "Randomised benchmarking reports an average gate error, 1 − F_avg. Google’s 2019 supplementary information reports Pauli errors, which equal the process error 1 − F_pro. For a two-qubit gate a Pauli error of 0.62% corresponds to an average gate error of 0.62% × 4/5 = 0.50%. Converting before comparing avoids a 20–33% mismatch that is purely a matter of definitions."),
      ],
    },
    {
      id: "compounding",
      heading: "Why 99.9% is not ‘one bad circuit in a thousand’",
      blocks: [
        p("A gate fidelity of 99.9% is a statement about one gate. A circuit is many gates in a row. If each gate independently fails with probability 1 − F, the chance that a circuit of n gates runs with no error at all is Fⁿ. For small errors this is close to e^(−n(1−F)), so what matters is the product of the gate count and the error rate: when n(1 − F) reaches 1, only about 37% of runs are error-free."),
        math([
          "P(no error in n gates) = Fⁿ ≈ e^(−n·(1 − F))",
          "expected number of errors = n·(1 − F)",
          "n for 50% success = ln 2 / (−ln F) ≈ 0.693/(1 − F)",
        ], "Compounding under the simplest model: independent errors with the same probability on every gate."),
        table(
          ["Gate fidelity", "10 gates", "100 gates", "1,000 gates", "10,000 gates", "Gates for 50%"],
          [
            ["99%", "0.9044", "0.3660", "≈ 4 × 10⁻⁵", "≈ 0", "69"],
            ["99.9%", "0.9900", "0.9048", "0.3677", "≈ 4.5 × 10⁻⁵", "693"],
            ["99.99%", "0.9990", "0.9900", "0.9048", "0.3679", "6,931"],
          ],
          "Probability of an error-free run, Fⁿ, computed in NumPy. Each extra nine multiplies the usable circuit size by ten."
        ),
        diagram("fidelity-budget", "The chance that a circuit runs with no error, Fⁿ, plotted against the number of gates from 0 to 2,000 for gate fidelities of 99%, 99.9% and 99.99%, assuming independent errors. The curves fall to one half at about 69, 693 and 6,931 gates."),
        example(
          "A thousand gates at 99.9%",
          "Expected number of errors: 1,000 × 0.001 = 1.",
          "Probability of no error: 0.999¹⁰⁰⁰ = 0.3677, very close to e⁻¹ = 0.3679.",
          "So about 63% of runs contain at least one error. A reader who hears ‘99.9%’ and imagines one failed run per thousand is wrong by a factor of more than 600 for this circuit.",
          "To keep 90% of runs error-free at 99.9%, the circuit must stay under ln(0.9)/ln(0.999) = 105 gates. At 99.99% the limit is 1,053 gates. QuantumAtlas calculation.",
        ),
        p("The model is optimistic in one way: real circuits also suffer idle errors, crosstalk and readout errors that an isolated gate fidelity leaves out. It is pessimistic in another: some errors never reach the answer, such as a Z error just before a Z-basis measurement. Still, Fⁿ is the right first estimate, and it shows why error correction is needed long before circuits reach millions of gates, the thread the Path to Fault Tolerance lesson takes up."),
      ],
    },
    {
      id: "coherent-vs-incoherent",
      heading: "Coherent and incoherent errors",
      blocks: [
        p("Errors come in two broad kinds. An incoherent (stochastic) error is random: on each run, with some small probability, the qubit gets a flip or a phase kick, and otherwise nothing happens. Decoherence from T1 and T2 produces errors of this kind. A coherent error is systematic: every run applies the same slightly wrong unitary, for example a rotation by π/2 + ε instead of π/2 because a pulse amplitude is off by a fraction of a percent."),
        p("For a single gate the two can have identical fidelity. Over many gates they behave very differently. Repeated stochastic errors add as probabilities, so the total error grows roughly in proportion to the number of gates N. Repeated coherent errors add as angles, that is, as amplitudes: N over-rotations of ε add up to one rotation by N·ε, and the error probability sin²(Nε/2) grows like N². The amplitude error grows linearly; the probability, which is its square, grows quadratically."),
        example(
          "A 0.01 rad over-rotation, repeated",
          "Each gate should be the identity but applies Rx(0.01). Starting from |0⟩, one gate leaves a probability sin²(0.005) = 2.5 × 10⁻⁵ of reading 1.",
          "Compare a stochastic error with the same single-gate effect: an X flip with probability q = 2.5 × 10⁻⁵ per gate. After N gates the flip probability is (1 − (1 − 2q)ᴺ)/2 ≈ N·q.",
          "Coherent after N gates: the rotations combine into Rx(0.01·N), so the error is sin²(0.005·N).",
          "At N = 100: coherent 0.2298, stochastic 0.0025. The coherent error is 92 times larger, even though each single gate looks identical in both models.",
          "QuantumAtlas calculation; the table below gives the other lengths.",
        ),
        table(
          ["Number of gates N", "Coherent error sin²(Nε/2)", "Stochastic error", "Ratio"],
          [
            ["1", "2.50 × 10⁻⁵", "2.50 × 10⁻⁵", "1.0"],
            ["10", "2.50 × 10⁻³", "2.50 × 10⁻⁴", "10.0"],
            ["100", "0.2298", "2.49 × 10⁻³", "92"],
            ["300", "0.9950", "7.44 × 10⁻³", "134"],
          ],
          "ε = 0.01 rad per gate, starting in |0⟩. For small Nε the ratio is close to N; it falls behind N as the total rotation Nε approaches π, where the coherent error peaks at 1."
        ),
        p("This is the main reason a single fidelity number can mislead. The average gate infidelity of Rx(0.01) is only ε²/6 = 1.7 × 10⁻⁵, yet a hundred of them in a row produce a 23% error on the wrong input. Coherent errors also have an upside: because they are deterministic, they can be cancelled. Alternating +ε and −ε (as an echo sequence does) brings the total back to zero, and recalibrating the pulse removes ε altogether. Random errors cannot be undone this way. Randomised benchmarking, next, deliberately scrambles coherent errors into something that looks stochastic, which makes its numbers stable but hides this distinction."),
        circuit({
          title: "Eight slightly-too-large π/2 rotations",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)], [g.RX(0, Math.PI / 2 + 0.1)]],
          shots: 1024,
          predict: "Eight perfect Rx(π/2) gates make a rotation by 4π, which returns |0⟩ to |0⟩. Here each angle is π/2 + 0.1, standing in for a miscalibrated pulse. The extra 0.1 rad add up to 0.8 rad. What fraction of shots should read 1?",
          explain: "About 15.2% read 1, since sin²(0.4) = 0.1516. With four gates instead of eight the extra angle is 0.4 rad and the fraction drops to sin²(0.2) = 3.9%: doubling the length roughly quadruples the error. A random flip error of the same single-gate size would give only about 2.0% after eight gates. This is an ideal simulation of a wrong angle, not of noise. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "randomised-benchmarking",
      heading: "Randomised benchmarking: the protocol",
      blocks: [
        p("Process tomography could in principle measure F_pro directly, but it has a serious flaw: it needs well-characterised state preparations and measurements, and on real hardware those are often worse than the gates. A 2% readout error swamps a 0.1% gate error. Randomised benchmarking (RB) avoids the problem by measuring how fast fidelity decays with sequence length. Preparation and measurement errors are paid once per sequence, whatever its length, so they change the start and end of the decay but not its rate."),
        p("The Clifford Group lesson introduced the protocol in outline; here are the details. Magesan, Gambetta and Emerson describe it as follows. Choose a length m. Draw m Clifford gates uniformly at random. Compute, classically, the one extra Clifford that undoes their product, and append it, so that the ideal sequence is the identity. Prepare |0⟩, run the m + 1 gates, measure, and record the probability of getting 0 back, the survival probability. Repeat for many random sequences at each length, average, and do this for a range of lengths."),
        ul(
          "Random Cliffords average any error into a depolarising one. Because the Clifford group is a unitary 2-design, averaging a noise channel over random Cliffords (‘twirling’) turns it into a channel that keeps the state with probability p and depolarises it otherwise.",
          "The inverse is cheap to compute. Products of Cliffords stay Cliffords and can be tracked classically, the Gottesman–Knill idea, so the recovery gate is known exactly.",
          "Preparation and measurement errors sit in the constants. They enter once per sequence, not once per gate.",
        ),
        math([
          "F(m) = A·pᵐ + B",
          "r = 1 − p − (1 − p)/d = (d − 1)(1 − p)/d,  d = 2ⁿ",
          "one qubit: r = (1 − p)/2;  two qubits: r = 3(1 − p)/4",
          "first-order model: F(m) = A·pᵐ + B + C·(m − 1)(q − p²)p^(m−2)",
        ], "The zeroth-order decay model and the error per Clifford from Magesan, Gambetta and Emerson. The first-order term, with q − p² measuring how much the error depends on which gate is applied, is only needed when errors are strongly gate-dependent."),
        p("In their paper the zeroth-order constants A₀ and B₀ absorb preparation and measurement errors and the error on the final gate, while p carries the average gate error. The error per Clifford r is the average gate infidelity 1 − F_avg of the average Clifford. On one qubit, a decay with p = 0.99 means r = 0.005; on two qubits the same p means r = 0.0075, because a fully depolarised state still gives the right answer by luck with probability 1/d, which is ½ for one qubit but only ¼ for two, and the factor (d − 1)/d removes that lucky part."),
        circuit({
          title: "A random-looking Clifford sequence that returns to |0⟩",
          n: 1,
          cols: [[g.H(0)], [g.S(0)], [g.H(0)], [g.S(0)], [g.H(0)], [g.S(0)]],
          shots: 1024,
          predict: "The first four gates, H, S, H, S, play the role of random Cliffords; after them the qubit sits on the Bloch sphere’s equator, so measuring there would give 0 or 1 with probability ½ each. The last two gates, H then S, form the recovery Clifford computed so that the whole product is the identity up to a global phase. What fraction of shots should read 0 at the end?",
          explain: "All 1,024 shots read 0. In matrix form the sequence is (S·H)³, which NumPy confirms equals e^(iπ/4) times the identity, a global phase with no observable effect. On real hardware each gate adds a little error, so the survival probability falls below 1, and how fast it falls with longer sequences is what RB measures. This widget is an ideal, noiseless simulation. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Two-qubit Clifford sequence and its inverse",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.S(1), g.H(0)], [g.CZ(0, 1)], [g.CZ(0, 1)], [g.H(0), g.Z(1)], [g.S(1)], [g.CX(0, 1)], [g.H(0)]],
          shots: 1024,
          predict: "The first four columns apply a two-qubit Clifford (H, CNOT, S on q1 with H on q0, then CZ). Stopped there, all four outcomes would be equally likely. The remaining columns apply the inverse gates in reverse order, with Z then S on q1 standing in for S†. What do you expect to read?",
          explain: "Every shot reads 00. Halfway through, NumPy gives 25% for each of 00, 01, 10 and 11; the recovery undoes it exactly. Two-qubit RB uses sequences like this drawn from the two-qubit Clifford group, which has 11,520 elements up to phase as counted in The Clifford Group lesson, and its decay mixes CNOT and single-qubit errors. Results are shown with q0 as the rightmost bit. Ideal, noiseless simulation. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "rb-simulation",
      heading: "Simulating randomised benchmarking in NumPy",
      blocks: [
        p("To see the protocol recover a known answer, I simulated single-qubit RB with density matrices. The 24 single-qubit Cliffords were generated from H and S by breadth-first search, removing global phases, which gives exactly 24. After every Clifford, including the recovery gate, the simulation applies a small coherent error Rz(δ) with δ = 0.03 rad and then depolarising noise with λ = 0.004. Measurement misreads the outcome with probability 2%. All three noise values are illustrations chosen for this page."),
        p("The true average infidelity of that error channel, from the formula in the earlier section, is 2.149 × 10⁻³: about 2.0 × 10⁻³ from depolarising plus 1.5 × 10⁻⁴ from the coherent rotation, since (2/3)·sin²(0.015) = 1.50 × 10⁻⁴. The readout error is ten times larger than the gate error, the situation RB was designed for. For each length m from 1 to 512 I averaged the exact survival probability over 400 random sequences."),
        table(
          ["Length m", "Simulated survival", "Fit A·pᵐ + B"],
          [
            ["1", "0.9760", "0.9761"],
            ["2", "0.9740", "0.9741"],
            ["4", "0.9699", "0.9700"],
            ["8", "0.9619", "0.9619"],
            ["16", "0.9463", "0.9462"],
            ["32", "0.9165", "0.9164"],
            ["64", "0.8631", "0.8626"],
            ["128", "0.7747", "0.7750"],
            ["256", "0.6583", "0.6583"],
            ["512", "0.5530", "0.5529"],
          ],
          "Single-qubit RB simulated with 400 random sequences per length. Fit parameters: p = 0.995675, A = 0.4772, B = 0.5010. QuantumAtlas calculation."
        ),
        example(
          "Fitting the decay and reading off r",
          "The fit uses a fine grid over p; for each p, A and B follow from linear least squares. SciPy is not needed.",
          "Best fit: p = 0.995675, A = 0.4772, B = 0.5010.",
          "Error per Clifford: r = (1 − p)/2 = 2.162 × 10⁻³. True value: 2.149 × 10⁻³, an agreement within 0.6%, which is the scatter left over from using 400 sequences rather than all of them.",
          "The constants carry the readout error: with a 2% misread the ideal A is 0.5 × (1 − 2 × 0.02) = 0.48 and B is 0.5, close to the fitted 0.4772 and 0.5010.",
          "The naive alternative, reading the error from the shortest sequence, gives 1 − 0.976 = 0.024, more than ten times the true gate error, because it is almost entirely readout. QuantumAtlas calculation.",
        ),
        callout("What RB does not tell you", "The coherent part of the error, the Rz(0.03) rotation, was folded into the same p as the depolarising part. RB reports the average infidelity correctly, 2.15 × 10⁻³, but it cannot say that 7% of it is a coherent rotation that would build up quadratically in a structured circuit, as in the previous section. It also averages over all 24 Cliffords, so a single bad gate is diluted. Interleaved RB, purity benchmarking and tomography exist to recover some of that lost detail."),
        p("Real experiments add what the simulation leaves out: drift during data taking, leakage out of the qubit’s two levels, and strongly gate-dependent noise, where the first-order term matters. A reported r should be read with its uncertainty."),
      ],
    },
    {
      id: "interleaved",
      heading: "Interleaved RB: the error of one gate",
      blocks: [
        p("Standard RB grades the Clifford set as a whole. To grade one gate C, Magesan and co-authors proposed interleaving it: run a second set of sequences in which C follows every random Clifford, fit that decay to get p_C, and compare it with the reference p. If all errors were depolarising, the decays would simply multiply, p_C = p × p_gate, and the gate’s own error would follow exactly. For other errors the estimate comes with a bound E, which the paper gives as the smaller of two expressions; one of them is (d − 1)[|p − p_C/p| + (1 − p)]/d."),
        math([
          "r_C(est) = (d − 1)(1 − p_C/p)/d",
          "true r_C lies in [r_C(est) − E, r_C(est) + E]",
          "E ≤ (d − 1)[|p − p_C/p| + (1 − p)]/d  (E = 0 for depolarising noise)",
        ], "Interleaved RB estimate and bound, from the 2012 paper."),
        example(
          "The paper’s own numbers",
          "On one transmon qubit (T1 = 5.0 µs) the reference RB gave p = 0.984, so r = (1 − 0.984)/2 = 0.008 per Clifford; the authors note that decoherence alone predicts 0.006.",
          "Interleaving X_π/2 gave p_C = 0.978. Then r_C(est) = (1 − 0.978/0.984)/2 = 0.0030.",
          "Bound: (|0.984 − 0.9939| + 0.016)/2 = 0.0130, so the true error lies between 0 and 0.016, the interval the paper reports.",
          "The bound is wide because the reference error was larger than the gate error being measured. Process tomography on the same gate gave 0.011, inside the interval. QuantumAtlas arithmetic on the paper’s reported values.",
        ),
        example(
          "Interleaving in the simulation",
          "In the NumPy model above, the interleaved gate is H followed by an extra coherent error Rx(0.05). Its true average infidelity, including the background noise every Clifford has, is 2.564 × 10⁻³.",
          "Fitting 400 interleaved sequences per length gives p_C = 0.989675, and with the reference p = 0.995675, r_C(est) = (1 − 0.989675/0.995675)/2 = 3.01 × 10⁻³. The exact infinite-sample value is 3.06 × 10⁻³.",
          "The estimate is about 17–19% high. The errors here are not depolarising, so their p values do not multiply exactly, which is precisely the situation the bound E covers: here E = 3.06 × 10⁻³, giving an interval from 0 to 6.1 × 10⁻³ that contains the true value.",
          "QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "xeb",
      heading: "Cross-entropy benchmarking",
      blocks: [
        p("RB needs the inverse of the sequence, which is cheap to find only for Clifford gates. A random circuit that includes non-Clifford gates has no cheap inverse, so it needs a different test. Google’s 2019 experiment, which ran random circuits on n = 53 qubits with m = 20 cycles, graded them by cross-entropy benchmarking (XEB). The idea: simulate the circuit classically to get the ideal probability p_s(x) of every bitstring, run it on the hardware to collect samples x, and check whether the samples land preferentially on the bitstrings the ideal circuit favours."),
        math([
          "F_XEB = D·⟨p_s(x)⟩ − 1,  D = 2ⁿ",
          "ideal sampling of a random circuit: F_XEB ≈ 1",
          "uniform random bitstrings: F_XEB = 0",
          "depolarised mixture f·ideal + (1 − f)·uniform: F_XEB ≈ f",
        ], "The linear XEB estimator as written in the supplementary information of the 2019 experiment (Eq. 27), and its three reference values."),
        p("I checked these values with a random 10-qubit state in NumPy. Its ideal F_XEB, D·Σp² − 1, is 0.984; a sample of 100,000 bitstrings drawn from it gives 0.9838; mixing it half-and-half with the uniform distribution gives exactly half, 0.492. For a strongly degraded circuit each sample contributes a term D·p_s(x) with variance close to 1, so resolving F_XEB = 0.002 at five standard deviations takes about (5/0.002)² = 6.25 million samples."),
        p("The supplement also tabulates the component errors of the 53-qubit processor. Its Table II lists Pauli errors, which are process errors: median single-qubit error 0.13% isolated and 0.14% when all qubits run simultaneously; median two-qubit error 0.30% isolated and 0.60% simultaneous; and median readout errors of 1.8% for |0⟩ and 5.1% for |1⟩ in simultaneous operation. The jump from isolated to simultaneous is crosstalk, which isolated benchmarks cannot see. The paper’s digital error model predicts circuit fidelity by multiplying the no-error probabilities of every gate and measurement."),
        example(
          "A digital error budget",
          "Take the table’s simultaneous mean errors: 0.16% per single-qubit gate, 0.62% per two-qubit gate and 3.77% per measurement.",
          "Choose, as an illustration, a circuit of 1,000 single-qubit gates, 400 two-qubit gates and 53 measurements. These counts are this page’s choice, not the experiment’s.",
          "Factors: 0.9984¹⁰⁰⁰ = 0.202, 0.9938⁴⁰⁰ = 0.083, 0.9623⁵³ = 0.130.",
          "Predicted fidelity: 0.202 × 0.083 × 0.130 = 0.0022. A circuit that small already retains only about 0.2% of its signal, and, by the estimate above, checking a fidelity that small takes millions of samples. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "quantum-volume",
      heading: "Quantum volume: heavy outputs on square circuits",
      blocks: [
        p("Cross, Bishop, Sheldon, Nation and Gambetta proposed quantum volume in 2018 as one number for a whole machine up to about 50 qubits. Their model circuits have width m and depth d; each layer randomly permutes the qubits and applies Haar-random two-qubit SU(4) gates to neighbouring pairs. For each circuit, the heavy outputs are the bitstrings whose ideal probability is above the median. A device passes at size m if more than two thirds of its samples are heavy, with two-sigma (97.5% one-sided) confidence. Then log₂ V_Q is the largest m for which square circuits (d = m) pass, so a quantum volume of 2⁵ means 5-qubit, depth-5 circuits pass."),
        p("An ideal device scores about (1 + ln 2)/2 = 0.8466 in the large-circuit limit, and a fully depolarised one scores 0.5. In NumPy, averaging 300 random model circuits per size, I found mean ideal heavy-output probabilities of 0.790 for m = 2, 0.846 for m = 3, 0.844 for m = 4, 0.855 for m = 5 and 0.851 for m = 6. Under a global depolarising model the score is f × 0.8466 + (1 − f) × 0.5, which crosses 2/3 when the circuit keeps a fraction f = 0.481 of its signal."),
        example(
          "A crude quantum-volume estimate from a gate error",
          "A square circuit of size m has m layers of ⌊m/2⌋ two-qubit gates. If each gate keeps fidelity 1 − e and nothing else fails, the circuit keeps (1 − e)^(m·⌊m/2⌋).",
          "Requiring this to exceed 0.481 gives m = 12 for e = 10⁻², m = 22 for e = 3 × 10⁻³ and m = 38 for e = 10⁻³.",
          "Real results fall short of these numbers because routing on limited connectivity adds SWAP gates, each SU(4) gate compiles into several native gates, and readout and idle errors also count. The estimate only shows the shape: because the condition is roughly m²·e/2 ≈ constant, each tenfold cut in error multiplies log₂ V_Q by about √10 ≈ 3.2. QuantumAtlas calculation.",
        ),
        p("The 2018 paper reported log₂ V_Q = 2 for the Tenerife device and 3 for Tokyo, with values up to 16 overall. Quantinuum has since made quantum volume its headline metric. In a product update dated 3 November 2025, the company states that its H2-2 system reached a quantum volume of 33.5 million, which matches 2²⁵ = 33,554,432, four times the 8 million (2²³ = 8,388,608) it reported in May; it also states a two-qubit fidelity greater than 99.9% on H2-2. These are the company’s claims. A value of 2²⁵ means square circuits on 25 qubits passed the heavy-output test."),
      ],
    },
    {
      id: "layer-fidelity",
      heading: "Layer fidelity and EPLG",
      blocks: [
        p("McKay and co-authors argue that quantum volume looks only at the highest-quality subset of a device and gives a pass/fail answer. Their alternative, layer fidelity, measures a connected chain of N qubits. The two-qubit gates along the chain are split into disjoint layers, each layer is benchmarked with simultaneous direct RB, and the results are multiplied into one number. Because neighbouring gates run at the same time, crosstalk is included. A chain of N qubits has N − 1 two-qubit gates, so dividing out the chain length gives an error per layered gate, EPLG."),
        math([
          "EPLG = 1 − LF^(1/(N − 1))   (process-error form)",
          "EPLG₁₀₀ = (4/5)·(1 − LF^(1/99))   (IBM documentation, average-gate-error form)",
        ], "The 4/5 factor is d/(d + 1) for d = 4, the same conversion from process error to average gate error as in the Horodecki–Nielsen formula."),
        table(
          ["Device (paper’s values)", "N", "Layer fidelity", "EPLG reported", "1 − LF^(1/(N−1))"],
          [
            ["ibm_sherbrooke, 127 qubits", "80", "0.26", "1.7 × 10⁻²", "1.69 × 10⁻²"],
            ["ibm_sherbrooke, 127 qubits", "100", "0.19", "1.7 × 10⁻²", "1.66 × 10⁻²"],
            ["ibm_montecarlo, 133 qubits", "80", "0.61", "6.2 × 10⁻³", "6.24 × 10⁻³"],
            ["ibm_montecarlo, 133 qubits", "100", "0.26", "1.2 × 10⁻²", "1.35 × 10⁻²"],
          ],
          "Layer fidelities and EPLG from the abstract of McKay et al. (2023), with my recomputation from the rounded layer fidelities."
        ),
        p("Three of the four EPLG values reproduce from the rounded layer fidelities. The fourth does not: a layer fidelity of 0.26 over 99 gates gives 1.35 × 10⁻², while 1.2 × 10⁻² would need a layer fidelity near 0.30. The abstract alone does not explain the gap, so the table shows both. The Heron chip’s EPLG roughly doubles from the 80- to the 100-qubit chain, so chain length must always travel with the number. The IBM documentation now reports EPLG on 100-qubit chains for each processor, alongside per-edge two-qubit errors, readout error and T1 and T2."),
        example(
          "From EPLG back to a circuit",
          "With EPLG = 10⁻³, one layer across a 100-qubit chain keeps LF = (0.999)⁹⁹ = 0.906.",
          "With EPLG = 3 × 10⁻³ it keeps 0.743; with 6.2 × 10⁻³ it keeps 0.540.",
          "Ten such layers multiply: 0.540¹⁰ is about 0.002, the same order as the XEB budget above. This is the compounding rule again, applied to whole layers instead of single gates. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "reading-claims",
      heading: "Gate set tomography, and reading reported numbers",
      blocks: [
        p("Benchmarks compress; tomography reconstructs. Gate set tomography (GST), reviewed by Nielsen and co-authors in 2021, estimates every gate, the state preparation and the measurement together, self-consistently, so it needs no pre-calibrated reference. Using long gate sequences it reaches what the authors call Heisenberg scaling in precision. The price is more data and analysis, and the reconstruction is only defined up to a ‘gauge’ choice, so some quoted numbers depend on how that gauge is fixed. GST answers questions RB cannot, such as how much of an error is a coherent over-rotation that a recalibration would remove."),
        table(
          ["Source and date", "Platform", "Reported value", "How it was measured"],
          [
            ["Magesan et al., 2012", "One transmon", "0.008 per Clifford; X_π/2 error 0.003 (bounds 0 to 0.016)", "RB and interleaved RB"],
            ["Google, 2019 supplement", "53-qubit superconducting processor", "Median Pauli errors 0.14% (1q), 0.60% (2q), simultaneous", "XEB on isolated and simultaneous gates"],
            ["Evered et al., 2023", "Neutral atoms, up to 60 in parallel", "99.5% two-qubit gate fidelity", "Repeated gate applications"],
            ["McKay et al., 2023", "127- and 133-qubit IBM chips", "EPLG 1.7 × 10⁻² and 6.2 × 10⁻³ (N = 80)", "Layer fidelity, simultaneous direct RB"],
            ["Quantinuum, Nov 2025 (company claim)", "H2-2 (trapped ions)", "Two-qubit fidelity above 99.9%; quantum volume 33.5 million", "Company product update"],
          ],
          "Reported values from the opened sources, each a snapshot at its date. Different rows use different definitions and protocols, so they are not a ranking."
        ),
        p("The table is not a ranking: its rows use different definitions and protocols. Before comparing any two numbers, convert them to the same definition and ask the questions below."),
        ul(
          "Is it average gate fidelity or process fidelity? Multiply a process error by d/(d + 1) to get the average gate error.",
          "Is it the best pair, the median or the mean? Google’s table shows medians and means that differ by up to 20%.",
          "Isolated or simultaneous? Google’s two-qubit error doubled from 0.30% to 0.60% when all gates ran together.",
          "Does it include readout? RB and XEB fit it away; a circuit run pays it in full.",
          "Is the error coherent? RB averages coherent errors into stochastic ones, but deep structured circuits do not.",
          "Who measured it, when, and on how many qubits? A company figure is a claim until a paper with data supports it.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["A one-qubit channel has process fidelity 0.997. What is its average gate fidelity?", "F_avg = (2 × 0.997 + 1)/3 = 0.998. The average gate error is 0.002, two thirds of the process error 0.003."],
          ["A two-qubit gate has a Pauli (process) error of 0.5%. What average gate error would RB report?", "1 − F_avg = d(1 − F_pro)/(d + 1) = 4 × 0.005/5 = 0.004, so 0.4%."],
          ["What is the average gate infidelity of an unwanted Rx(0.02) rotation?", "F_pro = cos²(0.01) = 0.99990, so 1 − F_avg = (2/3) sin²(0.01) = 6.7 × 10⁻⁵, matching ε²/6 = 6.7 × 10⁻⁵."],
          ["A circuit has 300 gates at 99.9% fidelity. Estimate the chance of no error and the expected number of errors.", "0.999³⁰⁰ = 0.741, so about 74% of runs are error-free. Expected errors: 300 × 0.001 = 0.3."],
          ["An over-rotation of 0.02 rad is applied 50 times to |0⟩. Compare the error with a random flip of the same single-gate size.", "Coherent: sin²(50 × 0.01) = sin²(0.5) = 0.230. Random: q = sin²(0.01) = 1.0 × 10⁻⁴ per gate, so about 50q = 0.005. The coherent error is about 46 times larger."],
          ["A single-qubit RB fit gives p = 0.998. What is the error per Clifford? What would the same p mean on two qubits?", "One qubit: r = (1 − 0.998)/2 = 0.001. Two qubits: r = 3 × 0.002/4 = 0.0015."],
          ["Why does a 3% readout error not ruin an RB measurement of a 0.1% gate error?", "Readout happens once per sequence, so it changes the constants A and B but not the decay rate p, which is what r is computed from. In the simulation above a 2% readout error gave A ≈ 0.477 yet r within 0.6% of the truth."],
          ["Interleaved RB gives p = 0.996 and p_C = 0.993 on one qubit. Estimate r_C and the first bound expression.", "r_C = (1 − 0.993/0.996)/2 = 1.51 × 10⁻³. p_C/p = 0.99699 is above p, so |p − p_C/p| = 0.00099 and the bound is (0.00099 + 0.004)/2 = 2.5 × 10⁻³. The true error lies between 0 and 4.0 × 10⁻³."],
          ["A 12-qubit circuit sampled on hardware has mean D·p_s(x) = 1.05 over the samples. What is F_XEB, and roughly how many samples make it significant at 5σ?", "F_XEB = 1.05 − 1 = 0.05. With a per-sample standard deviation near 1, σ ≈ 1/√N, so N ≈ (5/0.05)² = 10,000 samples."],
          ["Under global depolarisation, what fraction f of signal must a quantum-volume circuit keep to pass, using the asymptotic heavy-output value?", "Solve f × 0.8466 + (1 − f) × 0.5 = 2/3: f = 0.1667/0.3466 = 0.481."],
          ["A 100-qubit layer fidelity is 0.50. What EPLG does the formula 1 − LF^(1/99) give, and what does IBM’s documented 4/5 version give?", "1 − 0.5^(1/99) = 6.98 × 10⁻³ in process-error form; times 4/5 gives 5.58 × 10⁻³ as an average gate error."]
        ),
      ],
    },
  ],
  refs: [
    { title: "A simple formula for the average gate fidelity of a quantum dynamical operation", url: "https://arxiv.org/abs/quant-ph/0205035", publisher: "M. A. Nielsen, arXiv:quant-ph/0205035 (2002); DOI 10.1016/S0375-9601(02)01272-0", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: the definition of average fidelity as an integral over the normalised uniform measure on pure states (Eq. 1); the relation F = (d·F_e + 1)/(d + 1) between average fidelity and entanglement fidelity, credited to Horodecki et al. and re-proved (Eq. 3); the main formula as a sum over a unitary operator basis (Eq. 17); the abstract’s remark that the formula may help experimental determination of average gate fidelity." },
    { title: "Robust randomized benchmarking of quantum processes", url: "https://arxiv.org/abs/1009.3639", publisher: "E. Magesan, J. M. Gambetta, J. Emerson, arXiv:1009.3639; DOI 10.1103/PhysRevLett.106.180504", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: the abstract’s claim of an efficient and reliable estimate of the average error rate under time- and gate-dependent noise; the zeroth-order model A₀pᵐ + B₀ with A₀ and B₀ absorbing preparation and measurement errors (Eq. 6); r = 1 − p − (1 − p)/d (Eq. 5); d = 2ⁿ for the n-qubit Clifford group; the first-order model with the term (m − 1)(q − p²)p^(m−2), where q − p² measures gate dependence (Eq. 4)." },
    { title: "Efficient measurement of quantum gate error by interleaved randomized benchmarking", url: "https://arxiv.org/abs/1203.4550", publisher: "E. Magesan, J. M. Gambetta, B. R. Johnson, C. A. Ryan, J. M. Chow et al., Phys. Rev. Lett. 109, 080505 (2012), arXiv:1203.4550", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: the estimate r_C = (d − 1)(1 − p_C/p)/d (Eq. 4) and the two-expression bound E (Eq. 5), which is zero for a depolarising channel; reference RB on one transmon gave p = 0.984 ± 0.004 and r = 0.008 ± 0.002, against 0.006 expected from decoherence; interleaved p_C = 0.978 ± 0.005 for X_π/2 and an estimate of 0.003 with bounds [0, 0.016]; process tomography gave 0.011 for X_π/2; device frequency 5.4493 GHz and T1 = 5.0 µs." },
    { title: "Supplementary information for ‘Quantum supremacy using a programmable superconducting processor’", url: "https://arxiv.org/pdf/1910.11333", publisher: "F. Arute et al., arXiv:1910.11333; supplement to Nature 574, 505 (2019), DOI 10.1038/s41586-019-1666-5", note: "Opened 21 December 2026 (full text PDF). Checked: the linear XEB estimator ⟨D·p_s(q)⟩ − 1 with D = 2ⁿ (Eq. 27), giving zero for uniform sampling and one for ideal sampling; the digital error model multiplying per-gate no-error probabilities (Section V); Table II medians and means: 1Q XEB Pauli error 0.13/0.14% median (0.15/0.16% mean) isolated/simultaneous, 2Q XEB e2 0.30/0.60% median (0.36/0.62% mean), 2Q cycle error e2c 0.64/0.89% median (0.65/0.93% mean), readout errors for |0⟩ 0.97/1.8% and |1⟩ 4.5/5.1% median; the n = 53, m = 20 circuit size." },
    { title: "Validating quantum computers using randomized model circuits", url: "https://arxiv.org/abs/1811.12926", publisher: "A. W. Cross, L. S. Bishop, S. Sheldon, P. D. Nation, J. M. Gambetta, arXiv:1811.12926; DOI 10.1103/PhysRevA.100.032328", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: quantum volume as a single-number metric for devices up to about 50 qubits, with measured values up to 16 on transmon devices; heavy outputs defined by the median ideal probability; pass threshold 2/3 at a two-sigma (97.5% one-sided) confidence level; ideal asymptotic heavy-output probability (1 + ln 2)/2 ≈ 0.85 and about 0.5 for a fully depolarised device; model circuits of random permutations and Haar-random SU(4) gates with m = d; log₂ V_Q = argmax min(m, d(m)); reported log₂ V_Q of 2 (Tenerife) and 3 (Tokyo)." },
    { title: "Benchmarking Quantum Processor Performance at Scale", url: "https://arxiv.org/abs/2311.05933", publisher: "D. C. McKay, I. Hincks, E. J. Pritchett, M. Carroll, L. C. G. Govia, S. T. Merkel, arXiv:2311.05933 (2023)", note: "Opened 21 December 2026 (abstract page). Checked: the critique that quantum volume samples the best subset of a device and is pass/fail; layer fidelity of a connected set of two-qubit gates over N qubits from simultaneous direct RB on disjoint layers, sensitive to crosstalk; reported layer fidelities 0.26 (N = 80) and 0.19 (N = 100) on 127-qubit ibm_sherbrooke with EPLG 1.7 × 10⁻², and 0.61 (N = 80) and 0.26 (N = 100) on 133-qubit ibm_montecarlo with EPLG 6.2 × 10⁻³ and 1.2 × 10⁻²." },
    { title: "QPU information", url: "https://quantum.cloud.ibm.com/docs/en/guides/qpu-information", publisher: "IBM Quantum documentation", note: "Opened 21 December 2026. Checked: EPLG described as the average error per layered gate in a chain of 100 qubits, from six pre-selected chains; the formula EPLG₁₀₀ = (4/5)(1 − LF^(1/99)), with the 4/5 factor converting process error to average gate error; two-qubit error from RB with edges separated; readout error as the mean of the two misassignment probabilities; T2 reported from a Hahn echo; CLOPS as layers of a 100 × 100 circuit per unit time." },
    { title: "Gate Set Tomography", url: "https://arxiv.org/abs/2009.07301", publisher: "E. Nielsen, J. K. Gamble, K. Rudinger, T. Scholten, K. Young, R. Blume-Kohout, Quantum 5, 557 (2021), arXiv:2009.07301", note: "Opened 21 December 2026 (abstract page). Checked: GST as a protocol for detailed, predictive characterisation of gates; origins around 2012–13; calibration-free, characterising all gates, preparations and measurements self-consistently; long-sequence GST reaching Heisenberg scaling in practical regimes; coverage of gauge freedom, error bars and the pyGSTi implementation." },
    { title: "High-fidelity parallel entangling gates on a neutral atom quantum computer", url: "https://arxiv.org/abs/2304.05420", publisher: "S. J. Evered, D. Bluvstein, M. Kalinowski, … M. D. Lukin, arXiv:2304.05420 (2023); DOI 10.1038/s41586-023-06481-y", note: "Opened 21 December 2026 (abstract page). Checked: two-qubit entangling gates with 99.5% fidelity on up to 60 atoms in parallel, described as above the surface-code threshold; fidelity benchmarked through repeated gate applications; submission date 11 April 2023." },
    { title: "Product update: systems, November 2025", url: "https://docs.quantinuum.com/product-updates/posts/systems_11_2025/", publisher: "Quantinuum documentation, product update post dated 3 November 2025", note: "Opened 21 December 2026. Checked the company’s statements that H2-2 reached a quantum volume of 33.5 million, a fourfold improvement on the 8 million reached ‘back in May’ that completed its five-year challenge, and that H2-2 reached a two-qubit fidelity greater than 99.9%. These are the company’s own claims." },
  ],
};
