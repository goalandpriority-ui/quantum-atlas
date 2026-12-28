import type { DeepProfile } from "../deepTypes";

export const randomizedBenchmarking: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "The decay law A·pᵐ + B and what the founding papers established",
      body: [
        "Write each noisy gate as the ideal Clifford followed by an error channel Λ. A sequence of m random Cliffords C₁, …, C_m followed by the inverse C_inv = (C_m ⋯ C₁)⁻¹ is ideally the identity. With noise, the average over all sequences of length m can be rewritten as m copies of the twirled channel Λ_T = average over Clifford C of C† Λ C. The Clifford group is a unitary 2-design, so this twirl has only two invariant pieces, the identity and the traceless part, and Λ_T is a depolarizing channel: ρ ↦ p·ρ + (1 − p)·I/d. Applying it m times keeps a fraction pᵐ of the traceless part, which is where the exponential comes from.",
        "Preparation and measurement enter only through a fixed initial state and a fixed final measurement, so the average survival probability takes the form F(m) = A·pᵐ + B, with A and B set by SPAM and p set by the gates alone. For perfect SPAM on n qubits, B = 1/d and A = 1 − 1/d, with d = 2ⁿ. The depolarizing parameter p converts to the average error of a Clifford through r = (d − 1)(1 − p)/d, which is the same conversion between a depolarizing channel and its average gate infidelity.",
        "Emerson, Alicki and Życzkowski’s 2005 paper used fully random unitaries and their reversal; its abstract already notes a universal exponential rate of fidelity loss and ties the measurable decrease to the trace of the noise superoperator. Knill and colleagues’ 2008 experiment showed the method works with a small discrete gate set and that state-preparation, first-pulse and measurement errors appear only as a length-independent prefactor. Magesan, Gambetta and Emerson’s 2011 paper made the Clifford group the standard choice and proved, by a perturbative expansion of gate- and time-dependent errors, that the protocol still estimates an average error rate when the variation of the noise between gates is small.",
        "Two later results sharpen what “estimates an average error rate” means. Proctor, Rudinger, Young, Sarovar and Blume-Kohout (2017) showed that the quantity long assumed to be measured, the mean average gate infidelity over the Clifford gates, is not a well-defined property of a physical gate set, because it changes under a change of representation, and that the version usually computed can differ from r by orders of magnitude. They also derived a theory under which the RB decay is a simple exponential for all small errors. Wallman (2018) proved that with arbitrary gate-dependent noise the decay converges exponentially fast to the same single-exponential form, with the deviation captured by one perturbation term that itself decays with m, and that p keeps an operational meaning as the average fidelity of the noise between ideal gates.",
      ],
      bullets: [
        "One qubit: r = (1 − p)/2, floor B = 1/2.",
        "Two qubits: r = 3(1 − p)/4, floor B = 1/4.",
        "n qubits: r = (2ⁿ − 1)(1 − p)/2ⁿ, floor B = 1/2ⁿ.",
        "Interleaved gate C: r_C(est) = (d − 1)(1 − p_C/p)/d, with a bound E given in Eq. 5 of Magesan and colleagues (2012).",
      ],
    },
    {
      heading: "Building the 11,520 two-qubit Cliffords from CZ and single-qubit layers",
      body: [
        "To simulate two-qubit RB on this page, the Clifford group was generated rather than looked up. First the 24 single-qubit Cliffords were found by breadth-first search from H and S, identifying unitaries that differ only by a global phase. The 576 products C_a ⊗ C_b form the local layers. A breadth-first search then grows the group one CZ at a time: every element reachable with k CZ gates, multiplied by CZ and then by each of the 576 local layers, gives the candidates with k + 1 CZ gates. The search stops after three CZ gates with exactly 11,520 distinct elements, the size given by the general formula 2^(n²+2n)·Π(4ʲ − 1) for n = 2.",
        "Each element is stored with its shortest CZ word, so the compilation is minimal in CZ count. The four classes that appear are the familiar ones: local Cliffords (no CZ), CNOT-like (one), iSWAP-like (two) and SWAP-like (three). Their sizes give an average of exactly 1.5 CZ gates and 2.5 local layers per Clifford. The table also shows the average error of each class under this page’s noise model, which makes the gate dependence of the noise visible: a SWAP-like Clifford is about 22 times worse than a local one.",
      ],
      table: {
        caption: "Two-qubit Clifford classes in the CZ compilation used on this page, with the mean average gate infidelity of each class under the illustrative noise model (QuantumAtlas calculation, 28 December 2026).",
        headers: ["CZ gates", "Local layers", "Number of Cliffords", "Share", "Mean infidelity in the model"],
        rows: [
          ["0", "1", "576", "5%", "1.200 × 10⁻³"],
          ["1", "2", "5,184", "45%", "9.860 × 10⁻³"],
          ["2", "3", "5,184", "45%", "1.842 × 10⁻²"],
          ["3", "4", "576", "5%", "2.689 × 10⁻²"],
          ["Average", "2.5", "11,520", "100%", "1.4131 × 10⁻²"],
        ],
      },
      after: [
        "The Clifford average sits slightly below the additive guess 1.5 × 7.487 × 10⁻³ + 2.5 × 1.200 × 10⁻³ = 1.4229 × 10⁻², because errors compose slightly less than additively. Group sizes for more qubits, computed from the same formula, are 92,897,280 for three qubits and about 1.2 × 10¹³ for four, which is why no one enumerates them; experiments sample random Cliffords directly with stabilizer-tableau methods.",
      ],
    },
    {
      heading: "Worked example: two-qubit RB and interleaved CZ under a conditional-phase error",
      body: [
        "Noise model, chosen for illustration: after every local layer each qubit suffers depolarizing noise of strength λ₁ = 1.0 × 10⁻³ (average error 5 × 10⁻⁴ per qubit, 1.200 × 10⁻³ for the two-qubit layer); every CZ is followed by a coherent conditional phase, diag(1, 1, 1, e^(iφ)) with φ = 0.10 rad, and two-qubit depolarizing noise of strength λ₂ = 8.0 × 10⁻³. The phase alone costs 1 − (4 + |3 + e^(iφ)|²)/20 = 1.499 × 10⁻³, the depolarizing part 3λ₂/4 = 6.000 × 10⁻³, and together 7.487 × 10⁻³. Readout flips each bit independently with probability ε = 3%, so the ideal A is (1 − ε)² − 1/4 = 0.6909.",
        "Each compiled Clifford was turned into a 16 × 16 superoperator. For every length m in {1, 2, 4, 8, 16, 24, 32, 48, 64, 96, 128, 160, 200}, 200 random sequences were drawn (seed 28122026), the exact survival probability of each was computed from the density matrix, and the averages were fitted. The interleaved run puts the noisy CZ after every random Clifford and includes it in the inverse. One reference and one interleaved sequence of length 10 were rebuilt gate by gate in Qiskit Aer’s density-matrix simulator with the same noise; the survivals agree to six digits (0.831495 and 0.729480).",
      ],
      table: {
        caption: "Mean survival over 200 random sequences per length, with the least-squares fits. Reference fit: A = 0.6789, p = 0.981204, B = 0.2501. Interleaved fit: A = 0.6781, p_C = 0.969953, B = 0.2501. QuantumAtlas simulation, 28 December 2026.",
        headers: ["Length m", "Reference survival", "Reference fit", "Interleaved survival", "Interleaved fit"],
        rows: [
          ["1", "0.9164", "0.9162", "0.9084", "0.9078"],
          ["4", "0.8785", "0.8794", "0.8512", "0.8502"],
          ["16", "0.7518", "0.7512", "0.6666", "0.6663"],
          ["32", "0.6192", "0.6200", "0.5050", "0.5055"],
          ["64", "0.4505", "0.4517", "0.3465", "0.3463"],
          ["128", "0.3114", "0.3099", "0.2631", "0.2637"],
          ["200", "0.2653", "0.2654", "0.2515", "0.2516"],
        ],
      },
      code: {
        caption: "irb_fit.py: fitting the saved survival data and forming the two estimates. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1 (the data come from check.py, which also uses Qiskit 2.6.3 / Qiskit Aer 0.18.4 for the cross-check). Output: ref A=0.6789 p=0.981204 B=0.2501; inter A=0.6781 p=0.969953 B=0.2501; error per Clifford r = 0.01410; interleaved CZ estimate = 0.00860.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import curve_fit",
          "D = np.load(\"surv.npz\")            # 200 sequences per length",
          "m = D[\"lengths\"]",
          "model = lambda m, A, p, B: A * p**m + B",
          "fit = {}",
          "for name in (\"ref\", \"inter\"):",
          "    y = D[name].mean(axis=1)",
          "    (A, p, B), _ = curve_fit(model, m, y, p0=[0.7, 0.98, 0.25])",
          "    fit[name] = p",
          "    print(f\"{name:5s}  A={A:.4f}  p={p:.6f}  B={B:.4f}\")",
          "d = 4                              # two qubits",
          "r_clifford = (d - 1) * (1 - fit[\"ref\"]) / d",
          "r_cz = (d - 1) * (1 - fit[\"inter\"] / fit[\"ref\"]) / d",
          "print(f\"error per Clifford r     = {r_clifford:.5f}\")",
          "print(f\"interleaved CZ estimate  = {r_cz:.5f}\")",
        ],
      },
      after: [
        "Reading the result. The reference decay gives r = 3(1 − 0.981204)/4 = 1.410 × 10⁻², 0.24% below the true Clifford average of 1.4131 × 10⁻²; the residual is sampling scatter from using 200 sequences instead of the whole group. The floor B = 0.2501 is the two-qubit value 1/4, as it must be for symmetric readout errors. The fitted A = 0.6789 is close to 0.6909 × p = 0.678, because the inverse Clifford adds one more round of noise that the fit books into A. The naive alternative, one minus the survival at m = 1, gives 0.0836, six times the gate error, because it is mostly readout.",
        "For an exact reference, the asymptotic decay rates were also computed without sampling, as the second-largest eigenvalue of the average over all 11,520 Cliffords of the noisy superoperator tensored with the conjugate ideal one. For perfect gates this operator has two eigenvalues equal to 1 (one per irreducible block of the twirl). With noise the top four are 1, 0.981160, 0.0039 and 0.0001: p = 0.981160 gives r = 1.4130 × 10⁻², matching the mean infidelity to four digits, and the third eigenvalue of 0.0039 is the fast-dying correction term in Wallman’s analysis, negligible from m = 2 on. The same calculation for the interleaved sequences gives p_C = 0.969945.",
      ],
    },
    {
      heading: "From error per Clifford to error per CZ: four answers to one question",
      body: [
        "Most hardware papers want a number for the two-qubit gate, not for the Clifford. The simulation knows the true CZ error, 7.487 × 10⁻³, so each common route can be scored. The division rule assumes all error comes from the 1.5 CZ gates; the subtraction rule first removes the 2.5 local layers per Clifford using their separately known error; interleaved RB uses the ratio of decays; and the last row is what a realistic experiment with finite sequences and shots would report.",
      ],
      table: {
        caption: "Ways of turning the two-qubit RB data into a CZ error, compared with the true value 7.487 × 10⁻³ in the illustrative model. QuantumAtlas calculation, 28 December 2026.",
        headers: ["Method", "Formula", "CZ estimate", "Relative to truth"],
        rows: [
          ["Divide by CZ count", "r / 1.5", "9.42 × 10⁻³", "+25.8%"],
          ["Subtract local layers first", "(r − 2.5 × 1.200 × 10⁻³) / 1.5", "7.42 × 10⁻³", "−0.9%"],
          ["Interleaved RB, exact decay rates", "3(1 − p_C/p)/4", "8.57 × 10⁻³", "+14.5%"],
          ["Interleaved RB, 200 sequences per length", "same, fitted", "8.60 × 10⁻³", "+14.9%"],
          ["Interleaved RB, 30 sequences × 200 shots", "same, fitted", "7.73 × 10⁻³ (95%: 6.81–8.73 × 10⁻³)", "+3.2%, interval includes truth"],
        ],
      },
      after: [
        "Three lessons follow. Dividing by the gate count overstates the CZ error whenever single-qubit gates are not free. Subtraction works well here because the model’s errors are nearly additive and the local error was known exactly; a real experiment must measure it, usually with separate single-qubit RB, and inherits that uncertainty. Interleaved RB is biased upward by the coherent part of the error, and in a realistic experiment that bias (+15%) is smaller than the statistical interval (about ±12%), so a single run would not reveal it.",
        "The finite-sample row used 30 sequences per length and 200 shots per sequence for both the reference and interleaved curves, 780 circuits and 156,000 shots in all, with a 1,000-sample bootstrap over sequences. The Clifford error came out as 1.464 × 10⁻² with a 95% interval of 1.402–1.523 × 10⁻², about ±4%.",
        "The published two-qubit data of Barends and colleagues (2014) can be put through the same interleaved formula. Their reference error per two-qubit Clifford was 0.0189 and the interleaved value 0.0244, giving p = 0.97480, p_C = 0.96747 and r_CZ = 3(1 − p_C/p)/4 = 0.00564, a fidelity of 0.9944, the value they report for their best pair. The division rule applied to their reference number would have given 0.0126, more than twice as large.",
      ],
    },
    {
      heading: "How the interleaved estimate drifts as the CZ error turns coherent",
      body: [
        "Magesan and colleagues’ 2012 paper states that the interleaved estimate is exact when the noise is depolarizing and otherwise lies within ±E of the truth, with E the smaller of two expressions in their Eq. 5. The first, as printed, is (d − 1)[|p − p_C/p| + (1 − p)]/d; the second is 2(d² − 1)(1 − p)/(p·d²) + 4√(1 − p)·√(d² − 1)/p. To see the drift on its own, the table below keeps the depolarizing parts fixed and varies only the CZ’s coherent phase φ, using exact decay rates so that there is no sampling noise.",
      ],
      table: {
        caption: "Interleaved CZ estimate versus the coherent phase φ, with depolarizing parts fixed (λ₁ = 1.0 × 10⁻³, λ₂ = 8.0 × 10⁻³). E is the first expression of Eq. 5 (the second is above 2 in every row). QuantumAtlas calculation, 28 December 2026.",
        headers: ["φ (rad)", "Reference p", "Interleaved p_C", "True CZ error", "Interleaved estimate", "Bias", "Guaranteed interval"],
        rows: [
          ["0", "0.984099", "0.976226", "6.000 × 10⁻³", "6.000 × 10⁻³", "+0.0%", "0 to 2.39 × 10⁻²"],
          ["0.05", "0.983363", "0.974652", "6.372 × 10⁻³", "6.644 × 10⁻³", "+4.3%", "0 to 2.50 × 10⁻²"],
          ["0.10", "0.981160", "0.969945", "7.487 × 10⁻³", "8.572 × 10⁻³", "+14.5%", "0 to 2.83 × 10⁻²"],
          ["0.20", "0.972393", "0.951328", "1.193 × 10⁻²", "1.625 × 10⁻²", "+36.2%", "0 to 4.14 × 10⁻²"],
        ],
      },
      after: [
        "The bias grows roughly with the coherent share of the error, not with the total. A likely reason: interleaving puts the CZ and its phase error next to random Cliffords whose own CZ errors are partly coherent too, and coherent errors combine in amplitude rather than in probability, so the two decay factors no longer simply multiply. With φ = 0 the estimate is exact even though the noise is still gate-dependent through the varying number of layers. The guaranteed interval always contains the truth, but for two qubits it is three to four times wider than the quantity it brackets, so in practice it is rarely the deciding number. Purity (unitarity) benchmarking and gate set tomography are the tools for estimating the coherent share directly.",
      ],
    },
    {
      heading: "Same data, different infidelity: the gauge problem in numbers",
      body: [
        "Proctor and colleagues’ 2017 point can be shown with a small experiment on the simulated gate set. Take every noisy Clifford superoperator N(g) and replace it by T·N(g)·T⁻¹, with T a Z rotation by angle θ on the first qubit. The initial state |00⟩ and the Z-basis measurement are unchanged by T, so every circuit made from these gates gives exactly the same outcome probabilities as before: no experiment can tell the two gate sets apart. Yet the transformed gates sit at a different distance from the ideal Cliffords.",
      ],
      table: {
        caption: "Mean average gate infidelity of the 11,520 compiled Cliffords after a gauge transformation T = Rz(θ) on the first qubit, and the RB error per Clifford computed from the exact decay rate. QuantumAtlas calculation, 28 December 2026.",
        headers: ["Gauge angle θ (rad)", "Mean infidelity over Cliffords", "RB error per Clifford r"],
        rows: [
          ["0", "1.4131 × 10⁻²", "1.4130 × 10⁻²"],
          ["0.05", "1.4622 × 10⁻²", "1.4130 × 10⁻²"],
          ["0.10", "1.7072 × 10⁻²", "1.4130 × 10⁻²"],
          ["0.20", "2.7767 × 10⁻²", "1.4130 × 10⁻²"],
        ],
      },
      after: [
        "The RB number does not move, because it depends only on observable data; the mean infidelity nearly doubles at θ = 0.2. In this model the natural representation (θ = 0) happens to agree with r, but nothing in the data singles it out. That is why careful papers report r as the result of RB and treat any “gate infidelity” derived from it as a model-dependent quantity. Wallman’s 2018 analysis gives r a clean meaning anyway, as the average fidelity of the noise between ideal gates, which is what a user ultimately needs to predict random-circuit performance.",
      ],
    },
    {
      heading: "Published randomized-benchmarking results and what each one measured",
      body: [
        "The values below are the authors’ reported numbers from the papers opened for this page. They are a snapshot of landmark experiments, not current records, and they measure different things: an error per randomized pulse, per Clifford, per interleaved gate, per cycle, or per layered gate. Comparing them directly is a category error unless the quantity matches.",
      ],
      table: {
        caption: "Selected randomized-benchmarking experiments, authors’ reported values. Sources: the papers listed in the references, opened 28 December 2026.",
        headers: ["Year", "Group and platform", "Protocol", "Reported quantity", "Value"],
        rows: [
          ["2008", "Knill et al., NIST, one ⁹Be⁺ ion", "Random π/2 pulses with Pauli randomization, lengths 2–96", "Error per randomized π/2 pulse", "0.00482(17)"],
          ["2012", "Magesan et al., IBM, one transmon (T1 = 5.0 µs)", "Clifford RB and interleaved RB", "Reference error per Clifford; X_π/2 interleaved bounds", "0.008 ± 0.002; [0, 0.016]"],
          ["2014", "Barends et al., five superconducting qubits", "Clifford and interleaved RB", "CZ fidelity per pair; average single-qubit gate fidelity", "0.9900–0.9944; 0.9992"],
          ["2018", "Proctor et al., IBMQX5 (2 to 5 qubits)", "Direct RB", "Holistic error rate on up to 5 qubits", "Run without special tuning"],
          ["2019", "Erhard et al., Innsbruck, up to 10 ⁴⁰Ca⁺ ions", "Cycle benchmarking", "Local-gate cycle process fidelity at 10 qubits; error per two-qubit coupling", "90.9(6)%; 0.0030(2)"],
          ["2023", "McKay et al., IBM, 127- and 133-qubit devices", "Layer fidelity from simultaneous direct RB", "EPLG on 100-qubit chains (Eagle, Heron)", "1.7 × 10⁻², 1.2 × 10⁻²"],
        ],
      },
      after: [
        "Some context from the same sources. Knill’s team used 4 random sequences, each Pauli-randomized 8 times, at 17 lengths, 544 pulse sequences in all, and estimated the uncertainty by bootstrapping. Magesan’s 2012 paper notes that decoherence alone predicted 0.006 of its 0.008 reference error. Erhard and colleagues report that the local-gate fidelity falls linearly with register size as 1 − 0.011(2)·N, consistent with no growth in error per qubit, and that about 20 Pauli measurements sufficed in a 4-qubit test. McKay and colleagues report that their layer-fidelity measurement on a 16-qubit section used 178 circuits where a direct γ measurement used 14,000, with 300 shots per circuit and 6 randomizations, and that a 127-qubit heavy-hex device has 313,980 length-100 chains, so only selected chains are measured.",
      ],
    },
    {
      heading: "Why plain Clifford RB stalls beyond a few qubits, and the scalable descendants",
      body: [
        "Two things go wrong as n grows. The compiled Clifford gets longer, so its error grows faster than the error of the native gates one cares about; Proctor and colleagues’ 2018 direct-RB paper notes that Clifford RB had been run only on 1, 2 and 3 qubits for this reason. And the floor B = 1/2ⁿ falls while the Clifford error rises, so the signal A·pᵐ becomes small after very few Cliffords. The descendants keep the core idea, a randomized sequence whose decay is fitted so SPAM drops out, but change what is randomized.",
      ],
      bullets: [
        "Direct RB (Proctor and colleagues, 2018): random circuits of native-gate layers, started from a random stabilizer state, so no full Clifford compilation is needed; it can report error rates for chosen gate sets, such as an average CNOT error.",
        "Cycle benchmarking (Erhard and colleagues, 2019): repeats one cycle of interest, with random Pauli layers inserted (randomized compiling) so its noise is an effective Pauli channel, and fits the decay of Pauli expectation values; the number of Paulis needed is reported to be independent of qubit number.",
        "Layer fidelity (McKay and colleagues, 2023): splits a chain’s two-qubit gates into disjoint layers, measures each layer with simultaneous direct RB so crosstalk is included, multiplies the process fidelities, and reports EPLG = 1 − LF^(1/n₂q).",
        "Interleaved and simultaneous RB remain the tools for one gate and for crosstalk on small sets of qubits.",
      ],
      table: {
        caption: "How the Clifford-RB ingredients scale with qubit number n. Group sizes and floors computed from the formulas on this page; the two-qubit compilation figures are from the simulation above.",
        headers: ["n", "Clifford group size", "Survival floor 1/2ⁿ", "Channel parameters 16ⁿ − 4ⁿ", "Compiled two-qubit gates per Clifford"],
        rows: [
          ["1", "24", "0.5", "12", "0"],
          ["2", "11,520", "0.25", "240", "1.5 CZ on average"],
          ["3", "92,897,280", "0.125", "4,032", "more, compilation dependent"],
          ["4", "about 1.2 × 10¹³", "0.0625", "65,280", "more, compilation dependent"],
        ],
      },
    },
    {
      heading: "Checklist for a fidelity number that came from RB",
      body: [
        "When a paper, data sheet or press release quotes a gate fidelity, these questions decide what it means. Each one maps to a choice that can move the number by tens of percent in the example on this page.",
      ],
      bullets: [
        "Per Clifford, per native gate, per randomized pulse, per cycle or per layered gate? Converting one into another needs a model.",
        "If per two-qubit gate: was it interleaved, divided by a gate count, or corrected for single-qubit layers? The example gives 7.4, 8.6 and 9.4 × 10⁻³ for the same gate.",
        "Isolated or simultaneous? A gate benchmarked with its neighbours idle hides crosstalk that layer fidelity includes.",
        "Best pair or average over the device? Barends and colleagues report 0.9900–0.9944 across four pairs; a headline picks the top.",
        "What uncertainty, and from how many sequences? A ±4% interval on r from 30 sequences is normal; a value without an interval cannot be compared.",
        "Was the decay a good single exponential, and was leakage checked? Poor fits and drifting floors signal noise the simple model ignores.",
        "Is the claim about RB at all? Quantum volume, cross-entropy benchmarking and algorithmic benchmarks measure circuits, not gates.",
      ],
      after: [
        "None of this makes RB unreliable. It is the most reproducible gate metric available, which is exactly why the conversions and labels around it deserve the same care as the experiment.",
      ],
    },
  ],
  refs: [
    { title: "Scalable Noise Estimation with Random Unitary Operators", url: "https://arxiv.org/abs/quant-ph/0503243", publisher: "J. Emerson, R. Alicki, K. Życzkowski; arXiv:quant-ph/0503243 (DOI 10.1088/1464-4266/7/10/021)", note: "Opened 28 December 2026. Abstract page: submitted 31 March 2005, revised December 2005; motion reversal of random unitaries, estimate of average gate fidelity, universal exponential decay rate, noise strength tied to the trace of the superoperator, aimed at Hilbert spaces too large for process tomography." },
    { title: "Randomized Benchmarking of Quantum Gates", url: "https://arxiv.org/pdf/0707.0963", publisher: "E. Knill, D. Leibfried, R. Reichle, J. Britton, R. B. Blakestad, J. D. Jost, C. Langer, R. Ozeri, S. Seidelin, D. J. Wineland (NIST); Physical Review A, DOI 10.1103/PhysRevA.77.012307", note: "Opened 28 December 2026. Full text (and abstract page arXiv:0707.0963, submitted 6 July 2007): ⁹Be⁺ ion in a linear Paul trap; Pauli randomization and random π/2 pulses generating the Clifford group; 17 lengths up to 96; 4 sequences × 8 randomizations = 544 sequences; error 0.00482(17) per randomized π/2 pulse, bootstrap uncertainty; SPAM only in a length-independent prefactor." },
    { title: "Robust randomized benchmarking of quantum processes", url: "https://arxiv.org/abs/1009.3639", publisher: "E. Magesan, J. M. Gambetta, J. Emerson; arXiv:1009.3639, Physical Review Letters, DOI 10.1103/PhysRevLett.106.180504", note: "Opened 28 December 2026. Abstract page: submitted 19 September 2010; sequence of fit models from a perturbative expansion of errors; efficient and reliable estimate of an average error rate under time- and gate-dependent noise, with conditions stated." },
    { title: "Efficient measurement of quantum gate error by interleaved randomized benchmarking", url: "https://arxiv.org/pdf/1203.4550", publisher: "E. Magesan, J. M. Gambetta, B. R. Johnson, C. A. Ryan, J. M. Chow, S. T. Merkel, M. P. da Silva, G. A. Keefe, M. B. Rothwell, T. A. Ohki, M. B. Ketchen, M. Steffen; arXiv:1203.4550", note: "Opened 28 December 2026. Full text: Eq. 4 estimate (d − 1)(1 − p_C/p)/d and Eq. 5 bound E as the minimum of two expressions, E = 0 for depolarizing noise; transmon with T1 = 5.0 µs, reference p = 0.984 ± 0.004, r = 0.008 ± 0.002 against 0.006 expected from decoherence, interleaved bounds [0, 0.016]." },
    { title: "Logic gates at the surface code threshold: Superconducting qubits poised for fault-tolerant quantum computing", url: "https://arxiv.org/pdf/1402.4848", publisher: "R. Barends, J. Kelly, A. Megrant et al. (Martinis group); Nature 508, 500–503 (2014)", note: "Opened 28 December 2026. Full text and supplement (and abstract page): five qubits in a linear array; Clifford RB fit A·p^m + B and interleaved formula; two-qubit reference r = 0.0189 and interleaved 0.0244; CZ fidelities 0.9924, 0.9936, 0.9944, 0.9900 by pair (Table S4); average single-qubit gate fidelity 0.9992." },
    { title: "What randomized benchmarking actually measures", url: "https://arxiv.org/abs/1702.01853v4", publisher: "T. Proctor, K. Rudinger, K. Young, M. Sarovar, R. Blume-Kohout; arXiv:1702.01853, Physical Review Letters, DOI 10.1103/PhysRevLett.119.130502", note: "Opened 28 December 2026. Abstract page (v4, 29 September 2017): mean average gate infidelity is not a well-defined property of a physical gate set and can differ from r by orders of magnitude; the RB decay is a simple exponential for all small errors; the measured rate need not match the infidelity of any completely positive representation." },
    { title: "Randomized benchmarking with gate-dependent noise", url: "https://quantum-journal.org/papers/q-2018-01-29-47/", publisher: "J. J. Wallman; Quantum 2, 47 (2018), arXiv:1703.09835", note: "Opened 28 December 2026. Journal page: published 29 January 2018; with arbitrary gate-dependent noise the decay converges exponentially to the gate-independent form, the correction is a single exponentially decaying perturbation term, and the decay parameter quantifies the average fidelity of the noise between ideal gates." },
    { title: "Direct randomized benchmarking for multi-qubit devices", url: "https://arxiv.org/abs/1807.07975v1", publisher: "T. J. Proctor, A. Carignan-Dugas, K. Rudinger, E. Nielsen, R. Blume-Kohout, K. Young; arXiv:1807.07975, DOI 10.1103/PhysRevLett.123.030503", note: "Opened 28 December 2026. Abstract page: submitted 20 July 2018; Clifford RB had been run only on 1, 2 and 3 qubits because of Clifford compilation; direct RB uses native-gate circuits with an initial randomization; run on 2 to 5 qubits of IBMQX5 without special tuning; can give separate rates such as an average CNOT error." },
    { title: "Characterizing large-scale quantum computers via cycle benchmarking", url: "https://arxiv.org/pdf/1902.08543", publisher: "A. Erhard, J. J. Wallman, L. Postler, M. Meth, R. Stricker, E. A. Martinez, P. Schindler, T. Monz, J. Emerson, R. Blatt; arXiv:1902.08543", note: "Opened 28 December 2026. Full text: ⁴⁰Ca⁺ ions, registers up to 10 qubits; Table I process fidelities (local gates 99.37(7)% at 2 qubits to 90.9(6)% at 10); local fidelity 1 − ε_P·N with ε_P = 0.011(2); ε₂ = 0.0030(2) per two-qubit coupling; about 20 Paulis sufficed at 4 qubits; cost roughly independent of qubit number." },
    { title: "Benchmarking Quantum Processor Performance at Scale", url: "https://arxiv.org/pdf/2311.05933", publisher: "D. C. McKay, I. Hincks, E. J. Pritchett, M. Carroll, L. C. G. Govia, S. T. Merkel (IBM Quantum); arXiv:2311.05933", note: "Opened 28 December 2026. Full text: layer fidelity as the product of simultaneous direct-RB process fidelities over disjoint layers; EPLG = 1 − LF^(1/n₂q); 100-qubit chains LF 0.19 and 0.26, EPLG 1.7 × 10⁻² (ibm_sherbrooke) and 1.2 × 10⁻² (ibm_montecarlo); 178 circuits versus 14,000 for direct γ; 300 shots, 6 randomizations; 313,980 length-100 chains on a 127-qubit device." },
  ],
};
