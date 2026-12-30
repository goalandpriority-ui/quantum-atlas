import type { DeepProfile } from "../deepTypes";

export const huangQuantumAdvantageLearningExperiments2022Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The three separations side by side",
      body: [
        "The paper’s claims are counting claims. Each compares the number of experiments a conventional learner needs with the number a quantum-enhanced learner needs for the same task, at fixed accuracy and success probability. A conventional learner may be adaptive and may use unlimited classical computing, so its lower bounds are information-theoretic: they hold however clever the classical analysis is. That is what separates this paper from speed claims, which rest on the belief that some problem is hard for classical computers.",
        "The table gathers the three main theorems and the more precise appendix version of the first one. The entries are the paper’s, read from the arXiv full text; “order 2ⁿ” means the count grows at least proportionally to 2ⁿ as n grows.",
      ],
      table: {
        caption: "Separations proved in Huang et al. (arXiv 2021; Science 2022), as stated in the full text",
        headers: ["Task", "Conventional learner", "Quantum-enhanced learner", "Hard instances"],
        rows: [
          ["Theorem 1: absolute value of one observable from a large set", "order 2ⁿ experiments", "constant number", "unentangled states ∝ I + αP"],
          ["Theorem 6 (appendix version): |tr(Oρ)| within 0.25, success ≥ 0.8", "Ω(2ⁿ) copies", "O(1) copies via two-copy Bell rounds", "(I + 0.9sP)/2ⁿ or I/2ⁿ, each with probability 1/2"],
          ["Theorem 2: fixed property of a noisy state’s principal component", "order 2^(n/2) experiments", "constant number", "noisy states with a dominant eigenvector"],
          ["Theorem 3: approximate model of a polynomial-time process", "order 2ⁿ experiments", "polynomial number", "processes built from polynomial-size circuits"],
        ],
      },
      after: [
        "Two things are easy to miss. First, Theorem 1 asks only for absolute values. The sign of tr(ρP) is what a two-copy Bell measurement cannot see, which is why the task is phrased with magnitudes. Second, the paper also proves, in its Theorem 5, that noise on the input states, the measurements or the process cannot reduce the conventional lower bound. A noisy conventional learner is never better off, so the theorems give a floor that a noisy experiment can be compared against.",
      ],
    },
    {
      heading: "Why a Bell measurement on two copies reads every Pauli",
      body: [
        "Start with one qubit from each copy. The four Bell states are the joint eigenstates of X⊗X and Z⊗Z, and since Y⊗Y = −(X⊗X)(Z⊗Z), they are eigenstates of Y⊗Y too. A Bell measurement on the pair therefore returns, in one shot, a ±1 value for each of X⊗X, Y⊗Y and Z⊗Z, even though X, Y and Z do not commute on a single qubit. The table gives the eigenvalues, computed for this page by applying each operator to each Bell state in NumPy.",
      ],
      table: {
        caption: "Eigenvalues of σ⊗σ on the four Bell states (computed for this page)",
        headers: ["Bell state", "X⊗X", "Y⊗Y", "Z⊗Z"],
        rows: [
          ["Φ⁺ = (|00⟩ + |11⟩)/√2", "+1", "−1", "+1"],
          ["Φ⁻ = (|00⟩ − |11⟩)/√2", "−1", "+1", "+1"],
          ["Ψ⁺ = (|01⟩ + |10⟩)/√2", "+1", "+1", "−1"],
          ["Ψ⁻ = (|01⟩ − |10⟩)/√2", "−1", "−1", "−1"],
        ],
      },
      after: [
        "Now take n qubits. For a Pauli string P = σ₁ ⊗ … ⊗ σₙ, the operator P⊗P on two copies regroups into the product of σᵢ⊗σᵢ over the n qubit pairs. Measuring every pair in the Bell basis gives a value for each factor, and multiplying the factors gives a ±1 value for P⊗P. Because the rule works for any choice of the σᵢ, one round yields a value for all 4ⁿ Pauli strings simultaneously. The expectation of that value is tr((ρ⊗ρ)(P⊗P)) = tr(ρP)², a standard identity for tensor products.",
        "A conventional learner cannot do this. Measuring one copy in a product basis reveals a value for a Pauli only if the basis matches it on every qubit where the Pauli is not the identity. For a Pauli with weight w, a uniformly random X, Y or Z basis matches with probability 3⁻ʷ. Without memory, learning about many incompatible Paulis forces the learner to spread its copies across bases, and the paper’s lower bound shows no adaptive strategy escapes an exponential count on the hard family.",
        "This idea, called Bell sampling, predates the paper. Montanaro (arXiv 2017) used it to identify an unknown n-qubit stabilizer state from O(n) copies with exponentially small failure probability. What Huang and colleagues added was the use of Bell sampling as the quantum side of a proven learning separation, and its implementation at 40 qubits.",
      ],
    },
    {
      heading: "A traced two-qubit example: ρ = (I + 0.95 X⊗Y)/4",
      body: [
        "Take n = 2 and the state ρ = (I + 0.95 X⊗Y)/4, one member of the paper’s family 2⁻ⁿ(I + αP) with α = 0.95 and hidden Pauli P = X⊗Y. This choice is an illustration for this page. It has tr(ρ X⊗Y) = 0.95 and tr(ρQ) = 0 for the other fourteen non-identity Paulis, and its purity tr(ρ²) = (1 + α²)/4 = 0.475625.",
        "Step 1, the joint state. Expanding gives ρ⊗ρ = (I⊗I + α(P⊗I + I⊗P) + α² P⊗P)/16. Step 2, drop the cross terms. A Pauli applied to only one side of a Bell pair turns that Bell state into a different Bell state, so P⊗I and I⊗P have zero diagonal entries in the Bell basis and do not affect the outcome probabilities. Step 3, read off the probabilities. Each of the 16 joint outcomes (one Bell state per qubit pair) has probability (1 + α²λ)/16, where λ = ±1 is that outcome’s value of P⊗P. With α² = 0.9025 this gives 0.11891 for the 8 outcomes with λ = +1 and 0.00609 for the 8 with λ = −1, and the 16 probabilities sum to 1. A full 16-by-16 density-matrix calculation, done for this page, reproduces these numbers and confirms that Σ p(outcome) × (value of Q⊗Q) equals tr(ρQ)² for all 16 Paulis.",
        "Step 4, sample. The listing draws 10 rounds, which use 20 copies, and averages the ±1 values for five Paulis.",
      ],
      code: {
        caption: "Bell sampling for ρ = (I + 0.95 X⊗Y)/4. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3",
        lines: [
          "import numpy as np, itertools",
          "lam = {\"Phi+\": (1, -1, 1), \"Phi-\": (-1, 1, 1), \"Psi+\": (1, 1, -1), \"Psi-\": (-1, -1, -1)}",
          "names = list(lam); a2 = 0.95**2; rng = np.random.default_rng(2022)",
          "def sign(p, b): return 1 if p == \"I\" else lam[b][\"XYZ\".index(p)]",
          "outcomes = list(itertools.product(names, repeat=2))",
          "probs = np.array([(1 + a2*sign(\"X\", b0)*sign(\"Y\", b1))/16 for b0, b1 in outcomes])",
          "rounds = rng.choice(len(outcomes), size=10, p=probs)   # 10 rounds = 20 copies",
          "for P in [\"XY\", \"XX\", \"ZY\", \"YZ\", \"IY\"]:",
          "    est = np.mean([sign(P[0], outcomes[r][0])*sign(P[1], outcomes[r][1]) for r in rounds])",
          "    print(P, \"estimate of tr(rho P)^2 =\", round(est, 2))",
          "# output:",
          "# XY estimate of tr(rho P)^2 = 0.8",
          "# XX estimate of tr(rho P)^2 = -0.4",
          "# ZY estimate of tr(rho P)^2 = 0.2",
          "# YZ estimate of tr(rho P)^2 = -0.4",
          "# IY estimate of tr(rho P)^2 = 0.2",
        ],
      },
      after: [
        "Reading the output: the hidden Pauli X⊗Y stands out at 0.8 against a true value of 0.9025, and the others scatter around their true value of 0. Two estimates are negative. That is not a bug: each round’s value is ±1, the average is an unbiased estimate of a square, and an unbiased estimate of 0 must sometimes fall below 0. For the hidden Pauli the per-round variance is 1 − 0.9025² ≈ 0.185, against 1 for the others, which is why it settles quickly. The same 10 rounds served all 16 Paulis; no basis had to be chosen in advance.",
        "Step 5, the decision. In a task like the paper’s, the learner is handed two Paulis and asked which has the larger magnitude. With N rounds, the hidden Pauli’s ±1 values come up +1 with probability (1 + 0.9025)/2 = 0.95125 and the other Pauli’s with probability 1/2, and in this family the two are independent. Counting ties as coin flips, the exact success probability computed for this page is 0.5 for N = 1 (both magnitudes are always 1, so every trial ties), 0.7036 for N = 2, 0.8054 for N = 3, 0.9172 for N = 5 and 0.9749 for N = 8. None of these numbers depends on n.",
      ],
    },
    {
      heading: "How fast a memoryless learner falls behind: a small simulation",
      body: [
        "To see the other side of the gap, this page simulated a conventional learner on a simplified version of the task. Each instance picks a random non-identity Pauli P on n qubits, a random sign, and ρ = 2⁻ⁿ(I ± 0.95P). The learner gets M copies, measures each qubit of each copy in a uniformly random X, Y or Z basis, and estimates |tr(ρQ)| for the two candidate Paulis with the standard random-Pauli shadow estimator (3ʷ times the product of outcomes when the basis matches, 0 otherwise). It then picks the larger. We counted how many copies it needs for 70 percent success, using 4,000 random instances per point and interpolating between grid values on a log scale. There is no noise in the simulation, and the learner is not the paper’s GRU network, so the numbers illustrate the scaling, not the hardware result.",
      ],
      table: {
        caption: "Copies needed for 70 percent success on the toy task (computed for this page, Monte Carlo; noiseless)",
        headers: ["n", "Random-Pauli learner, copies", "Growth from n − 1", "Two-copy Bell learner, copies", "2ⁿ"],
        rows: [
          ["1", "≈ 6", "–", "4", "2"],
          ["2", "≈ 13", "× 2.0", "4", "4"],
          ["3", "≈ 29", "× 2.3", "4", "8"],
          ["4", "≈ 69", "× 2.4", "4", "16"],
          ["5", "≈ 150", "× 2.2", "4", "32"],
          ["6", "≈ 360", "× 2.3", "4", "64"],
          ["7", "≈ 840", "× 2.4", "4", "128"],
        ],
      },
      after: [
        "The conventional count grows by a factor of about 2.3 for each added qubit, close to what one expects from the average match probability: a random Pauli has each qubit equal to I with probability 1/4, so the average of 3ʷ is (1/4 + 3/4 × 3)ⁿ = 2.5ⁿ. The Bell learner stays at 4 copies. Extrapolating the conventional column at × 2.3 per qubit, as an illustration only, gives about 10,000 copies at n = 10 and about 4 × 10⁷ at n = 20.",
        "It is worth setting this beside the paper’s own hardware result, without treating the two as the same experiment. The authors report that their conventional strategy did not reach 70 percent for n ≥ 10 within a cap of 5,000 experiments; the extrapolated 10,000 copies at n = 10 in the toy model is consistent with that. Google’s blog post described the gap at n = 20 as about 10,000 times; with the toy model’s 4 copies against 4 × 10⁷ the ratio would be larger, which is expected because hardware noise and the trained network raise the quantum-enhanced count well above the noiseless minimum.",
      ],
    },
    {
      heading: "From one pair of Paulis to all of them",
      body: [
        "The decision task above compares two Paulis. A stronger goal is to estimate tr(ρP)² for every one of the 4ⁿ Pauli strings at once. Because each Bell round gives a ±1 value for all of them, the Hoeffding inequality plus a union bound gives a simple count: N ≥ 2 ln(2 × 4ⁿ/δ)/ε² rounds put every estimate within ε of its true value with probability at least 1 − δ. The table uses ε = 0.1 and δ = 0.05, numbers chosen for this page. These are loose sufficient counts, not tight ones.",
      ],
      table: {
        caption: "Bell rounds that suffice to estimate all tr(ρP)² within 0.1 with 95 percent confidence (Hoeffding and union bound, computed for this page)",
        headers: ["n", "Pauli strings 4ⁿ", "Bell rounds", "Copies used"],
        rows: [
          ["2", "16", "1,293", "2,586"],
          ["10", "1,048,576", "3,511", "7,022"],
          ["20", "about 1.1 × 10¹²", "6,283", "12,566"],
          ["50", "about 1.3 × 10³⁰", "14,601", "29,202"],
        ],
      },
      after: [
        "The count grows linearly in n because the union bound adds ln(4ⁿ) = n ln 4. This is the O(n) behaviour that Huang, Kueng and Preskill’s 2021 paper gave for quantum models predicting all Pauli expectations, against 2^Ω(n) copies for classical models. Chen, Cotler, Huang and Li sharpened the classical side: with k qubits of quantum memory, at least Ω(2^((n−k)/3)) samples are needed, so memory helps continuously and a full n-qubit memory brings the count down to O(n).",
        "The catch is what the learner does with the data. Writing out 4ⁿ estimates is impossible for large n, and the paper’s estimator answers a query about one Pauli in time O(n N), where N is the number of rounds; each round stores 2n bits, 40 bits per round at n = 20. Magnitudes come free, but signs do not. King, Gosset, Kothari and Babbush (2024) addressed both points, giving a two-copy scheme that recovers signs and returns any of the 4ⁿ values in polynomial time.",
      ],
    },
    {
      heading: "What ran on Sycamore, number by number",
      body: [
        "The table collects the experimental settings reported in the arXiv full text. All values are the authors’ reported numbers.",
      ],
      table: {
        caption: "Experimental settings reported by Huang et al. (arXiv full text, 2021)",
        headers: ["Item", "State-learning task", "Dynamics-learning task"],
        rows: [
          ["Qubits used (max)", "40: 20 system + 20 memory", "40: 20 system + 20 memory"],
          ["Object learned", "ρ = 2⁻ⁿ(I + αP), α = ±0.95", "random circuits, general vs time-reversal symmetric"],
          ["Quantum-enhanced protocol", "prepare ρ, swap to memory, prepare ρ, Bell measurement", "Bell pairs system–memory, evolve, swap, evolve, Bell measurement"],
          ["Conventional protocol", "random X, Y or Z basis per qubit (Pauli shadows)", "start in |0⟩ⁿ, evolve, measure in Y basis"],
          ["Learning model", "GRU network trained on noiseless simulation for n < 8", "unsupervised Gaussian kernel PCA"],
          ["System sizes on hardware", "quantum-enhanced n = 8 to 20; conventional n = 2 to 8", "1D and 2D circuits up to 40 qubits"],
          ["Budget", "up to 500 two-copy rounds; conventional capped at 5,000", "500 quantum-enhanced vs 1,000 conventional repetitions per circuit"],
          ["Circuit size", "Bell measurement compiled to SYC and phased-XZ gates", "1D: 842 gates, depth 40; 2D: 1,388 gates, depth 54"],
          ["Readout error", "3 to 7 percent, corrected by 2×2 matrix inversion", "same device calibration"],
        ],
      },
      after: [
        "One detail helps when reading Fig. 2b. To make the comparison fair in copies, the authors gave the conventional learner 1,000 experiments per state and the quantum-enhanced learner 500 rounds of two copies each. Both therefore consumed 1,000 copies of ρ, and the difference in accuracy comes from how the copies were measured, not from how many were used.",
        "Two small inconsistencies appear in the text. The abstract rounds the largest experiments to 1,300 gates while Table I lists 1,388 for the 2D dynamics circuits, and the appendix quotes two-qubit gate error in two different forms in two places. Neither changes the conclusions, but anyone quoting the gate count should cite the table.",
      ],
    },
    {
      heading: "Learning a symmetry without labels",
      body: [
        "The second experiment asks a question physicists actually ask about an unknown system: does its dynamics respect time-reversal symmetry? In matrix terms, a time-reversal-symmetric evolution here is a real orthogonal matrix, while a general one is a complex unitary. Aharonov, Cotler and Qi had proved in 2021 that this symmetry class is exponentially hard to determine for an experimentalist who uses each sample separately, and exponentially easier for one who can use samples coherently.",
        "The authors built two families of random circuits on Sycamore. The general family used gates like those in the 2019 supremacy experiment. The symmetric family replaced single-qubit gates with real orthogonal ones and used a two-qubit gate tuned numerically to be time-reversal symmetric. In the quantum-enhanced protocol, each system qubit starts in a Bell pair with a memory qubit, the unknown circuit acts on the system, the halves are swapped, the circuit acts again, and everything is measured in the Bell basis. Running the process twice with the memory in between is what lets the data reflect how the evolution relates to its own transpose.",
        "No labels were used. The bit strings from each circuit were turned into a feature vector, and Gaussian kernel principal component analysis, an unsupervised method that finds the directions of largest variation in a nonlinear feature space, was applied to 180 circuits per class. The authors report that the first principal component split the two classes cleanly for quantum-enhanced data and showed no visible split for conventional data. Google’s blog post points to this as the more open-ended result, because an unsupervised method could in principle flag a property nobody had thought to label.",
        "The limits are the authors’ own. The hardness theory assumes pseudorandom unitaries; the experiment used random circuits because explicit pseudorandom constructions were not known. The circuits were run on the chip, not taken from a physical system.",
      ],
    },
    {
      heading: "What later work proved and built",
      body: [
        "The table lists results that bear directly on the paper, with the year of the version opened for this page. Numbers are each source’s own reported values.",
      ],
      table: {
        caption: "Theory and experiments around the paper (sources opened 30 December 2026)",
        headers: ["Year", "Authors", "Result", "Source"],
        rows: [
          ["2017", "Montanaro", "Bell sampling identifies an n-qubit stabilizer state from O(n) copies", "arXiv 1707.04012"],
          ["2021", "Huang, Kueng, Preskill", "all Pauli expectations: 2^Ω(n) copies for classical models, O(n) for a quantum model", "arXiv 2101.02464; PRL"],
          ["2021", "Aharonov, Cotler, Qi", "exponential savings from coherent access for time-dependence and symmetry-class tasks", "arXiv 2101.04634; Nature Communications"],
          ["2021", "Chen, Cotler, Huang, Li", "Ω(min(M, 2ⁿ)) for shadow tomography without memory; Ω(2^((n−k)/3)) with k memory qubits", "arXiv 2111.05881"],
          ["2024", "King, Gosset, Kothari, Babbush", "two-copy scheme for all n-qubit Paulis, efficient in samples and time; single-copy sample efficiency impossible", "arXiv 2404.19211; PRX Quantum"],
          ["2025", "Liu and 14 co-authors", "100-mode bosonic displacement process learned with 11.8 orders of magnitude fewer samples, about 5 dB squeezing", "arXiv 2502.07770; Science"],
        ],
      },
      after: [
        "The 2025 photonic experiment is the closest successor. It moved from qubits to light, from two copies of a state to an entangled probe and memory, and from a 20-qubit system to 100 optical modes. Caltech’s IQIM put the gap in time terms, 20 million years against under 15 minutes, by its account. It shares the Sycamore experiment’s main limit: the process learned was engineered in the lab to test the protocol.",
      ],
    },
    {
      heading: "Common misreadings and open questions",
      body: [
        "The paper is often cited for more than it shows. The points below separate what is proven, what is demonstrated and what remains open.",
      ],
      bullets: [
        "Misreading: “quantum computers learn exponentially faster.” The paper counts experiments, not computing time, and only against learners without quantum memory.",
        "Misreading: “the advantage depends on an unproven complexity assumption.” The lower bounds are information-theoretic and hold for any classical post-processing; only the dynamics experiment leans on random circuits standing in for pseudorandom ones.",
        "Misreading: “the experiment learned real-world data.” All states and processes were made on the chip; the authors say suitable sensors and transducers do not yet exist.",
        "Misreading: “Bell sampling learns the state.” It gives magnitudes of Pauli expectations, not signs, and not the full density matrix.",
        "Open: transducing quantum states from sensors, materials or networks into a quantum memory with enough fidelity to keep the advantage.",
        "Open: tasks where the property learned is one a scientist needs, rather than one chosen to make single-copy learning fail.",
        "Open: how much quantum memory is needed for a given task; the Chen et al. trade-off answers this for Pauli magnitudes, and Anshu and Arunachalam’s 2024 survey lists 25 open questions in this area.",
      ],
    },
  ],
  refs: [
    { title: "Quantum advantage in learning from experiments (arXiv:2112.00778)", url: "https://arxiv.org/abs/2112.00778v1", publisher: "arXiv", note: "Opened 30 December 2026. Confirmed the title and all eleven authors, submission on 1 December 2021, the abstract’s claims (exponentially fewer experiments; two copies for many non-commuting observables; up to 40 superconducting qubits and 1,300 gates) and the DOI 10.1126/science.abn7293." },
    { title: "Quantum advantage in learning from experiments, full text (PDF)", url: "https://arxiv.org/pdf/2112.00778", publisher: "arXiv", note: "Opened 30 December 2026. Full text read: Theorems 1–3 and their bounds (2ⁿ, 2^(n/2), 2ⁿ), Theorem 5 on noise, Theorem 6 in Appendix D (O(1) vs Ω(2ⁿ) copies, error 0.25, success 0.8), the α = ±0.95 states, the 70 percent target, the 5,000-experiment conventional cap and n ≥ 10 failure, 1,000 vs 500 × 2 copies in Fig. 2b, Table I gate counts and depths, 180 circuits per class, readout error 3 to 7 percent, and author affiliations." },
    { title: "Quantum Advantage in Learning from Experiments (blog post)", url: "https://research.google/blog/quantum-advantage-in-learning-from-experiments/?m=1", publisher: "Google Research", note: "Opened 30 December 2026. Checked the date (22 June 2022), the authors McClean and Huang, the claim of about 10,000 times fewer measurements at 20 qubits, the description of the unsupervised symmetry result and the stated proof-of-principle limits. Treated as the company’s description." },
    { title: "Quantum advantage in learning from experiments (NSF Public Access Repository record)", url: "https://par.nsf.gov/biblio/10635693", publisher: "U.S. National Science Foundation", note: "Opened 30 December 2026. Checked the journal citation: Science, volume 376, issue 6598, pages 1182–1186." },
    { title: "Information-theoretic bounds on quantum advantage in machine learning (arXiv:2101.02464)", url: "https://arxiv.org/abs/2101.02464", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Huang, Kueng and Preskill, the dates (January and April 2021), the average-case vs worst-case comparison, the 2^Ω(n) vs O(n) example for all Pauli expectations, and the Physical Review Letters DOI." },
    { title: "Exponential separations between learning with and without quantum memory (arXiv:2111.05881)", url: "https://arxiv.org/abs/2111.05881", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Chen, Cotler, Huang and Li, the November 2021 dates, the Ω(min(M, 2ⁿ)) shadow-tomography bound without memory, and the Ω(2^((n−k)/3)) vs O(n) trade-off with k qubits of memory." },
    { title: "Quantum Algorithmic Measurement (arXiv:2101.04634)", url: "https://arxiv.org/abs/2101.04634v1", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Aharonov, Cotler and Qi, the January 2021 date, the definition of quantum algorithmic measurements, the two tasks (time dependence and symmetry class of dynamics), the exponential speedup from coherent access, and the Nature Communications DOI." },
    { title: "Learning stabilizer states by Bell sampling (arXiv:1707.04012)", url: "https://arxiv.org/abs/1707.04012v2", publisher: "arXiv", note: "Opened 30 December 2026. Checked the author Montanaro, the July 2017 dates, and the claim that Bell sampling identifies an unknown n-qubit stabilizer state from O(n) copies with exponentially small failure probability." },
    { title: "Triply efficient shadow tomography (arXiv:2404.19211)", url: "https://arxiv.org/abs/2404.19211", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors King, Gosset, Kothari and Babbush, the April 2024 date, the PRX Quantum DOI, the two-copy Bell-measurement scheme for all n-qubit Paulis, the poly(n)-size classical representation, and the statement that sample-efficient single-copy schemes are impossible." },
    { title: "Quantum learning advantage on a scalable photonic platform (arXiv:2502.07770)", url: "https://arxiv.org/abs/2502.07770v1", publisher: "arXiv", note: "Opened 30 December 2026. Checked the fifteen authors, the February 2025 date, the Science DOI, about 5 dB of two-mode squeezing, the 100-mode displacement process and the 11.8 orders of magnitude fewer samples, as the authors report." },
    { title: "Quantum learning advantage on a scalable photonic platform (news post)", url: "https://iqim.caltech.edu/2025/09/26/quantum-learning-advantage-on-a-scalable-photonic-platform/", publisher: "Caltech Institute for Quantum Information and Matter", note: "Opened 30 December 2026. Checked the Science publication date of 25 September 2025 and the comparison of 20 million years for the conventional approach against under 15 minutes for the entangled one, as IQIM states it." },
    { title: "A survey on the complexity of learning quantum states", url: "https://www.nature.com/articles/s42254-023-00662-4", publisher: "Nature Reviews Physics", note: "Opened 30 December 2026. Checked the authors Anshu and Arunachalam, volume 6, pages 59–69 (2024), and that the reference list includes the Chen–Cotler–Huang–Li separation paper and Montanaro’s Bell sampling paper; the arXiv page (2305.20069) gave the count of 25 open questions." },
  ],
};
