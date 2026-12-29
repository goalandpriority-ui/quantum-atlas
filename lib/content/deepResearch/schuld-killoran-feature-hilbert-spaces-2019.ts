import type { DeepProfile } from "../deepTypes";

export const schuldKilloranFeatureHilbertSpaces2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The paper’s claim in one chain: encoding, kernel, function class",
      body: [
        "The paper rests on a chain of three links from classical learning theory: a feature map φ sends x into a Hilbert space F; the inner product κ(x, x′) = ⟨φ(x), φ(x′)⟩ is then a kernel, so every matrix of its values is positive semidefinite; and by the representer theorem the best regularised model is f(x) = Σₘ αₘ κ(x, xₘ), so training needs only the M × M kernel matrix.",
        "Schuld and Killoran’s contribution is to place a quantum circuit at the first link. A state-preparation circuit U_φ(x) acting on |0…0⟩ produces |φ(x)⟩, and that is a feature map into the Hilbert space of the device. The second and third links then follow with no extra work: the overlap of encoded states is a kernel, and the models the device can express are linear in the encoded state. The phrase “feature Hilbert space” in the title means this: the Hilbert space of the quantum system, used as the feature space of a kernel method.",
        "The table lists the kernels the paper reads off for common encodings, with a size count this page added.",
      ],
      table: {
        caption: "Encodings and the kernels they induce. Kernels as given by Schuld and Killoran (2018); the size column is this page’s count for N = 4 input features.",
        headers: ["Encoding", "Encoded state", "Kernel (paper)", "Resources for N = 4 features (this page)"],
        rows: [
          ["Basis", "bit string b → |b⟩", "Kronecker delta: 1 if b = b′, else 0", "4 qubits for 4 binary features; 16 basis states"],
          ["Amplitude", "normalised x → Σᵢ xᵢ|i⟩", "Linear kernel xᵀx′", "2 qubits hold 4 amplitudes"],
          ["d copies of amplitude", "|x⟩ ⊗ … ⊗ |x⟩", "Polynomial kernel (xᵀx′)ᵈ", "2d qubits, for example 6 qubits for d = 3"],
          ["Product of rotations", "⊗ᵢ (cos xᵢ|0⟩ + sin xᵢ|1⟩)", "Cosine kernel ∏ᵢ cos(xᵢ − x′ᵢ)", "4 qubits, one per feature"],
          ["Squeezing phase", "⊗ᵢ squeezed vacuum with phase xᵢ", "Product of single-mode overlaps (next sections)", "4 optical modes; infinite-dimensional Fock space"],
        ],
      },
      after: [
        "The table already shows the paper’s message that the encoding is the model. Amplitude encoding into 2 qubits can only ever produce a linear classifier on the raw inputs, however clever the circuit after it. A product of rotations gives a nonlinear, periodic kernel with no entangling gates at all. The question of which encoding to use is a question of which kernel suits the data.",
      ],
    },
    {
      heading: "Worked example, part 1: the kernels of two small qubit encodings",
      body: [
        "This example was computed for this page in NumPy and checked against closed forms; the inputs are illustrations. It uses rotations RY(θ) = [[cos θ/2, −sin θ/2], [sin θ/2, cos θ/2]] and RZ(θ) = diag(e^{−iθ/2}, e^{iθ/2}), the usual qubit conventions. Because RY(θ) rotates by half the angle, its product kernel is a cosine of half the difference, the paper’s cosine kernel with the inputs halved.",
        "Step 1, one qubit. Encode x = 0.6 as RY(0.6)|0⟩ = (0.95534, 0.29552) and x′ = 1.4 as (0.76484, 0.64422). The inner product is 0.95534 × 0.76484 + 0.29552 × 0.64422 = 0.92106, which equals cos(0.4), the cosine of half the difference 0.8. The fidelity, the squared overlap that a compute-uncompute circuit measures, is 0.92106² = 0.84835.",
        "Step 2, map A on two qubits. Put feature 1 on qubit 1 and feature 2 on qubit 2: |A(x)⟩ = RY(x₁)|0⟩ ⊗ RY(x₂)|0⟩. Overlaps of product states multiply, so κ_A(x, x′) = cos((x₁ − x′₁)/2) cos((x₂ − x′₂)/2) and the fidelity kernel is the product of the two cos² factors. For x = (0.6, 2.0) and x′ = (1.4, 0.9) the factors are cos²(0.4) = 0.84835 and cos²(0.55) = 0.72680, so the fidelity kernel is 0.61658. The full 4-component state vectors give the same number.",
        "Step 3, map B on two qubits. Now apply RY(xᵢ) and then RZ(xᵢ) to qubit i, so each feature sets both the tilt and the turn of its qubit’s Bloch vector. That vector becomes n(x) = (sin x cos x, sin x sin x, cos x), and the single-qubit fidelity between two such states is (1 + n·n′)/2, which works out to ½[1 + cos x cos x′ + sin x sin x′ cos(x − x′)]. For the same two inputs the factors are 0.76397 and 0.53220, and the kernel is 0.40659, lower than map A’s 0.61658. The overlap itself is now complex, 0.62983 − 0.09949i, which is why a real kernel is taken as its absolute square.",
        "The closed forms were checked on 1,000 random input pairs: both agree with the state-vector overlaps to within 9 × 10⁻¹⁶. One more count shows what the explicit view sees. The density matrices ρ(x) of map A span a 9-dimensional real space (3 per qubit: I, X and Z), while those of map B span 16 dimensions, all of I, X, Y and Z on each qubit. Map B has a bigger feature space on the same two qubits, and its kernel values between distinct points come out smaller.",
      ],
    },
    {
      heading: "Worked example, part 2: a four-point support vector machine and the observable it equals",
      body: [
        "Take four training points on the square [0, π]², an illustration chosen for this page: x₁ = (0.4, 0.5) and x₂ = (2.7, 2.6) with label +1, x₃ = (0.5, 2.6) and x₄ = (2.6, 0.3) with label −1. No straight line in the plane separates them. The fidelity kernel matrix of map A has off-diagonal entries k₁₂ = 0.04131, k₁₃ = 0.24696, k₁₄ = 0.20370, k₂₃ = 0.20575, k₂₄ = 0.16645 and k₃₄ = 0.04131, with eigenvalues 0.625, 0.957, 0.962 and 1.456, so it is a valid, well-conditioned kernel.",
        "This is the implicit approach: hand the matrix to a hard-margin support vector machine. Its dual problem, maximise Σαᵢ − ½ΣᵢΣⱼ αᵢαⱼyᵢyⱼkᵢⱼ with αᵢ ≥ 0 and Σαᵢyᵢ = 0, was solved with SciPy. All four points end up as support vectors, the decision values on the training points come out as exactly +1, +1, −1, −1, and the bias is b = 0.00014. The table gives the solution for both maps.",
      ],
      table: {
        caption: "Hard-margin SVM on the four points with the fidelity kernels of maps A and B (QuantumAtlas computation, NumPy 2.5.3 and SciPy 1.18.1, 30 December 2026).",
        headers: ["Quantity", "Map A (RY on each qubit)", "Map B (RY then RZ on each qubit)"],
        rows: [
          ["Largest off-diagonal kernel value", "0.24696 (k₁₃)", "0.06144 (k₁₃)"],
          ["Smallest kernel-matrix eigenvalue", "0.625", "0.906"],
          ["Dual weights α₁, α₂, α₃, α₄", "1.657, 1.527, 1.661, 1.523", "1.116, 1.089, 1.113, 1.092"],
          ["‖w‖² = Σ αᵢαⱼyᵢyⱼkᵢⱼ", "6.3675", "4.4104"],
          ["Margin 1/‖w‖", "0.396", "0.476"],
          ["Eigenvalues of W = Σ αᵢyᵢρ(xᵢ)", "−1.286, −1.237, 1.238, 1.285", "−1.066, −1.033, 1.040, 1.059"],
          ["f(0.7, 0.7)", "+0.704", "+0.830"],
          ["f(0.6, 2.2)", "−0.664", "−0.757"],
          ["f(1.6, 1.6)", "+0.002", "−0.002"],
        ],
      },
      after: [
        "Now the explicit view. The kernel expansion f(x) = Σ αᵢyᵢ |⟨φ(xᵢ)|φ(x)⟩|² + b can be rewritten as f(x) = ⟨φ(x)|W|φ(x)⟩ + b with W = Σ αᵢyᵢ |φ(xᵢ)⟩⟨φ(xᵢ)|, a 4 × 4 Hermitian matrix. So the trained support vector machine is a measurement: prepare |φ(x)⟩, measure the observable W, add b. For all three test points the two formulas agree to about 10⁻¹⁶. This is the link between the paper’s implicit and explicit approaches that Schuld later made general in 2021: the best explicit model is a measurement built from the training states.",
        "Two checks on W are worth tracing. Its trace is Σ αᵢyᵢ, which the dual constraint forces to zero, and indeed the eigenvalues come in near-cancelling pairs. Its squared Hilbert–Schmidt norm, tr(W²), equals ‖w‖² = 6.3675 for map A, because the feature vectors here are the density matrices and their inner product is the fidelity. The margin of map B is larger, 0.476 against 0.396, since its feature space pushes the four points closer to orthogonal. The point (1.6, 1.6), half-way along the diagonal, sits on the boundary for both maps and gets opposite signs, a reminder that two valid kernels can disagree wherever the data say nothing.",
      ],
    },
    {
      heading: "The squeezing feature map: the state, the kernel and what c does",
      body: [
        "In the paper’s optical example each feature is written into the phase of a squeezed vacuum state. Squeezed vacuum with squeezing r and phase ϕ is a sum over even photon numbers, with amplitude proportional to √((2n)!)/(2ⁿ n!) × (−e^{iϕ} tanh r)ⁿ on |2n⟩ and an overall factor 1/√(cosh r). The feature map fixes r = c, a hyperparameter, and sets ϕ = x. A two-feature input uses two modes, and the full state is the product of the single-mode states.",
        "The kernel per mode has a closed form. For real c the paper’s expression becomes ⟨(c, x)|(c, x′)⟩ = sech c / √(1 − e^{i(x′ − x)} tanh² c), and its squared modulus is sech² c / √(1 − 2t cos(x′ − x) + t²) with t = tanh² c. This page checked the closed form against the photon-number sum, which needs a cut-off: at c = 1.5 and a phase difference of 0.5, the sum truncated at 40 photons gives 0.54334 + 0.28119i, at 100 photons 0.54400 + 0.27970i, and at 200 photons it matches the closed form, 0.54400 + 0.27970i, to six decimals. The listing below reproduces that check.",
        "The squeezing strength sets the kernel’s width. The table lists the squared kernel for one mode at several phase differences, together with the phase difference at which it falls to one half and the photon numbers needed to hold 99.9% of one encoded state.",
      ],
      table: {
        caption: "Single-mode squeezing kernel |⟨(c, x)|(c, x′)⟩|² against the phase difference Δ = x′ − x (computed for this page from the closed form and checked against Fock-space sums). c values are those in the paper’s Figure 4.",
        headers: ["c", "Δ = 0.1", "Δ = 0.25", "Δ = 0.5", "Δ = 1.0", "Δ = π", "Δ at which |κ|² = 0.5", "Mean photons sinh² c", "Photons holding 99.9%"],
        rows: [
          ["1.0", "0.9840", "0.9112", "0.7443", "0.4985", "0.2658", "0.996", "1.38", "20"],
          ["1.5", "0.8942", "0.6250", "0.3742", "0.2038", "0.0993", "0.348", "4.53", "54"],
          ["2.0", "0.5913", "0.2820", "0.1465", "0.0762", "0.0366", "0.127", "13.15", "148"],
        ],
      },
      code: {
        caption: "Squeezing kernel from a truncated Fock-space sum and from the closed form. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 40 0.995978 (0.543342+0.281185j); 100 0.999993 (0.544+0.279696j); 200 1.0 (0.544001+0.279699j); closed form (0.544001+0.279699j) |k|^2 = 0.3742.",
        lines: [
          "import numpy as np",
          "from math import lgamma",
          "",
          "def squeezed(c, phase, nmax):",
          "    # squeezed vacuum in the Fock basis |0>, |1>, ..., |nmax>",
          "    v = np.zeros(nmax + 1, complex)",
          "    for k in range(nmax // 2 + 1):",
          "        mag = np.exp(0.5 * lgamma(2 * k + 1) - k * np.log(2) - lgamma(k + 1))",
          "        v[2 * k] = mag * (-np.exp(1j * phase) * np.tanh(c)) ** k",
          "    return v / np.sqrt(np.cosh(c))",
          "",
          "def closed_form(c, dx):",
          "    return (1 / np.cosh(c)) / np.sqrt(1 - np.exp(1j * dx) * np.tanh(c) ** 2)",
          "",
          "c, x, xp = 1.5, 0.2, 0.7",
          "for nmax in (40, 100, 200):",
          "    a, b = squeezed(c, x, nmax), squeezed(c, xp, nmax)",
          "    print(nmax, round(np.vdot(a, a).real, 6), np.round(np.vdot(a, b), 6))",
          "k = closed_form(c, xp - x)",
          "print('closed form', np.round(k, 6), '|k|^2 =', round(abs(k) ** 2, 4))",
        ],
      },
      after: [
        "Three features of the table are worth stating. Larger squeezing makes the kernel more local: the half-width shrinks from 0.996 at c = 1.0 to 0.127 at c = 2.0, so c acts like the bandwidth of a Gaussian kernel, which matches the paper’s remark that c sets the kernel’s variance. The kernel never reaches zero for one mode: at the largest phase difference, π, it bottoms out at sech² c / (1 + tanh² c), 0.266 at c = 1.0. And the more squeezing, the more photon numbers matter: holding 99.9% of the state takes photon numbers up to 148 at c = 2.0, and a 40-photon cut-off keeps only 91.9% of the norm. For a two-feature input the kernel is a product, for example 0.3927 between (0, 0) and (0.3, −0.2) at c = 1.5.",
      ],
    },
    {
      heading: "Linear independence in Fock space, and why it means every labelling can be fitted",
      body: [
        "The paper’s appendices prove two propositions that explain why the squeezing feature space is so roomy. Proposition 2 says squeezed vacuum states with the same c > 0 but pairwise different phases are linearly independent; the proof reduces to a Vandermonde-type determinant that cannot vanish when the phases differ. Proposition 1 links this to classification: when the feature vectors are linearly independent, a hyperplane in feature space can realise any assignment of two labels to the points. The authors add a Mathematica check that 10 such states with random squeezing factors have full rank when the Fock space is cut at 40 dimensions.",
        "This page repeated the check numerically, with 10 random phases on [0, 2π] and the photon-number cut at 40. The 10 vectors have rank 10 for c = 1.0 and c = 1.5. Their Gram matrix is valid but not far from singular: its smallest eigenvalue is 5.1 × 10⁻⁵ at c = 1.0 and 0.0054 at c = 1.5, against largest eigenvalues of 6.93 and 4.78. The squared-modulus kernel matrix of the same points has smallest eigenvalues 0.0023 and 0.0205. At c = 1.5 the 40-photon cut already changes Gram entries by up to 0.004 relative to the closed form, so a numerical check of this kind should state its cut-off.",
        "Linear independence cuts both ways. A linear model in Fock space can separate any finite training set, which the authors’ perceptron shows by reaching training accuracy 1 on the blobs data, but fitting the training set then says nothing about generalisation: the same figure shows test accuracy not improving. Classical kernel theory says the same about very narrow Gaussian kernels.",
      ],
    },
    {
      heading: "The explicit photonic classifier, gate by gate",
      body: [
        "For the explicit approach the authors design a circuit that acts as the model. Two optical modes start in vacuum, each is squeezed with its input feature as the phase, and then a trainable block is repeated four times. Each block applies a beamsplitter between the two modes, a displacement on each mode, a quadratic phase gate on each mode and a cubic phase gate on each mode, eight parameters per block. The cubic phase gate is the only non-Gaussian element. At the end the probabilities of two photon patterns serve as class scores.",
      ],
      table: {
        caption: "The explicit classifier as reported by Schuld and Killoran (2018); parameter count per block is this page’s tally of the gates listed in the paper’s Figure 7.",
        headers: ["Item", "Setting in the paper"],
        rows: [
          ["Modes", "2, starting in vacuum"],
          ["Feature map", "Squeezing on each mode, phase set by the input feature"],
          ["Block", "Beamsplitter BS(θ₁, θ₂), displacements D(θ₃), D(θ₄), quadratic phase P(θ₅), P(θ₆), cubic phase V(θ₇), V(θ₈)"],
          ["Repetitions and parameters", "4 blocks, 32 parameters (8 per block)"],
          ["Outputs", "o₀ = p(n₁ = 2, n₂ = 0), o₁ = p(n₁ = 0, n₂ = 2), normalised as o₀/(o₀ + o₁) and o₁/(o₀ + o₁)"],
          ["Data", "Moons, 150 training and 50 test points"],
          ["Training", "Stochastic gradient descent, batch size 5, 5,000 steps, adaptive learning rate, square loss with light ℓ₂ regularisation"],
          ["Reported behaviour", "Loss falls mainly in the first 200 steps and approaches zero"],
        ],
      },
      after: [
        "Reading two specific two-photon patterns means the circuit must route probability into a small corner of Fock space, and those raw probabilities can be tiny; hence the pairwise normalisation and the paper’s warning that a softmax would flatten them towards one half each. The cubic phase gate makes this circuit non-Gaussian, unlike the feature map, but the paper does not claim it is hard to simulate.",
      ],
    },
    {
      heading: "Why the authors called their own kernel classically easy, and what that costs",
      body: [
        "The closed form above makes the authors’ remark about Gaussian simulability concrete: each mode costs one complex square root and a few multiplications, so a full kernel entry for N features costs about N such evaluations on a laptop, exactly and without shot noise.",
        "A quantum device, by contrast, estimates each entry from repeated measurements. The table below shows the scale of a training kernel matrix if every entry needs a fixed number of shots; the shot counts are illustrations, not values from the paper, and real costs depend on the accuracy needed and on how small the entries are.",
      ],
      table: {
        caption: "Measurement cost of one training kernel matrix with M points: M(M − 1)/2 independent entries (this page’s arithmetic; shots per entry are illustrations).",
        headers: ["Training points M", "Entries to estimate", "Total shots at 1,000 per entry", "Total shots at 10,000 per entry"],
        rows: [
          ["100", "4,950", "4.95 million", "49.5 million"],
          ["1,000", "499,500", "about 500 million", "about 5.0 billion"],
          ["10,000", "49,995,000", "about 5.0 × 10¹⁰", "about 5.0 × 10¹¹"],
        ],
      },
      after: [
        "So for this kernel the quantum route is strictly worse than the classical one; the example’s value is that the framework can be checked on it. The quantum kernel estimation page on this site works through what finite shots do to an estimated kernel matrix.",
      ],
    },
    {
      heading: "What later work confirmed, extended and overturned",
      body: [
        "The framework itself has held up; what changed is the view of when it can help. The table lists the main follow-ups opened for this page, in order.",
      ],
      table: {
        caption: "Follow-up work on quantum feature maps and kernels (as reported in the opened papers; values are the authors’ own).",
        headers: ["Year (arXiv)", "Authors", "What they showed", "Direction"],
        rows: [
          ["2018", "Havlíček, Córcoles, Temme, Harrow, Kandala, Chow, Gambetta", "Qubit feature map, kernel estimator and variational classifier run on a superconducting processor", "Confirmed on hardware"],
          ["2020", "Lloyd, Schuld, Ijaz, Izaac, Killoran", "Train the embedding to separate classes; the best measurement then follows from the distance used", "Extended"],
          ["2020", "Liu, Arunachalam, Temme", "Proven speed-up for a quantum kernel on a discrete-logarithm task, robust to sampling error, fault-tolerant hardware", "Extended (constructed task)"],
          ["2020", "Huang, Broughton, Mohseni, Babbush, Boixo, Neven, McClean", "Classical learners with data often compete with quantum models; projected quantum models; tests up to 30 qubits", "Limited the scope"],
          ["2021", "Schuld", "Supervised quantum models of the form tr[ρ(x)M] are kernel methods; kernel training reaches minima at least as good as variational training", "Generalised"],
          ["2021", "Peters and 8 coauthors", "17 qubits of Sycamore classify 67-dimensional supernova data, results comparable to classical methods", "Hardware test"],
          ["2021", "Kübler, Buchholz, Schölkopf", "Advantage most likely with a low-dimensional RKHS holding classically hard functions, i.e. problem knowledge built into the kernel", "Limited the scope"],
          ["2022", "Thanasilp, Wang, Cerezo, Holmes", "Kernel values concentrate exponentially from expressivity, entanglement, global measurement or noise", "Limited the scope"],
          ["2024", "Bowles, Ahmed, Schuld", "12 quantum models on 160 data sets: standard classical models generally win; removing entanglement often does not hurt", "Limited the scope"],
          ["2024", "Yin and 11 coauthors", "Two photons in a six-mode chip, inputs as phases; authors report beating Gaussian and neural tangent kernels on their task", "Hardware test (photonic)"],
        ],
      },
      after: [
        "Concentration hits the simplest encoding in this example too. For map A with features drawn uniformly from [0, 2π], each qubit’s fidelity factor cos²(Δ/2) has mean 1/2 and mean square 3/8, so the n-qubit kernel between random inputs has mean 2⁻ⁿ and standard deviation √((3/8)ⁿ − (1/4)ⁿ). That gives a mean of 0.25 and spread 0.28 on 2 qubits, but a mean of 9.5 × 10⁻⁷ and spread 5.5 × 10⁻⁵ on 20 qubits, values that a few thousand shots cannot resolve (this page’s calculation, checked by sampling). Rescaling inputs to a narrower range, the bandwidth idea, is the usual repair.",
        "The 2026 review by Tanner, Kam and Wang adds dequantisation to the obstacles: where tensor-network methods can contract a feature map classically in polynomial time, the reviewers note, any advantage shrinks to a polynomial gap at best.",
      ],
    },
    {
      heading: "What the paper is often misquoted as saying",
      body: [
        "A few claims get attached to this short, widely cited paper that it does not make.",
      ],
      bullets: [
        "It does not claim a quantum advantage; its own example kernel is classically easy.",
        "It reports no hardware experiment; every result is a Strawberry Fields and scikit-learn simulation.",
        "It is not the source of the density-matrix kernel: it works mainly with ⟨φ(x)|φ(x′)⟩, and Schuld’s 2021 paper credits the density-matrix feature space to Havlíček and coauthors.",
        "It does not say bigger feature spaces learn better; its perceptron shows the reverse risk.",
        "It does not call variational circuits useless; the explicit circuit is one of its two designs, and the claim that kernel training finds at least as good minima came in 2021.",
      ],
    },
    {
      heading: "Open questions the paper left, and where they stand",
      body: [
        "The paper closes with questions rather than claims, and most remain open at the end of 2026. Which non-Gaussian feature maps are both hard to simulate and useful? Liu, Arunachalam and Temme gave one, but for a task built from the discrete logarithm and on fault-tolerant hardware. Kübler and coauthors point to data from quantum processes as the most plausible place to look.",
        "How should the feature map be chosen? The paper treats c as a hyperparameter; Lloyd and coauthors proposed in 2020 to train the embedding itself, but Thanasilp and coauthors showed that training an embedding by kernel alignment is exposed to the same concentration problem. And what is the right comparison? Bowles, Ahmed and Schuld’s 2024 benchmark set quantum models against standard classical ones on the same data and tested whether removing entanglement hurts, checks the original framework paper with toy data did not attempt.",
        "On the optical side, the photonic result of Yin and coauthors in the table above is the authors’ own claim on a task they built, and it has not been shown to transfer to general data. The paper’s core point, that encoding fixes the kernel and the kernel fixes the model, is now the starting assumption of the field rather than a proposal.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum machine learning in feature Hilbert spaces (arXiv:1803.07128)",
      url: "https://arxiv.org/abs/1803.07128",
      publisher: "arXiv (published in Physical Review Letters 122, 040504, 2019)",
      note: "Opened 30 December 2026. Checked the title, the two authors, the submission date of 19 March 2018 (single version), the DOI 10.1103/PhysRevLett.122.040504 and the abstract. Also opened the full text at arxiv.org/pdf/1803.07128 and read the Xanadu affiliation, the definitions and three theorems of Section II, the kernels for basis, amplitude, copy and product encodings, the squeezed-vacuum expansion and squeezing kernel, the statements that c sets the kernel variance and that the Fock space is infinite-dimensional, Propositions 1 and 2 with the 10-state, 40-dimension rank check, the perceptron and SVM experiments (c = 1.0, 1.5, 2.0; data set sizes), the two-mode classifier (4 blocks, 32 parameters, outputs, training settings), the section list and the conclusion on Gaussian simulability.",
    },
    {
      title: "Supervised learning with quantum enhanced feature spaces (arXiv:1804.11326)",
      url: "https://arxiv.org/abs/1804.11326",
      publisher: "arXiv (published in Nature 567, 209, 2019)",
      note: "Opened 30 December 2026. Checked the seven authors, the submission date of 30 April 2018 with v2 on 5 June 2018, the DOI 10.1038/s41586-019-0980-2 and the abstract’s two methods, a variational classifier and a quantum kernel estimator, tested on a superconducting processor. Also opened the full text at arxiv.org/pdf/1804.11326 for the IBM and MIT affiliations, the kernel defined as the squared overlap, the hardness conjecture for the deeper circuit family and the use of two qubits of a five-qubit device. Volume 567 and first page 209 read from the NASA ADS record 2019Natur.567..209H.",
    },
    {
      title: "Supervised quantum machine learning models are kernel methods (arXiv:2101.11020)",
      url: "https://arxiv.org/abs/2101.11020",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the single author, the dates (26 January 2021, v2 17 April 2021) and the abstract. Also opened the full text at arxiv.org/pdf/2101.11020 for the model f(x) = tr[ρ(x)M], the kernel tr[ρ(x′)ρ(x)], the optimal measurement as a sum over training states, the claim that kernel training finds better or equal minima, the O(M²) versus O(|θ|M) cost comparison and the credit for the density-matrix feature space to Havlíček and coauthors.",
    },
    {
      title: "Quantum embeddings for machine learning (arXiv:2001.03622)",
      url: "https://arxiv.org/abs/2001.03622",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the five authors including Schuld and Killoran, the dates (10 January 2020, v2 10 February 2020) and the abstract’s proposal to train the embedding (quantum metric learning), with the Helstrom measurement for trace distance and an overlap measurement for Hilbert–Schmidt distance.",
    },
    {
      title: "Power of data in quantum machine learning (arXiv:2011.01938)",
      url: "https://arxiv.org/abs/2011.01938",
      publisher: "arXiv (DOI 10.1038/s41467-021-22539-9)",
      note: "Opened 30 December 2026. Checked the seven authors, the dates (3 November 2020, v2 10 February 2021), the DOI 10.1038/s41467-021-22539-9, the abstract’s claim that classical models trained on data can compete with quantum models, its projected quantum model and its tests with up to 30 qubits.",
    },
    {
      title: "A rigorous and robust quantum speed-up in supervised machine learning (arXiv:2010.02174)",
      url: "https://arxiv.org/abs/2010.02174",
      publisher: "arXiv (DOI 10.1038/s41567-021-01287-z)",
      note: "Opened 30 December 2026. Checked the three authors, the dates (5 October 2020, v2 30 November 2020), the DOI 10.1038/s41567-021-01287-z and the abstract: a support vector machine with kernel values estimated on a fault-tolerant quantum computer, data sets hard for classical learners under the discrete-logarithm assumption, robustness to sampling error.",
    },
    {
      title: "The Inductive Bias of Quantum Kernels (arXiv:2106.03747)",
      url: "https://arxiv.org/abs/2106.03747",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the three authors, the dates (7 June 2021, v2 9 November 2021) and the abstract: advantage is most likely when the kernel’s RKHS is low-dimensional and holds classically hard functions, such kernels may need exponentially many measurements to evaluate, and structure must be built into the circuit, most plausibly for data from quantum processes.",
    },
    {
      title: "Exponential concentration in quantum kernel methods (arXiv:2208.11060)",
      url: "https://arxiv.org/abs/2208.11060",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the four authors, the dates (23 August 2022, v2 14 April 2024) and the abstract’s four sources of concentration (expressive embedding, global measurement, entanglement, noise) and the extension to embeddings trained by kernel alignment.",
    },
    {
      title: "Better than classical? The subtle art of benchmarking quantum machine learning models (arXiv:2403.07059)",
      url: "https://arxiv.org/abs/2403.07059",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the three authors, the dates (11 March 2024, v2 14 March 2024) and the abstract: 12 quantum models on 160 data sets from 6 binary tasks, classical models generally better, removing entanglement often matching or improving results.",
    },
    {
      title: "Machine learning of high dimensional data on a noisy quantum processor (arXiv:2101.09581)",
      url: "https://arxiv.org/abs/2101.09581",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the nine authors, the submission date of 23 January 2021 and the abstract: a quantum kernel on Google’s Sycamore with 17 qubits for 67-dimensional supernova data, results close to noiseless simulation and comparable to classical methods.",
    },
    {
      title: "Experimental quantum-enhanced kernels on a photonic processor (arXiv:2407.20364)",
      url: "https://arxiv.org/abs/2407.20364",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the twelve authors, the submission date of 29 July 2024 and the abstract’s claim of outperforming Gaussian and neural tangent kernels. Also opened the HTML full text (v1) for the two-photon, six-mode setup, the phase encoding θ = 2πx of 30-dimensional inputs, the data set sizes of 40 to 100 points and the citations to Schuld’s 2021 paper and to Lloyd and coauthors.",
    },
    {
      title: "Non-variational supervised quantum kernel methods: a review (arXiv:2604.07896)",
      url: "https://arxiv.org/abs/2604.07896",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the three authors (Tanner, Kam, Wang), the submission date of 9 April 2026 and the abstract’s scope (fixed feature maps, fidelity and projected kernels). Also opened the full text at arxiv.org/pdf/2604.07896 for the four sources of exponential concentration, the tensor-network dequantisation section with its remark that advantage then falls to polynomial gaps at best, and the three necessary conditions taken from Huang and coauthors.",
    },
  ],
};
