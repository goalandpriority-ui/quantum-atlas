import type { DeepProfile } from "../deepTypes";

export const dataReuploadingClassifier: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Pérez-Salinas and coauthors defined, tested and argued in 2020",
      body: [
        "The 2020 Quantum paper writes one processing layer as L(i) = U(φᵢ)U(x): a rotation that loads the data point x, followed by a rotation with trainable angles φᵢ. A circuit with N layers therefore has depth 2N. The authors also give a compressed form in which the two rotations merge into one, L(i) = U(θᵢ + wᵢ ∘ x), where ∘ is the element-wise product and wᵢ is a vector of trainable weights. Because a general single-qubit rotation has three angles, up to three features fit into one merged gate; longer inputs are split over several gates.",
        "Two costs are proposed. The fidelity cost χ²_f adds up 1 − |⟨ψ̃ₛ|ψ(θ, w, x)⟩|² over the training points, where ψ̃ₛ is a fixed target state for the correct class. The weighted fidelity cost χ²_wf compares the fidelities with every class state against target values, with one trainable weight per class. For two classes the targets are |0⟩ and |1⟩; for more classes the paper places the target states far apart on the Bloch sphere.",
        "The benchmark that later papers reuse is the circle: points uniform in [−1, 1]², labelled by whether they lie inside a circle of radius √(2/π), which makes the classes equal in area. The paper trains on 200 points and tests on 4,000, using SciPy’s L-BFGS-B. Its Table 1 is reproduced in part below.",
      ],
      table: {
        caption: "Circle problem test success rates reported in Table 1 of Pérez-Salinas, Cervera-Lierta, Gil-Fuster and Latorre (arXiv 1907.02085, Quantum 2020). Authors’ reported values; a dash means the configuration was not reported.",
        headers: ["Layers", "1 qubit, χ²_f", "1 qubit, χ²_wf", "2 qubits, entangled, χ²_wf", "4 qubits, entangled, χ²_wf"],
        rows: [
          ["1", "0.50", "0.50", "–", "–"],
          ["2", "0.85", "0.94", "0.96", "0.96"],
          ["3", "0.85", "0.94", "0.95", "0.96"],
          ["4", "0.90", "0.94", "0.96", "0.96"],
          ["5", "0.89", "0.96", "0.96", "0.96"],
          ["6", "0.92", "0.95", "0.96", "0.96"],
          ["8", "0.93", "0.97", "0.97", "0.96"],
          ["10", "0.95", "0.96", "0.96", "0.97"],
        ],
      },
      after: [
        "Three things in this table are worth reading carefully. The weighted cost reaches about 0.94 with two layers on one qubit, while the plain fidelity cost needs eight to ten layers for a similar score, so the choice of cost mattered as much as depth. Adding qubits and entanglement moves the plateau by only one or two points on this easy boundary. And accuracy is not monotone in depth, which is a sign of optimisation noise rather than of lost expressive power.",
        "On universality, the body of the paper maps layers to hidden neurons and angles to weights and biases, borrowing the form of the universal approximation theorem, and calls the result evidence. The conclusions phrase it more strongly. The rigorous versions came in the 2021 paper “One qubit as a universal approximant”, discussed below.",
      ],
    },
    {
      heading: "The Fourier-series view: which frequencies the encoding allows",
      body: [
        "Schuld, Sweke and Meyer (arXiv 2020, Physical Review A 103, 032430) write a quantum model as f(x) = Σ c_ω e^(iωx), summed over a frequency set Ω. The set Ω is fixed by the encoding gates alone: it is the set of all differences Λₖ − Λⱼ, where each Λ is a sum of eigenvalues of the encoding Hamiltonians, one eigenvalue picked per encoding gate. The trainable gates and the measurement only decide the coefficients c_ω.",
        "For a Pauli rotation e^(−ixσ/2) the eigenvalues are ±½. One encoding gives Λ ∈ {−½, ½} and Ω = {−1, 0, 1}. Repeating it r times gives sums from −r/2 to r/2 in steps of one, so Ω = {−r, …, r}: a truncated Fourier series of degree r. The paper shows that repeating the encoding r times in sequence on one qubit or once each on r parallel qubits gives the same spectrum, so depth and width are interchangeable for this purpose.",
        "Having the frequencies is not the same as being able to set their coefficients. The paper proves that a single-layer model can reach every set of coefficients if the trainable blocks may be arbitrary unitaries, which in general may need exponential depth, and leaves open whether shallow trainable blocks suffice. Its numerical examples show the two failure modes: a one-encoding model fits a degree-1 target but fails when the input is rescaled to 2x or when the target has degree 2, while one, three and five repetitions fit a degree-5 target increasingly well.",
        "The authors also point out that the trainable input weights of Pérez-Salinas and coauthors change the spectrum itself, which could let a small circuit match the frequencies in the data. With per-layer weights wₗ, the available frequencies are Σ kₗwₗ with each kₗ ∈ {−1, 0, 1}. For generic weights these are all different, giving (3^L − 1)/2 distinct positive frequencies per feature: 1, 4, 13, 40 and 121 for L = 1 to 5, a count this page confirmed by enumerating all sign patterns for random weights.",
      ],
      bullets: [
        "Pérez-Salinas, López-Núñez, García-Sáez, Forn-Díaz and Latorre (Physical Review A 104, 012405, 2021) proved universality two ways: a Fourier-series construction for functions of one variable, and a universal-approximation construction that handles several variables. They note that the Fourier route needs a parameter space that grows exponentially with the number of variables.",
        "Yu, Yao, Li and Wang (arXiv 2022) gave exact relations between the trainable angles and the Fourier coefficients of single-qubit models, showing univariate universality, and proved limits on how well single-qubit native models can approximate multivariate functions.",
        "Barthe and Pérez-Salinas (Quantum 8, 1523, 2024) proved that high-frequency components of re-uploading models vanish and that derivatives with respect to the data are bounded, and argued that this smoothness protects against overfitting.",
      ],
    },
    {
      heading: "Worked example: one qubit on a ring, from one to five layers",
      body: [
        "This example was computed for this page with NumPy 2.5.3 and SciPy 1.18.1 on 27 December 2026. The data are points uniform in [−1, 1]², labelled +1 inside the ring 0.5 ≤ r ≤ √(0.25 + 2/π) and −1 elsewhere. The ring area is π(0.8866 − 0.25) = 2.000, half of the square, so a constant guess scores about 50%. A ring needs a boundary that bends twice along every ray from the centre, which a circle does not, so it asks for more frequencies than the circle benchmark.",
        "Each layer applies R_y(s·x₁), R_z(s·x₂) and a trainable R_z(a)R_y(b)R_z(c), with s = π/2 so that the input range maps onto half a period. The model output is ⟨Z⟩; there is no bias term and the label is its sign. The loss is the mean squared error against ±1 on 200 training points; each depth was trained from 12 random starting angles with L-BFGS-B and the best training loss kept. A second model trains, in addition, a separate weight for each feature in each layer (5 parameters per layer), so its frequencies are not integers. Test accuracy is on 5,000 fresh points.",
      ],
      table: {
        caption: "One-qubit re-uploading classifier on the ring task. QuantumAtlas simulation, 27 December 2026, seed 2026; numbers are illustrations of one training run, not averages.",
        headers: ["Layers L", "Angles (fixed scale)", "Frequencies per feature", "2-D Fourier terms", "Train / test accuracy (fixed scale)", "Parameters (trained weights)", "Train / test accuracy (trained weights)"],
        rows: [
          ["1", "3", "1", "9", "0.505 / 0.485", "5", "0.655 / 0.616"],
          ["2", "6", "2", "25", "0.690 / 0.612", "10", "0.840 / 0.819"],
          ["3", "9", "3", "49", "0.785 / 0.749", "15", "0.905 / 0.884"],
          ["4", "12", "4", "81", "0.870 / 0.827", "20", "0.935 / 0.910"],
          ["5", "15", "5", "121", "0.905 / 0.861", "25", "0.965 / 0.938"],
        ],
      },
      after: [
        "The one-layer failure can be worked out by hand. Starting from |0⟩, R_y(α) then R_z(β) leave the Bloch vector at (sin α cos β, sin α sin β, cos α), an identity checked numerically to 3 × 10⁻¹⁶. The trainable rotation only turns this vector, so ⟨Z⟩ is a fixed mix n₁ sin α cos β + n₂ sin α sin β + n₃ cos α with α = s·x₁ and β = s·x₂. Two of the three terms are odd in x₁, and the third does not depend on x₂ at all, so no setting gives a boundary that is symmetric in all directions. The 2-D Fourier transform of the trained L = 1 model has exactly 6 non-zero coefficients out of the 9 allowed, matching these three functions.",
        "For L = 2 to 5, the transform of each trained model was taken on a 16 × 16 grid over one period. The largest coefficient outside the allowed square {−L, …, L}² was 8.3 × 10⁻¹⁷ or smaller, which is rounding error: the spectrum theorem holds exactly. Inside the square, 25 of 25, 49 of 49, 79 of 81 and 119 of 121 coefficients exceeded 10⁻³, so the trained models use almost the whole spectrum, but with only 3L angles they cannot set those coefficients freely.",
        "Two details reflect the training rather than the model. A fixed-scale model with L + 1 layers does not contain the L-layer model, because the extra encoding rotations cannot be switched off; with trained weights they can (set w = 0), and that model improved at every depth. And the gap between train and test accuracy, between 0.02 and 0.08, comes from having only 200 training points.",
      ],
    },
    {
      heading: "Tracing two points through the trained two-layer circuit",
      body: [
        "The trained L = 2 fixed-scale model has angles (a, b, c) = (4.622, 0.9778, 4.9933) in layer 1 and (4.6888, 5.3158, 1.8335) in layer 2, rounded to four decimals. The table follows the Bloch vector (X, Y, Z) of two points through the six gate groups: x = (0.7, 0.0), which lies in the ring, and x = (0.2, 0.1), which lies in the hole at radius 0.224.",
      ],
      table: {
        caption: "Bloch vector after each step for two inputs, trained L = 2 model with s = π/2. QuantumAtlas simulation, 27 December 2026.",
        headers: ["Step", "x = (0.7, 0.0): (X, Y, Z)", "x = (0.2, 0.1): (X, Y, Z)"],
        rows: [
          ["Start |0⟩", "(0, 0, 1)", "(0, 0, 1)"],
          ["Layer 1: R_y(s·x₁)", "(0.891, 0, 0.454)", "(0.309, 0, 0.951)"],
          ["Layer 1: R_z(s·x₂)", "(0.891, 0, 0.454)", "(0.305, 0.048, 0.951)"],
          ["Layer 1: trainable", "(−0.761, −0.565, 0.320)", "(−0.074, −0.854, 0.514)"],
          ["Layer 2: R_y(s·x₁)", "(−0.060, −0.565, 0.823)", "(0.088, −0.854, 0.512)"],
          ["Layer 2: R_z(s·x₂)", "(−0.060, −0.565, 0.823)", "(0.221, −0.830, 0.512)"],
          ["Layer 2: trainable", "(0.188, −0.982, 0.004)", "(0.427, −0.813, −0.397)"],
          ["Output ⟨Z⟩ and label", "0.0036, ring (correct)", "−0.397, not ring (correct)"],
        ],
      },
      code: {
        caption: "Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Evaluates the trained two-layer model at four points.",
        lines: [
          "import numpy as np",
          "s = np.pi / 2",
          "theta = [[4.622, 0.9778, 4.9933], [4.6888, 5.3158, 1.8335]]",
          "def ry(t): return np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]])",
          "def rz(t): return np.diag([np.exp(-1j*t/2), np.exp(1j*t/2)])",
          "def f(x1, x2):",
          "    psi = np.array([1, 0], complex)",
          "    for a, b, c in theta:",
          "        psi = rz(s*x2) @ ry(s*x1) @ psi      # re-upload the data",
          "        psi = rz(c) @ ry(b) @ rz(a) @ psi    # trainable rotation",
          "    return abs(psi[0])**2 - abs(psi[1])**2   # <Z>",
          "for x in [(0.7, 0.0), (0.2, 0.1), (0.0, 0.0), (0.9, 0.9)]:",
          "    z = f(*x)",
          "    print(x, round(z, 4), \"ring\" if z > 0 else \"not ring\")",
          "# output:",
          "# (0.7, 0.0) 0.0036 ring",
          "# (0.2, 0.1) -0.3968 not ring",
          "# (0.0, 0.0) -0.3432 not ring",
          "# (0.9, 0.9) -0.7117 not ring",
        ],
      },
      after: [
        "Two things show in the trace. When x₂ = 0 the R_z encoding does nothing, so the first point’s vector is unchanged by both R_z(s·x₂) steps, and all the bending comes from x₁. And the in-ring point ends with ⟨Z⟩ = 0.0036, almost on the decision boundary: a device estimating this value from 100 shots would have a standard error near 0.1 and would label this point wrongly close to half the time. The two-layer model, with test accuracy 0.612, puts many points in this near-zero zone.",
      ],
    },
    {
      heading: "Classical models with the same Fourier terms, and the effect of the input scale",
      body: [
        "Because the fixed-scale quantum model is a trigonometric series in s·x₁ and s·x₂ with frequencies up to L, the fairest classical rival uses exactly those terms: a constant plus cos and sin of s(k₁x₁ + k₂x₂) for every frequency pair in the allowed square, fitted to the ±1 labels by ordinary least squares. This baseline needs no optimiser and no random starts. It differs from the quantum model in one way only: its coefficients are free, while the quantum model’s are tied together by 3L angles. A k-nearest-neighbour classifier on the same 200 points gives a non-Fourier reference.",
      ],
      table: {
        caption: "Classical baselines on the same ring data (200 training, 5,000 test points). QuantumAtlas simulation, 27 December 2026.",
        headers: ["Model", "Free parameters", "Train accuracy", "Test accuracy", "Quantum model with this spectrum (test)"],
        rows: [
          ["Fourier least squares, L = 1 terms", "9", "0.805", "0.714", "0.485"],
          ["Fourier least squares, L = 2 terms", "25", "0.940", "0.934", "0.612"],
          ["Fourier least squares, L = 3 terms", "49", "0.990", "0.944", "0.749"],
          ["Fourier least squares, L = 4 terms", "81", "0.995", "0.882", "0.827"],
          ["Fourier least squares, L = 5 terms", "121", "1.000", "0.825", "0.861"],
          ["k-nearest neighbours, k = 1", "none (stores data)", "1.000", "0.880", "–"],
          ["k-nearest neighbours, k = 5", "none (stores data)", "–", "0.862", "–"],
        ],
      },
      after: [
        "The classical fit with the two-layer spectrum already beats every fixed-scale quantum model on this page. With four and five layers’ worth of terms it overfits, fitting 200 points with 81 or 121 free numbers, and its test score falls below the five-layer quantum model. That crossover is the honest reading of the result: the quantum model’s coefficients are constrained, which costs it accuracy at low depth and protects it from overfitting at high depth. Any regularised classical model, for example ridge regression on the same terms, can apply the same kind of brake; this page did not test one.",
        "The input scale s is a hyperparameter with large effects, as Schuld, Sweke and Meyer warned. Retraining the fixed-scale model with other scales gave these test accuracies: s = 1, 0.519 at L = 2 and 0.836 at L = 5; s = π/2, 0.612 and 0.861; s = 2, 0.667 and 0.889; s = π, 0.818 and 0.846. A larger scale raises the frequencies in x for the same depth, which helped the two-layer model a lot, but the best scale depends on the depth and on the data, which is why trainable weights are attractive.",
      ],
    },
    {
      heading: "Hardware runs: one barium ion and one transmon",
      body: [
        "Dutta, Pérez-Salinas, Phua Sing Cheng, Latorre and Mukherjee (arXiv June 2021, Physical Review A 106, 012411) ran the classifier on a single ¹³⁸Ba⁺ ion in a linear Paul trap at the Centre for Quantum Technologies in Singapore, using the S₁/₂ and D₅/₂ levels driven by a 1,762 nm laser. The paper reports a qubit coherence time of 5 ms and a π-pulse time of 12 µs. Each layer used R_y and R_z rotations, with R_z applied as a laser phase change; four layers were used for the main results, and the memory of the pulse synthesiser limited circuits to six layers. The authors describe it as the first experimental implementation of a classifier based on re-uploading.",
        "Training was done in two steps: angles were first optimised in exact simulation on 200 training points, then for two problems a few angles were tuned on the device. The paper states that this tuning maximised accuracy on the test set, so the tuned numbers are not an independent test. Each data point was measured 100 times for the table below, with a stated uncertainty of ±2%.",
      ],
      table: {
        caption: "Accuracies (%) reported by Dutta and coauthors (arXiv 2106.14059, Table I). Authors’ reported values; four layers; NN and SVM are the authors’ classical baselines; a dash means not done.",
        headers: ["Problem (classes)", "Classical NN", "SVM", "Simulated quantum", "Ion, simulation-trained angles", "Ion, after on-device tuning"],
        rows: [
          ["Circle (2)", "98", "96", "97", "93", "96"],
          ["Crown (2)", "71", "82", "92", "87", "–"],
          ["Non-convex (2)", "98", "79", "95", "92", "–"],
          ["Sphere, 3-D (2)", "95", "91", "74", "66", "–"],
          ["Hypersphere, 4-D (2)", "76", "92", "75", "64", "73"],
          ["Tricrown (3)", "97", "83", "95", "91", "–"],
          ["Three circles (4)", "93", "92", "90", "85", "–"],
          ["Squares (4)", "99", "95", "97", "93", "–"],
          ["Wavy lines (4)", "99", "89", "94", "90", "–"],
        ],
      },
      after: [
        "Read across the rows, the ion stayed within about 3 to 11 points of the simulated model, and both trailed the classical neural network on most problems. The three- and four-dimensional problems were hardest for the one-qubit model even in simulation (74% and 75%), consistent with the multivariate limits found by Yu and coauthors. The paper lists intensity noise of the laser as the largest error source and reports reducing the Rabi frequency to bring the overall classifier error to about 2%.",
        "The superconducting run, in “One qubit as a universal approximant” (2021), used a single 3D transmon at about 20 mK with qubit frequency 4.81 GHz, T₁ ≈ 15.6 µs, T₂ (echo) ≈ 12.0 µs and gate error about 0.01 from randomized benchmarking, according to the paper. It fitted one-variable target functions rather than classifying, and the authors report that the device followed the simulated improvement with depth until gate noise and sampling error took over.",
      ],
    },
    {
      heading: "Shots, gradients and what a device run would cost",
      body: [
        "Simulations report the exact ⟨Z⟩; a device estimates it from N shots, with standard error √((1 − ⟨Z⟩²)/N), which is 1/√N when ⟨Z⟩ ≈ 0. To see what this does to accuracy, this page resampled the five-layer fixed-scale model’s outputs on the 5,000 test points with binomial shot noise, five repetitions per shot count. Exact test accuracy was 0.861; with 1,000 shots per point the mean was 0.860, with 100 shots 0.854 and with 10 shots 0.809. The loss is concentrated on the 12.8% of test points whose exact |⟨Z⟩| is below 0.1.",
        "Training costs far more than inference. With the parameter-shift rule, each angle’s gradient needs two extra circuit runs per training point. For the five-layer model (15 angles), 200 training points, 1,000 shots per circuit and 100 iterations, the count is (2 × 15 + 1) × 200 × 1,000 × 100 = 620 million shots, an illustration of why both hardware papers trained in simulation. The PennyLane demo of a three-layer circle classifier, trained in simulation with Adam for 10 epochs, shows a final test accuracy of 0.779 in its printed output, which also illustrates how much optimiser settings matter: the 2020 paper reports 0.85 to 0.94 for three layers with L-BFGS-B.",
      ],
    },
    {
      heading: "Classical surrogates, random Fourier features and the kernel separation",
      body: [
        "Because a re-uploading model is a Fourier series with a known spectrum, it can be learned back classically. Schreiber, Eisert and Meyer (arXiv 2022; DOI 10.1103/PhysRevLett.131.100803) define a classical surrogate as a classical model obtained efficiently from a trained quantum model that matches its outputs to within ε everywhere with high probability. Their recipe evaluates the quantum model on a grid of 2ω_max + 1 points per feature and solves a least-squares problem for the Fourier coefficients. They show that many re-uploading models admit such surrogates, and in their numerical tests, including a California-housing regression with 20,640 samples and 8 features, the surrogates trained better than the quantum models. Their stated caveat is that the grid grows exponentially with the number of input features.",
        "Landman, Thabet, Dalyac, Mhiri and Kashefi (arXiv 2022) go further: instead of the whole spectrum, they sample a few frequencies with random Fourier features, using only the circuit’s architecture, and report that the number of samples needed grows favourably with the size of the quantum spectrum. They expect models with complicated encoding Hamiltonians or many input dimensions to resist this approach.",
        "Jerbi, Fiderer, Poulsen Nautrup, Kübler, Briegel and Dunjko (Nature Communications 14, 517, 2023) show the other side. Any re-uploading circuit with D encoding gates can be rewritten exactly as an explicit linear model on a larger register, using gate teleportation, at a cost of O(D log(D/δ)) extra qubits, and they prove a near-matching lower bound. On a constructed task, learning parity functions of d-bit inputs, they prove that kernel models need a number of training points that grows as 2^d, while a single-qubit re-uploading model with d encoding gates needs only O(log(d/δ)) points. That is a separation between two quantum model families in training data, not an advantage over all classical learners.",
      ],
      bullets: [
        "Reading these together: a re-uploading model on a few features is classically easy to simulate and often easy to replace; the open question is whether some structured, high-dimensional problem gives a re-uploading model better generalisation than any practical classical model.",
        "Gradients: Barthe and Pérez-Salinas bound how far gradients of re-uploading models differ from those of ordinary data-free variational circuits, using a quantity they call the absorption witness, which links the trainability of re-uploading models to the better-studied data-free case.",
      ],
    },
    {
      heading: "Open questions and how to read a re-uploading result",
      body: [
        "The settled facts are clear: the spectrum is set by the encoding, single-qubit models are universal for one variable with enough layers, and small models are simulable. The open questions are about value: whether shallow trainable blocks can reach the coefficients a task needs; whether trainable frequencies give a useful inductive bias on real data; whether many-qubit re-uploading models on high-dimensional data escape both surrogates and random-feature approximations; and whether their generalisation can beat a regularised classical model.",
      ],
      bullets: [
        "Check the baseline. A quantum re-uploading result should be compared with a classical model of the same kind, such as least squares on the same Fourier terms, and with a standard classifier. In this page’s example the Fourier baseline won at low depth.",
        "Check where the accuracy came from: exact simulation, simulated shot noise or a device, and whether any tuning used the test set, as in the ion experiment’s on-device step.",
        "Check the input scale and the cost function. The 2020 paper’s circle results moved by up to 0.09 between the two costs at the same depth, and this page’s two-layer result moved by 0.30 between input scales.",
        "Check the dimension. Two-dimensional toy problems flatter single-qubit models; the ion experiment’s three- and four-dimensional tasks fell to 66% and 64% on the device before tuning.",
        "Treat “universal” as an existence statement and “quantum advantage” as needing a proof or a classical comparison that rules out surrogates.",
      ],
    },
  ],
  refs: [
    { title: "Data re-uploading for a universal quantum classifier", url: "https://arxiv.org/pdf/1907.02085", publisher: "arXiv / Quantum 4, 226 (2020); Pérez-Salinas, Cervera-Lierta, Gil-Fuster and Latorre", note: "Opened 27 December 2026. Full text: checked the layer forms L(i) = U(φᵢ)U(x) and U(θᵢ + wᵢ ∘ x), the χ²_f and χ²_wf costs, the circle radius √(2/π), 200 training and 4,000 test points, L-BFGS-B, the Table 1 circle accuracies quoted here, and that the universality argument is presented as evidence by analogy with the universal approximation theorem. The journal details (Quantum volume 4, article 226, 6 February 2020) were checked the same day in the Crossref record for DOI 10.22331/q-2020-02-06-226." },
    { title: "Data-reuploading classifier (PennyLane demo)", url: "https://www.pennylane.ai/demos/tutorial_data_reuploading_classifier", publisher: "PennyLane Demos, Xanadu (Shahnawaz Ahmed)", note: "Opened 27 December 2026. Checked the one-qubit, three-layer circle classifier with 200 training and 2,000 test points, the Adam optimiser with 10 epochs and batch size 32, and the printed final test accuracy of 0.779 after epoch 10." },
    { title: "The effect of data encoding on the expressive power of variational quantum machine learning models", url: "https://arxiv.org/pdf/2008.08605", publisher: "arXiv / Physical Review A 103, 032430 (2021); Schuld, Sweke and Meyer", note: "Opened 27 December 2026. Full text and abstract page: checked the partial Fourier series form, the spectrum as differences of eigenvalue sums, the {−r, …, r} result for r Pauli encodings in series or parallel, the single-layer universality statement with arbitrary unitaries, the rescaling and degree-5 numerical examples, the remark on trainable input weights, and the DOI." },
    { title: "One qubit as a universal approximant", url: "https://arxiv.org/pdf/2102.04032", publisher: "arXiv / Physical Review A 104, 012405 (2021); Pérez-Salinas, López-Núñez, García-Sáez, Forn-Díaz and Latorre", note: "Opened 27 December 2026. Full text and abstract page: checked the Fourier-series and universal-approximation proofs, the univariate versus multivariate remark, and the transmon parameters (about 20 mK, 4.81 GHz, T₁ ≈ 15.6 µs, T₂ echo ≈ 12.0 µs, gate error about 0.01)." },
    { title: "Single-qubit universal classifier implemented on an ion-trap quantum device", url: "https://arxiv.org/pdf/2106.14059", publisher: "arXiv / Physical Review A 106, 012411; Dutta, Pérez-Salinas, Phua Sing Cheng, Latorre and Mukherjee", note: "Opened 27 December 2026. Full text and abstract page: checked the ¹³⁸Ba⁺ Paul-trap setup, 5 ms coherence, 12 µs π-time, four layers, the six-layer synthesiser limit, the two-step training with tuning on the test set, 100 repetitions, ±2% uncertainty and the Table I accuracies quoted here." },
    { title: "Power and limitations of single-qubit native quantum neural networks", url: "https://arxiv.org/abs/2205.07848v2", publisher: "arXiv (Yu, Yao, Li and Wang, 2022)", note: "Opened 27 December 2026. Abstract page: checked the univariate universality result through Fourier series, the exact parameter-to-coefficient relations, and the stated limitations for multivariate functions." },
    { title: "Gradients and frequency profiles of quantum re-uploading models", url: "https://quantum-journal.org/papers/q-2024-11-14-1523/", publisher: "Quantum 8, 1523 (2024); Barthe and Pérez-Salinas", note: "Opened 27 December 2026. Journal page: checked the gradient bounds relative to data-free circuits, the absorption witness, vanishing high-frequency components, bounded derivatives and the Gaussian average spectrum in deep circuits." },
    { title: "Classical surrogates for quantum learning models", url: "https://arxiv.org/pdf/2206.11740", publisher: "arXiv (Schreiber, Eisert and Meyer, 2022); DOI 10.1103/PhysRevLett.131.100803", note: "Opened 27 December 2026. Full text and abstract page: checked the surrogate definition, the grid of 2ω_max + 1 points per feature with least squares, the numerical tests including the 20,640-sample, 8-feature housing data, the finding of no advantage on the tested problems, and the exponential dependence on feature count." },
    { title: "Classically Approximating Variational Quantum Machine Learning with Random Fourier Features", url: "https://www.arxiv.org/abs/2210.13200", publisher: "arXiv (Landman, Thabet, Dalyac, Mhiri and Kashefi, 2022)", note: "Opened 27 December 2026. Abstract page: checked the random Fourier feature approximation built from the circuit architecture, the stated favourable growth with spectrum size, and the expectation that complex encodings or large input dimension resist it." },
    { title: "Quantum machine learning beyond kernel methods", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9889392", publisher: "Nature Communications 14, 517 (2023), PubMed Central; Jerbi, Fiderer, Poulsen Nautrup, Kübler, Briegel and Dunjko", note: "Opened 27 December 2026. Full text: checked the mapping of re-uploading circuits to explicit linear models with O(D log(D/δ)) extra qubits, the lower bound, and the parity separation (kernel models need data growing as 2^d, a single-qubit re-uploading model O(log(d/δ)))." },
  ],
};
