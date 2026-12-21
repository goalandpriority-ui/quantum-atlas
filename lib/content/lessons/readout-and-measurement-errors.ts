import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// RY angle that gives P(0) = 0.8 and P(1) = 0.2: θ = 2·arccos(√0.8) = 0.92730 rad.
const TH80 = 2 * Math.acos(Math.sqrt(0.8));

export const readoutAndMeasurementErrorsLesson: Lesson = {
  slug: "readout-and-measurement-errors",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Readout and Measurement Errors",
  seoTitle: "Readout and Measurement Errors: Dispersive Shift χ, IQ Blobs and SNR, T1 Decay During Readout, Assignment (Confusion) Matrices, Readout Error Mitigation, Negative Quasi-Probabilities, M3, TREX, SPAM and Mid-Circuit Measurement, with Worked Numbers",
  description:
    "How a qubit is read out and how readout goes wrong: the dispersive shift of a transmon’s resonator (Blais formula checked against a published device), pointer states and the χ = κ/2 optimum, Gaussian IQ blobs with error against SNR and integration time, T1 decay during the window and the 1→0 asymmetry it causes, one- and two-qubit assignment matrices, mitigation by matrix inversion with worked counts and the negative quasi-probabilities it produces, the M3 and TREX methods, SPAM against gate errors, and mid-circuit measurement, reset and measurement-induced transitions. Every number checked in NumPy.",
  intro: [
    "Every quantum algorithm ends with a measurement, and every error-correction cycle is built around one. Yet on many machines measurement is less accurate than the gates around it. Google Quantum AI’s Willow spec sheet, for example, lists a mean simultaneous measurement error of 0.77% next to a two-qubit gate error of 0.33% on the same chip.",
    "This lesson treats readout as a physical process with its own error model. It starts from what a readout has to do on each platform, works through the dispersive readout of a transmon with numbers from a published device, builds the IQ-plane picture in NumPy, and shows how decay during the measurement window makes 1 → 0 errors more common than 0 → 1. It then turns to the software side: assignment matrices, mitigation by inversion done by hand, why that inversion can return negative ‘probabilities’, and the scalable methods M3 and TREX.",
    "The trapped-ion lesson already covers photon-count thresholds for fluorescence, and the superconducting-qubits lesson introduces χ = g²/Δ and the Purcell limit; this page links to them rather than repeating them. Device numbers come only from papers, data sheets and documentation opened for this lesson and are labelled as the authors’ or companies’ reported values. Numbers I chose to make an example concrete are labelled as illustrations.",
  ],
  youWillLearn: [
    "What a qubit readout must achieve, and the four ways it fails: overlap, decay during the window, state changes caused by the measurement itself, and leakage.",
    "How the dispersive shift χ moves a resonator to ω_r ± χ, with the Blais formula checked against a published transmon (−7.7 MHz computed, −7.9 MHz reported).",
    "Why pointer-state separation is largest when χ = κ/2, derived and checked numerically.",
    "How Gaussian IQ blobs turn into an error rate, how error falls with SNR and integration time, and where T1 decay sets an optimum window.",
    "How to write one- and two-qubit assignment matrices, when the tensor-product shortcut holds, and how to mitigate counts by inverting them.",
    "Why inversion produces negative quasi-probabilities, how often (78% to 93% of runs in the worked examples), and how to project back to a distribution.",
    "What M3 and TREX do differently, and what IBM’s documentation says about turning measurement mitigation on.",
    "How SPAM errors differ from gate errors, and why mid-circuit measurement, reset and measurement-induced transitions matter for error correction.",
  ],
  prerequisites: [
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
    { slug: "measurement-in-other-bases", title: "Measurement in Other Bases" },
  ],
  next: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every formula and calculated value (dispersive shifts and critical photon numbers, pointer-state separations, Gaussian overlap errors, decay-during-readout errors, assignment matrices and their inverses, mitigated counts, quasi-probabilities and their projections, overhead factors, TREX rescaling factors and error budgets) was checked by direct computation in NumPy 2.5.3, including Monte Carlo checks with fixed random seeds. Circuit widgets are QuantumAtlas simulations of a noiseless device; readout errors in the worked examples are applied by hand from stated matrices. Each reference below was opened on 21 December 2026, and the note on each says what was checked there. Hardware figures are the authors’ or companies’ reported values at the date of the source.",
  sections: [
    {
      id: "what-readout-must-do",
      heading: "What a readout has to do",
      blocks: [
        p("In the textbook picture, measuring a|0⟩ + b|1⟩ instantly gives 0 with probability |a|² and 1 with probability |b|², leaving the qubit in the reported state. A real readout takes time, uses an amplifier and a classical decision rule, and can fail in several distinct ways."),
        p("A good readout has to meet three demands at once. It must distinguish |0⟩ from |1⟩ with a small error in a single shot. It must finish quickly compared with the qubit’s lifetime, because the qubit keeps decaying while it is being read. And, for mid-circuit use, it should leave the qubit in the state it reported, so that measuring again gives the same answer. That last property is called quantum non-demolition (QND)."),
        h3("Four ways a readout goes wrong"),
        ul(
          "Overlap: the two signals the device produces for |0⟩ and |1⟩ are noisy, and their distributions overlap. Some shots land on the wrong side of the decision threshold even when the qubit did nothing wrong.",
          "Decay during the window: a qubit that starts in |1⟩ can relax to |0⟩ partway through the measurement. Because relaxation only goes downhill, this makes 1 → 0 errors more likely than 0 → 1 errors.",
          "Measurement-induced transitions: the readout drive itself can flip the qubit or push it out of the two-level subspace. This breaks the QND property.",
          "Preparation and leakage: if the qubit was not in |0⟩ to begin with (residual thermal population, or a leaked |2⟩ state), the readout faithfully reports the wrong preparation.",
        ),
        p("The first two set the error of a final measurement. The last two matter most when measurements are repeated, as in error correction, where the same physical qubit is measured and reset once per cycle; Google Quantum AI’s Willow spec sheet gives a surface-code cycle of 1.1 µs."),
        h3("How each platform reads its qubits"),
        table(
          ["Platform", "What is measured", "Reported numbers (source)", "Lesson with details"],
          [
            ["Superconducting transmon", "Frequency shift of a microwave resonator coupled to the qubit, read as an amplitude and phase", "Mean simultaneous measurement error 0.77% (repetitive, measure qubits) and 0.67% (terminal, all qubits) on two Willow chips (Google Quantum AI spec sheet)", "Superconducting Qubits; this page"],
            ["Superconducting transmon, fast readout", "Same, optimised for speed", "98.25% assignment fidelity in 48 ns and 99.2% in 88 ns (Walter and colleagues, ETH Zurich)", "This page"],
            ["Trapped ion", "Fluorescence: one state scatters many photons, the other almost none", "SPAM error 1 × 10⁻³ typical, 5 × 10⁻³ maximum (Quantinuum H2 data sheet, version 4.00)", "Trapped-Ion Qubits (photon-count thresholds)"],
            ["Neutral atom", "Camera image of fluorescing atoms in an array", "99.99374% imaging fidelity in 80 ms; 99.9571% in 20 ms (Manetsch and colleagues, Caltech, atom-presence detection)", "Neutral-Atom Qubits"],
          ],
          "Readout on the main platforms. Error metrics differ between sources (assignment fidelity, SPAM error, imaging fidelity), so the numbers are not directly comparable."
        ),
        p("Read each row for what it measures. Manetsch and colleagues define imaging fidelity as the probability of correctly labelling whether an atom is present, which is not yet a qubit-state readout. Before comparing two readout numbers, check what each source measured."),
      ],
    },
    {
      id: "dispersive-readout",
      heading: "Dispersive readout of a transmon",
      blocks: [
        p("A transmon cannot be read directly: its two states differ by a tiny amount of energy in a circuit held at millikelvin temperatures, and anything strongly coupled to it would also drain its coherence. Instead the qubit is coupled to a microwave resonator, and the resonator is detuned far from the qubit, by Δ = ω_q − ω_r, much larger than the coupling g. In this dispersive regime no energy is exchanged; the two only shift each other’s frequencies."),
        p("Blais, Grimsmo, Girvin and Wallraff, in their review of circuit quantum electrodynamics, write the result for a transmon truncated to two levels as follows (their Eq. 42 and Eq. 43). E_C is the transmon’s charging energy, so that its anharmonicity is roughly −E_C/ħ."),
        math([
          "H_disp ≈ ħω′_r a†a + (ħω′_q/2) σ_z + ħχ a†a σ_z",
          "ω′_r = ω_r − g²/(Δ − E_C/ħ)",
          "ω′_q = ω_q + g²/Δ",
          "χ = −g²(E_C/ħ) / [Δ(Δ − E_C/ħ)]",
        ], "The dispersive Hamiltonian and dressed frequencies from Blais et al., Eqs. 42–43. The frequencies on the right-hand sides are the bare qubit and resonator frequencies."),
        p("Read the last term of H_disp as a resonator frequency that depends on the qubit. With σ_z = ±1 the resonator sits at ω′_r ± χ, and the caption of the review’s Fig. 9 says exactly this: the cavity frequency takes the qubit-state dependent value ω_r ± χ. The two possible resonator frequencies are 2χ apart. A microwave tone sent to the resonator comes back with an amplitude and phase that depend on which of the two it met, and that is the readout."),
        p("The two-level formula χ = g²/Δ, which the superconducting-qubits lesson introduces alongside a transmon correction, overestimates the shift badly for a transmon. The review states that the two-level result fails for transmons because E_C/ħ is small compared with Δ: the third level of the transmon partly cancels the shift from the first two."),
        example(
          "Checking the Blais formula against a published device",
          "Walter and colleagues (ETH Zurich, 2017) report a transmon at ω_q/2π = 6.316 GHz with anharmonicity α/2π = −340 MHz, a readout resonator at ω_r/2π = 4.754 GHz, coupling g/2π = 208 MHz and a measured dispersive shift χ/2π = −7.9 MHz.",
          "Detuning: Δ/2π = 6.316 − 4.754 = 1.562 GHz. Take E_C/h ≈ 0.340 GHz from the anharmonicity.",
          "Blais formula: χ/2π = −(0.208² × 0.340)/(1.562 × (1.562 − 0.340)) = −0.014710/1.908764 = −0.0077064 GHz = −7.71 MHz.",
          "The measured −7.9 MHz is within 3% of this, which is good agreement for a formula that treats the transmon as weakly anharmonic and ignores higher levels.",
          "The naive two-level formula would give g²/Δ = 0.043264/1.562 = 27.7 MHz, the wrong sign and more than three times too large. QuantumAtlas calculation from the reported values.",
        ),
        h3("How many photons the readout may use"),
        p("The dispersive picture holds only while the resonator is lightly populated. Blais and colleagues give a critical photon number (their Eq. 44) that, for the qubit in its ground state, reduces to n_crit = (Δ/2g)². Above it the qubit and resonator start to mix and the simple ω_r ± χ picture breaks down."),
        math([
          "n_crit = (Δ/2g)² = (1562/416)² = 3.7548² = 14.1   (Walter et al. parameters)",
        ], "QuantumAtlas calculation. Walter and colleagues quote n_crit ≈ 13 and drove their resonator with about 2.5 photons, close to n_crit/5."),
        p("More photons mean a bigger signal, but the photon number must stay well below n_crit. Fast readout therefore relies on a large χ, a fast resonator (large κ) and a near-quantum-limited amplifier rather than on power. Walter and colleagues used a Josephson parametric amplifier with a reported efficiency η = 0.66 at 26 dB gain."),
        callout("Sign conventions", "Papers define χ with different signs and sometimes with a factor of two: some write the resonator frequencies as ω_r ± χ (separation 2χ), others as ω_r ± χ/2. Before comparing a χ from two sources, check which Hamiltonian each one writes. The agreement in the worked example holds because both sources use a separation of 2χ."),
      ],
    },
    {
      id: "pointer-states",
      heading: "Pointer states and the χ = κ/2 optimum",
      blocks: [
        p("A resonator driven by a steady tone settles into a coherent state, a field with a definite amplitude and phase. Because the resonator frequency depends on the qubit, the qubit’s two states steer it into two different coherent states, called pointer states. Reading the qubit means telling these two fields apart after they leak out of the resonator at rate κ and pass through the amplifier."),
        p("Here is a small derivation, written for this site, that shows why the best resonator is one whose linewidth matches the dispersive shift. Drive the resonator at the midpoint between its two possible frequencies with strength ε. In the frame of the drive, the qubit in one state sees the resonator detuned by +χ and in the other by −χ. The steady-state fields are then:"),
        math([
          "α± = ε / (κ/2 ± iχ)",
          "n̄ = |α±|² = |ε|² / (κ²/4 + χ²)        (same mean photon number for both)",
          "|α₊ − α₋|² = 4 n̄ χ² / (κ²/4 + χ²)",
          "signal rate ∝ κ |α₊ − α₋|² = 4 n̄ κ χ² / (κ²/4 + χ²)",
        ], "Steady-state pointer states for a midpoint drive. The output field is √κ times the intracavity field, so the information leaving per unit time scales with κ|α₊ − α₋|²."),
        p("At a fixed photon number n̄ (which is what n_crit limits) and a fixed χ, the signal rate is κ/(κ²/4 + χ²) times a constant. Setting its derivative with respect to κ to zero gives κ²/4 = χ², so κ = 2χ, or χ = κ/2. At that point the two pointer states sit 90° apart in phase, since each is rotated by arctan(2χ/κ) = 45° from the drive in opposite directions."),
        table(
          ["κ/χ", "Relative signal rate (4n̄κχ²/(κ²/4 + χ²), χ = 1, n̄ = 1)", "Angle between pointer states"],
          [
            ["0.5", "1.882", "151.9°"],
            ["1", "3.200", "126.9°"],
            ["2 (χ = κ/2)", "4.000 (maximum)", "90.0°"],
            ["3", "3.692", "67.4°"],
            ["4", "3.200", "53.1°"],
            ["8", "1.882", "28.1°"],
          ],
          "Signal rate against resonator linewidth at fixed photon number and fixed χ. A numerical scan of κ/χ from 0.01 to 20 places the maximum at 2.0000. QuantumAtlas calculation."
        ),
        p("Walter and colleagues state the same result: for times well into the steady state, their integrated signal is maximised at |χ/κ_eff| = 0.5, independent of all other parameters. They then deliberately chose |χ/κ_eff| ≈ 0.2 (χ/2π = −7.9 MHz against κ_eff/2π = 37.5 MHz, a ratio of 0.21) because the steady-state optimum is not the best choice when the whole measurement lasts under 50 ns: a faster resonator fills and empties sooner, which helps more than the extra separation when the window is that short."),
        p("A large κ also lets the qubit leak energy through the resonator, the Purcell effect covered in the superconducting-qubits lesson. Blais and colleagues give the rate as γ_κ = (g/Δ)²κ and note that Purcell filters decouple κ from the qubit’s relaxation rate."),
      ],
    },
    {
      id: "iq-plane",
      heading: "IQ blobs, thresholds and signal-to-noise",
      blocks: [
        p("The field leaving the resonator is amplified, mixed down to a lower frequency and digitised. Its two quadratures, called I (in phase) and Q (quadrature), are integrated over the measurement window to give one point in a plane for each shot. Prepare |0⟩ a few thousand times and the points form a cloud; prepare |1⟩ and they form a second cloud elsewhere. Because the noise added by the amplifier chain is Gaussian to a good approximation, each cloud is a round two-dimensional Gaussian blob."),
        p("To classify a shot, draw the perpendicular bisector of the line joining the two blob centres and report whichever side the point lands on. Only the component along the joining line matters, so the problem reduces to one dimension: two Gaussians with the same width σ whose centres are a distance d apart. Define the signal-to-noise ratio as SNR = d/σ. A shot is misread when noise carries it more than d/2 past its own centre."),
        math([
          "P(error per state) = ½ erfc( d / (2√2 σ) ) = ½ erfc( SNR / (2√2) )",
          "assignment fidelity  F = 1 − P(1|0) − P(0|1) = 1 − erfc( SNR / (2√2) )",
        ], "Overlap error for two equal Gaussian blobs and a threshold halfway between them. Here the blobs alone are modelled: no decay and no state changes."),
        table(
          ["SNR = d/σ", "Error per state", "F = 1 − P(1|0) − P(0|1)"],
          [
            ["1", "0.309", "0.383"],
            ["2", "0.159", "0.683"],
            ["3", "0.0668", "0.866"],
            ["4", "0.0228", "0.9545"],
            ["5", "6.2 × 10⁻³", "0.9876"],
            ["6", "1.35 × 10⁻³", "0.9973"],
            ["7", "2.3 × 10⁻⁴", "0.99953"],
            ["8", "3.2 × 10⁻⁵", "0.999937"],
          ],
          "Gaussian overlap error against SNR. A Monte Carlo run with two million shots per state at SNR = 4 gave 0.02272 and 0.02285 against the exact 0.02275. QuantumAtlas calculation in NumPy."
        ),
        p("The error falls faster than exponentially once SNR passes about 4, which is why readout engineers fight for every decibel of amplifier efficiency. Reaching an error of 10⁻³ per state needs SNR ≈ 6.18; reaching 10⁻⁴ needs about 7.44."),
        h3("Integration time"),
        p("Integrating for longer helps because the separation between the blob centres grows in proportion to the window length τ while the accumulated noise grows only as √τ. So, in the steady state, SNR grows as √τ. The table below is an illustration I chose: a readout that reaches SNR = 3 after 50 ns."),
        table(
          ["Window τ", "SNR (∝ √τ)", "Overlap error per state"],
          [
            ["25 ns", "2.12", "0.144"],
            ["50 ns", "3.00", "0.0668"],
            ["100 ns", "4.24", "0.0170"],
            ["200 ns", "6.00", "1.35 × 10⁻³"],
            ["400 ns", "8.49", "1.1 × 10⁻⁵"],
            ["800 ns", "12.0", "≈ 1 × 10⁻⁹"],
          ],
          "Illustrative scaling of overlap error with integration time, ignoring qubit decay. QuantumAtlas calculation."
        ),
        p("Taken alone, this table says that longer is always better. That is wrong for |1⟩, which decays the whole time; the next section adds decay and finds an optimum window."),
        callout("What the blobs do not show", "Shots in which the qubit relaxes partway through the window land between the two blobs, forming a streak from |1⟩ towards |0⟩. The Gaussian formula describes only amplifier noise and has no such streak."),
      ],
    },
    {
      id: "decay-during-readout",
      heading: "Decay during the window, and the 1 → 0 asymmetry",
      blocks: [
        p("Relaxation goes one way: |1⟩ decays to |0⟩ with time constant T1, and |0⟩ does not spontaneously rise to |1⟩ at millikelvin temperatures, apart from a small residual thermal population. A qubit read while it decays therefore produces asymmetric errors: P(0|1) grows with the window, P(1|0) does not."),
        diagram("t1-decay", "Left: the excited-state population decays exponentially and has fallen to 37% at t = T1. A readout window is a small slice at the start of this curve, and the decay within that slice is the source of 1 → 0 readout errors. Right: a Ramsey signal whose envelope decays with T2, which does not affect a computational-basis readout."),
        p("A simple model, written for this site, makes the effect concrete. Let the integrated signal be +1 while the qubit is in |1⟩ and −1 after it decays, averaged over the window. A qubit that decays at time t_d < τ gives an average (2t_d − τ)/τ, which is below the threshold of zero whenever t_d < τ/2. Without amplifier noise the decay error is therefore P(t_d < τ/2) = 1 − e^(−τ/(2T1)). With noise, shots that decay a little after τ/2 can still be misread and shots that decay a little before can still be read correctly, so the error lies between 1 − e^(−τ/(2T1)) and 1 − e^(−τ/T1)."),
        example(
          "How much of a published readout error is T1 decay?",
          "Walter and colleagues report, for a 56 ns window on a qubit with T1 = 7.6 µs, a normalised excited-state error of 0.96% and a ground-state error of 0.23%, and they state that the limited lifetime accounts for 76% of the excited-state error, with transition errors growing roughly as 1 − e^(−τ/T1).",
          "76% of 0.96% is 0.730%. The decay probability over the full window is 1 − e^(−56/7600) = 1 − e^(−0.007368) = 0.734%.",
          "So the decay term alone is about three times the whole ground-state error, which is exactly the 1 → 0 asymmetry. QuantumAtlas calculation from the reported values.",
        ),
        h3("Overlap and decay together give an optimum"),
        p("Combine the two effects: overlap error falls with τ, decay error rises with τ. I computed both in NumPy for an illustrative qubit with T1 = 10 µs and the SNR = 3 at 50 ns readout from the previous table, by integrating the Gaussian error over the exponential distribution of decay times. A Monte Carlo run with 400,000 trajectories per point agreed to within its statistical scatter."),
        table(
          ["Window τ", "P(1|0)", "P(0|1)", "Average error"],
          [
            ["50 ns", "0.0668", "0.0690", "0.0679"],
            ["100 ns", "0.0169", "0.0218", "0.0194"],
            ["150 ns", "0.0047", "0.0121", "0.0084"],
            ["200 ns", "0.0013", "0.0113", "0.0063"],
            ["300 ns", "1.2 × 10⁻⁴", "0.0150", "0.0076"],
            ["400 ns", "1.1 × 10⁻⁵", "0.0198", "0.0099"],
            ["800 ns", "≈ 1 × 10⁻⁹", "0.0392", "0.0196"],
          ],
          "Illustrative readout with T1 = 10 µs and SNR ∝ √τ (SNR = 3 at 50 ns). A scan in 10 ns steps puts the optimum at τ = 210 ns with an average error of 0.63%. QuantumAtlas calculation."
        ),
        p("Past the optimum, almost all of the error is P(0|1). Raising T1 helps but does not remove the trade-off: repeating the scan with T1 = 68 µs, the mean T1 Google Quantum AI’s spec sheet lists for its error-correction chip, moves the optimum to about 290 ns with an average error of 0.12%. The practical routes to a better readout are a larger SNR per unit time (larger χ, matched κ, a better amplifier) so that the optimum moves to shorter windows, or tricks that protect the excited state during readout, such as first moving the |1⟩ population to |2⟩ so that one decay step does not yet look like |0⟩."),
        callout("The other asymmetry", "Residual thermal population works in the opposite direction: a qubit that should start in |0⟩ but sits in |1⟩ will be read, correctly, as 1, and that counts as a 0 → 1 error. In the illustrative SNR = 4 readout, a 1% residual excited population raises P(1|0) from 2.3% to 3.2%. Readout cannot tell a preparation error from a measurement error, which is why the two are usually lumped together as SPAM."),
      ],
    },
    {
      id: "assignment-matrix",
      heading: "The assignment matrix for one and two qubits",
      blocks: [
        p("From here on the physics is summarised by a table of numbers. For one qubit, prepare |0⟩ many times and record the fraction of 1s, then prepare |1⟩ and record the fraction of 0s. Write ε₀ = P(read 1 | prepared 0) and ε₁ = P(read 0 | prepared 1). Nation, Kang, Sundaresan and Gambetta call the resulting matrix the assignment matrix A, with columns for the ideal outcome and rows for the noisy one, so each column sums to one. Other sources call it the confusion matrix or the readout transfer matrix."),
        math([
          "A = [ 1 − ε₀     ε₁   ]        p_observed = A · p_true",
          "    [   ε₀     1 − ε₁ ]",
          "illustration: ε₀ = 0.03, ε₁ = 0.06  →  A = [[0.97, 0.06], [0.03, 0.94]]",
        ], "Single-qubit assignment matrix. The illustrative values make ε₁ twice ε₀, the asymmetry the previous section explains."),
        p("Two figures of merit are built from the same two numbers, and they differ by a factor of two in the error. Walter and colleagues use the assignment fidelity F = 1 − P(e|g) − P(g|e) (their Eq. 1): for the illustration, F = 1 − 0.03 − 0.06 = 0.91. Quantinuum’s documentation defines its SPAM error as the average of the |0⟩ and |1⟩ preparation experiments, which corresponds to an average fidelity 1 − (ε₀ + ε₁)/2 = 0.955. The same device can honestly be described as 91% or 95.5% accurate."),
        h3("Two qubits and the tensor product"),
        p("For two qubits there are four preparations and four outcomes, so A is 4 × 4. If each qubit’s readout errs independently of the other, the matrix is the Kronecker product of the single-qubit matrices. Nation and colleagues write the n-qubit version as A = S_(N−1) ⊗ … ⊗ S_0, which they call the tensored approximation. The order of the factors follows Qiskit’s convention, with qubit 0 rightmost."),
        diagram("bit-order", "Qiskit bit ordering: in a printed bitstring the rightmost character is qubit 0. A circuit with X on qubit 1 prints the key 010, whose integer value is 2. Rows and columns of a two-qubit assignment matrix are indexed the same way, 00, 01, 10, 11, with the left character for qubit 1."),
        math([
          "A₂ = A ⊗ A   (same illustrative A on both qubits; rows = read q1q0, columns = prepared q1q0)",
          "          00       01       10       11",
          "00   [ 0.9409   0.0582   0.0582   0.0036 ]",
          "01   [ 0.0291   0.9118   0.0018   0.0564 ]",
          "10   [ 0.0291   0.0018   0.9118   0.0564 ]",
          "11   [ 0.0009   0.0282   0.0282   0.8836 ]",
        ], "Two-qubit tensored assignment matrix, computed with numpy.kron. Each column sums to 1."),
        p("Each entry is a product of single-qubit probabilities. Preparing 11 and reading 00 needs both qubits to fail, 0.06 × 0.06 = 0.0036. Preparing 11 and reading 11 needs both to succeed, 0.94² = 0.8836. Note how the diagonal entry falls with the number of 1s in the prepared string, because ε₁ > ε₀."),
        h3("When the shortcut fails, and what it saves"),
        p("Independence is an assumption. Readout resonators that share a feedline, amplifier saturation, and crosstalk between neighbouring readout tones can all make one qubit’s error depend on another qubit’s state. Nation and colleagues include an eight-qubit experiment with correlated errors, and van den Berg, Minev and Temme’s TREX paper uses simulated correlated pair errors precisely because real devices can have them. The full matrix captures everything but its size grows as 4ⁿ."),
        table(
          ["Qubits n", "Preparations for the full A (2ⁿ)", "Entries of the full A (4ⁿ)", "Memory for full A in double precision"],
          [
            ["5", "32", "1,024", "8 kB"],
            ["10", "1,024", "1,048,576", "8.4 MB"],
            ["20", "1,048,576", "≈ 1.1 × 10¹²", "8.8 TB"],
            ["42", "≈ 4.4 × 10¹²", "≈ 1.9 × 10²⁵", "≈ 1.5 × 10²⁶ bytes"],
          ],
          "Cost of the full assignment matrix. Even a single probability vector over 42 qubits in single precision takes 2⁴² × 4 bytes = 16 TiB, the figure Nation and colleagues quote. QuantumAtlas calculation."
        ),
        p("The tensored model needs only the 2n numbers ε₀ and ε₁ for each qubit. If the errors really are independent, two calibration circuits suffice in principle, all qubits in |0⟩ and all in |1⟩; that observation is mine, while Nation and colleagues state that the tensored model can be calibrated with at most O(N) circuits. Practical schemes sit in between, adding correlations only for pairs of qubits known to interfere."),
      ],
    },
    {
      id: "mitigation-by-inversion",
      heading: "Mitigation by inversion, worked by hand",
      blocks: [
        p("If p_observed = A · p_true, the obvious repair is p_true ≈ A⁻¹ · p_observed. The simulator on this site is noiseless, so it cannot show readout error itself. What it can do is produce a known distribution; the readout errors are then applied by hand from the stated matrix, exactly as a calibration would describe a real device."),
        circuit({
          title: "A known 80/20 distribution for the mitigation example",
          n: 1,
          cols: [[g.RY(0, TH80)]],
          shots: 1024,
          predict: "RY(θ) with θ = 2·arccos(√0.8) = 0.92730 rad turns |0⟩ into cos(θ/2)|0⟩ + sin(θ/2)|1⟩. What fraction of the 1,024 shots should read 0?",
          explain: "P(0) = cos²(0.46365) = 0.8 and P(1) = 0.2, checked in NumPy, so about 819 shots read 0 and 205 read 1, with binomial scatter of about ±13. A real device with ε₀ = 0.03 and ε₁ = 0.06 would shift the expected split to 0.788/0.212; the worked example below applies that by hand. The simulator itself adds no readout error. QuantumAtlas simulation.",
        }),
        example(
          "One qubit: from noisy counts back to 0.8/0.2",
          "True distribution (0.8, 0.2). With A = [[0.97, 0.06], [0.03, 0.94]], the expected observed distribution is (0.97 × 0.8 + 0.06 × 0.2, 0.03 × 0.8 + 0.94 × 0.2) = (0.788, 0.212).",
          "Inverse: det A = 0.97 × 0.94 − 0.06 × 0.03 = 0.91, so A⁻¹ = (1/0.91)[[0.94, −0.06], [−0.03, 0.97]] = [[1.03297, −0.06593], [−0.03297, 1.06593]]. Applied to (0.788, 0.212) it returns (0.8, 0.2) exactly.",
          "Now use finite counts. A seeded random draw of 1,024 shots from (0.788, 0.212) gave 816 zeros and 208 ones, observed (0.79688, 0.20313). Mitigated: (0.80975, 0.19025).",
          "The mitigated value is off by 0.0098, inside the statistical scatter. The binomial standard deviation of the observed P(0) is √(0.788 × 0.212/1024) = 0.0128, and inversion enlarges it by 1/0.91 to 0.0140. Mitigation removes the bias, not the shot noise, and it makes the shot noise slightly worse.",
        ),
        h3("Two qubits, with bit order"),
        circuit({
          title: "Two qubits: X on q1, the 80/20 rotation on q0",
          n: 2,
          cols: [[g.X(1), g.RY(0, TH80)]],
          shots: 1024,
          predict: "q1 is flipped to |1⟩ and q0 gets the same RY as before. Results print with q0 as the rightmost bit. Which two keys appear, and with what probabilities?",
          explain: "Keys 10 with probability 0.8 and 11 with probability 0.2, checked in NumPy; 00 and 01 never appear. The left character is q1, which is always 1, and the right character is q0. The worked example below applies a tensored assignment matrix to this distribution by hand; the simulator itself adds no readout error. QuantumAtlas simulation.",
        }),
        example(
          "Two qubits: inversion produces negative entries",
          "Give the qubits different illustrative errors: q0 has ε₀ = 0.03, ε₁ = 0.06 as before; q1 has ε₀ = 0.02, ε₁ = 0.05. The tensored matrix is A₂ = A_q1 ⊗ A_q0, and its inverse is A_q1⁻¹ ⊗ A_q0⁻¹ (checked numerically).",
          "Expected observed distribution over (00, 01, 10, 11): (0.0394, 0.0106, 0.7486, 0.2014), or about 40, 11, 767 and 206 shots out of 1,024. Readout errors have created two outcomes that the circuit never produces.",
          "A seeded draw gave counts (33, 10, 782, 199). Applying A₂⁻¹ gives (−0.0084, −0.0002, 0.8171, 0.1916). The entries still sum to 1, but two of them are negative.",
          "This is not a bug. The draw happened to contain fewer 00 shots (33) than the 40 that readout error alone would produce from the true distribution, so the inversion ‘removes’ more than was there. Repeating the draw 10,000 times, 78% of runs gave at least one negative entry.",
        ),
        p("The negative numbers are called quasi-probabilities. They are not a failure of the method but a property of any linear correction applied to noisy data: whenever a true probability is zero or tiny, shot noise will push its estimate below zero about half the time per entry. For a prepared |00⟩ with the illustrative A on both qubits, the expected number of 11 readings in 1,024 shots is only 0.92, zero 11 counts occurs with Poisson probability e^(−0.92) = 0.40, and in 10,000 simulated runs 93% of the mitigated vectors had a negative entry."),
        p("A second cause is a stale calibration. Suppose a Bell state (|00⟩ + |11⟩)/√2 is read on a day when the device’s errors have improved to ε₀ = 0.02 and ε₁ = 0.04 on both qubits, but the correction still uses yesterday’s 0.03 and 0.06. Even with infinitely many shots the mitigated vector is (0.5113, −0.0168, −0.0168, 0.5223): over-correction, with negative entries and a lopsided 00/11 split, from a calibration that drifted."),
        h3("What to do with negative entries"),
        p("Nation and colleagues list the options. One is to keep the quasi-probabilities and use them only to compute expectation values, which stay unbiased. Another is to find the closest true probability distribution. Constrained least squares does that but, they note, runs orders of magnitude longer than direct solving; the closest distribution in the ordinary Euclidean sense can instead be found in linear time. For the two-qubit draw above, the Euclidean projection onto the set of probability vectors gives (0, 0, 0.8127, 0.1873), which is close to the true (0, 0, 0.8, 0.2)."),
        h3("The price in shots"),
        p("Inversion amplifies noise, and the amplification grows with the number of qubits. Nation and colleagues bound the standard deviation of a mitigated observable by √(M/s) for s shots, with the overhead M = ‖A⁻¹‖₁², the squared largest absolute column sum of the inverse. For a tensored matrix the norm multiplies across qubits."),
        table(
          ["Qubits (all with ε₀ = 0.03, ε₁ = 0.06)", "Overhead M = ‖A⁻¹‖₁²"],
          [
            ["1", "1.281"],
            ["5", "3.45"],
            ["10", "11.9"],
            ["20", "142"],
            ["50", "≈ 2.4 × 10⁵"],
          ],
          "For one qubit, ‖A⁻¹‖₁ = max(1.0659, 1.1319) = 1.1319, so M = 1.2811; n qubits give 1.2811ⁿ. QuantumAtlas calculation."
        ),
        callout("A check that costs nothing", "Before trusting a mitigated result, run the same correction on a circuit whose answer you know exactly, such as the two-qubit widget above. If the mitigated 00 and 01 entries are not consistent with zero within their statistical error, the calibration has drifted or the errors are correlated."),
      ],
    },
    {
      id: "m3-and-trex",
      heading: "Scaling up: M3 and TREX",
      blocks: [
        p("Full inversion stops being practical somewhere in the teens of qubits. Nation and colleagues report that the tensored and least-squares methods in Qiskit Ignis broke down or became too slow beyond 14 qubits. Two IBM methods avoid building A⁻¹ at all, by different routes."),
        h3("M3: work only where the data are"),
        p("Matrix-free Measurement Mitigation (M3) starts from a simple observation: a run of a few thousand shots on 42 qubits can only produce a few thousand distinct bitstrings, not 2⁴². Nation and colleagues restrict the correction to the subspace of bitstrings actually observed, renormalise the columns of that reduced matrix, and optionally keep only entries between strings within a small Hamming distance D of each other. The matrix entries are computed on the fly from the single-qubit calibrations, and iterative solvers (GMRES or BiCGSTAB, with a Jacobi preconditioner) need only products with the matrix, never the matrix itself."),
        table(
          ["Quantity reported by Nation et al.", "Value"],
          [
            ["12-qubit test: bitstrings in the reduced subspace", "at most 371, 9% of the full 4,096"],
            ["12-qubit test: time per circuit, Qiskit Ignis vs M3", "about 3 s vs at most about 7 ms"],
            ["42-qubit GHZ on IBM Quantum Brooklyn: M3 mitigation time", "at most 1.2 s"],
            ["Memory: sparse matrix to D = 3 vs M3 iterative method", "580.5 PiB vs about 1 MiB"],
            ["Agreement of direct, iterative and D = 3 solutions", "to about 10⁻⁵"],
          ],
          "Numbers as reported by Nation, Kang, Sundaresan and Gambetta (IBM Quantum, 2021), 8,192 shots per circuit."
        ),
        h3("TREX: make the error symmetric, then divide"),
        p("Twirled readout error extinction (TREX) comes from van den Berg, Minev and Temme. Before each measurement, apply X to a random subset of qubits, then flip those bits back in software. With no noise this changes nothing. With noise, averaging over the random flips turns any readout error into one that is diagonal in the basis of Pauli-Z strings: each expectation value ⟨Z_S⟩ is simply multiplied by a factor λ_S. The paper requires no model of the noise and no independence between qubits; the only requirement it states is that the circuit can start in the all-zero state. The factors are calibrated by running the same twirled measurement on |0…0⟩, where every ⟨Z_S⟩ should be 1."),
        example(
          "TREX on the 80/20 qubit",
          "True ⟨Z⟩ = P(0) − P(1) = 0.8 − 0.2 = 0.6.",
          "Without twirling, the asymmetric A biases ⟨Z⟩ in two ways at once: ⟨Z⟩_noisy = (1 − ε₀ − ε₁)⟨Z⟩ + (ε₁ − ε₀) = 0.91 × 0.6 + 0.03 = 0.576. A scale factor and an offset.",
          "Twirling averages A with XAX, giving a symmetric matrix [[0.955, 0.045], [0.045, 0.955]]. Now ⟨Z⟩_twirled = 0.91 × 0.6 = 0.546: the offset is gone and only the factor λ_Z = 1 − ε₀ − ε₁ = 0.91 remains.",
          "Calibration on |0⟩ with the same twirling returns 0.91. Dividing, 0.546/0.91 = 0.600. For Z⊗Z on two such qubits the factor is 0.91² = 0.8281, and a twirled Bell-state measurement of ⟨ZZ⟩ returns 0.8281 before correction and 1 after. QuantumAtlas calculation.",
        ),
        p("The cost is again in shots. Dividing by λ scales the statistical error by 1/λ, so the number of shots for a fixed precision grows as 1/λ². With λ = 0.91 per qubit, a weight-10 Z string needs 6.6 times the shots and a weight-30 string 287 times. The TREX paper gives the corresponding worst case for 30 qubits with a 1% flip probability: the diagonal factors stay at least 1 − 2 × 30 × 0.01 = 0.4."),
        p("IBM’s documentation describes TREX as mitigating measurement errors for the estimation of Pauli observable expectation values, notes a small overhead from the calibration circuits, and lists three ways to enable it: Qiskit Mitigation, the measure_mitigation option of the IBM Quantum Estimator, or the Estimator’s resilience level. The same page lists M3 under managing noise for sampling results. The division of labour follows from the methods: TREX corrects expectation values, which is what the Estimator returns, while M3 corrects distributions of bitstrings, which is what a Sampler returns."),
      ],
    },
    {
      id: "spam-vs-gates",
      heading: "SPAM errors versus gate errors",
      blocks: [
        p("State preparation and measurement (SPAM) errors happen once per qubit per run; gate errors accumulate with every gate. Quantinuum’s documentation measures SPAM by preparing |0⟩ or |1⟩, measuring, and counting wrong answers, reporting the average of the two experiments. Benchmarking methods such as randomized benchmarking are designed so that SPAM errors only change the offset of the fitted decay curve, not its rate; the gate-fidelity lesson covers that."),
        table(
          ["Reported value", "Willow, error-correction chip (Google Quantum AI)", "H2 (Quantinuum, typical)"],
          [
            ["Single-qubit gate error", "0.035%", "3 × 10⁻⁵"],
            ["Two-qubit gate error", "0.33%", "1 × 10⁻³"],
            ["Measurement or SPAM error", "0.77% (measurement)", "1 × 10⁻³ (SPAM)"],
          ],
          "Company-reported values: Willow spec sheet (December 2024) and H2 data sheet (version 4.00, September 2025). Metrics are defined differently by the two companies."
        ),
        example(
          "Where the error budget goes in a 20-qubit circuit",
          "Illustrative circuit: 100 single-qubit gates, 40 two-qubit gates, all 20 qubits measured once at the end.",
          "With Willow’s listed means: gates succeed with probability 0.99965¹⁰⁰ × 0.9967⁴⁰ = 0.846, measurements with 0.9923²⁰ = 0.857. Readout costs as much as all the gates together.",
          "With H2’s typical values: gates 0.958, measurements 0.999²⁰ = 0.980. QuantumAtlas calculation, treating errors as independent, which is a simplification.",
        ),
      ],
    },
    {
      id: "mid-circuit",
      heading: "Mid-circuit measurement, reset and QND",
      blocks: [
        p("Error correction measures ancilla qubits in the middle of a computation, resets them and measures again. That asks more of readout than a final measurement does. The qubit must end in the state reported (QND), the readout light or microwaves must not disturb neighbours, and reset must remove leaked population. The Willow spec sheet lists multi-level reset and leakage removal, and its two measurement figures differ in kind: 0.77% for repeated measurement of measure qubits, 0.67% for terminal measurement of all qubits."),
        p("Sank and colleagues showed that dispersive readout with too many resonator photons can cause measurement-induced state transitions, including transitions out of the qubit subspace, resonant in photon number and driven by terms the rotating-wave approximation drops. Walter and colleagues put a bound of under 0.23% on measurement-induced errors in their 56 ns readout. On ion traps the analogous concern is scattered light: Quantinuum quantifies mid-circuit crosstalk as the decay of an unmeasured qubit while a neighbour is measured or reset repeatedly."),
        example(
          "Why syndrome readout errors cannot be ignored",
          "A distance-d surface code has d² − 1 measure qubits. With a 0.77% error each, the chance that at least one syndrome bit is wrong in a round is 1 − 0.9923⁸ = 6.0% for d = 3, 16.9% for d = 5 and 31.0% for d = 7 (48 measure qubits).",
          "Treating every syndrome change as a data error would be fatal, so decoders compare successive rounds: a lone flip that reverts in the next round points to a measurement error. This is why the surface-code lesson works with detection events across time, not single snapshots. QuantumAtlas calculation.",
        ),
        p("Neutral-atom imaging shows the speed–fidelity trade-off in its plainest form. Manetsch and colleagues report 99.99374% fidelity and 99.98952% survival for an 80 ms image, but 99.9571% fidelity and 99.176% survival at 20 ms. Across an array of 6,100 atoms that is about 0.4 labelling errors and 0.6 lost atoms per image at 80 ms, against 2.6 errors and 50 losses at 20 ms."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        p("Each answer is worked in full; every number was checked in NumPy 2.5.3."),
        check(
          ["Use the Blais formula for g/2π = 120 MHz, Δ/2π = 1.2 GHz, E_C/h = 250 MHz. Find χ/2π and n_crit.", "χ = −0.12² × 0.25/(1.2 × 0.95) GHz = −0.0036/1.14 = −3.16 MHz. n_crit = (1200/240)² = 25."],
          ["At fixed photon number, a resonator has κ = 4χ. By how much does its signal rate fall short of the optimum?", "Rate ∝ κ/(κ²/4 + χ²) = 4/(4 + 1) = 0.8 against 2/(1 + 1) = 1 at κ = 2χ, so 20% lower (3.2 against 4.0 in the table)."],
          ["What SNR gives an overlap error of 10⁻³ per state, and how long must the illustrative readout (SNR = 3 at 50 ns) integrate to reach it?", "½ erfc(SNR/2√2) = 10⁻³ at SNR = 6.18. SNR ∝ √τ, so τ = 50 × (6.18/3)² = 212 ns, ignoring decay."],
          ["T1 = 50 µs and a 400 ns window. Bracket the decay contribution to P(0|1).", "Between 1 − e^(−0.2/50) = 0.40% and 1 − e^(−0.4/50) = 0.80%."],
          ["ε₀ = 0.02, ε₁ = 0.05 and you observe P(0) = 0.70. Find the mitigated distribution.", "det A = 0.98 × 0.95 − 0.05 × 0.02 = 0.93. P(0) = (0.95 × 0.70 − 0.05 × 0.30)/0.93 = 0.6989, P(1) = 0.3011."],
          ["Both qubits have ε₀ = 0.02, ε₁ = 0.04, independently. Find P(read 01 | prepared 00), P(read 00 | prepared 11) and P(read 11 | prepared 11).", "0.98 × 0.02 = 0.0196; 0.04² = 0.0016; 0.96² = 0.9216."],
          ["Why can mitigated counts contain negative entries, and what are two remedies?", "Inversion is linear and subtracts the expected leakage into each outcome; with shot noise or a drifted calibration it can subtract more than was observed. Keep the quasi-probabilities and compute only expectation values, or project onto the nearest probability distribution."],
          ["Find M = ‖A⁻¹‖₁² for ε₀ = 0.02, ε₁ = 0.04 per qubit, and for 30 such qubits.", "A⁻¹ = (1/0.94)[[0.96, −0.04], [−0.02, 0.98]]; column sums 1.0426 and 1.0851, so M = 1.0851² = 1.177 for one qubit and 1.0851⁶⁰ = 134 for 30."],
          ["Under TREX each qubit has a symmetric flip probability of 1.5%. A twirled ⟨ZZZ⟩ reads 0.80. Correct it.", "λ = (1 − 2 × 0.015)³ = 0.97³ = 0.9127, so ⟨ZZZ⟩ ≈ 0.80/0.9127 = 0.877."],
          ["A distance-5 surface code (24 measure qubits) has 0.5% syndrome error. How many wrong syndrome bits are expected in 10 rounds?", "24 × 10 × 0.005 = 1.2, and only 0.995²⁴ = 88.7% of rounds are free of them, so decoding must handle measurement errors."],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Circuit Quantum Electrodynamics",
      url: "https://ar5iv.labs.arxiv.org/html/2005.12667",
      publisher: "arXiv (Blais, Grimsmo, Girvin and Wallraff), HTML full text of arXiv:2005.12667",
      note: "Opened 21 December 2026, together with the PDF at arxiv.org/pdf/2005.12667. Checked the dispersive Hamiltonian and Eq. 43 (ω′_r = ω_r − g²/(Δ − E_C/ħ), ω′_q = ω_q + g²/Δ, χ = −g²(E_C/ħ)/[Δ(Δ − E_C/ħ)], with bare frequencies on the right-hand sides), Eq. 44 (n_crit reducing to (Δ/2g)² for the ground state), the Fig. 9 caption saying the cavity frequency takes the qubit-state dependent value ω_r ± χ, the statement that the two-level χ = g²/Δ fails for transmons, the Purcell rate γ_κ = (g/Δ)²κ and the role of Purcell filters, and the mention of spurious transitions during qubit measurement at rate about n̄γ_Δ.",
    },
    {
      title: "Rapid High-Fidelity Single-Shot Dispersive Readout of Superconducting Qubits",
      url: "https://arxiv.org/pdf/1701.06933",
      publisher: "arXiv (Walter, Kurpiers, Gasparinetti, Magnard, Potočnik, Salathé, Pechal, Mondal, Oppliger, Eichler and Wallraff, ETH Zurich), full text",
      note: "Opened 21 December 2026. Read the full text for: 98.25% readout fidelity in 48 ns and 99.2% in 88 ns; the definition F = 1 − P(e|g) − P(g|e) (Eq. 1); the statement that the steady-state integrated signal is maximised at |χ/κ_eff| = 0.5 and the choice of about 0.2 for windows under 50 ns; device values ω_q/2π = 6.316 GHz, α/2π = −340 MHz, ω_r/2π = 4.754 GHz, g/2π = 208 MHz, χ/2π = −7.9 MHz, κ_eff/2π = 37.5 MHz, T1 = 7.6 µs, n_crit ≈ 13 and about 2.5 drive photons; amplifier efficiency η = 0.66 at 26 dB gain; normalised errors of 0.23% (ground) and 0.96% (excited) at 56 ns, with T1 accounting for 76% of the excited-state error and transition errors growing roughly as 1 − e^(−τ/T1); and measurement-induced errors below 0.23%.",
    },
    {
      title: "Measurement-induced state transitions in a superconducting qubit: Beyond the rotating wave approximation",
      url: "https://arxiv.org/abs/1606.05721v1",
      publisher: "arXiv (Sank, Chen, Khezri, Kelly, Barends and colleagues, with Korotkov and Martinis), abstract page",
      note: "Opened 21 December 2026. Checked the abstract only: dispersive measurement can induce qubit transitions when the resonator holds many photons, the transitions can leave the qubit subspace and vary resonantly with photon number, and they are attributed to level crossings in the Jaynes–Cummings ladder caused by terms dropped in the rotating-wave approximation.",
    },
    {
      title: "Scalable mitigation of measurement errors on quantum computers",
      url: "https://arxiv.org/pdf/2108.12518",
      publisher: "arXiv (Nation, Kang, Sundaresan and Gambetta, IBM Quantum), full text",
      note: "Opened 21 December 2026. Read the full text for: the assignment matrix with columns as ideal and rows as noisy outcomes; the tensored approximation as a Kronecker product of 2 × 2 calibration matrices, calibrated with at most O(N) circuits; M3’s reduced subspace of observed bitstrings with renormalised columns, Hamming-distance truncation, matrix-free GMRES or BiCGSTAB with a Jacobi preconditioner; negative quasi-probabilities and the options of using them for expectation values, slow constrained least squares, or a linear-time nearest distribution; the overhead M = ‖A⁻¹‖₁² with σ ≤ √(M/s); and the reported numbers (Ignis limits beyond 14 qubits, at most 371 bitstrings or 9% at 12 qubits, about 3 s versus about 7 ms per circuit, 1.2 s at 42 qubits on IBM Quantum Brooklyn, 16 TiB for a 2⁴² vector, 580.5 PiB versus about 1 MiB, agreement to about 10⁻⁵, 8,192 shots).",
    },
    {
      title: "Model-free readout-error mitigation for quantum expectation values",
      url: "https://arxiv.org/pdf/2012.09738",
      publisher: "arXiv (van den Berg, Minev and Temme, IBM Quantum), full text",
      note: "Opened 21 December 2026. Read the full text for: random X bit flips before measurement tracked classically; the twirled noise map being diagonal so that each Z-string expectation is scaled by a single factor; calibration with the identity circuit on the zero state and division of the two estimates; no model of the noise and no product structure assumed, the only requirement being initialisation in the zero state; the simulated 12-qubit example with correlated pair errors; and the example that for 30 qubits with a 1% flip probability the diagonal factors are at least 0.4.",
    },
    {
      title: "Error mitigation and suppression techniques",
      url: "https://quantum.cloud.ibm.com/docs/en/guides/error-mitigation-and-suppression-techniques",
      publisher: "IBM Quantum documentation",
      note: "Opened 21 December 2026. Checked that TREX mitigates measurement errors for estimating Pauli observable expectation values by twirled measurements (random X, measurement, classical bit flip) that diagonalise the readout transfer matrix; that the rescaling is learned from random circuits started in the zero state with a small calibration overhead; the three ways to enable it (Qiskit Mitigation, the measure_mitigation option, the Estimator resilience level); and that M3 is listed under managing noise for sampling results.",
    },
    {
      title: "Willow spec sheet",
      url: "https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf",
      publisher: "Google Quantum AI",
      note: "Opened 21 December 2026. Checked the sheet dated 9 December 2024: 105 qubits; for the error-correction chip, single-qubit gate error 0.035%, CZ error 0.33%, measurement error 0.77% (mean, simultaneous, repetitive, measure qubits), multi-level reset and leakage removal, mean T1 68 µs and a 1.1 µs surface-code cycle; for the random-circuit-sampling chip, measurement error 0.67% (terminal, all qubits); and that operation errors are measured with randomized benchmarking techniques and reported as average error.",
    },
    {
      title: "Quantinuum System Model H2 Product Data Sheet",
      url: "https://docs.quantinuum.com/systems/data_sheets/Quantinuum%20H2%20Product%20Data%20Sheet.pdf",
      publisher: "Quantinuum",
      note: "Opened 21 December 2026. Checked version 4.00 of 17 September 2025: 56 qubits of ¹⁷¹Yb⁺; SPAM error 1 × 10⁻³ typical and 5 × 10⁻³ maximum; single-qubit gate infidelity 3 × 10⁻⁵ typical; two-qubit gate infidelity 1 × 10⁻³ typical; mid-circuit measurement cross-talk error 5 × 10⁻⁶ typical.",
    },
    {
      title: "Error Measurements (Quantinuum hardware user guide)",
      url: "https://docs.quantinuum.com/systems/user_guide/hardware_user_guide/error_measurements.html",
      publisher: "Quantinuum documentation",
      note: "Opened 21 December 2026. Checked that SPAM error is measured by preparing |0⟩ or |1⟩ and counting how often the wrong state is returned, that the reported value is the average of the two experiments, and that mid-circuit measurement and reset cross-talk is quantified by the population decay of an unmeasured qubit while many measurement or reset pulses hit a neighbour.",
    },
    {
      title: "A tweezer array with 6100 highly coherent atomic qubits",
      url: "https://arxiv.org/html/2403.12021v4",
      publisher: "arXiv (Manetsch, Nomura, Bataille, Leung, Lv and Endres, Caltech), HTML full text",
      note: "Opened 21 December 2026. Checked fluorescence imaging for 80 ms on a qCMOS camera, the per-site photon histograms with a threshold between empty and filled peaks, imaging fidelity defined as the probability of correctly labelling atomic presence, 99.99374% fidelity and 99.98952% survival for the 80 ms image, and 99.9571% fidelity with 99.176% survival for 20 ms imaging (Fig. 6 caption).",
    },
  ],
};
