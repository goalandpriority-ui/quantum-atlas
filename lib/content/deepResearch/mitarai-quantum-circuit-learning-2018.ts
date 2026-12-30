import type { DeepProfile } from "../deepTypes";

export const mitaraiQuantumCircuitLearning2018Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The proposal in one paragraph, and the settings behind it",
      body: [
        "Stated plainly, the paper claims three things. First, a short circuit whose first layer writes x into rotation angles, followed by trainable layers and a single-qubit Z measurement, defines a family of functions y(x, θ) rich enough to approximate smooth nonlinear functions once there are enough qubits. Second, the derivative of the output with respect to any one angle can be measured exactly by running the same circuit twice with that angle moved by ±π/2. Third, small simulations show the loop working for regression, classification and fitting a quantum signal. The first claim is an argument with no error bound, the second is an exact identity, and the third is a set of plots.",
        "It helps to have the paper’s concrete settings in one place, because later sections compare against them and the worked example on this page reuses their structure at a smaller size.",
      ],
      bullets: [
        "Encoding for one input: R_Y(sin⁻¹ x) then R_Z(cos⁻¹ x²) on every qubit; for two inputs, the coordinates alternate across qubits.",
        "Trainable layer: R_X(θ₁) R_Z(θ₂) R_X(θ₃) on each qubit, so 3N angles per layer.",
        "Entangling layer: e^(−iHT) with H = Σ aⱼXⱼ + Σ Jⱼₖ ZⱼZₖ over all pairs, aⱼ and Jⱼₖ uniform in [−1, 1], T = 10.",
        "Size: N = 6 qubits, depth D = 6, starting angles uniform in [0, 2π].",
        "Output: a⟨Z₁⟩ with a trained scale a (fixed to 1 for classification and the dynamics task); softmax over two qubits for classification.",
        "Optimiser: BFGS from SciPy; simulation in QuTiP; shot noise mimicked by adding Gaussian noise to expectation values.",
      ],
      after: [
        "Everything below labelled as computed for this page uses N = 3 instead of 6, and a target the paper did not use, the bump e^(−4x²) on [−1, 1]. The site’s classifier pages work two-dimensional classification examples; this page stays with one-variable regression, the paper’s own first task.",
      ],
    },
    {
      heading: "Why a shift of π/2 gives an exact derivative",
      body: [
        "Take one trainable gate U(θ) = exp(−iθP/2), where P is a product of Pauli matrices, so P² = I. Then U(θ) = cos(θ/2) I − i sin(θ/2) P. Everything before the gate prepares some state, and everything after it can be folded into the measured observable. The expectation value is a sandwich of U†(θ), an operator and U(θ), and each side contributes cos(θ/2) or sin(θ/2). Products of two such factors are combinations of 1, cos θ and sin θ, so the output, viewed as a function of this one angle, always has the form f(θ) = α + β cos θ + γ sin θ.",
        "For a function of that form the derivative is f′(θ) = −β sin θ + γ cos θ. Evaluate f at θ + π/2 and at θ − π/2: the difference is β[cos(θ + π/2) − cos(θ − π/2)] + γ[sin(θ + π/2) − sin(θ − π/2)] = −2β sin θ + 2γ cos θ, which is exactly 2f′(θ). Halving it gives the paper’s equation 3. The shift is large on purpose: it is not a limit of small steps, so there is no step-size error, and the two shifted circuits are ordinary circuits of the same depth.",
        "The listing below checks the rule on one qubit with the paper’s encoding. After encoding x = 0.5 the Bloch vector is (x³, x√(1−x⁴), √(1−x²)), the next section explains why, and a trainable R_X(θ) then rotates it about the X axis, so the measured Z value is x√(1−x⁴) sin θ + √(1−x²) cos θ. At θ = 0.7 this is 0.974253, and the closed-form derivative is −0.187631.",
      ],
      code: {
        caption: "listing.py: the ±π/2 rule against a central finite difference and the closed form, then shot-noise spread of two gradient estimates. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 0.974253 −0.187631 −0.187631 −0.187631, then 100 0.0695 0.1731 / 1000 0.022 0.0547 / 10000 0.0069 0.0173.",
        lines: [
          "import numpy as np",
          "X = np.array([[0, 1], [1, 0]], complex)",
          "Y = np.array([[0, -1j], [1j, 0]])",
          "Z = np.diag([1.0, -1.0]).astype(complex)",
          "def rot(P, t):  # exp(-i t P / 2)",
          "    return np.cos(t / 2) * np.eye(2) - 1j * np.sin(t / 2) * P",
          "def f(x, theta):  # encode x, apply R_X(theta), measure Z",
          "    psi = rot(Z, np.arccos(x**2)) @ rot(Y, np.arcsin(x)) @ np.array([1, 0], complex)",
          "    psi = rot(X, theta) @ psi",
          "    return np.real(psi.conj() @ Z @ psi)",
          "x, th = 0.5, 0.7",
          "shift = (f(x, th + np.pi / 2) - f(x, th - np.pi / 2)) / 2",
          "h = 1e-6",
          "fd = (f(x, th + h) - f(x, th - h)) / (2 * h)",
          "ry, rz = x * np.sqrt(1 - x**4), np.sqrt(1 - x**2)",
          "exact = ry * np.cos(th) - rz * np.sin(th)",
          "print(round(f(x, th), 6), round(shift, 6), round(fd, 6), round(exact, 6))",
          "for S in (100, 1000, 10000):  # one-shot variance of Z is 1 - <Z>^2",
          "    vp, vm = 1 - f(x, th + np.pi / 2)**2, 1 - f(x, th - np.pi / 2)**2",
          "    sd_shift = 0.5 * np.sqrt((vp + vm) / S)",
          "    hh = 0.1; v1, v2 = 1 - f(x, th + hh)**2, 1 - f(x, th - hh)**2",
          "    sd_fd = np.sqrt((v1 + v2) / S) / (2 * hh)",
          "    print(S, round(sd_shift, 4), round(sd_fd, 4))",
        ],
      },
      after: [
        "All three numbers agree to six decimals. The second half of the output is why the rule matters on hardware, where each expectation value comes from S repeated shots. With S shots per circuit the shift estimate has a standard deviation of 0.0695, 0.022 and 0.0069 for S = 100, 1,000 and 10,000. A finite difference with step 0.1, already coarse, has spreads of 0.1731, 0.0547 and 0.0173, about 2.5 times larger, and it is also biased: its expected value is f′ times sin(0.1)/0.1 = 0.99833, off by 3.1 × 10⁻⁴ here. A smaller step cuts the bias but raises the noise.",
        "The rule extends to whole circuits because each angle appears in exactly one gate. In the three-qubit, two-layer model used later on this page, the shift estimate and a finite difference with step 10⁻⁶ agreed to within 3.7 × 10⁻¹⁰ for all 18 angles at x = 0.3 (computed for this page). The cost is two circuits per angle per data point, so a gradient for the paper’s six-qubit, depth-6 circuit, with 108 angles, needs 216 circuit runs for each training sample, each repeated over many shots.",
      ],
    },
    {
      heading: "What R_Y(sin⁻¹ x) and R_Z(cos⁻¹ x²) put into one qubit",
      body: [
        "Start from |0⟩, whose Bloch vector points along +Z: (0, 0, 1). The rotation R_Y(φ) tilts it towards +X by the angle φ, giving (sin φ, 0, cos φ). With φ = sin⁻¹ x the X component is exactly x and the Z component is √(1−x²). That is the content of the paper’s equation 1 for a single qubit: the density matrix ½[I + xX + √(1−x²)Z]. The input enters linearly in one Bloch component, which is the point of using the arcsine.",
        "The paper then adds R_Z(cos⁻¹ x²) without saying why. A Z rotation by ψ turns the X component into the X–Y plane: (r cos ψ, r sin ψ, z). With r = x and cos ψ = x², the new Bloch vector is (x³, x√(1−x⁴), √(1−x²)). At x = 0.5 that is (0.125, 0.4841, 0.8660), and at x = −0.3 it is (−0.027, −0.2988, 0.9539); both were checked numerically against the state vector for this page. So the full encoding no longer puts x linearly into the state. It puts in x³ and a new function x√(1−x⁴), while the Z component is unchanged.",
        "This matters because, for a product state, the expectation of any Pauli product is the product of the matching Bloch components, one per qubit. After any unitary, ⟨Z₁⟩ is a fixed linear combination Σ o_P ⟨P⟩ of such products, with weights o_P set by the trainable layers. Hence the model can only ever output linear combinations of products of N per-qubit functions: {1, x, √(1−x²)} with R_Y alone, or {1, x³, x√(1−x⁴), √(1−x²)} with both rotations. The next section counts how many independent functions that gives.",
      ],
    },
    {
      heading: "Counting the functions an N-qubit encoding allows",
      body: [
        "Because the qubits are identical, a product of per-qubit components depends only on how many qubits contribute each component. With R_Y alone that gives every term x^m (1−x²)^(k/2) with m + k ≤ N, and the identity x² + (1−x²) = 1 removes some of them. The surviving count is 2N + 1: 3, 5, 7 and 9 functions for N = 1 to 4. With both rotations the Bloch identity x⁶ + x²(1−x⁴) + (1−x²) = 1 plays the same role, and the count works out to (N + 1)²: 4, 9, 16 and 25. These counts were checked for this page by building the full 4ᴺ-column table of products on 801 points in [−1, 1] and computing its numerical rank, which matched for N ≤ 3; at N = 4 two of the 25 directions are so nearly dependent that a 10⁻⁹ cutoff counts 23.",
        "The counts set a hard floor on how well any circuit with that encoding can fit a given target, whatever its depth: the best it can do is the least-squares fit within that span. The table gives that floor for the bump e^(−4x²), measured as mean squared error (MSE) on the 801-point grid.",
      ],
      table: {
        caption: "Size of the function space and best possible fit of e^(−4x²) on [−1, 1], for any observable and depth. Computed for this page with NumPy 2.5.3.",
        headers: ["Qubits N", "Independent functions, R_Y only", "Independent functions, R_Y and R_Z", "Least-squares MSE, R_Y only", "Least-squares MSE, R_Y and R_Z"],
        rows: [
          ["1", "3", "4", "3.45 × 10⁻²", "3.45 × 10⁻²"],
          ["2", "5", "9", "7.70 × 10⁻³", "2.15 × 10⁻⁴"],
          ["3", "7", "16", "1.40 × 10⁻³", "5.54 × 10⁻⁸"],
          ["4", "9", "25", "2.08 × 10⁻⁴", "below 10⁻¹⁵"],
        ],
      },
      after: [
        "Two things stand out. For one qubit the extra R_Z gate adds nothing for this target: the bump is even in x, and both new functions, x³ and x√(1−x⁴), are odd. From two qubits on, products of two odd functions are even, and the full encoding pulls far ahead: at N = 3 its floor is about 25,000 times lower. So the unexplained second rotation is doing real work. The paper’s argument about polynomial order, which is made for the R_Y part, understates what its own encoding can express.",
        "The growth is still only polynomial in N. However many qubits are used, one encoding per qubit gives (N + 1)² functions at most, not 2ᴺ or 4ᴺ. The exponentially large Hilbert space shows up in the number of Pauli products, but almost all of them are tied together by the fact that every qubit carries the same function of the same x.",
      ],
    },
    {
      heading: "Worked example: three qubits learning a bump, layer by layer",
      body: [
        "The fit was built to mirror the paper at a smaller size. Three qubits were encoded with the paper’s rotations. Each layer applied a fixed fully connected Ising evolution e^(−iHT), T = 10, with aⱼ and Jⱼₖ drawn uniformly from [−1, 1] using NumPy seed 2018, followed by R_X R_Z R_X on each qubit. The output was a⟨Z₁⟩ with a trained. Training used 30 evenly spaced points of e^(−4x²) on [−1, 1] without added noise, and testing used 401 evenly spaced points. For each depth D, SciPy’s BFGS was started from five random angle sets in [0, 2π] and the best training result kept. To save time the optimiser used its own finite-difference gradients; the shift rule gives the same values, as checked in the previous section.",
        "The same runs were repeated with R_Y alone, to separate the effect of the encoding from the effect of depth.",
      ],
      table: {
        caption: "Three-qubit fits of e^(−4x²) with a trained output scale a. MSE is mean squared error; the last row is the least-squares floor for that encoding on the same 30 points. Computed for this page with NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["Layers D", "Trained parameters", "R_Y only: train MSE", "R_Y only: test MSE", "Full encoding: train MSE", "Full encoding: test MSE", "Full encoding: largest test error", "Fitted a (R_Y only / full)"],
        rows: [
          ["1", "10", "3.89 × 10⁻²", "3.56 × 10⁻²", "2.04 × 10⁻²", "2.18 × 10⁻²", "0.326", "−2.02 / 1.86"],
          ["2", "19", "1.39 × 10⁻³", "1.94 × 10⁻³", "1.23 × 10⁻⁵", "3.77 × 10⁻⁵", "0.046", "16.23 / 10.82"],
          ["3", "28", "1.39 × 10⁻³", "1.94 × 10⁻³", "2.09 × 10⁻⁶", "1.69 × 10⁻⁵", "0.033", "16.42 / 15.28"],
          ["4", "37", "1.39 × 10⁻³", "1.94 × 10⁻³", "3.14 × 10⁻⁶", "2.27 × 10⁻⁵", "0.033", "12.36 / 12.47"],
          ["Floor", "—", "1.39 × 10⁻³", "1.94 × 10⁻³", "1.5 × 10⁻⁹", "1.03 × 10⁻⁵", "0.027", "—"],
        ],
      },
      after: [
        "Read the R_Y columns first. One layer leaves the error at 3.9 × 10⁻², two layers reach 1.39 × 10⁻³, and that is exactly the least-squares floor for a seven-function space: further layers cannot help because the encoding, not the circuit, is the limit. The full encoding keeps improving to three layers, ending more than 100 times lower on test error, but stops short of its own floor; the four-layer run even ends slightly worse than the three-layer one, a reminder that BFGS from five random starts finds good local minima, not the best one.",
        "The test error is larger than the training error for the full encoding (1.69 × 10⁻⁵ against 2.09 × 10⁻⁶ at D = 3), and the largest pointwise test error, 0.033, sits at x = 0.99, between the last two training points at the end of the interval. That is a mild form of overfitting, and it ties directly to the last column: the fitted a values of 10 to 16 are the subject of the next section.",
      ],
    },
    {
      heading: "The output scale a and the overfitting argument",
      body: [
        "The appendix argues that unitarity protects against overfitting. The underlying fact is easy to check. Write U†Z₁U, the measured observable after the circuit, as Σ o_P P over Pauli products P. Because U†Z₁U squares to the identity, the squared weights add up to exactly 1; for this page the sum was computed for random three-qubit unitaries and came out as 1.0 to twelve decimals. The circuit’s output is therefore a combination of product functions with a weight vector of length 1, while an ordinary regression on the same functions can use weights of any size. The paper’s reported regression weights of about 134 and 15,800 are the comparison.",
        "The main simulations, however, multiply ⟨Z₁⟩ by a trained a, and that multiplies the weight length by |a|. The minimum-length least-squares weights needed to reach the floors in the previous table were computed for this page: 4.62 for the R_Y-only encoding and 58.09 for the full one. With a fixed at 1 neither is reachable, and the fits stall, as the second table shows.",
      ],
      table: {
        caption: "The same three-qubit fits with a fixed at 1, so the weight length is capped at 1. Computed for this page with NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["Layers D", "R_Y only: train MSE", "R_Y only: test MSE", "Full encoding: train MSE", "Full encoding: test MSE"],
        rows: [
          ["1", "4.54 × 10⁻²", "4.62 × 10⁻²", "3.19 × 10⁻²", "3.31 × 10⁻²"],
          ["2", "9.92 × 10⁻³", "1.03 × 10⁻²", "6.04 × 10⁻³", "6.17 × 10⁻³"],
          ["3", "7.62 × 10⁻³", "7.87 × 10⁻³", "4.30 × 10⁻³", "4.45 × 10⁻³"],
          ["4", "7.62 × 10⁻³", "7.87 × 10⁻³", "4.30 × 10⁻³", "4.45 × 10⁻³"],
        ],
      },
      after: [
        "With the cap in place, train and test errors stay within 4% of each other, which is the protection the appendix describes, but the best full-encoding test error is about 260 times worse than with a free. The trade-off is ordinary regularisation: the length-1 constraint is a built-in penalty on large weights, and the trained scale switches most of it off. A reader who takes away “unitarity prevents overfitting” should add “unless the output is rescaled”, which the main simulations do.",
      ],
    },
    {
      heading: "The same model seen as a Fourier series",
      body: [
        "Substitute t = sin⁻¹ x, so x = sin t and √(1−x²) = cos t for t between −π/2 and π/2. With R_Y alone, every per-qubit function is 1, sin t or cos t, and a product of N of them is a trigonometric polynomial in t of degree at most N. So the R_Y-only model is exactly a Fourier series in the angle t with frequencies 0 to N, and its 2N + 1 independent functions are the 2N + 1 real Fourier terms. This is the case covered by Schuld, Sweke and Meyer in 2020: N parallel Pauli-rotation encodings of the same angle give integer frequencies up to N.",
        "This was checked for this page by sampling a random three-qubit unitary and fitting the model output on 401 values of t with Fourier terms up to degree N. For N = 1, 2 and 3 the largest residual was below 6 × 10⁻¹⁵, machine precision. With the full encoding the same degree-N fit leaves residuals of 0.35, 0.063 and 0.041, because x³ = sin³ t brings in frequency 3 and x√(1−x⁴) is not a finite Fourier series in t at all. The second rotation is what breaks the model out of a fixed set of frequencies in t, which is consistent with its larger function count.",
        "The Fourier picture also explains the failure on |x| reported in the paper. In the variable t the target becomes |sin t|, which has a corner at t = 0; its Fourier coefficients fall off only like 1/k², so any fixed number of frequencies leaves a visible error near the corner. Adding qubits adds frequencies one at a time. Re-uploading the data several times, the idea Pérez-Salinas and colleagues developed in 2019, adds them without adding qubits.",
      ],
    },
    {
      heading: "What later work kept, extended or questioned",
      body: [
        "Follow-ups and context opened for this page; dates are arXiv submission dates.",
      ],
      table: {
        caption: "Related and later work, from the arXiv pages opened on 30 December 2026.",
        headers: ["Date", "Work", "What it adds", "Relation to this paper"],
        rows: [
          ["Feb 2016", "Fujii and Nakajima, quantum reservoir computing", "Fixed quantum dynamics with a trained linear readout; at most 7 qubits matched 500-node recurrent networks in their simulations", "The untrained precursor that this paper makes trainable"],
          ["Feb 2018", "Farhi and Neven, quantum neural networks", "Parameterised unitaries with a Pauli readout qubit; simulated classification of downsampled handwritten digits", "Parallel proposal posted two weeks earlier"],
          ["Mar 2018", "McClean and co-authors, barren plateaus", "Gradients of random circuits vanish exponentially with qubit number, linked to 2-designs", "Questions random initialisation of deep circuits"],
          ["Apr 2018", "Havlíček and co-authors", "Variational classifier and kernel estimator run on a superconducting processor", "Hardware demonstration of a closely related model"],
          ["Nov 2018", "Schuld, Bergholm, Gogolin, Izaac, Killoran", "Shift rule for generators with eigenvalues ±r, shift π/(4r) (their equation 14); ancilla method otherwise", "Credits the Pauli case to this paper and generalises it"],
          ["Nov 2018", "Bergholm and 67 co-authors, PennyLane", "Automatic differentiation of hybrid circuits with hardware plugins", "Made circuit gradients routine in software"],
          ["Jul 2019", "Pérez-Salinas and co-authors, data re-uploading", "Repeated encoding lets one qubit act as a universal classifier", "Removes the one-encoding-per-qubit limit counted above"],
          ["Aug 2020", "Schuld, Sweke, Meyer", "Models are partial Fourier series; r repetitions give degree r", "Explains the function space of the R_Y encoding"],
          ["Nov 2020", "Kyriienko, Paine, Elfving", "Chebyshev feature map and differentiable circuits for nonlinear differential equations", "Reuses the arcsine-style idea of polynomial bases"],
          ["Jul 2021", "Wierichs, Izaac, Wang, Lin", "General shift rules for gates whose outputs are finite Fourier series", "Extends equation 3 beyond Pauli generators"],
          ["Dec 2020", "Cerezo and ten co-authors, review", "Survey of variational algorithms, trainability and outlook (Nature Reviews Physics, 2021)", "Places this paper in the variational family; Fujii and Mitarai are co-authors"],
        ],
      },
    },
    {
      heading: "Common misreadings, and the questions still open",
      body: [
        "The paper is cited for several things, and its claims are easy to stretch. Each common reading below is set against what the paper contains.",
      ],
      bullets: [
        "“It showed quantum machine learning beats classical methods.” It did not compare against any classical model of equal size and did not claim an advantage; it argued only that the approach is feasible on near-term devices.",
        "“It invented the parameter-shift rule in general.” It gave the case of gates exp(−iθP/2) with P a Pauli product. The general two-eigenvalue rule and the name came from Schuld and co-authors, and rules for other gates came later still.",
        "“N qubits give exponentially many basis functions.” For one encoding per qubit the independent functions number 2N + 1 or (N + 1)², as counted on this page, not 2ᴺ.",
        "“Unitarity prevents overfitting.” It bounds the weights at length 1 only while the output is not rescaled; the main simulations train a scale a.",
        "“It was run on a quantum computer.” All results come from classical simulation with QuTiP; the hardware runs of similar models came from other groups.",
      ],
      after: [
        "Some questions the paper raised are still open. Whether a trainable circuit of this kind gives better predictions than a classical model of matched size on any practical dataset has not been settled. Trainability at scale remains one of the main obstacles that the Cerezo review names: the barren-plateau result shows that random deep circuits lose their gradients, and the random Ising layers and uniform starting angles used in this paper are of that kind. And the choice of encoding, which the paper made with little comment, turned out to decide which functions the model can express at all, as the counts and Fourier checks on this page show.",
      ],
    },
  ],
  refs: [
    { title: "Quantum circuit learning", url: "https://arxiv.org/abs/1803.00745", publisher: "arXiv:1803.00745, K. Mitarai, M. Negoro, M. Kitagawa, K. Fujii; Physical Review A 98, 032309 (2018), DOI 10.1103/PhysRevA.98.032309", note: "Opened 30 December 2026. Checked the title, the four authors, submission on 2 March 2018, version 3 dated 24 April 2019, the DOI and the abstract. The full text at arxiv.org/pdf/1803.00745 was also opened: checked the affiliations (Osaka University, JST PRESTO, Kyoto University), the five-step framework, the encoding R_Z(cos⁻¹ x²) R_Y(sin⁻¹ x) and equation 1, the function-space argument and the X⊗…⊗X remark, equations 2 and 3 for the gradient, the Ising layer with coefficients in [−1, 1] and T = 10, R_X R_Z R_X rotations, N = 6 and D = 6, the scale a, BFGS and QuTiP, Gaussian sampling noise, the 100-sample fits of x², eˣ, sin x and |x|, the 200-point classification with softmax and cross-entropy, the 10-spin dynamics task with transient 300, the appendix weight norms of about 134 and 15,800, and the reservoir-computing comparison." },
    { title: "Evaluating analytic gradients on quantum hardware", url: "https://arxiv.org/abs/1811.11184", publisher: "arXiv:1811.11184, M. Schuld, V. Bergholm, C. Gogolin, J. Izaac, N. Killoran; DOI 10.1103/PhysRevA.99.032331", note: "Opened 30 December 2026. Checked the authors, submission on 27 November 2018, the DOI and the abstract. The full text at arxiv.org/pdf/1811.11184 was also opened: checked that reference 10 is this paper, the footnote crediting it with the Pauli-product case, Theorem 1, the shift rule ∂f = r(f(μ + s) − f(μ − s)) with s = π/(4r) (equation 14) and r = 1/2, s = π/2 for one-qubit rotations, the remark that finite differences are unfeasible on noisy devices, and the ancilla method for other gates." },
    { title: "Data re-uploading for a universal quantum classifier", url: "https://arxiv.org/abs/1907.02085", publisher: "arXiv:1907.02085, A. Pérez-Salinas, A. Cervera-Lierta, E. Gil-Fuster, J. I. Latorre; DOI 10.22331/q-2020-02-06-226", note: "Opened 30 December 2026. Checked the authors, submission on 3 July 2019, version 3 of 4 June 2020, the DOI and the abstract: one qubit with repeated data loading as a universal classifier, alternating re-uploading and processing, and the multi-qubit extension." },
    { title: "The effect of data encoding on the expressive power of variational quantum machine learning models", url: "https://arxiv.org/abs/2008.08605", publisher: "arXiv:2008.08605, M. Schuld, R. Sweke, J. J. Meyer; DOI 10.1103/PhysRevA.103.032430", note: "Opened 30 December 2026. Checked the authors, submission on 19 August 2020, version 2 of 9 March 2021, the DOI and the abstract. The full text at arxiv.org/pdf/2008.08605 was also opened: checked the partial Fourier series form with frequencies given by eigenvalue differences of the encoding generator, degree r for r repeated Pauli encodings, the one-qubit fitting example, the universality theorem and its conditions, and that this paper is cited as reference 3." },
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326", publisher: "arXiv:1804.11326, V. Havlíček, A. D. Córcoles, K. Temme, A. W. Harrow, A. Kandala, J. M. Chow, J. M. Gambetta; DOI 10.1038/s41586-019-0980-2", note: "Opened 30 December 2026. Checked the seven authors, submission on 30 April 2018, the DOI and the abstract: a variational quantum classifier and a quantum kernel estimator, both implemented on a superconducting processor." },
    { title: "Classification with Quantum Neural Networks on Near Term Processors", url: "https://arxiv.org/abs/1802.06002", publisher: "arXiv:1802.06002, E. Farhi, H. Neven", note: "Opened 30 December 2026. Checked the authors, submission on 16 February 2018, version 2 of 30 August 2018, and the abstract: parameterised unitaries with a Pauli operator measured on a readout qubit, simulated classification of downsampled handwritten digits, and the exploratory, simulation-based nature of the work." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv:1803.11173, J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush, H. Neven; Nature Communications 9, 4812 (2018)", note: "Opened 30 December 2026. Checked the authors, submission on 29 March 2018, the journal reference and the abstract: the chance of a non-zero gradient to fixed precision is exponentially small in the number of qubits for broad classes of random parameterised circuits, linked to the 2-design property." },
    { title: "Fujii and Nakajima, quantum reservoir computing proposal (Physical Review Applied 8, 024030)", url: "https://arxiv.org/abs/1602.08159", publisher: "arXiv:1602.08159, K. Fujii, K. Nakajima; DOI 10.1103/PhysRevApplied.8.024030", note: "Opened 30 December 2026. Checked the authors, submission on 26 February 2016, version 2 of 9 November 2016, the DOI and the abstract: quantum reservoir computing with natural quantum dynamics, and systems of at most seven qubits matching recurrent neural networks with 500 nodes in numerical experiments." },
    { title: "PennyLane: Automatic differentiation of hybrid quantum-classical computations", url: "https://arxiv.org/abs/1811.04968", publisher: "arXiv:1811.04968, V. Bergholm, J. Izaac, M. Schuld, C. Gogolin, S. Ahmed and 63 others", note: "Opened 30 December 2026. Checked the 68 authors, submission on 12 November 2018, version 4 of 29 July 2022, and the abstract: differentiable programming of quantum circuits compatible with backpropagation, a plugin system for simulators and hardware, and interfaces to classical machine-learning libraries." },
    { title: "General parameter-shift rules for quantum gradients", url: "https://arxiv.org/abs/2107.12390", publisher: "arXiv:2107.12390, D. Wierichs, J. Izaac, C. Wang, C. Y.-Y. Lin; DOI 10.22331/q-2022-03-30-677", note: "Opened 30 December 2026. Checked the authors, submission on 26 July 2021, version 3 of 22 March 2022, the DOI and the abstract: general shift rules derived from the finite Fourier series that standard gates produce, the extension to multi-parameter gates, and the reduced evaluation count in a QAOA example." },
    { title: "Solving nonlinear differential equations with differentiable quantum circuits", url: "https://arxiv.org/abs/2011.10395", publisher: "arXiv:2011.10395, O. Kyriienko, A. E. Paine, V. E. Elfving; DOI 10.1103/PhysRevA.103.052416", note: "Opened 30 December 2026. Checked the authors, submission on 20 November 2020, version 2 of 18 May 2021, the DOI and the abstract: a Chebyshev quantum feature map giving polynomial fitting functions, analytic derivatives through differentiable quantum circuits, and the nozzle-flow Navier–Stokes example." },
    { title: "Variational Quantum Algorithms", url: "https://arxiv.org/abs/2012.09265", publisher: "arXiv:2012.09265, M. Cerezo and ten co-authors; Nature Reviews Physics 3, 625–644 (2021), DOI 10.1038/s42254-021-00348-9", note: "Opened 30 December 2026. Checked the eleven authors including K. Fujii and K. Mitarai, submission on 16 December 2020, version 2 of 4 October 2021, the journal reference and the abstract: parameterised circuits with classical optimisers, the challenges of trainability, accuracy and efficiency, and the outlook for quantum advantage." },
  ],
};
