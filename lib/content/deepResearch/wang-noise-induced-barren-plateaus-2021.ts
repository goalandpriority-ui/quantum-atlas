import type { DeepProfile } from "../deepTypes";

export const wangNoiseInducedBarrenPlateaus2021Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Lemma 1 and Theorem 1 without the symbols",
      body: [
        "The paper makes two promises about any circuit in its model. The first, Lemma 1, is about cost values. Whatever angles you choose, the noisy cost cannot sit further from Tr[O]/2ⁿ than a certain amount, and that amount shrinks by a fixed factor every time another noisy layer is added. Tr[O]/2ⁿ is what you would measure on the maximally mixed state, the state with no information in it. For a traceless observable such as Z on one qubit, or the Ising energy of a spin chain, that value is 0. So the lemma says that all cost values crowd into a band around 0 whose width falls exponentially with depth.",
        "The second, Theorem 1, is about slopes. Every partial derivative of the noisy cost, with respect to any angle in any layer, is bounded by a quantity of the same shape: a constant √(8 ln 2) ≈ 2.355, times the number of Pauli terms N_O in the observable, times its largest coefficient, times the size of the gate generator, times √n, times q raised to a power that grows with L. In the arXiv version of March 2024 that power is written with c = 1/(2 ln 2) ≈ 0.721 multiplying the layer count; the 2021 journal version writes L + 1. Corollary 1 then reads the bound in the regime that matters: if the number of layers grows at least linearly with n, the √n in front cannot compete with q raised to a power proportional to n, and the bound is exponentially small in n.",
        "Unlike the noise-free barren plateau, the statement holds at every point of the landscape rather than on average, for every parameter including the last layer’s, and whatever the gates are, as long as the circuit has the layered form with Pauli noise between layers. The table collects the paper’s specialisations to named ansätze.",
      ],
      table: {
        caption: "Where the paper’s corollaries and remarks place common settings. Conditions and factors are as stated by Wang et al.; the arXiv full text (v6, March 2024) was read for this table.",
        headers: ["Setting", "What counts as depth in the bound", "Paper’s statement"],
        rows: [
          ["General layered ansatz (Corollary 1)", "Number of layers L", "Gradient bound is O(2^(−αn)) if L grows at least linearly in n, for every q < 1"],
          ["QAOA (Corollary 2)", "(k_P + k_M)·p + 1, with k_P and k_M the compiled depths of problem and mixer unitaries", "Plateau guaranteed if p·k_P grows linearly in n"],
          ["Unitary coupled cluster, singles and doubles (Corollary 3)", "Depth of order n²·M_e on a line of qubits, M_e electrons", "Gradients vanish exponentially in n"],
          ["Generalised unitary coupled cluster", "Depth of order n³", "Same conclusion, faster decay"],
          ["Hamiltonian variational ansatz (Remark 3)", "Number of rounds p", "Potential plateau if p grows linearly in n"],
          ["g tied parameters (Remark 1)", "Bound multiplied by g", "Does not avoid the plateau"],
          ["Measurement bit flips, probability (1 − q_M)/2 (Proposition 1)", "Extra factor q_M^w, w the smallest Pauli weight in O", "Global observables lose signal faster"],
        ],
      },
    },
    {
      heading: "From relative entropy to a flat landscape: the argument in four steps",
      body: [
        "The proof never computes the state. It tracks one number, the distance of the state from the maximally mixed state, and shows that noise squeezes it while unitaries cannot stretch it. The distance used is the sandwiched Rényi-2 relative entropy D₂(ρ ‖ 1/2ⁿ), which for this reference state reduces to log₂ of 2ⁿ times the purity Tr[ρ²]. A pure state has purity 1, so its D₂ is exactly n; a maximally mixed state has D₂ = 0.",
      ],
      bullets: [
        "Step 1, the starting budget. Any n-qubit input state has D₂ at most n, so the budget is n bits of distinguishability from the random state.",
        "Step 2, noise layers spend it. A layer of local Pauli noise with strength q multiplies D₂ by at most a factor below 1. In the March 2024 arXiv text that factor is q^(2c), with c = 1/(2 ln 2), taken from a strong data-processing inequality in Hirche, Rouzé and Stilck França (Quantum, 2022). Unitary layers leave D₂ unchanged, so after k noise layers D₂ is at most n·q^(2ck).",
        "Step 3, from entropy to observable. Pinsker’s inequality turns a small relative entropy into a small trace distance, of order the square root of D₂. That is where √n and the constant √(2 ln 2) come from. A small trace distance from 1/2ⁿ means every bounded observable has an expectation close to its maximally mixed value, which is Lemma 1.",
        "Step 4, from costs to slopes. For gates of the form e^(−iθH), a derivative is controlled by a difference of noisy costs at shifted angles. Each of those costs is already squeezed by Step 3, and the size of H enters as a factor. That is Theorem 1, and it is why the derivative bound has the same exponential factor as the cost bound.",
      ],
      after: [
        "Nothing in Steps 1 to 4 depends on which unitaries sit between the noise layers, so gate choices, initial angles or parameter tying cannot help; the only levers are the number of noisy layers and the noise strength. The argument also shows where it would break: if the noise had a fixed point other than 1/2ⁿ, which is what non-unital noise has, Step 2 would no longer pull towards the maximally mixed state, and the conclusion has to be redone.",
      ],
    },
    {
      heading: "Why the 2024 exponent carries c = 1/(2 ln 2): a one-qubit check",
      body: [
        "The arXiv version dated 2 March 2024 states the bounds with q raised to powers containing c = 1/(2 ln 2), while the journal version prints L + 1. The text we read does not label this as a correction, so here is a small calculation, done for this page, showing why some constant below 1 is needed in Step 2.",
        "Take one qubit in the pure state |0⟩. Its D₂ to the maximally mixed state is log₂(2 × 1) = 1. Apply depolarising noise with q = 0.9, which shrinks the Bloch vector from length 1 to 0.9. The purity becomes (1 + 0.9²)/2 = 0.905, so D₂ becomes log₂(2 × 0.905) = log₂(1.81) = 0.856. A per-layer factor of q² would predict 0.81, which is smaller than the true 0.856, so a contraction by q² cannot hold for this state. A factor of q^(2c) = 0.9^1.4427 = 0.859 sits just above the true value, as it should. The pattern holds at every noise strength tried, and over the whole range of q the function log₂(1 + q²) never exceeds q^(2c) (checked on a fine grid for this page).",
      ],
      code: {
        caption: "One-qubit D₂ check. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; the printed output follows the listing.",
        lines: [
          "import numpy as np",
          "c = 1 / (2 * np.log(2))                      # the constant in the 2024 arXiv version",
          "for q in [0.95, 0.9, 0.7, 0.5]:              # depolarising: Bloch vector shrinks by q",
          "    after = np.log2(1 + q * q)               # D2 of the noisy pure state to I/2",
          "    print(f\"q={q}: D2 after={after:.4f}  q^2={q*q:.4f}  q^(2c)={q**(2*c):.4f}\")",
          "",
          "# output:",
          "# q=0.95: D2 after=0.9279  q^2=0.9025  q^(2c)=0.9287",
          "# q=0.9: D2 after=0.8560  q^2=0.8100  q^(2c)=0.8590",
          "# q=0.7: D2 after=0.5753  q^2=0.4900  q^(2c)=0.5978",
          "# q=0.5: D2 after=0.3219  q^2=0.2500  q^(2c)=0.3679",
        ],
      },
      after: [
        "Because c ≈ 0.72, the 2024 bound decays per layer like q^0.72 rather than q, so it needs about 1/c ≈ 1.39 times as many layers to reach the same small value. The qualitative claim, exponential decay in L and hence in n for linear depth, is untouched, which is why the abstract did not change. Anyone quoting the bound as a number, for example to decide how deep a circuit may go, should use the latest arXiv statement.",
      ],
    },
    {
      heading: "Four qubits under 5% depolarising noise, traced layer by layer",
      body: [
        "To see the mechanism in a circuit rather than in an inequality, this page simulated density matrices for a four-qubit hardware-efficient ansatz. Each layer applies a Y-rotation e^(−iθY/2) on every qubit, then a line of controlled-Z gates between neighbours. Following the paper’s model, depolarising noise with p = 0.05 (so q = 0.95) acts on every qubit before the first layer and after every layer, giving L + 1 noise layers. Two observables are measured: the local Z on qubit 1, and the global ZZZZ on all four qubits. Both are traceless, so the maximally mixed value is 0. Derivatives are computed exactly with the parameter-shift rule, which remains exact here because the noise channels do not depend on the angles.",
        "Start with a sanity check that exposes the role of Pauli weight. Set every angle to zero, so the rotations do nothing and the controlled-Z gates, being diagonal, leave Z-type strings unchanged. With L = 3 there are four noise layers. The weight-1 observable Z₁ loses a factor q per noise layer, giving 0.95⁴ = 0.8145. The weight-4 observable ZZZZ loses q on each of its four qubits per layer, giving 0.95¹⁶ = 0.4401. The simulation returned exactly these two numbers. Heavier Pauli strings decay faster, which is the same effect that Proposition 1 describes for measurement noise.",
        "Then draw random angles, 100 independent sets per depth, and average the absolute values. The table shows the result. The key column is the ratio of the noisy to the noiseless first-layer gradient on the same angles, which isolates the effect of noise from any noise-free flattening.",
      ],
      table: {
        caption: "Four-qubit Y-rotation and controlled-Z ansatz, depolarising p = 0.05 before and after every layer; means over 100 random angle sets (density-matrix simulation for this page). g is ∂C/∂θ for the first-layer rotation on qubit 1 with O = Z₁. F is the March 2024 bound with N_O = 1, coefficient 1 and generator Y/2.",
        headers: ["Layers L", "Mean |C|, O = Z₁", "Mean |C|, O = ZZZZ", "Mean |g| noisy", "Mean |g| noiseless", "Noisy ÷ noiseless", "q^(L+1)", "Bound F"],
        rows: [
          ["1", "0.553", "0.101", "0.593", "0.657", "0.902", "0.902", "2.16"],
          ["2", "0.450", "0.126", "0.487", "0.578", "0.843", "0.857", "2.08"],
          ["4", "0.323", "0.100", "0.270", "0.374", "0.723", "0.774", "1.93"],
          ["8", "0.208", "0.058", "0.143", "0.285", "0.502", "0.630", "1.66"],
          ["12", "0.117", "0.032", "0.089", "0.265", "0.336", "0.513", "1.44"],
          ["16", "0.071", "0.017", "0.047", "0.228", "0.208", "0.418", "1.24"],
        ],
      },
      after: [
        "Three readings follow. First, by 16 layers the local cost averages 0.071 and the global cost 0.017, against a possible range of −1 to 1. Second, the noisy gradient falls faster than q^(L+1). Fitting the ratio from L = 4 to 16 gives a decay of about 0.103 per layer in natural-log terms, a factor of 0.902 per layer, close to q² = 0.9025, as if the evolved observable typically had weight two. The controlled-Z gates spread Z₁ over neighbouring qubits, and each noise layer then hits a heavier string. Third, the bound F is larger than 1 in every row, so it is true but says nothing at this size; with these settings it only drops below 0.1 after about 84 layers.",
      ],
    },
    {
      heading: "When the bound starts to bite: depth and width thresholds",
      body: [
        "Because the bound is loose, it helps to ask at what size it first forbids useful gradients, using the same generator and observable as the four-qubit example (N_O = 1, coefficient 1, generator Y/2).",
        "Depth first. Ignoring the prefactor, an exponential factor of the form q^(c(L+1)), the way the 2024 arXiv text writes it in its unitary coupled cluster corollary, reaches 10⁻³ after about 952 layers at 1% depolarising noise (q = 0.99), 3,186 layers at 0.3% and 9,570 layers at 0.1%. The journal form q^(L+1) reaches the same value after about 686, 2,298 and 6,903 layers. Those depths are far beyond what near-term chips run, which is one reason the theorem is best read as a statement about scaling.",
        "Width second, with depth tied to width as L = n, which is the regime of Corollary 1. The table gives the full 2024 bound F, prefactor included, next to the journal-form value. A bound above 1 is vacuous, because these derivatives can never exceed 1 in size.",
      ],
      table: {
        caption: "Gradient bound F at linear depth L = n for this page’s example, computed for this page from the March 2024 arXiv form and from the journal form of the exponent.",
        headers: ["Qubits n = L", "F, q = 0.99 (2024 form)", "F, q = 0.99 (journal form)", "F, q = 0.97 (2024 form)", "F, q = 0.97 (journal form)"],
        rows: [
          ["10", "3.43", "3.33", "2.90", "2.66"],
          ["100", "5.65", "4.27", "1.27", "0.543"],
          ["300", "2.29", "0.990", "0.0271", "0.00213"],
          ["500", "0.695", "0.171", "4.33 × 10⁻⁴", "6.21 × 10⁻⁶"],
          ["1,000", "0.0262", "0.00159", "1.04 × 10⁻⁸", "2.14 × 10⁻¹²"],
        ],
      },
      after: [
        "The √n prefactor makes the bound rise before it falls, which is why the q = 0.99 column peaks near n = 100. Once it falls, the fall is steep. The cost of resolving a gradient of size g with shot noise is about 1/g² repetitions for a cost bounded by 1, so the 2024 bound at q = 0.97 already forces about 1,360 shots per gradient component at n = 300, about 5.3 million at n = 500 and about 9.3 × 10¹⁵ at n = 1,000, as lower bounds on cost and before any optimiser iterations. Since the four-qubit simulation decayed faster than the bound, real requirements may be far larger.",
      ],
    },
    {
      heading: "What the QAOA simulations and the ibmq_montreal run measured",
      body: [
        "The evidence comes in two small parts. The QAOA study is a simulation with a noise model built from gate-set tomography on IBM’s five-qubit Ourense device, realistic in form but tied to one chip. The hardware study measures partial derivatives directly on the 27-qubit ibmq_montreal.",
      ],
      table: {
        caption: "Numerical and hardware studies in Wang et al. (2021), as described in the arXiv full text and journal version. The Goemans–Williamson constant α ≈ 0.8786 was computed for this page; the paper’s Figure 3 also marks the 16/17 ≈ 0.941 hardness boundary.",
        headers: ["Figure", "Problem and ansatz", "Sizes", "Averaging and shots", "Reported outcome"],
        rows: [
          ["3", "MaxCut, QAOA, Ourense noise model", "5 nodes, growing rounds p", "100 random Erdős–Rényi graphs, 1,000 shots per cost", "Cost deviation from Tr[H_P]/2ⁿ and largest derivative both fall roughly exponentially in p; noisy training underperforms"],
          ["4", "MaxCut, QAOA, Ourense noise model", "Growing n at p = 4", "60 random graphs", "Noisily trained circuits fall below the Goemans–Williamson guarantee at 8 or more nodes"],
          ["5", "Transverse-field Ising chain, Hamiltonian variational ansatz, O = Z₀Z₁", "n = 2 to 12, L = n − 1", "100 random parameter sets, 8,192 shots, ibmq_montreal", "Noisy derivative falls roughly exponentially until about n = 9, then reaches the shot-noise floor; noise-free derivative falls more slowly"],
        ],
      },
      after: [
        "Two details are easy to miss. Figure 3 separates noisy training from noisy evaluation, showing that noise damages the optimisation itself, not only the read-out. And in Figure 5 the levelling-off above n = 9 is a measurement artefact: with 8,192 shots the smallest resolvable value is fixed, so the hardware curve cannot fall further even if the true gradient does. The text is inconsistent about where QAOA performance starts dropping in Figure 3 (it says p > 2 in one place and p > 4 in another), so this page does not quote a threshold.",
      ],
    },
    {
      heading: "Amplitude damping: the case the theorem leaves out",
      body: [
        "The proof relies on the noise pulling towards 1/2ⁿ. Amplitude damping, the standard model of energy relaxation, instead pulls each qubit towards |0⟩, so it is not unital. To see what changes, this page reran the four-qubit circuit with noise strength 0.1 per qubit per layer, once as depolarising noise and once as amplitude damping with decay probability 0.1, and compared the gradient for a rotation in the first layer with the gradient for the same rotation in the last layer. Means are over 60 random angle sets.",
      ],
      table: {
        caption: "Unital versus non-unital noise on the four-qubit ansatz, O = Z₁, noise strength 0.1 before and after every layer; means over 60 random angle sets (density-matrix simulation for this page).",
        headers: ["Layers L", "Depolarising: mean C", "Depolarising: |g| first layer", "Depolarising: |g| last layer", "Damping: mean C", "Damping: |g| first layer", "Damping: |g| last layer"],
        rows: [
          ["5", "0.004", "0.183", "0.206", "0.075", "0.243", "0.260"],
          ["10", "−0.025", "0.046", "0.049", "0.045", "0.080", "0.112"],
          ["20", "0.001", "0.0035", "0.0061", "0.097", "0.010", "0.066"],
          ["40", "0.000", "0.00005", "0.0001", "0.096", "0.00048", "0.072"],
        ],
      },
      after: [
        "Under depolarising noise both gradients collapse together, by more than a thousandfold between 5 and 40 layers, exactly the picture Theorem 1 paints. Under amplitude damping the first-layer gradient collapses too, but the last-layer gradient settles near 0.07 and stops falling, and the mean cost settles near 0.096 rather than 0. The circuit forgets its early layers, yet the final layers still act on a state that is not maximally mixed, so their angles keep steering the output.",
        "That small example matches what later papers proved in general. Schumann, Wilhelm and Ciani extended the layered analysis to arbitrary completely positive trace-preserving maps and noted that, for non-unital noise, derivatives with respect to the last layers are not guaranteed to decay without further assumptions; their QAOA numerics on 6-vertex regular graphs with amplitude damping of 0.004 still showed the average and variance of gradients falling exponentially, if mildly, with the number of layers. Singkanipa and Lidar proved noise-induced limit sets, regions the cost is driven into, for unital maps and for a class of non-unital maps that includes amplitude damping. Mele, Angrisani and co-authors went further, arguing that non-unital noise makes most circuits effectively logarithmic in depth for expectation values, with no barren plateau for local costs, but with an efficient classical algorithm for the same estimates. So non-unital noise trades a flat landscape for a short memory, and possibly for classical simulability.",
      ],
    },
    {
      heading: "Error mitigation and the later limits on noisy variational circuits",
      body: [
        "The 2021 paper argued only one thing about mitigation: multiplying cost values to undo an average shrinkage cannot remove exponential scaling, because it multiplies the shot noise by the same amount. It left open whether smarter methods could do better. The follow-ups answered that question mostly in the negative and tied the result to a wider set of limits on noisy devices. The table lists the ones opened for this page.",
      ],
      table: {
        caption: "Follow-up results bearing on noise-induced barren plateaus, as stated on the pages opened on 29 December 2026.",
        headers: ["Year", "Authors", "Where", "What it adds"],
        rows: [
          ["2021", "Stilck França and García-Patrón", "Nature Physics 17, 1221–1227", "Entropy bounds on convergence to the noise fixed point; substantial advantage in optimisation unlikely unless noise rates fall by orders of magnitude"],
          ["2022", "Fontana, Cerezo, Arrasmith, Rungger, Coles", "Quantum 6, 804", "Landscape symmetries survive unital noise; non-unital noise breaks them and creates new minima"],
          ["2024 (preprint 2021)", "Wang, Czarnik, Arrasmith, Cerezo, Cincio, Coles", "Quantum, DOI 10.22331/q-2024-03-14-1287", "Zero-noise extrapolation, virtual distillation, probabilistic error cancellation and Clifford data regression cannot fix exponential concentration without exponential resources"],
          ["2024 (preprint 2022)", "Quek, Stilck França, Khatri, Meyer, Eisert", "DOI 10.1038/s41567-024-02536-7", "Mitigation can need superpolynomially many samples even at shallow depth; noise-induced barren plateaus appear earlier"],
          ["Preprint 2023", "Schumann, Wilhelm, Ciani", "DOI 10.1088/2058-9565/ad6285", "Plateaus for arbitrary layered CPTP noise, including amplitude damping, with caveats on last-layer derivatives"],
          ["2025 (preprint 2024)", "Singkanipa and Lidar", "Quantum, DOI 10.22331/q-2025-01-30-1617", "Noise-induced limit sets for unital and Hilbert–Schmidt-contractive non-unital noise; noisy parameter-shift rule"],
          ["2026 (preprint 2024)", "Mele, Angrisani, Ghosh, Khatri, Eisert, Stilck França, Quek", "DOI 10.1038/s41567-026-03245-z", "Non-unital noise gives effectively logarithmic depth: no plateau for local costs, but efficient classical estimation"],
        ],
      },
      after: [
        "The mitigation follow-up also found that virtual distillation could make costs harder to resolve than doing nothing, while Clifford data regression helped where concentration was mild: mitigation cannot beat exponential concentration for free. The 2025 review by Larocca, Thanasilp, Wang and co-authors places hardware noise among the standard sources of barren plateaus and connects the topic to classical simulability arguments.",
      ],
    },
    {
      heading: "Common misreadings, and what is still open",
      body: [
        "The paper is often cited in one line, and the one line tends to lose its conditions. The points below separate what it proved from what it is said to have proved.",
      ],
      bullets: [
        "Misreading: noise makes all variational algorithms untrainable. The theorem needs depth growing at least linearly with qubit number. Shallow circuits are not covered, and the bound is vacuous at many near-term sizes, as the width table above shows.",
        "Misreading: it is the same as the McClean barren plateau. The noise-free version concerns typical gradients at random angles in highly random circuits; this one holds at every angle and for any structured layered ansatz, and does not depend on initialisation.",
        "Misreading: lower noise removes the problem. For any q < 1 the decay is exponential; weaker noise only slows it. Lower noise buys depth, not immunity.",
        "Misreading: it applies to all hardware noise. The proof is for unital Pauli noise. Real devices have amplitude damping, and with non-unital noise the last layers keep usable gradients, as the damping example above shows.",
        "Misreading: the bound gives the gradient size. It is a loose upper bound; in the four-qubit example the real gradients were far below it.",
        "Open: how a realistic mixture of unital and non-unital noise trades off flattening against forgetting, and whether any useful variational task survives in the window between them.",
        "Open: whether mitigation methods designed for trainability, rather than for unbiased final estimates, can push the practical threshold out by useful amounts.",
      ],
    },
  ],
  refs: [
    { title: "Noise-Induced Barren Plateaus in Variational Quantum Algorithms (arXiv abstract page)", url: "https://arxiv.org/abs/2007.14384", publisher: "arXiv", note: "Opened 29 December 2026. Checked the title, the seven authors, first submission on 28 July 2020, current version v6 of 2 March 2024, the DOI 10.1038/s41467-021-27045-6 and the abstract’s claims on local Pauli noise, linear depth, QAOA and unitary coupled cluster." },
    { title: "Noise-Induced Barren Plateaus in Variational Quantum Algorithms (full text, v6)", url: "https://arxiv.org/pdf/2007.14384", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the affiliations, the noise model and q = 1 − p for depolarising noise, the layered ansatz, Lemma 1 and Theorem 1 with c = 1/(2 ln 2), Corollaries 1 to 3, Remarks 1 to 4, Proposition 1 on measurement noise, the D₂ contraction and Pinsker steps, the citation of Hirche, Rouzé and Stilck França, the set-ups of Figures 3 to 5 and the Discussion on mitigation and layer-wise training." },
    { title: "Noise-induced barren plateaus in variational quantum algorithms (journal version)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8630047", publisher: "Nature Communications, via PubMed Central", note: "Opened 29 December 2026. Checked volume 12, article 6961, publication on 29 November 2021, received 4 February 2021 and accepted 1 November 2021, the affiliations, the exponent L + 1 in the printed Theorem 1, the QAOA exponent (k_P + k_M)p + 1, and the Figure 3 to 5 captions including 100 and 60 graphs, 8,192 shots and the n = 9 levelling." },
    { title: "Limitations of optimization algorithms on noisy quantum devices", url: "https://www.nature.com/articles/s41567-021-01356-3", publisher: "Nature Physics", note: "Opened 29 December 2026. Checked the authors (Stilck França and García-Patrón), volume 17, pages 1221–1227 (2021), the use of entropic inequalities on convergence to the noise fixed point and the conclusion that substantial advantage in optimisation is unlikely without much lower noise." },
    { title: "On contraction coefficients, partial orders and approximation of capacities for quantum channels", url: "https://quantum-journal.org/papers/q-2022-11-28-862/", publisher: "Quantum 6, 862 (2022)", note: "Opened 29 December 2026. Checked the authors (Hirche, Rouzé, Stilck França), publication on 28 November 2022, the DOI and the abstract’s framing of contraction coefficients as sharper data-processing inequalities; this is the result the 2024 arXiv version of Wang et al. cites for the constant c." },
    { title: "Non-trivial symmetries in quantum landscapes and their resilience to quantum noise", url: "https://quantum-journal.org/papers/q-2022-09-15-804/", publisher: "Quantum 6, 804 (2022)", note: "Opened 29 December 2026. Checked the authors (Fontana, Cerezo, Arrasmith, Rungger, Coles), publication on 15 September 2022, the claim that the symmetries survive unital noise and that non-unital channels can break them and lift the degeneracy of minima, and the SYMH optimiser." },
    { title: "Can Error Mitigation Improve Trainability of Noisy Variational Quantum Algorithms?", url: "https://arxiv.org/abs/2109.01051", publisher: "arXiv (Quantum, DOI 10.22331/q-2024-03-14-1287)", note: "Opened 29 December 2026. Checked the authors (Wang, Czarnik, Arrasmith, Cerezo, Cincio, Coles), submission on 2 September 2021, the DOI, the claim that exponential cost concentration cannot be resolved without exponential resources for a class including ZNE, VD, PEC and CDR, the VD finding and the CDR numerics." },
    { title: "Exponentially tighter bounds on limitations of quantum error mitigation", url: "https://arxiv.org/abs/2210.11505", publisher: "arXiv (DOI 10.1038/s41567-024-02536-7)", note: "Opened 29 December 2026. Checked the authors (Quek, Stilck França, Khatri, Meyer, Eisert), submission on 20 October 2022, the claims of superpolynomial sample cost at shallow depth, scrambling at exponentially smaller depths and earlier noise-induced barren plateaus." },
    { title: "Emergence of noise-induced barren plateaus in arbitrary layered noise models", url: "https://arxiv.org/pdf/2310.08405", publisher: "arXiv (DOI 10.1088/2058-9565/ad6285)", note: "Opened 29 December 2026. Full text read, and the abstract page v1 checked for authors (Schumann, Wilhelm, Ciani), submission on 12 October 2023 and DOI. Checked the extension to arbitrary CPTP maps, the warning on last-layer derivatives for non-unital noise, the statement that the maximally mixed state is not a fixed point of amplitude damping, and the QAOA numerics on 6-vertex 3- and 5-regular graphs with damping 0.004." },
    { title: "Beyond unital noise in variational quantum algorithms: noise-induced barren plateaus and limit sets", url: "https://arxiv.org/abs/2402.08721", publisher: "arXiv (Quantum, DOI 10.22331/q-2025-01-30-1617)", note: "Opened 29 December 2026. Checked the authors (Singkanipa, Lidar), submission on 13 February 2024, the DOI, the extension to Hilbert–Schmidt-contractive non-unital maps including amplitude damping, the noise-induced limit sets and the noisy parameter-shift rule." },
    { title: "Noise-induced shallow circuits and absence of barren plateaus", url: "https://arxiv.org/abs/2403.13927", publisher: "arXiv (DOI 10.1038/s41567-026-03245-z)", note: "Opened 29 December 2026. Checked the seven authors (Mele, Angrisani, Ghosh, Khatri, Eisert, Stilck França, Quek), submission on 20 March 2024 and v3 of 15 June 2026, the DOI, and the claims of effectively logarithmic depth, no barren plateaus for local costs under non-unital noise, and an efficient classical algorithm for expectation values." },
    { title: "Barren Plateaus in Variational Quantum Computing", url: "https://arxiv.org/abs/2405.00781", publisher: "arXiv (DOI 10.1038/s42254-025-00813-9)", note: "Opened 29 December 2026. Checked the ten authors (Larocca, Thanasilp, Wang, Sharma, Biamonte, Coles, Cincio, McClean, Holmes, Cerezo), submission on 1 May 2024 and v2 of 8 May 2025, the DOI, and the abstract’s list of causes of barren plateaus including hardware noise." },
  ],
};
