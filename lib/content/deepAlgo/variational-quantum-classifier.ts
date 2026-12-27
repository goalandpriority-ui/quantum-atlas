import type { DeepProfile } from "../deepTypes";

export const variationalQuantumClassifier: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "Four 2018 formulations of a trained-circuit classifier",
      body: [
        "Between February and April 2018 four papers described a classifier whose adjustable part is a quantum circuit. They agree on the loop (encode, apply a parameterised circuit, measure, update the angles classically) and differ in almost every component. The table lists what each paper specified, as reported by its authors; the details come from the full texts opened for this page.",
        "Two differences matter most for later work. Farhi and Neven, and Schuld and co-authors, read a single qubit, which is a local measurement; Havlíček and co-authors read the parity of both qubits, which is a global one. Mitarai and co-authors and Schuld and co-authors computed exact gradients from shifted circuits, while Havlíček and co-authors used SPSA, simultaneous perturbation stochastic approximation, which estimates a descent direction from two runs with all angles nudged at random.",
      ],
      table: {
        caption: "The four founding papers as their authors describe them. Sources: arXiv:1802.06002, 1803.00745, 1804.00633 and 1804.11326, all opened 27 December 2026.",
        headers: ["Paper (first arXiv version)", "Encoding", "Trainable circuit", "Readout and loss", "Gradient", "Largest reported test"],
        rows: [
          ["Farhi and Neven (16 Feb 2018)", "Bit string as a basis state |z, 1⟩", "Products of exp(iθΣ), Σ a Pauli product on a few qubits; 96 angles for the digit task", "Y on one readout qubit; loss 1 − l(z)⟨Y⟩", "Exact in simulation; an auxiliary-qubit circuit proposed for hardware", "17 qubits simulated: MNIST 3 versus 6 at 4 × 4 pixels, 6,031 training images, about 2% error"],
          ["Mitarai, Negoro, Kitagawa and Fujii (2 Mar 2018)", "Rotations set by the input", "Layered circuit of depth D", "Z expectation values; softmax with cross-entropy for classification", "Exact, from circuits shifted by ±π/2", "6 qubits and depth 6 simulated; a 2-class task on 200 points reported only qualitatively"],
          ["Schuld, Bocharov, Svore and Wiebe (2 Apr 2018)", "Amplitude encoding of a padded, normalised vector", "Single-qubit and controlled single-qubit gates; parameters poly-logarithmic in input size", "Probability of 1 on the first qubit plus a bias, threshold 0.5; least squares", "Linear combination of shifted circuits, each term from an ancilla interference test", "8 qubits, 100 parameters, simulated on 256-pixel digit data"],
          ["Havlíček, Córcoles, Temme, Harrow, Kandala, Chow and Gambetta (30 Apr 2018)", "ZZ feature map: H and diagonal phases, applied twice", "l layers of Y and Z rotations with one CZ per layer; 2n(l + 1) angles", "Parity Z₁Z₂ with a trained bias; sigmoid-smoothed error rate", "SPSA", "2 qubits of a 5-qubit superconducting processor"],
        ],
      },
      after: [
        "Farhi and Neven also showed that any two-valued function of n bits can be written as such a circuit, but some need exponentially many gates, and they argued that for subset parity the empirical risk is nearly flat almost everywhere at large n, writing that their approach was “doomed at large bit number” for that label. That is an early form of the trainability problem later made precise as barren plateaus.",
      ],
    },
    {
      heading: "Havlíček’s two-transmon run: what was trained and what it can show",
      body: [
        "The experiment in Havlíček and co-authors’ paper, published in Nature volume 567 in 2019, is the reference hardware demonstration of a variational classifier. The authors used qubits Q0 and Q1 of a five-transmon superconducting processor. Data points live in (0, 2π]², and the feature map uses φᵢ(x) = xᵢ and φ₁₂(x) = (π − x₁)(π − x₂), the same functions Qiskit still uses as defaults.",
        "The labels were not taken from a real-world data set. The authors drew a random two-qubit unitary V from SU(4), assigned labels by the sign of the parity Z₁Z₂ measured after V acting on the encoded state, and kept only points whose value was at least a gap Δ = 0.3 away from the boundary. By construction, a circuit of the right form can therefore classify the data perfectly; the experiment tests whether a noisy device can find such a circuit.",
      ],
      bullets: [
        "Trainable circuit depths l = 0 to 4; the paper states that depth 4 uses 8 CNOTs in the training and classification circuits. Its formula 2n(l + 1) gives 4, 8, 12, 16 and 20 angles for two qubits.",
        "Cost: the empirical misclassification rate, smoothed with a sigmoid in which the authors set R = 200; the optimiser was SPSA, with convergence shown after 250 iterations.",
        "Shots: 2,000 per circuit during training and 10,000 for classification.",
        "Error mitigation: first-order zero-noise extrapolation, each circuit also run with gates stretched by a factor of 1.5; the mitigated value was what the optimiser received.",
        "Data: 20 training points per label; three training sets per depth, each followed by 20 classification runs on fresh random test sets of 20 points per label, so 60 classifications per depth.",
        "Result: the authors report success “very close to 100%” for depths larger than 1, staying high up to depth 4. The exact 100%, 100% and 94.75% figures often quoted from this paper belong to its kernel method, not to the variational classifier.",
      ],
      after: [
        "What the run shows: a two-qubit trained circuit, with mitigation, can be optimised on a noisy device to classify data generated by a circuit of the same family. What it does not show: any comparison with a classical classifier on the same points, any data set that was not made for the model, or behaviour beyond two qubits. The paper’s conjecture about classical hardness concerns the feature map and kernel, and the authors did not claim an advantage for the variational classifier.",
      ],
    },
    {
      heading: "One two-moons point through the ZZ map and a trained circuit",
      body: [
        "This section and the next three use a data set generated for this page in NumPy: two interleaved half-circles with Gaussian noise of standard deviation 0.15, 40 training points (20 per class) and 400 test points (200 per class), random seed 2026. Class 0 is the upper arc. Both features were scaled to [0, π] with the training minimum and maximum (raw ranges −1.116 to 2.059 and −0.823 to 1.211), so a few test points fall just outside, as low as −0.057. The site’s quantum kernel lab also uses a moons set, but to build a kernel; here a circuit is trained.",
        "The model is the 2-qubit Qiskit default: zz_feature_map with two repetitions and full entanglement, then real_amplitudes with r = 2 layers (6 RY angles, 2 CNOTs), parity readout. The angles below are the best of 10 Adam runs (θ = 1.1006, 1.8044, 1.8816, −1.3779, 0.1536, 1.2754). The table follows the first training point. Probabilities are listed in Qiskit’s order, with qubit 1 written first.",
      ],
      table: {
        caption: "Trace of training point 1 through the trained model. QuantumAtlas calculation, 27 December 2026, NumPy, checked against Qiskit 2.6.3 statevectors to 2 × 10⁻¹⁶.",
        headers: ["Stage", "Quantity", "Value"],
        rows: [
          ["Raw point", "(x₁, x₂), label", "(−0.713, 0.418), class 0"],
          ["Scaled to [0, π]", "(x₁, x₂)", "(0.3988, 1.9162)"],
          ["Feature-map angles", "2x₁, 2x₂, 2(π − x₁)(π − x₂)", "0.7976, 3.8324, 6.7220 (each layer applied twice)"],
          ["After feature map", "P(00), P(01), P(10), P(11)", "0.0991, 0.0521, 0.7171, 0.1318"],
          ["After trained ansatz", "P(00), P(01), P(10), P(11)", "0.4144, 0.0563, 0.3526, 0.1767"],
          ["Parity readout", "p(class 1) = P(01) + P(10); ⟨Z⊗Z⟩ = 1 − 2p", "0.4089; 0.1822"],
          ["Prediction", "class 1 if p > ½", "class 0, correct"],
          ["Cross-entropy for this point", "−ln(1 − p)", "0.5257"],
        ],
      },
      code: {
        caption: "The trace and its parameter-shift derivatives in Qiskit. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3; output: p(class 1) = 0.4089, loss = 0.5257, then dp/dθ = −0.0064, +0.1369, −0.0699, −0.2336, −0.2184, −0.3815.",
        lines: [
          "import numpy as np",
          "from qiskit.circuit.library import zz_feature_map, real_amplitudes",
          "from qiskit.quantum_info import Statevector, SparsePauliOp",
          "",
          "x = [0.3988, 1.9162]                      # first training point, label 0",
          "theta = np.array([1.1006, 1.8044, 1.8816, -1.3779, 0.1536, 1.2754])",
          "fmap = zz_feature_map(2)                  # reps=2, full entanglement",
          "ansatz = real_amplitudes(2, reps=2)       # 6 RY angles, 2 CX",
          "parity = SparsePauliOp(\"ZZ\")",
          "",
          "def p_class1(th):",
          "    qc = fmap.assign_parameters(x).compose(ansatz.assign_parameters(th))",
          "    zz = Statevector(qc).expectation_value(parity).real",
          "    return (1 - zz) / 2                   # probability of odd parity",
          "",
          "p = p_class1(theta)",
          "print(f\"p(class 1) = {p:.4f}, loss = {-np.log(1 - p):.4f}\")",
          "for j in range(6):                        # parameter-shift rule",
          "    e = np.zeros(6); e[j] = np.pi / 2",
          "    print(f\"dp/dtheta{j} = {(p_class1(theta + e) - p_class1(theta - e)) / 2:+.4f}\")",
        ],
      },
      after: [
        "Each derivative needs two extra circuits, at θⱼ + π/2 and θⱼ − π/2. With the angles at full precision the shifted probabilities are, for θ₀ to θ₅: 0.4837 and 0.4964, 0.4853 and 0.2115, 0.5287 and 0.6684, 0.2312 and 0.6985, 0.2817 and 0.7183, 0.1185 and 0.8815, giving dp/dθ = −0.0064, +0.1369, −0.0699, −0.2337, −0.2183 and −0.3815. The listing rounds the angles to four decimals, which moves two of these by 0.0001.",
        "For a class-0 point, ∂loss/∂p = 1/(1 − p) = 1.6917, so this point’s contribution to the loss gradient is −0.0108, +0.2316, −0.1183, −0.3954, −0.3693 and −0.6454. At the trained optimum these contributions cancel when summed over all 40 points; the final-layer angles θ₄ and θ₅ have the largest single-point slopes because they act just before the measurement. These exact derivatives matched central finite differences of the full training loss to 2 × 10⁻¹⁰.",
      ],
    },
    {
      heading: "Depth sweep on 400 test points, with three classical baselines",
      body: [
        "Every quantum model was trained 10 times from angles drawn uniformly in [−π, π], with Adam (learning rate 0.1, 200 full passes over the 40 points) and exact parameter-shift gradients of the mean cross-entropy. The classical models were trained on standardised raw features: logistic regression by gradient descent, logistic regression on all monomials up to degree 3, and a Gaussian-kernel ridge classifier whose width γ and ridge λ were chosen by 5-fold cross-validation on the training set only.",
      ],
      table: {
        caption: "Two-moons results. Quantum rows give the mean over 10 random starts, with the test range in brackets where runs differed. QuantumAtlas calculation, 27 December 2026; one data set, so treat differences under about 3 points as noise (the standard error of a 400-point accuracy near 68.5% is 2.3 points).",
        headers: ["Model", "Trainable parameters", "Two-qubit gates", "Train accuracy", "Test accuracy"],
        rows: [
          ["VQC, ZZ map + real amplitudes, r = 0", "2", "4", "57.5%", "47.6% (46.3–59.5%)"],
          ["VQC, r = 1", "4", "5", "67.5%", "68.5% (all runs)"],
          ["VQC, r = 2", "6", "6", "67.5%", "68.5% (all runs)"],
          ["VQC, r = 3", "8", "7", "67.5%", "68.5% (all runs)"],
          ["VQC, r = 4", "10", "8", "67.5%", "68.5% (all runs)"],
          ["VQC without entanglement (no ZZ phase, no CNOT), r = 1, 2, 4", "4 to 10", "0", "57.3% to 59.2%", "49.7% to 50.5%"],
          ["Logistic regression, raw features", "3", "none", "97.5%", "87.3%"],
          ["Logistic regression, cubic features", "10", "none", "100%", "95.5%"],
          ["Gaussian-kernel ridge, γ = 10, λ = 0.001", "40 coefficients", "none", "100%", "95.5%"],
        ],
      },
      after: [
        "Three things stand out. First, from r = 1 upward all 40 quantum runs reached the same loss, 0.573, so the optimiser was not the problem: the model family itself tops out there. Second, removing entanglement from both the map and the ansatz dropped the model to chance, unlike Bowles, Ahmed and Schuld’s finding that removing entanglement often did not hurt; with parity readout and a phase-only map, the product version cannot express a useful boundary on this data. Third, a straight line already beats every quantum row by about 19 points, and two classical models with modest capacity reach 95.5%.",
      ],
    },
    {
      heading: "Why extra layers did nothing: a nine-Pauli ceiling",
      body: [
        "Any two-qubit state ρ is fixed by 15 numbers, the expectation values of the Pauli strings IX, IY, IZ, XI, …, ZZ. A measured average Tr(Oρ) is a linear function of those 15 numbers, with weights set by the observable O. In this model O = W(θ)ᵀ(Z⊗Z)W(θ), and because RY and CNOT have only real entries, O is a real symmetric matrix. Pauli strings with an odd number of Y factors (IY, YI, XY, YX, YZ and ZY) are imaginary antisymmetric matrices, so O has zero weight on all six of them, which was confirmed numerically to machine precision. The model can only combine the other nine: IX, IZ, XI, XX, XZ, YY, ZI, ZX and ZZ.",
        "That gives a ceiling that does not depend on depth. Logistic regression with no constraint at all on the nine encoded features reaches 70.0% training and 68.8% test accuracy, essentially the VQC’s 67.5% and 68.5%. With all 15 features the same linear model reaches 100% and 82.0%. The table explores the other levers: the input range, the number of feature-map repetitions, an ansatz with RZ gates (which makes O complex and opens the six missing directions), and replacing the ZZ map by plain angle encoding RY(x₁) ⊗ RY(x₂).",
      ],
      table: {
        caption: "Encoding, scaling and ansatz variants on the same 40/400 split; mean of 10 random starts, test range in brackets. Last two rows are linear models on the exact Pauli expectation values of the ZZ-map state, a ceiling for any readout of that state. QuantumAtlas calculation, 27 December 2026.",
        headers: ["Encoding and trainable circuit", "Input range", "Parameters", "Train", "Test"],
        rows: [
          ["ZZ map ×2, real amplitudes r = 2", "[0, π/4]", "6", "80.0%", "69.8% (all runs)"],
          ["ZZ map ×2, real amplitudes r = 2", "[0, π/2]", "6", "50.5%", "47.2% (44.0–52.5%)"],
          ["ZZ map ×2, real amplitudes r = 2", "[0, π]", "6", "67.5%", "68.5% (all runs)"],
          ["ZZ map ×2, real amplitudes r = 2", "[0, 2π]", "6", "53.2%", "53.6% (50.2–54.2%)"],
          ["ZZ map ×1, real amplitudes r = 2", "[0, π]", "6", "80.5%", "67.4% (66.5–71.3%)"],
          ["ZZ map ×2, RY and RZ layers, r = 1", "[0, π]", "8", "80.0%", "76.4% (76.0–76.5%)"],
          ["ZZ map ×2, RY and RZ layers, r = 2", "[0, π]", "12", "77.8%", "74.1% (70.8–74.5%)"],
          ["ZZ map ×2, RY and RZ layers, r = 4", "[0, π]", "20", "77.5%", "74.5% (all runs)"],
          ["RY angle encoding, real amplitudes r = 1", "[0, π]", "4", "95.2%", "88.5% (87.3–89.0%)"],
          ["RY angle encoding, real amplitudes r = 2", "[0, π]", "6", "96.0%", "88.5% (87.5–89.0%)"],
          ["RY angle encoding, real amplitudes r = 1", "[0, 2π]", "4", "90.0%", "85.5% (85.3–85.5%)"],
          ["Logistic regression on 15 Pauli features of the ZZ-map state", "[0, π]", "16", "100%", "82.0%"],
          ["Logistic regression on the 9 real Pauli features", "[0, π]", "10", "70.0%", "68.8%"],
        ],
      },
      after: [
        "The input range alone moved mean test accuracy between 47.2% and 69.8% with nothing else changed; Havlíček’s (0, 2π] range, natural for data generated by the map itself, gives 53.6% here. The ZZ map with one repetition fits the training set better (80.5%) but tests no better, a sign of a more irregular boundary. The simplest encoding wins: two independent RY rotations followed by a real-amplitudes block reach 88.5%, slightly above linear logistic regression and well below the 95.5% of the cubic and kernel models. None of these variants comes close to the classical rows of the previous table, and none was tuned on the test set.",
      ],
    },
    {
      heading: "Shot budgets, circuit counts and the choice of optimiser",
      body: [
        "On hardware each probability is a sample average. The same r = 2 model was retrained with every probability in the loss and in every shifted circuit replaced by a binomial sample of S shots, then evaluated exactly on the 400 test points.",
      ],
      table: {
        caption: "Training the 6-angle ZZ-map VQC with sampled probabilities; 10 random starts per row, same optimiser settings as before. QuantumAtlas calculation, 27 December 2026.",
        headers: ["Shots per probability", "Standard error at p = 0.41", "Mean train", "Mean test", "Test range"],
        rows: [
          ["10", "0.156", "57.5%", "58.6%", "41.0% to 72.8%"],
          ["100", "0.049", "66.5%", "68.7%", "66.7% to 70.5%"],
          ["1,000", "0.016", "68.0%", "68.4%", "67.5% to 69.3%"],
          ["Exact", "0", "67.5%", "68.5%", "68.5%"],
        ],
      },
      after: [
        "At 100 shots the trained models are already indistinguishable from the exact ones on this small task. At 10 shots the runs scatter widely; one landed at 72.8% test accuracy, above the exact optimum, which is noise moving the angles to a point with worse training loss that happens to suit the test set, not a better model.",
        "Circuit counts grow quickly. With parameter shift, one pass over M = 40 points with P = 6 angles needs M(2P + 1) = 520 circuits, so 200 passes need 104,000 circuits, or 104 million shots at 1,000 shots each. With r = 4 (P = 10) the figures are 840 per pass, 168,000 circuits and 168 million shots. SPSA needs 2M = 80 circuits per iteration whatever P is, so 250 iterations, the convergence point shown by Havlíček and co-authors, would need 20,000 circuits on this data set (an illustration; their own runs used 20 points per label, 2,000 shots per circuit, and doubled every circuit for zero-noise extrapolation). Qiskit Machine Learning’s VQC falls back to SLSQP, a gradient-based classical method, when no optimiser is given.",
      ],
    },
    {
      heading: "Gradient variance as qubits are added: parity versus a one-qubit readout",
      body: [
        "McClean, Boixo, Smelyanskiy, Babbush and Neven showed in 2018 (Nature Communications volume 9, article 4812) that for random parameterised circuits that behave like 2-designs, the probability that a gradient component differs from zero by a fixed amount is exponentially small in the number of qubits. Cerezo, Sone, Volkoff, Cincio and Coles refined this in 2020 for layered circuits built from local 2-design blocks: costs defined by global observables have exponentially vanishing gradients even at shallow depth, while costs built from local observables vanish at worst polynomially if the depth is O(log n). Parity over all qubits, the default VQC readout, is a global observable.",
        "To see this for a VQC-shaped circuit, the n-qubit ZZ map (two repetitions, all pairs entangled) was followed by a real-amplitudes circuit of RY layers and CNOT chains, with inputs drawn uniformly from [0, π]ⁿ and angles uniformly from [−π, π]. For 400 random draws per row the parameter-shift derivative of the first angle was computed for two readouts: the parity Z⊗…⊗Z, and Z on qubit 0 alone. The NumPy n-qubit feature map was checked against Qiskit at n = 3 to 4 × 10⁻¹⁶.",
      ],
      table: {
        caption: "Variance of ∂⟨O⟩/∂θ₁ over 400 random inputs and angles, for an ansatz with L = n layers and with L = 2 layers. QuantumAtlas calculation, 27 December 2026; values from 400 samples carry roughly 10% sampling error.",
        headers: ["Qubits n", "Angles, L = n", "Parity, L = n", "Z on qubit 0, L = n", "Angles, L = 2", "Parity, L = 2", "Z on qubit 0, L = 2"],
        rows: [
          ["2", "6", "1.54 × 10⁻¹", "1.79 × 10⁻¹", "6", "1.61 × 10⁻¹", "1.78 × 10⁻¹"],
          ["4", "20", "3.40 × 10⁻²", "3.99 × 10⁻²", "12", "3.30 × 10⁻²", "5.23 × 10⁻²"],
          ["6", "42", "8.21 × 10⁻³", "9.74 × 10⁻³", "18", "8.03 × 10⁻³", "1.99 × 10⁻²"],
          ["8", "72", "1.98 × 10⁻³", "2.35 × 10⁻³", "24", "2.29 × 10⁻³", "8.48 × 10⁻³"],
          ["10", "110", "5.13 × 10⁻⁴", "6.21 × 10⁻⁴", "30", "5.57 × 10⁻⁴", "5.33 × 10⁻³"],
        ],
      },
      after: [
        "With parity the variance falls by about 290 times from 2 to 10 qubits at either depth, close to 2⁸ = 256, a halving per added qubit. With a single-qubit readout and depth growing with n, it falls just as fast, because a deep circuit spreads the influence of every angle over the whole register. With a single-qubit readout and only two layers, it falls by 33 times over the same range, the pattern Cerezo and co-authors predict for local costs at shallow depth. The highly entangling ZZ map is itself global, so even the best column is not flat; shallow circuits with local readouts are also the ones most open to classical simulation, a trade-off discussed in the Variational Circuit Expressivity lesson.",
        "In practice the variance sets the shot count: to resolve a gradient of typical size √Var against shot noise of about 1/√S, S must grow like 1/Var, so the parity column at 10 qubits already asks for thousands of shots per derivative before any hardware noise.",
      ],
    },
    {
      heading: "The kernel view, and what systematic benchmarks found",
      body: [
        "Maria Schuld’s 2021 paper “Supervised quantum machine learning models are kernel methods” recasts many near-term and fault-tolerant quantum models as support vector machines whose kernel is the overlap of data-encoding states. For a VQC the encoded state ρ(x) plays the role of a feature vector and the trained observable plays the role of a weight vector, restricted to observables that the ansatz can reach. Her conclusion is that kernel-based training is guaranteed to find quantum models that are better than or as good as those from variational training, and that the encoding is the main ingredient that could distinguish quantum from classical models. The nine-Pauli ceiling above is a concrete instance: the reachable weight vectors span only part of the feature space.",
        "Two simulation studies give the empirical picture. Schuld, Bocharov, Svore and Wiebe reported for their circuit-centric classifier a validation error of 0.058 on the CANCER data set against 0.076 for a deep multilayer perceptron and 0.169 for a degree-2 polynomial SVM, with 79 parameters against the perceptron’s 190; on SONAR the classifier reached 0.195 against the perceptron’s 0.174, and the authors note overfitting on SONAR and WINE. They describe the model as comparable with perceptrons that train many more parameters.",
        "Bowles, Ahmed and Schuld’s 2024 benchmark is broader. They implemented twelve published quantum models on PennyLane and tested them on six binary classification tasks giving 160 data sets with 2 to 20 input features; the largest simulated circuit had 18 qubits. Out-of-the-box classical models, a multilayer perceptron, a Gaussian-kernel SVM and a convolutional network, generally came out ahead: the perceptron ranked first in four of seven benchmarks for quantum neural networks, and the SVM was best in four of seven for kernel models. Removing entanglement often gave as good or better results, and the two amplitude-encoding models, including the circuit-centric classifier, usually ranked last among the quantum neural networks. Of 55 arXiv papers they surveyed, about 40% claimed that a quantum model outperformed a classical one, and 3 reported that it did not.",
      ],
    },
    {
      heading: "Open questions, and a checklist for reading a VQC result",
      body: [
        "The open questions are about structure rather than scale. Is there an encoding of classical data for which a trained circuit is both easy to train, avoiding barren plateaus, and hard to reproduce classically? Can inductive biases, such as symmetries of a physics data set, be built into the ansatz so that the model generalises from fewer examples than a classical one? Does the VQC’s cheap prediction, one circuit per input, matter in any setting where a kernel method’s cost per prediction is the bottleneck? For quantum data, where the input already lives on a device, the loading cost disappears, and this is where several groups now look.",
      ],
      bullets: [
        "Where did the data come from? Labels generated by a circuit from the same family, as in Havlíček and co-authors’ experiment, test optimisation, not learning ability on natural data.",
        "Which classical baselines were run, and were they tuned with the same care? A result without logistic regression, a kernel SVM and a small perceptron on the same split is incomplete.",
        "How were features scaled and compressed? On this page the input range alone moved accuracy by more than 20 points.",
        "Simulation or hardware, and how many shots per estimate? Count total circuit executions, not parameters.",
        "Is the readout local or global, and how many qubits? A claim of good trainability at depth growing with n should be checked against the barren plateau results.",
        "Does removing entanglement change the result? If not, the quantum part may not be what makes the model work.",
        "Is the reported accuracy averaged over random starts and splits, with an uncertainty? A 400-point test set carries about 2 points of standard error at 70% accuracy.",
      ],
    },
  ],
  refs: [
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326v2", publisher: "V. Havlíček, A. D. Córcoles, K. Temme, A. W. Harrow, A. Kandala, J. M. Chow and J. M. Gambetta, arXiv:1804.11326 (Nature 567, 209–212, 2019)", note: "Opened 27 December 2026. Abstract page: author list, v1 30 April 2018 and v2 5 June 2018, journal reference Nature 567, 209–212 (2019), and the two methods. Also opened the full text at arxiv.org/pdf/1804.11326v2: feature-map functions, depths l = 0 to 4 with 8 CNOTs at depth 4, parameter formula 2n(l + 1), SPSA over 250 iterations, R = 200, 2,000 and 10,000 shots, zero-noise extrapolation with 1.5× stretch, gap Δ = 0.3, 20 points per label, and success very close to 100% for depth above 1." },
    { title: "Classification with Quantum Neural Networks on Near Term Processors", url: "https://arxiv.org/abs/1802.06002v2", publisher: "E. Farhi and H. Neven, arXiv:1802.06002", note: "Opened 27 December 2026. Abstract page: v1 16 February 2018, v2 30 August 2018, readout-qubit model and exploratory simulations. Also opened the full text at arxiv.org/pdf/1802.06002: loss 1 − l(z)⟨Y⟩, 17 simulated qubits, MNIST 3 versus 6 at 4 × 4 pixels with 6,031 training samples, 96 parameters and about 2% error, and the subset-parity flat-landscape argument." },
    { title: "Quantum circuit learning", url: "https://arxiv.org/abs/1803.00745v3", publisher: "K. Mitarai, M. Negoro, M. Kitagawa and K. Fujii, arXiv:1803.00745 (Phys. Rev. A 98, 032309)", note: "Opened 27 December 2026. Abstract page: first submitted 2 March 2018, DOI 10.1103/PhysRevA.98.032309, and the claim that circuits can approximate non-linear functions. Also opened the full text at arxiv.org/pdf/1803.00745: the ±π/2 shift formula for exact gradients, 6-qubit depth-6 simulations, and the qualitative two-class task on 200 points." },
    { title: "Circuit-centric quantum classifiers", url: "https://arxiv.org/abs/1804.00633v1", publisher: "M. Schuld, A. Bocharov, K. Svore and N. Wiebe, arXiv:1804.00633 (Phys. Rev. A 101, 032308)", note: "Opened 27 December 2026. Abstract page: submitted 2 April 2018, DOI 10.1103/PhysRevA.101.032308, amplitude encoding and poly-logarithmic parameter count. Also opened the full text at arxiv.org/pdf/1804.00633: first-qubit readout with bias, shifted-circuit gradients via interference tests, data sets of Table II, parameter counts of Table IV and the training and validation errors of Table V." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush and H. Neven, arXiv:1803.11173 (Nature Communications 9, 4812, 2018)", note: "Opened 27 December 2026. Abstract page: submitted 29 March 2018, journal reference Nature Communications 9, 4812 (2018), and the statement that the probability of a non-zero gradient to fixed precision is exponentially small in qubit number, tied to 2-designs." },
    { title: "Cost Function Dependent Barren Plateaus in Shallow Parametrized Quantum Circuits", url: "https://arxiv.org/abs/2001.00550v2", publisher: "M. Cerezo, A. Sone, T. Volkoff, L. Cincio and P. J. Coles, arXiv:2001.00550", note: "Opened 27 December 2026. Abstract page: submitted 2 January 2020, v2 4 February 2020, DOI 10.1038/s41467-021-21728-w; global costs give exponentially vanishing gradients, local costs at worst polynomially vanishing ones at O(log n) depth, with simulations up to 100 qubits." },
    { title: "Supervised quantum machine learning models are kernel methods", url: "https://arxiv.org/abs/2101.11020", publisher: "M. Schuld, arXiv:2101.11020", note: "Opened 27 December 2026. Abstract page: submitted 26 January 2021, v2 17 April 2021; quantum models recast as support vector machines with a data-encoding kernel, kernel-based training guaranteed to find models as good as or better than variational training, and encoding named as the main ingredient." },
    { title: "Better than classical? The subtle art of benchmarking quantum machine learning models", url: "https://arxiv.org/pdf/2403.07059", publisher: "J. Bowles, S. Ahmed and M. Schuld, arXiv:2403.07059 (2024)", note: "Opened 27 December 2026. Full text: twelve models, six tasks and 160 data sets with 2 to 20 features, largest circuit 18 qubits, PennyLane software, classical baselines (MLP, Gaussian SVM, CNN) generally ahead, rankings of four of seven benchmarks, entanglement ablations, amplitude-encoding models ranking last, and the survey of 55 papers. Also opened the abstract page (v2, 14 March 2024)." },
    { title: "qiskit_machine_learning.algorithms.VQC", url: "https://stfc.github.io/qiskit-machine-learning/stubs/qiskit_machine_learning.algorithms.VQC", publisher: "Qiskit Machine Learning 0.9.1 documentation", note: "Opened 27 December 2026. Constructor signature and defaults: zz_feature_map for more than one qubit, real_amplitudes ansatz, cross_entropy loss, SLSQP when no optimiser is given, parity interpretation, output shape 2, and labels converted to one-hot internally." },
    { title: "qiskit.circuit.library.zz_feature_map", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.circuit.library.zz_feature_map", publisher: "IBM Quantum documentation, Qiskit API reference", note: "Opened 27 December 2026. Default data map φ(x) = x and φ(x, y) = (π − x)(π − y), reps 2, full entanglement, alpha 2.0, and the H, P(2φ), CX–P–CX circuit pattern used in this page’s example." },
  ],
};
