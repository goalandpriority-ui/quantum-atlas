import type { DeepProfile } from "../deepTypes";

export const quantumConvolutionalNeuralNetwork: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Cong, Choi and Lukin built, and what their paper reports",
      body: [
        "The 2018 preprint (Nature Physics, 2019) defines a QCNN by three kinds of layer. A convolution layer applies one quasi-local unitary in a translation-invariant way for a finite depth. A pooling layer measures a fraction of the qubits and uses the outcomes to choose unitary corrections Vⱼ on nearby unmeasured qubits. After several convolution–pooling pairs, a fully connected unitary F acts on the few qubits left, and a fixed number of output qubits is measured. The structure is fixed in advance; only the unitaries are learned, by minimising the mean squared error between outputs and labels over a training set of states.",
        "Because each layer reuses one unitary and the register shrinks by a constant factor, the number of variational parameters is O(log N). The authors call this a doubly exponential reduction compared with a generic quantum circuit classifier, whose unitary on N qubits has of order 4^N real parameters. In their phase-recognition setting the pooling step measures two of every three qubits, a choice they tie to the three-qubit terms in the Hamiltonian.",
        "The paper also gives an exact, hand-built QCNN for the cluster-state phase. Its convolution uses controlled-phase gates and Toffoli gates with X-basis controls, and its pooling applies phase flips conditioned on outcomes. Fed a cluster state on L qubits, it outputs a cluster state on L/3 qubits with every measurement returning 0; fed a cluster state with a single X error, it again outputs the shorter cluster state but at least one measurement returns 1. Read in the Heisenberg picture, the final measurement is a sum of products of exponentially many string order parameters, which the authors call a multiscale string order, and they argue it classifies sharply even when the correlation length reaches 3^d for depth d.",
        "Two structural observations from the paper are worth keeping separate from the numbers. First, a QCNN looks like a MERA tensor network run backwards, so any state with a MERA description has a QCNN (the inverse MERA) that recognises it deterministically. Second, the pooling measurements can be read as syndrome measurements of a quantum error-correcting code, which is why the circuit tolerates sparse local errors.",
      ],
      bullets: [
        "Phase-recognition model: H = −J Σ ZᵢXᵢ₊₁Zᵢ₊₂ − h₁ Σ Xᵢ − h₂ Σ XᵢXᵢ₊₁ with open boundaries; at h₁ = h₂ = 0 the ground state is the cluster state, and at h₂ = 0 the model is exactly solvable by a Jordan–Wigner transformation (as stated in the paper).",
        "Training: 40 evenly spaced ground states on the line h₂ = 0 with h₁ ∈ [0, 2], plus extra points to balance the classes; a 15-qubit, depth-1 QCNN with 1,309 parameters (the authors’ reported values).",
        "Evaluation: matrix-product-state simulation of a 135-qubit chain; a depth-2 circuit already reproduced the two-dimensional phase diagram, although training never crossed its lower boundary; infinite-size DMRG puts the SPT–paramagnet transition at h₂/J = 0.423 for h₁ = 0.5J.",
        "Sample complexity: compared with string order parameters of length N/2, N/3, N/5 and N/6, the QCNN needed fewer copies near the transition, with a reduction factor the authors fit as 1.73e^(0.28d) at h₁/J = 0.3918.",
        "Error correction: a two-layer, nine-qubit QCNN with 126 parameters, trained as a code for one logical qubit, matched known codes for isotropic depolarising noise and reports a lower logical error by 14% for pₓ = 1.8p_y and 50% for pₓ = 0.4p_y (total error 0.001); under correlated XX noise the Shor code did worse than no correction while the learned code did better.",
      ],
    },
    {
      heading: "Worked example: training an eight-qubit QCNN on cluster-Ising ground states",
      body: [
        "This example was built for this page; it is a noiseless simulation, not a hardware run. It differs from the Quantum Machine Learning lesson’s one-qubit classifier and four-point kernel example, from the Qiskit tutorial’s line images, and from the original paper’s 15-qubit, 3-to-1 pooling setup: here the inputs are exact eight-qubit ground states, pooling is 2-to-1, and the weights are shared within each layer.",
        "Hamiltonian. We used H = −Σᵢ (Zᵢ₋₁XᵢZᵢ₊₁ + h₁Xᵢ + h₂XᵢXᵢ₊₁) on eight qubits, with the ZXZ coupling set to 1 and the boundary convention of Herrmann and co-authors (Z₀ = Z₉ = X₉ = 1), which keeps the edge terms X₁Z₂ and Z₇X₈. With that convention the ground state at h₁ = h₂ = 0 is unique: exact diagonalisation gives energy −8.0, a gap of 2.0, overlap 1.000000 with the cluster state made from |+⟩ states and CZ gates, and string order ⟨Z₁X₂X₄X₆Z₇⟩ = 1.000000. (Without the edge terms the lowest level is fourfold degenerate, which makes the ground state ill-defined.)",
        "Circuit. Layer 1 applies one 15-parameter two-qubit unitary U = exp(−i Σₖ θₖPₖ), summed over the 15 non-identity two-qubit Pauli products, to pairs (1,2), (3,4), (5,6), (7,8) and then (2,3), (4,5), (6,7). Pooling measures qubits 1, 3, 5, 7 and rotates qubits 2, 4, 6, 8 by V₀ or V₁, each a Z–Y–Z rotation with 3 angles. Layer 2 repeats on qubits 2, 4, 6, 8 and keeps 4 and 8; layer 3 acts on (4, 8) and keeps qubit 8, whose ⟨Z⟩ is the score. That makes 21 parameters per layer and 63 in total.",
        "Training. Twenty states on the line h₂ = 0, h₁ = 0, 0.1, …, 2.0 without h₁ = 1, were labelled +1 for h₁ < 1 and −1 otherwise. We minimised the mean squared error between ⟨Z⟩ and the label with SciPy’s L-BFGS-B and finite-difference gradients from eight random starts (angles uniform in [−π, π]); each run stopped at SciPy’s default limit of 15,000 function evaluations. Final losses ranged from 0.165 to 0.197, and all eight runs classified the 20 training states correctly. The table follows the best run.",
      ],
      table: {
        caption: "Training-line scores of the best run (h₂ = 0), with the string order parameter of the same exact state. Noiseless simulation for this page, run on 27 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; parameters and labels are our choices.",
        headers: ["h₁", "Label", "QCNN score ⟨Z⟩", "String order ⟨Z₁X₂X₄X₆Z₇⟩"],
        rows: [
          ["0.0", "SPT", "+0.820", "+1.000"],
          ["0.3", "SPT", "+0.818", "+0.943"],
          ["0.5", "SPT", "+0.723", "+0.839"],
          ["0.7", "SPT", "+0.489", "+0.680"],
          ["0.8", "SPT", "+0.313", "+0.586"],
          ["0.9", "SPT", "+0.113", "+0.490"],
          ["1.1", "not SPT", "−0.272", "+0.321"],
          ["1.2", "not SPT", "−0.427", "+0.256"],
          ["1.5", "not SPT", "−0.719", "+0.131"],
          ["2.0", "not SPT", "−0.890", "+0.051"],
        ],
      },
      after: [
        "The score is not a probability of being in the phase; it is a trained function whose sign is the label. It saturates near ±0.8 to ±0.9 far from the boundary rather than reaching ±1, which is why the loss stays above zero even with perfect accuracy. Its zero crossing on this line, found by root-finding, is at h₁ = 0.956.",
      ],
    },
    {
      heading: "Off the training line, and a one-string baseline",
      body: [
        "To test generalisation in the way Cong and co-authors did, we kept the trained parameters and moved to a different line: h₁ = 0.5 with h₂ from −0.2 to 0.8. The labels use the transition h₂ = 0.423 that the original paper reports from infinite-size DMRG at h₁ = 0.5. The network never saw a state with h₂ ≠ 0.",
        "As a baseline we used one fixed observable, the string order S = Z₁X₂X₄X₆Z₇ (the product of the cluster stabilisers on qubits 2, 4 and 6), with a threshold fitted on the same 20 training states. Any threshold between 0.321 and 0.490 separates the training line perfectly; a grid search picked 0.322, and the midpoint of that gap is 0.405.",
      ],
      table: {
        caption: "Test line h₁ = 0.5. Exact ground states, trained parameters unchanged. Noiseless simulation for this page, run on 27 December 2026 with Python 3.13 and NumPy 2.5.3. Labels follow Cong and co-authors’ reported boundary h₂ = 0.423.",
        headers: ["h₂", "Label", "QCNN score", "QCNN verdict", "String order S", "S > 0.322 verdict"],
        rows: [
          ["−0.2", "SPT", "+0.784", "correct", "+0.871", "correct"],
          ["0.0", "SPT", "+0.723", "correct", "+0.839", "correct"],
          ["0.2", "SPT", "+0.555", "correct", "+0.755", "correct"],
          ["0.3", "SPT", "+0.383", "correct", "+0.675", "correct"],
          ["0.4", "SPT", "+0.123", "correct", "+0.557", "correct"],
          ["0.5", "not SPT", "−0.192", "correct", "+0.411", "wrong"],
          ["0.6", "not SPT", "−0.470", "correct", "+0.277", "correct"],
          ["0.8", "not SPT", "−0.769", "correct", "+0.121", "correct"],
        ],
      },
      after: [
        "Over all 11 test points (h₂ = −0.2, −0.1, …, 0.8; the table omits −0.1, 0.1 and 0.7, which both methods got right) the QCNN scored 11 of 11 and the string threshold 10 of 11. The miss at h₂ = 0.5 holds for any threshold below 0.411, including the midpoint 0.405; a threshold placed between 0.411 and 0.490 would have scored 11 of 11. So the gap is small and depends on a choice the training data do not fix. The QCNN’s zero crossing on this line is at h₂ = 0.440, against 0.563 for the string threshold at 0.322.",
        "Finite size matters. On the training line we located the eight-qubit crossover by the peak of the ground-state fidelity susceptibility (computed with sparse diagonalisation): h₁ = 0.78 for N = 8, 0.84 for N = 10, 0.88 for N = 12, 0.91 for N = 14 and 0.93 for N = 16, drifting toward the label boundary at 1 as the chain grows. Labels near the boundary are therefore a statement about long chains, not about the eight-qubit states themselves.",
        "We did not score points with large negative h₂. Herrmann and co-authors describe an antiferromagnetic phase in this model as well as the SPT and paramagnetic ones, our training set contains no antiferromagnetic examples, and we have no sourced boundary for that region. At h₁ = 0.5 the network’s score stays positive from h₂ = −0.6 (+0.787) to −1.6 (+0.253) while S falls from +0.845 to +0.105, so the network would call all of those states SPT.",
      ],
    },
    {
      heading: "Shots per decision near the transition",
      body: [
        "A score is estimated from repeated measurements, so the useful comparison is how many shots each method needs for a confident verdict. For the QCNN, each shot gives ±1 with mean m, variance 1 − m², and the sign is resolved at confidence level z when the standard error is below |m|, which needs about z²(1 − m²)/m² shots. For the string order the same estimate with the threshold t gives z²(1 − s²)/(s − t)², because each shot of the commuting product Z X X X Z also returns ±1. The table uses z = 1.96 and the midpoint threshold t = 0.405.",
      ],
      table: {
        caption: "Approximate shots for a 95% verdict on the training line, computed on 27 December 2026 from the exact values above (Python 3.13, NumPy 2.5.3). The formula is a normal approximation and ignores device noise.",
        headers: ["h₁", "QCNN score m", "Shots, QCNN", "String order s", "Shots, string (t = 0.405)"],
        rows: [
          ["0.5", "+0.723", "3", "+0.839", "6"],
          ["0.8", "+0.313", "35", "+0.586", "78"],
          ["0.9", "+0.113", "296", "+0.490", "409"],
          ["1.1", "−0.272", "48", "+0.321", "485"],
          ["1.2", "−0.427", "17", "+0.256", "160"],
          ["1.5", "−0.719", "4", "+0.131", "50"],
          ["2.0", "−0.890", "1", "+0.051", "30"],
        ],
      },
      after: [
        "On the paramagnetic side the QCNN needs far fewer shots because its score keeps moving away from zero while the string order flattens towards it. With the grid-search threshold 0.322 instead of the midpoint, the string count at h₁ = 1.1 becomes about 5.3 million, an artefact of a threshold sitting 0.001 from that point’s value; it shows how much a single-observable method depends on where its threshold is placed. This mirrors, at toy scale and with a different baseline, the sample-complexity argument in the original paper; it is not evidence of an advantage over classical methods, which never enter this comparison.",
      ],
    },
    {
      heading: "Parameter and gate counts from 4 to 1,024 qubits",
      body: [
        "For a brick-pattern QCNN with 2-to-1 pooling on N = 2^L qubits, a layer acting on n qubits has n − 1 convolution gates and n/2 pooling units, so the totals are 2N − 2 − log₂ N gates and N − 1 pooling units. With shared weights the parameter count is 21L for this page’s gate choice; with a separate set for every gate it is 15 per gate plus 6 per pooling unit. The last column is the number of real parameters of a general unitary on N qubits, 4^N − 1, the scale of an unstructured classifier that the original paper compares against.",
      ],
      table: {
        caption: "Counts for this page’s QCNN design (15-parameter convolution gate, 6-parameter pooling unit), computed and checked against the formulas on 27 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Qubits N", "Layers", "Convolution gates", "Pooling units", "Parameters, shared", "Parameters, unshared", "4^N − 1"],
        rows: [
          ["4", "2", "4", "3", "42", "78", "255"],
          ["8", "3", "11", "7", "63", "207", "65,535"],
          ["16", "4", "26", "15", "84", "480", "≈ 4.3 × 10⁹"],
          ["32", "5", "57", "31", "105", "1,041", "≈ 1.8 × 10¹⁹"],
          ["64", "6", "120", "63", "126", "2,178", "≈ 3.4 × 10³⁸"],
          ["256", "8", "502", "255", "168", "9,060", "≈ 1.3 × 10¹⁵⁴"],
          ["1,024", "10", "2,036", "1,023", "210", "36,678", "≈ 3.2 × 10⁶¹⁶"],
        ],
      },
      after: [
        "The logarithmic count is a property of weight sharing; the gate count still grows linearly, and on hardware with fixed nearest-neighbour coupling the later layers, whose qubits sit 2, 4, 8, … sites apart, add routing gates. Sharing is also what makes the Caro and co-authors bound useful here: with T trainable gates their generalisation error scales roughly as √(T/N_train), so a model whose T grows only like log N should need few training states, which matches the original paper’s use of 40 states and our use of 20.",
      ],
    },
    {
      heading: "Pooling as mid-circuit measurement, checked on Qiskit Aer",
      body: [
        "All the numbers above were computed with the deferred version of pooling: a controlled rotation whose control qubit is never touched again. The deferred-measurement principle says this gives the same statistics on the kept qubit as measuring the control and choosing V₀ or V₁ from the result. The listing checks this for a single pooling unit, using Qiskit’s classical if_test to run the dynamic version.",
      ],
      code: {
        caption: "One pooling unit two ways. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4.",
        lines: [
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit.quantum_info import Statevector, SparsePauliOp",
          "from qiskit_aer import AerSimulator",
          "def prep(qc):                      # a small entangled two-qubit input",
          "    qc.ry(1.2, 0); qc.cx(0, 1); qc.ry(0.4, 1)",
          "# Pooling as in a QCNN: measure qubit 0, rotate qubit 1 only if the outcome is 1",
          "dyn = QuantumCircuit(2, 2); prep(dyn)",
          "dyn.measure(0, 0)",
          "with dyn.if_test((dyn.clbits[0], 1)):",
          "    dyn.rx(0.9, 1)",
          "dyn.measure(1, 1)",
          "sim = AerSimulator()",
          "counts = sim.run(transpile(dyn, sim), shots=1_000_000, seed_simulator=5).result().get_counts()",
          "p1 = sum(c for k, c in counts.items() if k[0] == '1') / 1_000_000   # bit string is 'c1 c0'",
          "print('measure + feed-forward: <Z1> =', round(1 - 2 * p1, 4))",
          "# Same layer with the measurement deferred: a controlled rotation, no measurement",
          "coh = QuantumCircuit(2); prep(coh); coh.crx(0.9, 0, 1)",
          "z1 = Statevector(coh).expectation_value(SparsePauliOp('ZI')).real   # 'ZI' = Z on qubit 1",
          "print('controlled rotation, exact: <Z1> =', round(z1, 4))",
        ],
      },
      after: [
        "Output: “measure + feed-forward: <Z1> = 0.4462” and “controlled rotation, exact: <Z1> = 0.4449”. The difference, 0.0013, is about 1.4 standard errors for one million shots (one standard error ≈ 0.0009). A hand calculation in NumPy also gives 0.44487.",
        "We then ran the whole trained eight-qubit network as a dynamic circuit on Aer: the exact ground state loaded with initialize, the 11 convolution gates as unitary gates, and all 7 pooling units as mid-circuit measurements followed by if/else blocks applying V₁ or V₀. The table compares 200,000-shot estimates with the exact deferred-measurement scores.",
      ],
      table: {
        caption: "Trained QCNN as a dynamic circuit on Qiskit Aer (200,000 shots, seed 11) against the exact NumPy score. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4; noiseless simulator.",
        headers: ["h₁ (h₂ = 0)", "Aer estimate of ⟨Z⟩", "Exact score", "One standard error"],
        rows: [
          ["0.3", "+0.8167", "+0.8177", "0.0013"],
          ["0.8", "+0.3130", "+0.3130", "0.0021"],
          ["1.2", "−0.4283", "−0.4270", "0.0020"],
        ],
      },
    },
    {
      heading: "Gradients at random initialisation: the Pesah result and a small check",
      body: [
        "A barren plateau is the situation in which the variance of every cost-function derivative, over random parameter choices, shrinks exponentially with the number of qubits, so gradients become too small to estimate with any affordable number of shots. Pesah, Cerezo, Wang, Volkoff, Sornborger and Coles analysed QCNNs whose two-qubit blocks are independent and Haar-random and proved that the gradient variance vanishes no faster than polynomially. Their abstract presents this as an analytical guarantee that randomly initialised QCNNs are trainable, and introduces a graph-based method for evaluating averages over Haar-random unitaries.",
        "We ran a small numerical check that is not the setting of their proof. Parameters were unshared and drawn uniformly from [−π, π] in the exponential-of-Paulis gates used above (not Haar-random blocks); the input was |00…0⟩; the derivative was taken with respect to the first coefficient of the first convolution gate by a central finite difference (step 10⁻⁵); and the variance was estimated from 200 random draws. For contrast we used a brick-wall circuit of the same gates with depth equal to the number of qubits, read out by Z on the last qubit.",
      ],
      table: {
        caption: "Variance of one gradient component over 200 random parameter draws. Noiseless simulation for this page, run on 27 December 2026 with Python 3.13 and NumPy 2.5.3; 200 draws give roughly 10% statistical uncertainty or more on each variance.",
        headers: ["Qubits", "QCNN parameters", "QCNN variance", "Brick-wall parameters", "Brick-wall variance"],
        rows: [
          ["4", "78", "2.18 × 10⁻²", "90", "1.38 × 10⁻²"],
          ["8", "207", "2.42 × 10⁻³", "420", "2.97 × 10⁻⁴"],
          ["16", "480", "6.72 × 10⁻⁵", "1,800", "1.13 × 10⁻⁷"],
        ],
      },
      after: [
        "From 4 to 16 qubits the QCNN variance fell by a factor of about 320 and the brick-wall variance by about 120,000. Both shrink, and three sizes cannot distinguish a steep polynomial from an exponential, so this table illustrates the contrast rather than testing the theorem. The derivative chosen sits in the first layer, far from the output, and we did not test other parameter positions or Haar-random blocks.",
      ],
    },
    {
      heading: "The ETH Zurich seven-qubit experiment",
      body: [
        "Herrmann and co-authors implemented a QCNN on a seven-qubit superconducting processor in which every transmon has individual control and readout. They studied the cluster-Ising model in the boundary convention used in our example, with N = 7, and a string order parameter S = Z₁X₂X₄X₆Z₇. Rather than training, they used a fixed depth-1 QCNN derived from the exact construction: one convolution layer of CZ gates, then pooling and fully connected steps implemented as X-basis measurements followed by a Boolean function of the outcomes. The output is read from qubit 4.",
        "The input states were approximate ground states, prepared for each (h₁, h₂) on a 10 × 10 grid by a variational circuit with three layers of Y rotations (19 independent angles) and two layers of CZ gates, optimised classically to above 90% fidelity with the exact ground state. Readout was corrected with the inverse assignment matrix, and shots were kept only when all qubits started in the ground state.",
      ],
      table: {
        caption: "Values reported by Herrmann and co-authors (arXiv 2109.05909; Nature Communications 13, 4144, 2022), as stated in the sources opened on 27 December 2026. These are the authors’ reported values, not QuantumAtlas measurements.",
        headers: ["Quantity", "Reported value"],
        rows: [
          ["Qubits used", "7 transmons, idle frequencies about 4.2 to 6.1 GHz"],
          ["QCNN depth and training", "Depth 1, fixed gates, no trainable parameters"],
          ["String terms measured at once by the QCNN output", "10"],
          ["Reduction in required measurements at d = 1", "Factor of 3"],
          ["Average deviation from the ideal output", "0.23 for the QCNN, 0.34 for the directly measured string order"],
          ["QCNN output 2⟨y⟩ − 1 in the SPT phase at h₁ = 0.2", "0.70"],
          ["Ground-state preparation", "19-angle variational circuit, fidelity above 90%"],
          ["Single-qubit gate fidelity", "99.82% per Clifford (average)"],
          ["CZ gate infidelity", "0.7% to 3.8%"],
          ["Readout infidelity", "About 1.6% per qubit"],
          ["Preselection acceptance", "About 91%"],
        ],
      },
      after: [
        "What it showed: on real, noisy hardware, a QCNN-style circuit gave a phase signal closer to the ideal than the string order measured directly, and the authors attribute this to its ability to correct sparse X and Z errors, with two-qubit gate imperfections as the largest error source in their simulations. What it did not show: training on hardware, more than one layer, or any comparison with a classical method, which at seven qubits is trivial anyway.",
      ],
    },
    {
      heading: "The classical-simulability objection",
      body: [
        "Cerezo and co-authors (December 2023) argued that many parameterised models with provably barren-plateau-free landscapes may also be classically simulable once some classical data has been collected from a quantum device, because the usual ways of avoiding barren plateaus confine the computation to small subspaces. They list caveats: average-case arguments have limits, smart initialisations and models outside their assumptions may escape, and a quantum computer may still be needed to collect the data.",
        "Bermejo, Braccia, Rudolph, Holmes, Cincio and Cerezo applied this to QCNNs. Their result 1 states that, on average over random initialisations, the contribution of a Pauli operator of bodyness k (the number of qubits it acts on) to the back-propagated output observable decays exponentially in k. A randomly initialised QCNN therefore relies mainly on few-body expectation values of its input, and the benchmark datasets in the literature are locally easy: they can be classified from those same few-body values. They train classical surrogates, Pauli-propagation models fed with classical shadows of the input states for quantum data and constrained tensor networks for classical data.",
      ],
      table: {
        caption: "Classical surrogate results on quantum datasets reported by Bermejo and co-authors (arXiv 2408.12739, full text opened 27 December 2026). These are the authors’ reported values.",
        headers: ["Dataset", "Qubits", "Bodyness cap", "Shadows per state", "Reported test accuracy"],
        rows: [
          ["Bond-alternating Heisenberg XXX chain", "1,024", "2", "100", "Consistently above 90%"],
          ["Haldane chain (paramagnet vs SPT)", "512", "3", "500", "Shown in a figure; 10 training states need 5,000 measurements in total"],
          ["ANNNI model (multiclass)", "32", "4", "4,000", "85.8% with 200 training states"],
          ["Cluster Hamiltonian (multiclass)", "32", "4", "4,000", "84% with 200 training states"],
        ],
      },
      after: [
        "The authors are explicit that this is not full dequantization: a quantum device may still be needed to measure the input states, the argument is heuristic and average-case, highly entangled inputs can remove the few-body signal (and bring back barren plateaus), and two-dimensional or more exotic QCNNs may be costlier to simulate. They also state that there is currently no evidence that QCNNs work on classically non-trivial tasks. On classical image data with simulable encodings they report that no quantum resources are needed at all.",
        "Our worked example fits this picture: the five-body string order S, measured directly, already classified 30 of 31 states, which is the kind of low-bodyness information the simulability argument says a QCNN mostly uses.",
      ],
    },
    {
      heading: "Open questions and how to read QCNN claims",
      body: [
        "The QCNN sits where two results meet: one says its gradients are well behaved, the other says that the same structure makes its typical behaviour classically reproducible. The open research questions follow from that meeting.",
      ],
      bullets: [
        "Is there a natural classification task on quantum data whose labels depend on many-body information that few-body shadows cannot capture, and on which a trainable QCNN still works?",
        "Do warm starts or structured initialisations, which sit outside the average-case analyses, change the picture in either direction?",
        "How do noise and finite shots interact with pooling-as-error-correction on devices with mid-circuit measurement, beyond the single depth-1 experiment reported so far?",
        "Do two-dimensional QCNNs, which Bermejo and co-authors flag as possibly harder to simulate, keep the trainability guarantee?",
        "Reading claims: check whether the inputs are genuine quantum data or encoded classical data, since for the latter the encoding dominates and simulable encodings need no quantum hardware.",
        "Reading claims: check what the baseline is. Beating one string order parameter, or a QCNN of another size, is not the same as beating the best classical method, which for small chains is exact simulation.",
        "Reading claims: check qubit counts and whether results are simulations. Many QCNN papers, including the original and this page, are noiseless simulations; the Qiskit tutorial’s reported 88.57% training and 93.33% test accuracy on eight-pixel line images is a toy demonstration, not a benchmark.",
        "Reading claims: check whether parameters were trained on hardware. The one hardware experiment in the sources here used fixed, hand-derived gates.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Convolutional Neural Networks (arXiv 1810.03787, full text)",
      url: "https://arxiv.org/pdf/1810.03787",
      publisher: "arXiv (Iris Cong, Soonwon Choi and Mikhail D. Lukin, 2018)",
      note: "Opened 27 December 2026. Full text: checked the convolution, pooling and fully connected layer definitions, the O(log N) parameter argument, the cluster-Ising Hamiltonian, 40 training points on h₂ = 0 with h₁ in [0, 2], the 15-qubit QCNN with 1,309 parameters, 135-qubit MPS simulations, the DMRG critical point h₂/J = 0.423 at h₁ = 0.5J, 3-to-1 pooling, the exact QCNN and multiscale string order, the sample-complexity fit 1.73e^(0.28d), and the nine-qubit error-correction example (126 parameters; 14% and 50% improvements).",
    },
    {
      title: "Quantum Convolutional Neural Networks (department news item)",
      url: "https://www.physics.harvard.edu/news/2019/09/quantum-convolutional-neural-networks",
      publisher: "Harvard University Department of Physics (September 2019)",
      note: "Opened 27 December 2026. Checked that the paper by Iris Cong, Soonwon Choi and Mikhail Lukin was published in Nature Physics in 2019 with DOI 10.1038/s41567-019-0648-8, and that it tested recognition of a one-dimensional symmetry-protected topological phase.",
    },
    {
      title: "Absence of Barren Plateaus in Quantum Convolutional Neural Networks",
      url: "https://arxiv.org/abs/2011.02966v2",
      publisher: "arXiv (Pesah, Cerezo, Wang, Volkoff, Sornborger and Coles; Physical Review X 11, 041011, 2021)",
      note: "Opened 27 December 2026. Abstract page: checked that the gradient variance of QCNNs vanishes no faster than polynomially, so randomly initialised QCNNs have no barren plateau, the graph-based method for Haar averages, the DOI 10.1103/PhysRevX.11.041011, and the submission date 5 November 2020.",
    },
    {
      title: "Generalization in quantum machine learning from few training data",
      url: "https://arxiv.org/abs/2111.05292v1",
      publisher: "arXiv (Caro, Huang, Cerezo, Sharma, Sornborger, Cincio and Coles, 2021)",
      note: "Opened 27 December 2026. Abstract page: checked the generalisation bound of order √(T/N) for T trainable gates and N training points, the improved √(K/N) when only K gates change much, and the QCNN phase-classification application with a very small training set.",
    },
    {
      title: "Realizing quantum convolutional neural networks on a superconducting quantum processor to recognize quantum phases (arXiv 2109.05909, full text)",
      url: "https://arxiv.org/pdf/2109.05909",
      publisher: "arXiv (Herrmann, Masot Llima, Remm, Zapletal and co-authors, ETH Zurich and FAU Erlangen-Nürnberg, 2021)",
      note: "Opened 27 December 2026. Full text: checked the 7-qubit transmon device, the cluster-Ising Hamiltonian with the Z₀ = Z_(N+1) = 1 convention, the fixed depth-1 QCNN read from qubit 4, the 19-angle ground-state preparation above 90% fidelity, the 10 × 10 grid, 10 strings and threefold measurement reduction, readout infidelity about 1.6%, preselection about 91%, single-qubit 99.82% and CZ infidelities 0.7% to 3.8%.",
    },
    {
      title: "Realizing quantum convolutional neural networks on a superconducting quantum processor to recognize quantum phases (journal version)",
      url: "https://www.nature.com/articles/s41467-022-31679-5.pdf",
      publisher: "Nature Communications 13, 4144 (2022)",
      note: "Opened 27 December 2026. Checked the journal, volume, article number and received and accepted dates (22 October 2021, 21 June 2022), and the reported average deviation from the ideal output of 0.23 for the QCNN against 0.34 for the directly measured string order parameter.",
    },
    {
      title: "Does provable absence of barren plateaus imply classical simulability?",
      url: "https://arxiv.org/abs/2312.09121v3",
      publisher: "arXiv (Cerezo, Larocca, García-Martín, Diaz, Braccia, Fontana, Rudolph, Bermejo, Ijaz, Thanasilp, Anschuetz and Holmes, 2023)",
      note: "Opened 27 December 2026. Abstract page: checked the argument that many barren-plateau-free models may be classically simulable once classical data is collected from a quantum device, the stated caveats (average-case limits, smart initialisations, models outside the assumptions), and the dates (submitted 14 December 2023, v3 25 August 2025).",
    },
    {
      title: "Quantum Convolutional Neural Networks are (Effectively) Classically Simulable (abstract page)",
      url: "https://arxiv.org/abs/2408.12739",
      publisher: "arXiv (Bermejo, Braccia, Rudolph, Holmes, Cincio and Cerezo, 2024)",
      note: "Opened 27 December 2026. Abstract page: checked the authors, the locally-easy dataset argument, the shadow-based simulation on up to 1,024 qubits, and the dates (submitted 22 August 2024, v2 20 February 2026).",
    },
    {
      title: "Quantum Convolutional Neural Networks are (Effectively) Classically Simulable (full text)",
      url: "https://arxiv.org/pdf/2408.12739",
      publisher: "arXiv (Bermejo and co-authors, 2024)",
      note: "Opened 27 December 2026. Full text, first part: checked result 1 on the exponential decay of high-bodyness contributions, the datasets (XXX at 1,024 qubits, Haldane at 512, ANNNI and cluster at 32), bodyness caps, shadows per state, the reported accuracies (above 90%; 85.8%; 84%), and the stated caveats including no evidence of QCNNs working on classically non-trivial tasks.",
    },
    {
      title: "Quantum Convolutional Neural Networks (Qiskit Machine Learning tutorial 11)",
      url: "https://qiskit-community.github.io/qiskit-machine-learning/tutorials/11_quantum_convolutional_neural_networks.html",
      publisher: "Qiskit Machine Learning documentation (Qiskit community)",
      note: "Opened 27 December 2026. Checked the eight-qubit setup on 2 × 4 pixel images of horizontal and vertical lines (50 images, 30% held out), three-parameter convolution and pooling units, COBYLA with maxiter 200 from a pre-trained starting point, and the reported 88.57% training and 93.33% test accuracy.",
    },
  ],
};
