import type { DeepProfile } from "../deepTypes";

export const farhiNevenQuantumNeuralNetworks2018Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Every Boolean label is one rotation of the readout qubit",
      body: [
        "The representation result in Section 2 of the paper rests on one observation. Suppose a gate could rotate the readout qubit by an angle that depends on the label: U_l|z, z_{n+1}⟩ = exp(iπ/4 · l(z) · X_{n+1})|z, z_{n+1}⟩. Starting the readout in its Z = +1 state, a rotation of +π/4 about X leaves it in the +1 eigenstate of Y, and a rotation of −π/4 leaves it in the −1 eigenstate. Measuring Y then returns the label with certainty. The paper writes this as ⟨z, 1|U_l† Y_{n+1} U_l|z, 1⟩ = l(z), its Equation 11.",
        "The paper writes the readout’s starting value as 1 in the ±1 notation it uses for bits, which is the Z = +1 state, usually written |0⟩. That reading matters: with the readout in |1⟩ instead, the same circuit returns minus the label. This page checked both conventions numerically and only the Z = +1 start reproduces Equation 11.",
        "The second step makes U_l from gates that do not know the label in advance. Switch from zᵢ = ±1 to bits bᵢ = (1 − zᵢ)/2, so that l(z) = 1 − 2b with b the label as a 0 or 1 bit. Then exp(iπ/4 · l · X) factors as exp(iπ/4 X) · exp(−iπ/2 · B · X), where B is the operator that is diagonal in the computational basis with value b. The second factor is the identity when b = 0 and −iX, a bit flip up to a phase, when b = 1.",
        "Any Boolean function can be written in Reed–Muller form, as an exclusive-or of products of input bits, such as b = b₁ ⊕ b₂b₃ ⊕ b₁b₂b₄. Each product is a controlled bit flip on the readout, so the whole label is a sequence of controlled flips followed by the fixed rotation exp(iπ/4 X). The paper notes that each controlled single-qubit operation can be built from about n² two-qubit gates. The catch is the number of products. The OR of all n bits, for example, has every one of the 2ⁿ − 1 non-empty products in its Reed–Muller form (7 for n = 3, 15 for n = 4), while the AND of all n bits has just one. Averaged over all Boolean functions of n bits, the form has 2ⁿ⁻¹ terms; this page confirmed that by listing all 256 functions of 3 bits and all 65,536 of 4 bits. Representability is therefore universal, but cheap representation is not.",
      ],
      bullets: [
        "What the theorem gives: existence of an exact circuit for every label on n bits.",
        "What it does not give: a short circuit, or any guarantee that training from random angles finds the circuit.",
        "Where the cost is low: labels with few Reed–Muller terms, of which subset parity, with only linear terms, is the extreme case.",
      ],
    },
    {
      heading: "Worked example: subset parity on 4 bits built from ZX gates",
      body: [
        "Subset parity asks whether an odd number of the bits in a chosen subset S are 1. In ±1 variables the label is the product of zⱼ over j in S. Its Reed–Muller form has only first-order terms, so the paper’s circuit is exp(iπ/4 X) · exp(−iπ/2 Σ_{j∈S} Bⱼ X), with at most n commuting two-qubit gates. To see this in the ZX gates the paper used for the digits, write Bⱼ = (1 − Zⱼ)/2. Then each factor splits as exp(−iπ/2 Bⱼ X) = exp(−iπ/4 X) · exp(+iπ/4 Zⱼ X): a ZX gate at angle π/4 and a plain X rotation on the readout. Gathering the plain rotations, the whole circuit is one readout rotation exp(i(1 − k)π/4 X) followed by k ZX gates, where k is the size of S.",
        "Take n = 4 data bits and S = {1, 3, 4}, so k = 3 and the gathered readout rotation is exp(−iπ/2 X), which equals −iX. Choose the input bits 0110, that is z = (+1, −1, −1, +1). The true label is z₁z₃z₄ = (+1)(−1)(+1) = −1, because exactly one bit of the subset, bit 3, is 1.",
        "Trace the readout qubit alone, since in the factored form each gate acts on it through a 2 × 2 matrix fixed by the data bit. Start: (1, 0), the Z = +1 state. Bit 1 has b = 0, so its factor is the identity and the readout stays (1, 0). Bit 3 has b = 1, so the factor −iX gives (0, −i). Bit 4 has b = 0, no change: (0, −i). The final exp(iπ/4 X), whose matrix is (1/√2)[[1, i], [i, 1]], gives (0.7071, −0.7071i). For a state with amplitudes a₀ and a₁, ⟨Y⟩ = 2 Im(a₀* a₁) = 2 × 0.7071 × (−0.7071) = −1.0, matching the label.",
        "The code below repeats the check on the full 7-qubit register for a 6-bit example, S = {2, 3, 5, 6} in the page’s 1-based numbering, written with one X rotation and four ZX gates. It compares ⟨Y⟩ with the label on all 64 inputs. The same check for the 4-bit example above passed on all 16 inputs, and the ZX form agreed with the paper’s B form to 3.3 × 10⁻¹⁶ in both cases (see the check script for this page).",
      ],
      code: {
        caption: "Exact subset-parity QNN on 6 bits, checked on every input. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the matrix exponential).",
        lines: [
          "n, S = 6, [1, 2, 4, 5]                 # data qubits 0..5, readout = qubit 6",
          "U = expm(1j*np.pi/4*(1 - len(S))*op(q6=X))       # one X rotation on readout",
          "for j in S:                            # one ZX gate per subset bit",
          "    U = U @ expm(1j*np.pi/4*op(**{f\"q{j}\": Z, \"q6\": X}))",
          "Yr, worst = op(q6=Y), 0.0",
          "for bits in itertools.product([0, 1], repeat=n):",
          "    psi = np.zeros(2**(n + 1), complex)",
          "    psi[int(\"\".join(map(str, bits)) + \"0\", 2)] = 1  # readout in Z = +1",
          "    label = np.prod([1 - 2*bits[j] for j in S])",
          "    pred = np.real(psi.conj() @ U.conj().T @ Yr @ U @ psi)",
          "    worst = max(worst, abs(pred - label))",
          "print(\"inputs checked:\", 2**n, \" ZX gates:\", len(S))",
          "print(\"largest |<Y> - label|:\", f\"{worst:.1e}\")",
          "# output:",
          "# inputs checked: 64  ZX gates: 4",
          "# largest |<Y> - label|: 0.0e+00",
        ],
      },
      after: [
        "The listing omits its imports and the helper op(), which builds a Kronecker product with the named Pauli matrices on the named qubits and identities elsewhere; the full 21-line file, with these lines unchanged, was the one run. Two features of the parity circuit matter later. Every gate commutes with every other, so their order is irrelevant. And the margin |⟨Y⟩| is exactly 1 on every input, so one measurement shot already gives the right label.",
      ],
    },
    {
      heading: "Majority and the margin that rounding hides",
      body: [
        "Subset majority asks whether most bits in S are +1. The paper’s circuit is a single exponential, exp(i(β/2) Σ_{j∈S} Zⱼ X), and it gives ⟨Y⟩ = sin(β Σ zⱼ). With an odd subset size the sum is never zero, and the paper picks β = 0.9π/n so that β Σ zⱼ stays inside (−π, π). The sign of the sine is then the sign of the sum, so rounding ⟨Y⟩ to ±1 gives zero categorical error. This page confirmed the formula on all 32 inputs for n = 5 with S the full set; the largest difference from sin(β Σ zⱼ) was 1.1 × 10⁻¹⁶ and no sign was wrong.",
        "Zero categorical error is a statement about the exact expectation. On hardware ⟨Y⟩ is estimated from a finite number of ±1 outcomes, and what matters is how far it sits from zero, the margin. The margin is not monotone in the sum. For n = 5, a sum of ±1 gives sin(0.18π) ≈ 0.536, a sum of ±3 gives sin(0.54π) ≈ 0.992, and the unanimous sum ±5 gives sin(0.9π) ≈ 0.309. The inputs on which every bit agrees, the easiest for a person, are the hardest for this circuit to read out, because 0.9π lies past π/2 where the sine turns down.",
        "The table works out the smallest margin over all inputs, and how often it occurs, for subsets of different sizes, assuming S is the full set and the inputs are uniformly random. Up to n = 9 the worst case is the unanimous input with margin sin(0.9π) ≈ 0.309. From n = 11 on, the near-tie inputs with sum ±1 take over, with margin sin(0.9π/n), and they make up a third or more of all inputs.",
      ],
      table: {
        caption: "Readout margins of the paper’s exact majority circuit, β = 0.9π/n, S = all n bits, uniform random inputs (computed for this page)",
        headers: ["n", "Worst-case margin |⟨Y⟩|", "Inputs at which it occurs", "Share of all inputs", "Mean margin"],
        rows: [
          ["3", "0.309", "sum ±3", "25.0%", "0.684"],
          ["5", "0.309", "sum ±5", "6.25%", "0.664"],
          ["7", "0.309", "sum ±7", "1.56%", "0.626"],
          ["9", "0.309", "sums ±1 and ±9", "49.6%", "0.588"],
          ["11", "0.254", "sum ±1", "45.1%", "0.554"],
          ["15", "0.187", "sum ±1", "39.3%", "0.500"],
          ["21", "0.134", "sum ±1", "33.6%", "0.441"],
        ],
      },
      after: [
        "The choice 0.9π is the paper’s, introduced with the words “say”, so it is an example rather than an optimum. A smaller constant would raise the unanimous-input margin and lower the near-tie one. Since near-tie inputs dominate for large n, any constant below π leaves a worst-case margin that shrinks roughly as 1/n.",
      ],
    },
    {
      heading: "From a margin to a shot budget",
      body: [
        "Each run of the circuit returns +1 with probability (1 + ⟨Y⟩)/2. If a device repeats the circuit N times (an odd number) and reports the majority outcome, the chance of the wrong label is a binomial tail. The table below computes it for margins that appear on this page. The last two columns give the smallest odd N that brings the error to 1 percent or below, computed exactly, and the number guaranteed by Hoeffding’s inequality, N ≥ 2 ln(100)/m², which is looser but needs no tables.",
        "The paper makes the same point for the loss: it says that estimating a sample loss to accuracy δ with probability above 99 percent needs at least 2/δ² measurements. As a lower bound that is consistent with standard estimates. For comparison, a normal approximation needs about 6.6/δ² measurements for a two-sided 99 percent guarantee, and Hoeffding’s inequality gives 2 ln(200)/δ² ≈ 10.6/δ². All three grow as 1/δ², which is the scaling that matters.",
      ],
      table: {
        caption: "Probability of a wrong label from a majority vote over N shots, for a given margin m = |⟨Y⟩| (computed for this page; m = 0.05 is an illustration)",
        headers: ["Margin m", "Where it occurs", "Error with 1 shot", "Error with 11 shots", "Error with 101 shots", "Smallest N for ≤ 1%", "Hoeffding N for ≤ 1%"],
        rows: [
          ["1.000", "exact parity circuit, every input", "0", "0", "0", "1", "10"],
          ["0.992", "majority n = 5, sum ±3", "0.0040", "1.7 × 10⁻¹²", "below 10⁻⁹⁰", "1", "10"],
          ["0.536", "majority n = 5, sum ±1", "0.232", "0.024", "2.3 × 10⁻⁹", "17", "33"],
          ["0.309", "majority n = 5, sum ±5", "0.345", "0.141", "7.1 × 10⁻⁴", "55", "97"],
          ["0.187", "majority n = 15, sum ±1", "0.406", "0.261", "0.028", "151", "263"],
          ["0.050", "a weakly trained model", "0.475", "0.433", "0.307", "2,163", "3,685"],
        ],
      },
      after: [
        "Two lessons follow. First, exact circuits with margin 1 are cheap to read; most trained circuits are not exact and sit at smaller margins, where the shot cost grows as 1/m². Second, the paper’s loss, 1 − l(z)⟨Y⟩, rewards pushing margins towards 1, so it also lowers the measurement cost of using the trained model. The paper’s simulations used exact expectations, so none of its reported error rates include this sampling error.",
      ],
    },
    {
      heading: "Why the authors called parity doomed: a 2⁻ⁿ gradient",
      body: [
        "Section 3.1 trains parity with the parameterised circuit exp(iπ/4 X) · exp(−i Σ θⱼ Bⱼ X), which is exact when every θⱼ is π/2 for j in S and 0 otherwise. For S the full set and n a multiple of 4, the paper gives the empirical risk, the loss averaged over all 2ⁿ inputs, as 1 − cos(θ₁ + ⋯ + θₙ) sin θ₁ ⋯ sin θₙ. This page checked that formula against a direct simulation for n = 4 and n = 8 at random angles; the two agreed to better than 10⁻¹⁵, and both gave a risk of zero at θⱼ = π/2.",
        "The formula allows an exact calculation of how flat the landscape is. Write the product part as the real part of Π e^{iθⱼ} sin θⱼ. Each factor e^{iθ} sin θ equals (e^{2iθ} − 1)/(2i), so the product expands into 2ⁿ terms, one for each subset T of the angles, each a pure oscillation e^{2iΣ_{j∈T} θⱼ} with coefficient of size 2⁻ⁿ. Differentiating with respect to θ₁ removes the terms without θ₁ and multiplies the others by 2i, leaving 2ⁿ⁻¹ terms of size 2¹⁻ⁿ. Distinct oscillations are uncorrelated when the angles are uniformly random, and the real part of each has mean square equal to half its squared size. The mean of the derivative is zero and its variance is 2ⁿ⁻¹ × (2¹⁻ⁿ)² / 2 = 2⁻ⁿ.",
        "A random starting point therefore has slopes of typical size 2^(−n/2). Telling the sign of a slope s from two estimated expectations, each the mean of N shots, needs roughly N > 2/s² shots, which here is 2ⁿ⁺¹. The table compares the exact variance with a Monte Carlo estimate from 400,000 random angle sets per row.",
      ],
      table: {
        caption: "Variance of ∂R/∂θ₁ for the paper’s full-parity risk at uniformly random angles (computed for this page; Monte Carlo seed 2026)",
        headers: ["Bits n", "Exact variance 2⁻ⁿ", "Monte Carlo estimate", "Typical slope 2^(−n/2)", "Shots to see its sign, about 2ⁿ⁺¹"],
        rows: [
          ["4", "0.0625", "0.0625", "0.25", "32"],
          ["8", "3.91 × 10⁻³", "3.96 × 10⁻³", "0.0625", "512"],
          ["12", "2.44 × 10⁻⁴", "2.53 × 10⁻⁴", "0.0156", "8,192"],
          ["16", "1.53 × 10⁻⁵", "1.62 × 10⁻⁵", "0.0039", "131,072"],
          ["20", "9.54 × 10⁻⁷", "9.33 × 10⁻⁷", "0.00098", "2,097,152"],
        ],
      },
      after: [
        "This is the same scaling that Shalev-Shwartz, Shamir and Shammah found for classical networks in “Failures of Gradient-Based Deep Learning”, which Farhi and Neven cite at this point. Their Theorem 1 bounds the variance of the gradient across the 2ᵈ possible parities on d bits by a constant divided by 2ᵈ, for any differentiable model, and their experiment shows training stalling at about d = 30. Farhi and Neven’s own simulations stopped at 16 bits, where the table shows slopes of about 0.004 at a random start. The difficulty is a property of learning an unknown parity by gradients, not of quantum hardware.",
      ],
    },
    {
      heading: "The five simulations in Section 3, side by side",
      body: [
        "The paper reports its learning experiments in prose, often without tables or exact counts. The table gathers what it does state, from the arXiv full text, with qubit counts that follow from the setup (n data qubits plus one readout qubit).",
      ],
      table: {
        caption: "Learning experiments reported by Farhi and Neven (2018); all are noiseless classical simulations",
        headers: ["Experiment (section)", "Data", "Qubits", "Parameters", "Reported outcome"],
        rows: [
          ["Subset parity (3.1)", "6- to 16-bit strings, random starts", "7 to 17", "one per bit", "Learned with far fewer than 2ⁿ samples; 10% label noise did not stop learning"],
          ["Subset majority (3.2)", "small n", "n + 1", "one per bit", "Learned with low sample complexity; no numbers given"],
          ["Digits, random gates (3.3)", "4 × 4 MNIST, 3 against 6, 6,031 strings", "17", "500 or 1,000 gates", "Categorical error settled near 10% after a few hundred samples"],
          ["Digits, ZX and XX layers (3.3)", "same", "17", "96", "About 2% categorical error before the full set was seen"],
          ["Digits in superposition (3.4)", "one state per label, all its strings", "17", "136 (ZX and ZZX)", "A few percent error; test strings were inside the training states"],
          ["Quantum-state label (3.5)", "8-qubit product states, Ising sign on a 3-regular graph", "9", "12, then 44", "About 97% correct on about 1,000 test states; about 3% error with 44"],
        ],
      },
      after: [
        "The parameter counts can be checked from the descriptions: six layers of 16 two-qubit gates give 96; ZX gates on 16 qubits plus ZZX gates on all 120 pairs give 136; a 3-regular graph on 8 vertices has 8 × 3/2 = 12 edges, and two more layers of 16 gates add 32 to make 44. The cleaned digit set has 3,514 + 2,517 = 6,031 strings. The comparison classical network, one hidden layer of 10 neurons, reached under 1 percent error.",
      ],
    },
    {
      heading: "What came after the readout-qubit model",
      body: [
        "Most later papers kept the core of the design, data in, trainable gates, one measured observable, and changed the encoding, the gate layout or the readout. The table lists work opened for this page, with what each added. Numbers are as reported by the named source.",
      ],
      table: {
        caption: "Selected follow-ups and critiques, from the pages listed in the references",
        headers: ["Year", "Work", "What it added or found", "Source"],
        rows: [
          ["2018", "McClean, Boixo, Smelyanskiy, Babbush, Neven", "For circuits that form 2-designs, the chance of a non-negligible gradient falls exponentially with qubit number", "arXiv 1803.11173; Nature Communications 9, 4812"],
          ["2018", "Mitarai, Negoro, Kitagawa, Fujii", "Circuit learning: trained circuits approximate nonlinear functions", "arXiv 1803.00745; DOI 10.1103/PhysRevA.98.032309"],
          ["2018 (published 2019)", "Havlíček and six co-authors", "Variational classifier and kernel estimator run on a superconducting processor", "arXiv 1804.11326"],
          ["2018", "Cong, Choi, Lukin", "Quantum convolutional network with O(log N) parameters for N qubits", "arXiv 1810.03787"],
          ["2020", "Broughton and 28 co-authors", "TensorFlow Quantum library; its MNIST tutorial follows this paper", "arXiv 2003.02989; tensorflow.org tutorial"],
          ["2020", "Abbas, Sutter, Zoufal, Lucchi, Figalli, Woerner", "Effective dimension; an 8-parameter, 4-qubit model trained on ibmq_montreal", "arXiv 2011.00027"],
          ["2023", "Cerezo and 11 co-authors", "Models provably free of barren plateaus may often be classically simulable", "arXiv 2312.09121"],
          ["2024", "Bowles, Ahmed, Schuld", "12 models on 160 datasets; untuned classical models generally did better", "arXiv 2403.07059"],
          ["2024", "Larocca and 9 co-authors", "Review: ansatz, initial state, observable, loss and noise can each cause barren plateaus", "arXiv 2405.00781"],
        ],
      },
      after: [
        "The TensorFlow Quantum tutorial is the closest re-implementation. It uses 16 data qubits and one readout qubit with an XX layer and a ZZ layer (32 parameters), a hinge loss, and 10,338 training images after removing contradictory examples. In the run recorded on the page, the quantum model reached a test accuracy of 0.8977, a 37-parameter classical network 0.9162, and a full convolutional network with about 1.2 million parameters 0.9995. These are one recorded run, not a benchmark.",
        "Abbas and co-authors present the most positive later result for models of this kind: in their simulations a quantum network reached a higher effective dimension and a lower training loss than a classical network with the same 8 parameters, and the ibmq_montreal run trained in about 33 steps. Their own paper notes the hardware experiment was run once. Bowles, Ahmed and Schuld’s large benchmark points the other way for small classical datasets.",
      ],
    },
    {
      heading: "What the paper is taken to say, and what it says",
      body: [
        "The paper is short, early and widely cited, which makes it easy to quote loosely. The points below separate its claims from claims later attached to it.",
      ],
      bullets: [
        "Often said: it showed quantum neural networks can classify MNIST. What it shows: a 17-qubit simulation separating two digits after downsampling to 16 binary pixels and removing 197 ambiguous strings, with about 2% error, worse than a tiny classical network.",
        "Often said: it showed a quantum advantage for learning. What it says: “we cannot make a case for any quantum advantage over classical competitors for supervised learning.”",
        "Often said: QNNs can learn any Boolean function. What it shows: any Boolean function can be represented, some only with exponentially long circuits; learning parity by gradient descent fails at large n.",
        "Often said: it ran on Google hardware. What it shows: classical simulations only, sized for near-term processors.",
        "Often said: it introduced barren plateaus. What it shows: one exact example of vanishing gradients, for parity; the general result is McClean and co-authors’ separate paper.",
      ],
    },
    {
      heading: "Questions the paper left open, and where they stand",
      body: [
        "The conclusions list problems the authors could not settle. Which labels a given gate set can represent, and learn, is still mostly answered case by case. Choosing gate sets remains heuristic; later work on quantum convolutional networks and on symmetry-respecting circuits gives some principles, but no general recipe. The cost of preparing fresh superposition states for every gradient step, and how to choose their phases, was not resolved in the paper.",
        "The largest open question is the one the authors raise last: whether a device beyond classical simulation can learn something useful that classical learners cannot. As of December 2026 the sources opened for this page do not report such a result for this model on classical data. The two critiques listed above narrow where to look. Cerezo and co-authors suggest that circuits structured enough to train may often be simulable from classical data gathered on a quantum device, and Bowles, Ahmed and Schuld find small classical datasets a poor place to look. Quantum data, as in the paper’s own Section 3.5, remains the more promising setting, but the paper’s example used product states that a classical learner could also handle.",
      ],
    },
  ],
  refs: [
    { title: "Classification with Quantum Neural Networks on Near Term Processors", url: "https://arxiv.org/abs/1802.06002", publisher: "arXiv:1802.06002, E. Farhi and H. Neven", note: "Opened 30 December 2026. Abstract page: title, the two authors, submission on 16 February 2018 and v2 on 30 August 2018, no journal reference listed. Also opened the full text at arxiv.org/pdf/1802.06002 and checked the affiliations, the |z, 1⟩ input and Y readout, the loss 1 − l(z)⟨Y⟩, the 2/δ² measurement statement, the Hadamard-test gradient with depth 2L + 2, Equations 9, 11, 13, 16, 18 and 20, β = 0.9π/n, the parity risk formula and the word “doomed”, the digit data counts (197 removed, 3,514 and 2,517), the 10% and 2% error rates and 96 parameters, the 136-parameter superposition circuit, the 12- and 44-parameter quantum-state results, the 40-qubit remark and the no-advantage statement." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv:1803.11173, J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush, H. Neven; Nature Communications 9, 4812 (2018)", note: "Opened 30 December 2026. Abstract page. Checked the five authors, the 29 March 2018 submission, the journal reference and DOI 10.1038/s41467-018-07090-4, and the result that the probability of a non-negligible gradient falls exponentially with qubit number for circuits forming 2-designs." },
    { title: "Failures of Gradient-Based Deep Learning", url: "https://arxiv.org/pdf/1703.07950", publisher: "arXiv:1703.07950, S. Shalev-Shwartz, O. Shamir, S. Shammah", note: "Opened 30 December 2026. Full text and abstract page (submitted 23 March 2017). Checked Section 2 on parities: the random-parity setup, Theorem 1 bounding the gradient variance by a constant over 2ᵈ for orthogonal targets, and the experiment showing no progress beyond chance around d = 30." },
    { title: "Quantum Circuit Learning", url: "https://arxiv.org/abs/1803.00745", publisher: "arXiv:1803.00745, K. Mitarai, M. Negoro, M. Kitagawa, K. Fujii; DOI 10.1103/PhysRevA.98.032309", note: "Opened 30 December 2026. Abstract page. Checked the four authors, the 2 March 2018 submission, the DOI, and the claim that trained short circuits can approximate nonlinear functions." },
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326", publisher: "arXiv:1804.11326, V. Havlíček and six co-authors; DOI 10.1038/s41586-019-0980-2", note: "Opened 30 December 2026. Abstract page. Checked the seven authors, the 30 April 2018 submission, the DOI, and that both the variational classifier and the kernel estimator were implemented on a superconducting processor." },
    { title: "Quantum Convolutional Neural Networks", url: "https://arxiv.org/abs/1810.03787", publisher: "arXiv:1810.03787, I. Cong, S. Choi, M. D. Lukin; DOI 10.1038/s41567-019-0648-8", note: "Opened 30 December 2026. Abstract page. Checked the authors, the 9 October 2018 submission, the DOI, the O(log N) parameter count and the two applications (symmetry-protected phases and error-correction design)." },
    { title: "TensorFlow Quantum: A Software Framework for Quantum Machine Learning", url: "https://arxiv.org/abs/2003.02989", publisher: "arXiv:2003.02989, M. Broughton and 28 co-authors", note: "Opened 30 December 2026. Abstract page. Checked the 29 authors including H. Neven, the 6 March 2020 submission and v2 of 26 August 2021, and that the library targets hybrid quantum-classical models for classical or quantum data, with quantum classification among the demonstrated applications." },
    { title: "MNIST classification (TensorFlow Quantum tutorial)", url: "https://www.tensorflow.org/quantum/tutorials/mnist", publisher: "TensorFlow Quantum documentation, Google", note: "Opened 30 December 2026. Checked that it cites arXiv 1802.06002, the 4 × 4 downsampling, threshold 0.5, removal of contradictory examples (10,338 training images), 16 data qubits plus one readout, XX and ZZ layers with 32 parameters, hinge loss, the recorded test accuracies 0.8977 (quantum), 0.9162 (37-parameter classical) and 0.9995 (about 1.2 million parameters), and the page’s conclusion that the classical network easily wins." },
    { title: "The power of quantum neural networks", url: "https://arxiv.org/abs/2011.00027", publisher: "arXiv:2011.00027, A. Abbas, D. Sutter, C. Zoufal, A. Lucchi, A. Figalli, S. Woerner; DOI 10.1038/s43588-021-00084-1", note: "Opened 30 December 2026. Abstract page (submitted 30 October 2020) and full text at arxiv.org/pdf/2011.00027. Checked the effective-dimension definition, the 8-parameter models with 4 inputs, the 4-qubit run on ibmq_montreal with the Iris data, training stopped near 33 steps, and the authors’ note that the hardware run was done once." },
    { title: "Does provable absence of barren plateaus imply classical simulability?", url: "https://arxiv.org/abs/2312.09121", publisher: "arXiv:2312.09121, M. Cerezo and 11 co-authors; DOI 10.1038/s41467-025-63099-6", note: "Opened 30 December 2026. Abstract page (v3, 25 August 2025). Checked the 12 authors, the 14 December 2023 submission, and the argument that many barren-plateau-free models may be classically simulable once classical data are gathered from a quantum device, with the stated caveats." },
    { title: "Better than classical? The subtle art of benchmarking quantum machine learning models", url: "https://arxiv.org/abs/2403.07059", publisher: "arXiv:2403.07059, J. Bowles, S. Ahmed, M. Schuld", note: "Opened 30 December 2026. Abstract page. Checked the 11 March 2024 submission, 12 models on 6 tasks giving 160 datasets, that untuned classical models generally outperformed the quantum classifiers, and that removing entanglement often gave equal or better results." },
    { title: "Barren Plateaus in Variational Quantum Computing", url: "https://arxiv.org/abs/2405.00781", publisher: "arXiv:2405.00781, M. Larocca and 9 co-authors; DOI 10.1038/s42254-025-00813-9", note: "Opened 30 December 2026. Abstract page (submitted 1 May 2024, v2 8 May 2025). Checked the ten authors including J. R. McClean and M. Cerezo, and the review’s list of causes: ansatz, initial state, observable, loss function and hardware noise." },
  ],
};
