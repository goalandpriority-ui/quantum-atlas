import type { DeepProfile } from "../deepTypes";

export const cerezoVariationalQuantumAlgorithms2021Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The definition the review fixed, and its tests for a good cost",
      body: [
        "The review’s central move is to describe every variational quantum algorithm with the same few objects. There is a parametrised unitary U(θ), called the ansatz, that runs on the quantum device. There is a cost C(θ) that depends on the states it prepares, usually through expectation values. There is an estimator for C and often for its gradient, built from repeated measurements. And there is a classical optimiser that picks the next θ. Training data, when there are any, enter as a set of input states ρₖ. The general cost the authors write is C(θ) = Σₖ fₖ(Tr[Oₖ U(θ) ρₖ U†(θ)]): each input state is pushed through the circuit, an observable Oₖ is measured, and the results are combined classically by functions fₖ.",
        "This form covers very different algorithms. In VQE there is one input state, one observable (the Hamiltonian) and f is the identity, so the cost is just the energy. In a classifier there are many input states, one per training example, and f is a loss such as squared error against labels. In variational compiling the cost compares U(θ) with a target unitary. Writing them in one form lets the authors state the properties a cost needs once, instead of once per application.",
        "The review gives four tests, and then a fifth condition that sits outside the list but matters as much:",
      ],
      bullets: [
        "Faithful: the minimum of C is the answer. A fidelity with the true ground state is faithful; an energy evaluated with a poorly chosen observable may not be.",
        "Efficiently estimable: C can be estimated from a manageable number of measurements plus modest classical processing.",
        "Operationally meaningful: smaller C means a better answer, so that stopping early still gives something useful. A cost with the right minimum but meaningless values elsewhere fails this.",
        "Trainable: θ can be optimised in practice, which is where barren plateaus enter.",
        "Not classically efficient: if a classical computer could evaluate C efficiently, the review notes, there would be no room for a quantum advantage.",
      ],
      after: [
        "The tests pull against each other. A global cost such as the probability of returning to the all-zero state is faithful and operationally meaningful, but the review explains (following Cerezo and co-authors’ 2021 paper on cost-function barren plateaus) that it is untrainable for many qubits even with shallow circuits. A local cost that averages single-qubit probabilities is trainable for O(log n) depth but is only faithful in a weaker sense, with bounds tying its value to the global one. The fifth condition pulls against trainability in a way later work made central, as the last sections of this page explain.",
      ],
    },
    {
      heading: "A map of the review’s sections and figures",
      body: [
        "The full text on arXiv has six numbered sections, seven figures and no numbered tables. Most readers need only part of it, so the table below lists what each part covers and how many subsections it has, counted from the arXiv version 2 full text.",
      ],
      table: {
        caption: "Structure of arXiv:2012.09265v2, counted for this page from the full text. Subsection counts are the numbered items under each heading.",
        headers: ["Section", "Topic", "Numbered subsections", "Content"],
        rows: [
          ["II.A", "Cost function", "0", "General form of C(θ) and the four criteria"],
          ["II.B", "Ansätze", "9", "Hardware-efficient, UCC, alternating operator, Hamiltonian variational, variable structure, pulse-level, hybrid, mixed-state, expressibility"],
          ["II.C", "Gradients", "2", "Parameter-shift rule; other derivatives"],
          ["II.D", "Optimisers", "3", "Gradient descent family; other methods (SPSA, meta-learning, sequential fitting); convergence"],
          ["III.A", "Ground, excited states and dynamics", "11", "Seven VQE variants, four dynamics methods"],
          ["III.B–G", "Other applications", "14", "Optimisation; 5 mathematical; compilation; error correction; 5 machine learning; 4 new frontiers"],
          ["IV.A", "Trainability", "2", "Barren plateaus; ansatz and initialisation strategies"],
          ["IV.B", "Efficiency", "4", "Commuting groups, optimised sampling, classical shadows, neural-network tomography"],
          ["IV.C", "Accuracy", "3", "Hardware noise, noise resilience, error mitigation"],
          ["V–VI", "Advantage and outlook", "–", "Chemistry and materials, nuclear and particle physics, optimisation and learning; outlook"],
        ],
      },
      after: [
        "The seven figures are: the variational loop (Figure 1); an ansatz drawn as L layers of fixed and parametrised gates (Figure 2); a chart of applications (Figure 3); an H₂ VQE run on two of the five qubits of an IBM superconducting processor, with noise amplification raising the measured energy (Figure 4); the QAOA circuit and a Max-Cut example (Figure 5); barren plateaus, as a gradient-variance plot for VQE with a deep unstructured ansatz and cost landscapes for 4 and 24 qubits in a compilation task (Figure 6); and zero-noise extrapolation pictured as trajectories on the Bloch sphere (Figure 7).",
      ],
    },
    {
      heading: "The parameter-shift rule as the review states it, tested at three shift angles",
      body: [
        "The review’s Section II.C states the rule for a parameter that enters as e^{iθσ}, with σ a Pauli operator: the derivative of the cost equals a fixed multiple of the difference between the cost at θ + α and θ − α, for any shift α, and the authors note that α = π/4 gives the most accurate estimate. In the half-angle convention used on most of this site, RY(θ) = e^{−iθY/2}, the same statement reads as follows. The cost, viewed as a function of one angle with the others fixed, is f(θ) = A + B cos θ + C sin θ. Then f(θ + s) − f(θ − s) = 2 sin s · f′(θ) exactly, so f′(θ) = [f(θ + s) − f(θ − s)] / (2 sin s) for any s that is not a multiple of π. The best choice is s = π/2, the review’s π/4 after the change of convention.",
        "To check this, this page uses one small circuit throughout. Two qubits start in |00⟩. A rotation RY(a) acts on qubit 1, a controlled rotation CRY(b) acts on qubit 2 when qubit 1 is |1⟩, and RX(c) acts on qubit 2. The observable is H = Z⊗Z + 0.5 X⊗I + 0.3 I⊗X, and the angles are a = 0.9, b = 1.1, c = 0.4, values chosen as an illustration. Exact state-vector simulation gives a cost of 1.0522434136.",
        "For the angle a, a central finite difference with step 10⁻⁶ on the exact simulator gives ∂f/∂a = −0.1546940094. The shift formula with s = π/2 gives −0.1546940095, and so do s = π/4 and s = 0.3, agreeing to all ten printed digits. For c the shift rule gives −0.2823231807, again matching finite differences. So for Pauli rotations the shift angle is a free choice as far as the exact value goes.",
        "It is not a free choice once shots are counted. If each shifted circuit is run N times and each single-shot outcome has variance at most V, the estimate has variance (V₊ + V₋) / (4N sin² s). Relative to s = π/2 that is twice as large at s = π/4 and 11.45 times as large at s = 0.3 (from 1/sin² s, computed for this page). Small shifts behave like finite differences: the bias is zero but the variance blows up as 1/s². This is the precise sense in which the review says the π/4 shift in its convention is optimal.",
      ],
    },
    {
      heading: "Worked example: a controlled rotation where two shifts are not enough",
      body: [
        "The two-term rule depends on the gate’s generator having only two eigenvalues. The review’s statement assumes Pauli generators, and many ansätze in its Section II.B, including unitary coupled cluster and some hardware-efficient layers, use gates that do not meet this. The controlled rotation in the test circuit is the simplest example. Its generator is |1⟩⟨1| ⊗ Y/2, whose eigenvalues are −½, 0, 0 and +½ (checked numerically). Differences between eigenvalues give the frequencies with which the cost can oscillate in b: ½ and 1.",
        "Step 1: confirm the frequencies. Sampling f over 40 equally spaced values of b in [0, 4π) and fitting a constant plus cosines and sines at frequencies ½ and 1 gives f(b) = 0.7468 + 0.3917 cos(b/2) − 0.1743 cos b + 0.0568 sin b, with a residual of 10⁻³⁰. The sin(b/2) coefficient is zero to 10⁻¹⁶ for this circuit and input state, but the cos(b/2) term is large.",
        "Step 2: split the true derivative at b = 1.1. The frequency-½ part contributes −½ × 0.3917 × sin(0.55) = −0.1024, and the frequency-1 part contributes 0.1743 sin(1.1) + 0.0568 cos(1.1) = 0.1810. The sum, 0.0787, matches the finite-difference value 0.0786886224.",
        "Step 3: see what the two-term rule does. For a term of frequency ω, the shift π/2 returns sin(ωπ/2)/ω times the true derivative. For ω = 1 that factor is 1. For ω = ½ it is sin(π/4)/½ = √2 ≈ 1.414. So the two-term rule returns 0.1810 + 1.414 × (−0.1024) = 0.0363, less than half the true slope. The simulator agrees: 0.0362902428. The sign happens to be right here, but for other angles the error can flip it.",
        "Step 4: apply a four-term rule. With shifts ±π/2 and ±3π/2, and coefficients c₊ = (√2 + 1)/(4√2) = 0.4267766953 and c₋ = (√2 − 1)/(4√2) = 0.0732233047, the derivative is c₊[f(b + π/2) − f(b − π/2)] − c₋[f(b + 3π/2) − f(b − 3π/2)]. The four costs are 1.0191959506, 0.9466154650, 0.1848914937 and 0.8365004693. The two brackets are 0.0725804856 and −0.6516089756, so the result is 0.0309756598 + 0.0477129626 = 0.0786886224, equal to the finite-difference value to about 3 × 10⁻¹¹.",
        "Wierichs, Izaac, Wang and Lin give the general version: a cost with R distinct frequencies needs 2R evaluations for an exact first derivative with equally spaced shifts. Their Equation 8 is the four-term rule for a generator with eigenvalues −1, 0 and 1, with shifts π/2 ∓ π/4 and coefficients (√2 ± 1)/(2√2). The generator here is half as large, so the shifts double and the coefficients halve, which is the form used above. A second route gives the same number: CRY(b) can be compiled as RY(b/2) on qubit 2, a CNOT, RY(−b/2), and another CNOT. Shifting each of the two half-angle rotations separately by ±π/2 and adding the results with the chain-rule factor ½ also gives 0.0786886224, again with four circuits.",
      ],
      table: {
        caption: "Derivative of the test circuit’s cost with respect to the controlled-rotation angle b at a = 0.9, b = 1.1, c = 0.4. Computed for this page with exact state-vector simulation.",
        headers: ["Method", "Circuits", "∂f/∂b", "Error against finite difference"],
        rows: [
          ["Central finite difference, step 10⁻⁶ (exact simulator)", "2", "0.0786886224", "reference"],
          ["Two-term shift ±π/2", "2", "0.0362902428", "−0.0424"],
          ["Four-term shift ±π/2, ±3π/2", "4", "0.0786886224", "about 3 × 10⁻¹¹"],
          ["Decompose into two RY gates, shift each", "4", "0.0786886224", "about 3 × 10⁻¹¹"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: cost 1.0522434136, finite diff 0.0786886224, two-term shift 0.0362902428, four-term shift 0.0786886224.",
        lines: [
          "import numpy as np",
          "I2 = np.eye(2); X = np.array([[0, 1], [1, 0]]); Z = np.diag([1., -1.])",
          "Y = np.array([[0, -1j], [1j, 0]]); P0 = np.diag([1, 0]); P1 = np.diag([0, 1])",
          "ry = lambda t: np.cos(t/2)*I2 - 1j*np.sin(t/2)*Y",
          "rx = lambda t: np.cos(t/2)*I2 - 1j*np.sin(t/2)*X",
          "H = np.kron(Z, Z) + 0.5*np.kron(X, I2) + 0.3*np.kron(I2, X)",
          "def cost(a, b, c):",
          "    psi = np.array([1, 0, 0, 0], dtype=complex)",
          "    psi = np.kron(ry(a), I2) @ psi                       # RY(a) on qubit 1",
          "    psi = (np.kron(P0, I2) + np.kron(P1, ry(b))) @ psi   # CRY(b), 1 controls 2",
          "    psi = np.kron(I2, rx(c)) @ psi                       # RX(c) on qubit 2",
          "    return float(np.real(psi.conj() @ H @ psi))",
          "a, b, c, h = 0.9, 1.1, 0.4, 1e-6",
          "g = lambda d: cost(a, b + d, c)",
          "fd = (g(h) - g(-h)) / (2*h)",
          "two = 0.5*(g(np.pi/2) - g(-np.pi/2))",
          "cp = (np.sqrt(2) + 1)/(4*np.sqrt(2)); cm = (np.sqrt(2) - 1)/(4*np.sqrt(2))",
          "four = cp*(g(np.pi/2) - g(-np.pi/2)) - cm*(g(3*np.pi/2) - g(-3*np.pi/2))",
          "print(f\"cost            {cost(a, b, c):.10f}\")",
          "print(f\"finite diff     {fd:.10f}\")",
          "print(f\"two-term shift  {two:.10f}\")",
          "print(f\"four-term shift {four:.10f}\")",
        ],
      },
      after: [
        "The lesson for reading the review is that “two circuits per parameter” is a property of Pauli-rotation gates, not of variational circuits in general. An ansatz with controlled rotations, or a QAOA angle shared by many gates, needs a rule matched to its frequency content, and a library that silently applies the two-term rule to such a gate returns a wrong gradient that still looks plausible.",
      ],
    },
    {
      heading: "What one gradient costs in circuits and shots",
      body: [
        "The review treats measurement cost as one of its three main challenges but gives no worked count for gradients. The table below makes one, with assumptions chosen as an illustration. The cost is a single observable with eigenvalues between −1 and +1, measured in one setting, so each shot has variance at most 1. The target is a standard error of 0.005 on each gradient component.",
        "For the two-term rule the variance of one component is at most (1 + 1)/(4N) = 1/(2N), so N = 20,000 shots per shifted circuit meets the target, and each parameter costs 40,000 shots. For a four-term rule the variance is at most 2(c₊² + c₋²)/N = 0.375/N, so 15,000 shots per circuit suffice and each parameter costs 60,000 shots, 1.5 times the two-term cost. Forward finite differences need only P + 1 circuits but, as the site’s parameter-shift dictionary entry shows with a separate simulation, their shot noise grows as one over the step size, so they are not a cheaper route on hardware.",
      ],
      table: {
        caption: "Circuits and shots for one gradient with P parameters, all Pauli rotations, standard error 0.005 per component. Computed for this page; SPSA gives one random-direction estimate per step, not P separate components.",
        headers: ["Parameters P", "Forward finite difference circuits", "Parameter-shift circuits", "Parameter-shift shots", "SPSA circuits", "SPSA shots"],
        rows: [
          ["10", "11", "20", "400,000", "2", "40,000"],
          ["50", "51", "100", "2,000,000", "2", "40,000"],
          ["200", "201", "400", "8,000,000", "2", "40,000"],
          ["1,000", "1,001", "2,000", "40,000,000", "2", "40,000"],
        ],
      },
      after: [
        "The parameter-shift cost grows linearly in P: a 1,000-parameter model at this precision needs 4 × 10⁷ shots for one step. SPSA, among the review’s “other methods”, keeps the per-step cost fixed by estimating a derivative along one random direction, at the price of more steps. Both columns ignore that a real Hamiltonian needs several measurement settings, which multiplies every entry, as the next section shows.",
      ],
    },
    {
      heading: "Measurement settings for molecular Hamiltonians, from the review’s scaling statements",
      body: [
        "Section IV.B of the review states that the number of distinct Pauli strings in a chemistry Hamiltonian on n orbitals grows as n⁴, that grouping mutually commuting strings brings the number of measurement settings down to about n³ (with extra gates for the basis change), and that factorisation methods can bring it to n² or, in simple cases, n. Classical shadows, also covered there, estimate many local observables with a sample count growing as log n. The table puts numbers to those scalings. Constant factors are omitted, so the columns show growth, not real term counts for any molecule.",
      ],
      table: {
        caption: "Scalings stated in Section IV.B of the review, evaluated for this page with all constants set to 1. Real counts differ by molecule-dependent factors.",
        headers: ["Orbitals n", "n⁴ (Pauli strings)", "n³ (commuting groups)", "n² (factorised)"],
        rows: [
          ["10", "10,000", "1,000", "100"],
          ["20", "160,000", "8,000", "400"],
          ["50", "6,250,000", "125,000", "2,500"],
          ["100", "100,000,000", "1,000,000", "10,000"],
        ],
      },
      after: [
        "A second number sets the scale per setting. VQE estimates an energy to precision ε with about σ²/ε² shots, the O(1/ε²) scaling the review contrasts with phase-estimation methods in its subsection on accelerated VQE. Taking ε = 1.6 × 10⁻³ hartree, close to the 1 kcal/mol often called chemical accuracy, and a single-shot variance of 1 hartree², gives 390,625 shots for one energy, as an illustration. Multiply that by thousands of settings and by the hundreds of energy evaluations in an optimisation and the review’s concern about efficiency becomes concrete. Kandala and co-authors’ 2017 IBM experiment already dealt with Hamiltonians of more than 100 Pauli terms on up to six qubits.",
      ],
    },
    {
      heading: "Barren plateaus: what the review summarised and how the 2025 review reclassified them",
      body: [
        "The 2021 review presents three results on vanishing gradients. McClean and co-authors (2018) showed that when a random circuit is deep enough to form a 2-design, the probability that a gradient component is measurably non-zero falls exponentially with qubit number. Cerezo, Sone, Volkoff, Cincio and Coles (posted 2020, published 2021) proved that for an alternating layered ansatz of local 2-designs, global costs have exponentially vanishing gradients even at shallow depth, while local costs vanish at worst polynomially when depth is O(log n); they supported this with quantum-autoencoder simulations on up to 100 qubits. Wang, Fontana, Cerezo, Sharma, Sone, Cincio and Coles (posted 2020, published 2021) showed that under local Pauli noise the gradient vanishes exponentially in n when depth grows linearly in n, for a generic ansatz that includes QAOA and unitary coupled cluster.",
        "Why this matters for cost is simple arithmetic. If a gradient component has mean zero and variance Var, its typical size is √Var, and resolving it against shot noise of order 1/√N needs N of order 1/Var. The table uses Var = 2⁻ⁿ as an illustration of exponential decay, not as a result for any particular circuit.",
      ],
      table: {
        caption: "Shots per circuit needed to resolve a gradient of typical size √Var, taking N ≈ 1/Var with Var = 2⁻ⁿ. Illustration computed for this page.",
        headers: ["Qubits n", "Gradient variance 2⁻ⁿ", "Shots N ≈ 2ⁿ"],
        rows: [
          ["10", "9.8 × 10⁻⁴", "1,024"],
          ["20", "9.5 × 10⁻⁷", "1.05 × 10⁶"],
          ["30", "9.3 × 10⁻¹⁰", "1.07 × 10⁹"],
          ["40", "9.1 × 10⁻¹³", "1.10 × 10¹²"],
          ["50", "8.9 × 10⁻¹⁶", "1.13 × 10¹⁵"],
        ],
      },
      after: [
        "Holmes, Sharma, Cerezo and Coles (2022) then removed the requirement that the circuit be an exact 2-design: they bounded gradient variance by how far a circuit’s distribution is from a 2-design, which turns the review’s informal remark that very expressive ansätze are hard to train into an inequality. The 2025 review by Larocca and co-authors goes further. It separates probabilistic concentration, where the variance of the loss or its derivatives is O(1/bⁿ) for some b > 1 so that most of the landscape is flat, from deterministic concentration, where the loss stays within O(1/bⁿ) of a fixed value for every parameter setting, as happens under unital noise. It traces both to a curse of dimensionality and lists the ansatz, the initial state, the observable, the loss function and noise as separate causes, with sections on strategies that work (shallow circuits, small dynamical Lie algebras, variable-structure ansätze, alternative initialisations) and strategies that cannot.",
      ],
    },
    {
      heading: "The 2023–2025 simulability argument and the review’s fifth condition",
      body: [
        "The 2021 review’s cost-function section says a cost that is efficiently computable classically leaves no room for advantage. In December 2023 Cerezo, Larocca, García-Martín, Diaz, Braccia, Fontana, Rudolph, Bermejo, Ijaz, Thanasilp, Anschuetz and Holmes asked whether the known ways of avoiding barren plateaus break exactly that condition. Their argument, in a perspective whose third version was posted in August 2025 and which carries the DOI 10.1038/s41467-025-63099-6, runs as follows. Barren plateaus come from the exponential size of the space a circuit explores. The proven ways of avoiding them, such as local observables on shallow circuits or circuits with small dynamical Lie algebras, confine the relevant part of the computation to a small subspace. Once a quantum device has been used to collect some data about that subspace, a classical computer can often simulate the loss landscape.",
        "Bermejo, Braccia, Rudolph, Holmes, Cincio and Cerezo applied the idea to quantum convolutional neural networks in 2024. They argue that randomly initialised QCNNs use only low-bodyness information about their input states, that standard benchmark datasets can be classified from that information alone, and that the relevant part of the computation can be simulated with Pauli shadows. They report classical simulations of QCNNs on up to 1,024 qubits for phase-of-matter classification, and conclude that common benchmarks are too easy.",
        "The authors of the 2023 perspective list their own caveats, which the summary on this page keeps because they are often dropped when the paper is quoted:",
      ],
      bullets: [
        "The arguments are average-case and share the limitations of average-case reasoning.",
        "Smart initialisation strategies, such as warm starts near a good solution, may change the picture.",
        "Some models fall outside the paper’s assumptions.",
        "Provable superpolynomial advantages remain possible.",
        "Larger devices could let parametrised circuits do better heuristically than the analysis predicts.",
      ],
      after: [
        "Read against the 2021 review, the change is one of emphasis. The review treated trainability and classical hardness as two separate items on a checklist. The later work suggests that, for the barren-plateau-free constructions known so far, satisfying the first tends to weaken the second. Neither the review nor the later papers proves that no useful variational algorithm exists. They narrow where one could be looked for: circuits that are trainable for reasons other than a small effective subspace, or problems where the data-collection phase itself is hard to replace.",
      ],
    },
    {
      heading: "What the review is cited for, what it does not say, and what remains open",
      body: [
        "Because it is the standard citation for variational methods, the review is often quoted for more than it contains. Four misreadings are common.",
      ],
      bullets: [
        "It does not show a quantum advantage. It argues that variational algorithms may be the best route to one, and Section V names fields to try, without a resource estimate for any problem.",
        "It does not say that barren plateaus are rare or solved. It summarises the obstacles and lists strategies, such as local costs and its subsection on ansatz and initialisation strategies, without guarantees for general circuits.",
        "It does not claim that two circuits per parameter is enough for every gate. Its parameter-shift statement assumes Pauli generators; controlled rotations need four, as the worked example shows.",
        "It is not a hardware review. Its one experimental figure is a two-qubit H₂ run used to illustrate noise, and it does not tabulate device results.",
      ],
      after: [
        "Against the parallel NISQ review by Bharti, Cervera-Lierta, Kyaw, Haug and ten co-authors, posted in January 2021 and published in Reviews of Modern Physics, the Cerezo review is narrower and deeper. Bharti and co-authors survey non-variational NISQ paradigms and spend more space on benchmarking and software; Cerezo and co-authors spend more space on trainability, measurement cost and noise, which is where their own groups had worked.",
        "Several questions the review left open are still open at the end of 2026. Is there a family of ansätze that is provably trainable at scale for a reason other than confinement to a classically tractable subspace? Can warm starts or problem-inspired initialisation be analysed well enough to support a claim of advantage? How do measurement costs, which grow with both the number of parameters and the number of Hamiltonian terms, compare with the cost of fault-tolerant phase estimation for the same problem once error-corrected hardware exists? The review’s outlook predicts that its methods will remain useful in the fault-tolerant era; that is a forecast to test, not a finding.",
      ],
    },
  ],
  refs: [
    {
      title: "Variational Quantum Algorithms (arXiv:2012.09265)",
      url: "https://arxiv.org/abs/2012.09265",
      publisher: "arXiv (published in Nature Reviews Physics)",
      note: "Opened 29 December 2026. Checked the title, the eleven authors, the submission dates (16 December 2020, revised 4 October 2021), the journal reference Nature Reviews Physics 3, 625–644 (2021) and the DOI 10.1038/s42254-021-00348-9. Also opened the full text at arxiv.org/pdf/2012.09265 and read the affiliations, the section and subsection headings, the seven figure captions, the four cost-function criteria and Equation 3, the parameter-shift statement with the π/4 shift, the optimiser list, the barren-plateau, measurement-scaling (n⁴, n³) and error-mitigation subsections, Section V and the outlook.",
    },
    {
      title: "Barren Plateaus in Variational Quantum Computing (arXiv:2405.00781)",
      url: "https://arxiv.org/abs/2405.00781",
      publisher: "arXiv (published in Nature Reviews Physics)",
      note: "Opened 29 December 2026. Checked the ten authors, the dates (May 2024, v2 May 2025), the DOI 10.1038/s42254-025-00813-9 and the abstract’s list of causes. Also opened the HTML full text (v2) for the section headings and the definitions of probabilistic and deterministic concentration, and the ÉTS repository record, which lists Nature Reviews Physics volume 7, April 2025.",
    },
    {
      title: "Does provable absence of barren plateaus imply classical simulability? (arXiv:2312.09121)",
      url: "https://arxiv.org/abs/2312.09121",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the twelve authors, the dates (December 2023, v3 August 2025), the DOI 10.1038/s41467-025-63099-6, the argument that barren-plateau-free models confine the problem to small subspaces that can be simulated after a data-acquisition phase, and the authors’ listed caveats.",
    },
    {
      title: "Barren plateaus in quantum neural network training landscapes (arXiv:1803.11173)",
      url: "https://arxiv.org/abs/1803.11173",
      publisher: "arXiv (published in Nature Communications)",
      note: "Opened 29 December 2026. Checked the authors, the March 2018 date, the journal reference Nature Communications 9, 4812, and the abstract’s statement that the probability of a measurably non-zero gradient becomes exponentially small in qubit number, linked to 2-designs.",
    },
    {
      title: "Cost Function Dependent Barren Plateaus in Shallow Parametrized Quantum Circuits (arXiv:2001.00550)",
      url: "https://arxiv.org/abs/2001.00550",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the authors, the January 2020 submission, the DOI 10.1038/s41467-021-21728-w, the global versus local result for alternating layered ansätze of local 2-designs, the O(log n) depth condition and the simulations on up to 100 qubits.",
    },
    {
      title: "Noise-Induced Barren Plateaus in Variational Quantum Algorithms (arXiv:2007.14384)",
      url: "https://arxiv.org/abs/2007.14384",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the seven authors, the July 2020 submission, the DOI 10.1038/s41467-021-27045-6, the statement that under local Pauli noise the gradient vanishes exponentially in n when depth grows linearly in n, and that the result covers QAOA and unitary coupled cluster.",
    },
    {
      title: "Connecting ansatz expressibility to gradient magnitudes and barren plateaus (arXiv:2101.02138)",
      url: "https://arxiv.org/abs/2101.02138",
      publisher: "arXiv (published in PRX Quantum)",
      note: "Opened 29 December 2026. Checked the authors (Holmes, Sharma, Cerezo, Coles), the dates (January 2021, v2 March 2022), the DOI 10.1103/PRXQuantum.3.010313, and the result that bounds gradient variance by a circuit’s distance from a 2-design.",
    },
    {
      title: "General parameter-shift rules for quantum gradients (arXiv:2107.12390)",
      url: "https://arxiv.org/abs/2107.12390",
      publisher: "arXiv (published in Quantum)",
      note: "Opened 29 December 2026. Checked the authors, the dates and the DOI 10.22331/q-2022-03-30-677 on the abstract page. Also opened the full text at arxiv.org/pdf/2107.12390 for Equation 8 (the four-term rule for eigenvalues −1, 0, 1, with shifts π/2 ∓ π/4 and coefficients (√2 ± 1)/(2√2)) and Equation 24 with its statement that R frequencies need 2R evaluations.",
    },
    {
      title: "Evaluating analytic gradients on quantum hardware (arXiv:1811.11184)",
      url: "https://arxiv.org/abs/1811.11184",
      publisher: "arXiv (published in Physical Review A)",
      note: "Opened 29 December 2026. Checked the authors (Schuld, Bergholm, Gogolin, Izaac, Killoran), the November 2018 date, the DOI 10.1103/PhysRevA.99.032331, and the abstract’s statement that many gradients come from running the circuit twice with one parameter shifted, while more general cases need an ancilla.",
    },
    {
      title: "Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets (arXiv:1704.05018)",
      url: "https://arxiv.org/abs/1704.05018",
      publisher: "arXiv (published in Nature)",
      note: "Opened 29 December 2026. Checked the authors, the April 2017 submission, the DOI 10.1038/nature23879, and the abstract’s reported values: Hamiltonians on up to six qubits with more than 100 Pauli terms, molecules up to BeH₂, a stochastic optimiser.",
    },
    {
      title: "Quantum Convolutional Neural Networks are Effectively Classically Simulable (arXiv:2408.12739)",
      url: "https://arxiv.org/abs/2408.12739",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the six authors, the dates (August 2024, v2 February 2026), the DOI 10.1103/8qt9-72ts, the low-bodyness argument, and the reported Pauli-shadow simulations of QCNNs on up to 1,024 qubits.",
    },
    {
      title: "Noisy intermediate-scale quantum (NISQ) algorithms (arXiv:2101.08448)",
      url: "https://arxiv.org/abs/2101.08448",
      publisher: "arXiv (published in Reviews of Modern Physics)",
      note: "Opened 29 December 2026. Checked the fourteen authors, the January 2021 submission and October 2021 revision, the DOI 10.1103/RevModPhys.94.015004, and the abstract’s scope, which includes benchmarking and software tools.",
    },
  ],
};
