import type { DeepProfile } from "../deepTypes";

export const lloydMohseniRebentrostQuantumPca2014Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in plain words: a state that can be run as its own Hamiltonian",
      body: [
        "Strip away the machine-learning framing and the 2013 preprint makes one claim with two consequences. The claim: if you hold many identical copies of an unknown state ρ, you can apply the unitary e^(−iρt) to a separate register, for any time t you choose, without ever learning the entries of ρ. The first consequence is quantum principal component analysis: combine that unitary with phase estimation and the state reveals its own dominant eigenvalues and eigenvectors. The second, stated almost in passing, is that any low-rank matrix that can be loaded as a density matrix can be exponentiated in time that grows with log d rather than d, even if it is not sparse.",
        "The precise form, as given in the arXiv full text, is a copy count. To make the simulated evolution agree with the true e^(−iρt) to accuracy ε, the paper takes n = O(t² ε⁻¹ ‖ρ − σ‖²) copies, which is at most O(t²/ε), where σ is the state being acted on. The time cost is then O(n log d), because each copy is used in one swap-type gate between two registers of log₂ d qubits.",
        "Everything else in the paper is built from this count. With t of order 1/ε, which phase estimation needs to resolve eigenvalues to precision ε, the count becomes O(1/ε³). For a state close to rank R, the paper says self-tomography reveals the eigenvectors and eigenvalues in time O(R log d), set against O(R d log d) for compressive tomography. It also states the boundary of usefulness: if every eigenvalue is of order 1/d, a time of order d is needed to rotate any input to an orthogonal state.",
      ],
      bullets: [
        "What is assumed: copies of ρ are available, one per step, and each can be swapped with the working register.",
        "What is not assumed: any description of ρ, sparsity, or knowledge of its eigenbasis.",
        "What is produced: an eigenvalue estimate and a register left in the matching eigenvector, with the large eigenvalues sampled most often.",
      ],
    },
    {
      heading: "One partial swap on the Bloch sphere: shrink, pull and turn",
      body: [
        "For one qubit every density matrix can be written as ρ = (I + r·σ⃗)/2, where r is a Bloch vector of length at most 1 and σ⃗ = (X, Y, Z) are the Pauli matrices. Its eigenvalues are (1 + |r|)/2 and (1 − |r|)/2, so the length |r| is the gap between the principal component and the other one. The working register is σ = (I + s·σ⃗)/2 with Bloch vector s. Writing both in this form turns the partial swap into geometry that can be checked by hand.",
        "The exact effect of one step, e^(−iSΔ) applied to σ ⊗ ρ followed by tracing out the copy, is cos²Δ · σ + sin²Δ · ρ − i sinΔ cosΔ · [ρ, σ]. The commutator of two Bloch-form matrices is [ρ, σ] = (i/2)(r × s)·σ⃗, so the step acts on the Bloch vector as s → cos²Δ · s + sin²Δ · r + sinΔ cosΔ · (r × s). This page checked both forms numerically against the full two-qubit calculation at Δ = 0.1; the largest difference was about 10⁻¹⁶, which is rounding.",
        "Each of the three terms has a meaning. The first, cos²Δ · s, shrinks the arrow slightly. The second, sin²Δ · r, pulls it towards the copy’s own Bloch vector: with probability-like weight sin²Δ the register has effectively been replaced by the copy. The third, sinΔ cosΔ · (r × s), turns the arrow about the axis r, which is the useful part. At Δ = 0.1 the three weights are 0.9900, 0.00997 and 0.0993, so the turning term is ten times larger than the pull, and both corrections to the turn are of order Δ².",
        "The target is simple in the same picture. Because ρ = I/2 + (|r|/2) r̂·σ⃗ and the I/2 part only adds a global phase, e^(−iρt) rotates the Bloch vector about the direction r̂ by the angle |r| t. So density matrix exponentiation on one qubit is an attempt to build a rotation by angle |r| t out of many small turns, each of which also shrinks the arrow and drags it towards r.",
      ],
    },
    {
      heading: "A closed form for n steps, and the error it predicts",
      body: [
        "Split s into a part along the axis, s∥ = s·r̂, and a part perpendicular to it, s⊥. The step acts on them separately. Along the axis, s∥ → cos²Δ · s∥ + sin²Δ · |r|, so after n steps s∥ becomes |r| + (s∥ − |r|) cos²ⁿΔ: the axial component relaxes towards the copy’s value |r|. Treating the perpendicular plane as the complex numbers, s⊥ is multiplied at each step by cos²Δ + i |r| sinΔ cosΔ, a complex number with angle arctan(|r| tanΔ) and length cosΔ · √(cos²Δ + |r|² sin²Δ). This page checked the closed form against step-by-step simulation for n from 3 to 1,000; the largest difference was about 2 × 10⁻¹⁴.",
        "Expanding for small Δ = t/n gives the error to leading order. The turn per step is |r|Δ + |r|(1 − |r|²)Δ³/3, so after n steps the angle overshoots the target by about |r|(1 − |r|²)t³/(3n²), an error that falls like 1/n². The perpendicular length shrinks by a factor of about 1 − (2 − |r|²)t²/(2n), and the axial component moves towards |r| by about (|r| − s∥)t²/n. Those last two fall like 1/n and dominate. That is the single-qubit face of the paper’s O(t²/n): the main error is not a wrong rotation angle but loss of purity, a little of the copy’s mixedness leaking into the register at every step.",
      ],
      bullets: [
        "Angle overshoot, for the example below (|r| = 0.6, t = π): 9.8° at 5 copies, 2.3° at 10 and 0.023° at 100, against 9.1°, 2.3° and 0.023° from the formula.",
        "Perpendicular length factor at 100 copies: 0.9223 exactly, 0.9191 from the first-order formula.",
        "Axial relaxation factor cos²ⁿΔ at t = π: 0.367 for 10 copies, 0.906 for 100.",
        "If the copies are maximally mixed (|r| = 0), the turn vanishes and only the shrink remains: the protocol then acts as pure depolarising noise, with the same 0.367 and 0.906 factors.",
      ],
    },
    {
      heading: "Worked example: eigenvalues 0.8 and 0.2, input |+⟩, half a turn of time",
      body: [
        "The example chosen for this page (an illustration, not from the paper) uses the copy state ρ with Bloch vector r = (0.48, 0, 0.36). Its length is 0.6, so its eigenvalues are 0.8 and 0.2, and its principal component points along r̂ = (0.8, 0, 0.6), tilted 53° from the z axis. The working register starts in |+⟩, Bloch vector s = (1, 0, 0), and the target time is t = π.",
        "Step 1, the target. Split s into s∥ = s·r̂ = 0.8, giving the axial part (0.64, 0, 0.48), and s⊥ = (0.36, 0, −0.48) of length 0.6. The rotation angle is |r| t = 0.6π, which is 108°. The perpendicular unit vectors are e₁ = (0.6, 0, −0.8) and e₂ = r̂ × e₁ = (0, 1, 0). Rotating gives 0.6(cos 108° · e₁ + sin 108° · e₂) = (−0.111, 0.571, 0.148), and adding the axial part gives the target Bloch vector (0.529, 0.571, 0.628), of length 1 because the input was pure.",
        "Step 2, the leading-order error. The perpendicular shrink is 0.6 × (2 − 0.36) × π²/(2n) = 4.856/n in Bloch length. The axial drift is (0.6 − 0.8) × π²/n = −1.974/n. The two are at right angles, so the Bloch distance is √(4.856² + 1.974²)/n = 5.242/n, and the trace distance, half the Bloch distance, is 2.621/n. That is the prediction column in the table.",
        "Step 3, the simulation. The full two-qubit calculation, swap and partial trace at each step, was run for several copy counts and compared with the exact rotated state. The trace-distance error falls as the prediction says once n is more than a few dozen, and the product n × error climbs towards 2.62.",
      ],
      table: {
        caption: "Density matrix exponentiation for ρ with eigenvalues 0.8 and 0.2, input |+⟩, t = π. Simulation computed for this page with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["Copies n", "Trace-distance error", "n × error", "Leading-order prediction 2.621/n", "Length of output Bloch vector"],
        rows: [
          ["3", "0.3043", "0.913", "0.8736", "0.604"],
          ["5", "0.2606", "1.303", "0.5242", "0.634"],
          ["10", "0.1793", "1.793", "0.2621", "0.724"],
          ["20", "0.1074", "2.148", "0.1310", "0.825"],
          ["50", "0.0483", "2.415", "0.0524", "0.919"],
          ["100", "0.0252", "2.515", "0.0262", "0.957"],
          ["200", "0.0128", "2.567", "0.0131", "0.978"],
          ["500", "0.0052", "2.599", "0.0052", "0.991"],
          ["1,000", "0.0026", "2.610", "0.0026", "0.996"],
        ],
      },
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for expm). Output: 5 0.26062 1.303, then 50 0.0483 2.415, then 500 0.0052 2.599.",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1])",
          "dm = lambda v: 0.5 * (np.eye(2) + v[0] * X + v[1] * Y + v[2] * Z)",
          "S = np.eye(4)[[0, 2, 1, 3]]                      # swap of two qubits",
          "rho = dm([0.48, 0, 0.36])                        # eigenvalues 0.8 and 0.2",
          "sig = dm([1, 0, 0])                              # input |+⟩",
          "t = np.pi",
          "U = expm(-1j * rho * t); target = U @ sig @ U.conj().T",
          "for n in [5, 50, 500]:",
          "    D = t / n; step = np.cos(D) * np.eye(4) - 1j * np.sin(D) * S",
          "    s = sig.astype(complex)",
          "    for _ in range(n):                           # one fresh copy per step",
          "        big = step @ np.kron(s, rho) @ step.conj().T",
          "        s = np.einsum('ijkj->ik', big.reshape(2, 2, 2, 2))",
          "    err = 0.5 * np.abs(np.linalg.eigvalsh(s - target)).sum()",
          "    print(n, round(err, 5), round(n * err, 3))",
        ],
      },
      after: [
        "Two readings of the table. First, the last column shows where the error lives: with 10 copies the output is a mixed state of Bloch length 0.72 even though the target is pure, while its direction is only 2.3° past the target angle. Second, below about 20 copies the leading-order formula overstates the error; the 1/n law is asymptotic, as the paper’s O(t²/ε) is.",
      ],
    },
    {
      heading: "Which inputs suffer most, and why the larger eigenvalue sets the constant",
      body: [
        "The paper’s copy count carries the factor ‖ρ − σ‖², a reminder that the error depends on what is being rotated. The single-qubit formulas make this concrete. An input along the axis, s = r̂, should not move at all under e^(−iρt), yet the protocol still drags it towards the shorter copy vector r: with 100 copies at t = π its error is 0.0188 in this page’s simulation, against 0.0197 from the leading-order term (1 − |r|)t²/(2n). An input pointing the opposite way, s = −r̂, is dragged the furthest, by (1 + |r|)t²/(2n) in trace distance: 0.0752 simulated against 0.0790 predicted.",
        "A scan over 721 pure inputs between those two directions found the anti-axis input to be the worst case for this ρ, and 500 random pure inputs at 100 copies gave errors between 0.019 and 0.075, mean 0.050. So for a single qubit the worst-case error is about (1 + |r|)t²/(2n), and since (1 + |r|)/2 is the larger eigenvalue λ_max of ρ, the copies needed for worst-case error δ are about λ_max t²/δ. The table in the next section confirms this numerically: n δ/t² settles at λ_max.",
        "That matches the shape of the optimal bound proved later. Kimmel, Lin, Low, Ozols and Yoder showed in their Theorem 5 that Θ(t²/δ) copies are necessary and sufficient for simulating e^(−iρt) to trace-norm error δ, under the conditions δ ≤ 1/6 and δ/t ≤ 1/(6π). In the single-qubit picture, the shrink and the drag are the price of discarding a copy that has become slightly entangled with the register.",
      ],
    },
    {
      heading: "Nearly mixed copies: the paper’s 1/d warning, seen on one qubit",
      body: [
        "The paper warns that if all eigenvalues of ρ are of order 1/d, a time of order d is needed to rotate a state to an orthogonal one, and the method loses its edge. On one qubit, d = 2 and the analogue is a copy state close to the maximally mixed state, with eigenvalues near 1/2 and a short Bloch vector. The rotation rate is |r|, so the time needed for a fixed rotation grows as 1/|r|, and the copy count, which grows as t², grows as 1/|r|².",
        "The table fixes a target that a later measurement could clearly see, a 90° rotation, so t = π/(2|r|), and asks for the smallest n that keeps the worst-case trace-distance error at or below δ = 0.01 over pure inputs. The counts were found by searching with the exact n-step formula and checked against the approximation n ≈ (1 + |r|)π²/(8|r|²δ).",
      ],
      table: {
        caption: "Copies for a 90° rotation under e^(−iρt) with worst-case error 0.01, by how mixed the copies are. Computed for this page from the exact single-qubit formula; an illustration, not a hardware estimate.",
        headers: ["Bloch length |r|", "Eigenvalues of ρ", "Time t = π/(2|r|)", "Copies needed", "Approximation (1 + |r|)π²/(8|r|²δ)", "n δ/t²"],
        rows: [
          ["1.0", "1.000, 0.000", "1.57", "246", "247", "0.997"],
          ["0.6", "0.800, 0.200", "2.62", "545", "548", "0.795"],
          ["0.3", "0.650, 0.350", "5.24", "1,769", "1,782", "0.645"],
          ["0.1", "0.550, 0.450", "15.71", "13,447", "13,571", "0.545"],
          ["0.03", "0.515, 0.485", "52.36", "139,815", "141,190", "0.510"],
          ["0.01", "0.505, 0.495", "157.08", "1,233,660", "1,246,038", "0.500"],
        ],
      },
      after: [
        "Going from a pure copy state to one with eigenvalues 0.505 and 0.495 raises the bill from 246 copies to about 1.2 million for the same visible effect. The last column shows the constant settling at the larger eigenvalue, as argued above. In d dimensions the same thing happens with eigenvalues near 1/d instead of 1/2, which is why the paper restricts its claims to states dominated by a few large eigenvalues, the very states for which PCA is informative.",
        "The pure row is also a reminder that a pure state is not free: even with |r| = 1, 246 copies are needed for this error. Kimmel et al.’s Theorem 7 proves that Ω(1/δ) copies are needed for pure states too.",
      ],
    },
    {
      heading: "The paper’s copy counts next to the ones that came later",
      body: [
        "The 2013 counts have been sharpened in both directions: proved tight where the paper said they were near optimal, and lowered where a different phase-estimation schedule or classical post-processing helps. The table collects the counts from sources opened for this page. The last column puts in T = π and ε = 0.01 with constant factors dropped, so the numbers show orders of magnitude only.",
      ],
      table: {
        caption: "Copy counts for density matrix exponentiation and quantum PCA. Scalings as stated in each source; the right-hand column was computed for this page with constants set to 1.",
        headers: ["Task", "Source", "Stated scaling", "Order at T = π, ε = 0.01"],
        rows: [
          ["Apply e^(−iρT) to accuracy ε", "Lloyd, Mohseni, Rebentrost (2013 preprint)", "O(T²/ε)", "≈ 990"],
          ["Same, lower bound", "Kimmel et al. (2016), Theorem 5", "Θ(T²/δ), optimal", "≈ 990"],
          ["Same, pure copy state", "Kimmel et al. (2016), Theorem 7", "Ω(1/δ)", "≈ 100"],
          ["Phase estimation to precision ε", "Lloyd, Mohseni, Rebentrost", "O(1/ε³)", "10⁶"],
          ["Phase estimation, improved schedule", "Kimmel et al. (2016), Corollary 22", "O(1/ε²)", "10⁴"],
          ["Virtual DME, general state, per run", "Wada, Kato, Harada, Yamamoto (2025), Theorem 1", "O(T² log(T/ε)), more repetitions", "≈ 57"],
          ["Learn a property of the principal component of n-qubit quantum data", "Huang et al. (2021), Theorem 2", "At least order 2^(n/2) experiments without quantum memory; constant with it", "Not a copy count for DME"],
        ],
      },
      after: [
        "The virtual DME row needs its fine print. Wada and co-authors do not apply e^(−iρT) physically. They sample from a classical distribution over a small set of non-unitary pieces, each built from controlled partial swaps and one ancilla qubit, and reweight the measured outcomes afterwards. That costs a multiplicative overhead in the number of repetitions, which they keep to a small constant, at most e in their analysis, when enough copies are used. The method estimates expectation values; it does not leave a register in the eigenvector, so it suits property extraction rather than every use the 2013 paper had in mind.",
        "The Huang et al. row measures a different thing, experiments rather than copies inside one circuit, and it is the reason quantum PCA is still discussed. It does not say quantum PCA beats classical PCA on stored data; it says that a device which keeps copies of a quantum state in quantum memory learns about the principal component of that state exponentially faster than one that measures each copy as it arrives.",
      ],
    },
    {
      heading: "From theory to two transmons: what the MIT experiment actually ran",
      body: [
        "The first demonstration of density matrix exponentiation on a programmable processor came from Kjaergaard and 22 co-authors at MIT and MIT Lincoln Laboratory, Lloyd among them. It was posted to arXiv in January 2020 as “Programming a quantum computer with quantum instructions” and published in Physical Review X 12, 011005 on 7 January 2022 under the title “Demonstration of Density Matrix Exponentiation Using a Superconducting Quantum Processor”. The full text, opened for this page, describes a data qubit holding σ and an instruction qubit holding ρ, on two frequency-tunable transmons.",
        "The experiment did not use a stream of fresh copies. After each partial swap, compiled from single-qubit gates and a controlled-phase gate, the authors applied what they call quantum measurement emulation, a randomised dephasing of the instruction qubit that stands in for discarding it and bringing a new copy. They label this variant DME2. One step, partial swap plus emulation, took 335 ns. They report a controlled-phase fidelity of 0.9972 ± 0.0035 from randomised benchmarking and single-qubit Clifford fidelities of 0.9987.",
      ],
      table: {
        caption: "Reported hardware runs related to the paper. Values are the authors’ own, from the sources opened for this page.",
        headers: ["Year", "Group", "Platform", "What was run", "Reported result"],
        rows: [
          ["2022 (arXiv 2020)", "Kjaergaard et al., MIT and MIT Lincoln Laboratory", "Two superconducting transmons", "DME2: partial swaps with emulated refresh of one instruction qubit", "Process fidelity 0.91 at θ = π/2 (best with 4 steps, depth 25) and 0.87 at θ = π (8 steps, depth 49); state fidelity above 0.90 at depth 73"],
          ["2021", "Li et al., with Lloyd and Du", "NV centre in diamond: one electron-spin probe, two nuclear-spin qubits", "Resonant qPCA with a frequency-scanned probe on a prepared 4 × 4 density matrix", "First principal component distilled with 86.0% efficiency and fidelity 0.90"],
        ],
      },
      after: [
        "The MIT numbers show the trade-off that the single-qubit analysis predicts. More steps reduce the discretisation error, which their noise-free simulations show scaling as θ²/N, while each extra step adds gate noise. The best number of steps was only 4 for a quarter turn and 8 for a half turn, and the authors attribute the lower fidelity at θ = π to the deeper circuits. They describe density matrix exponentiation as best suited to fault-tolerant hardware.",
        "Neither run analysed real data or competed with a classical computer, and the NV experiment replaced phase estimation with a resonance search using one probe qubit. The site’s quantum PCA algorithm page gives more detail on the NV state.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it says",
      body: [
        "Because the abstract says “exponentially faster”, the paper is often cited as proving an exponential speedup for PCA in general. The comparison in the text is with tomography of an unknown quantum state, O(R log d) against O(R d log d). For classical data the speedup depends on the qRAM assumption, and Tang’s classical algorithm with matching sampling access is only polynomially slower. Cotler, Huang and McClean (2021) sharpened the point from the other side: they proved that for some learning tasks a classical algorithm with that sampling access is exponentially faster than any quantum algorithm given only copies of the state, so the two input models are not interchangeable.",
      ],
      bullets: [
        "Misreading: qPCA prints the principal components. The paper says the eigenvectors are produced “in quantum form” and that the d² entries of ρ are not revealed.",
        "Misreading: the method works for any covariance matrix. The paper limits it to states with a few large eigenvalues; the table above shows how fast the cost rises as eigenvalues even out.",
        "Misreading: a hardware run of DME is a run of qPCA. The MIT experiment exponentiated a one-qubit instruction state; no phase estimation and no data set were involved.",
        "Misreading: dequantization ended the topic. Tang’s result concerns classical data with sampling access; the quantum-data setting the paper started from is untouched, and Huang et al. proved an exponential separation there.",
      ],
      after: [
        "Aaronson’s 2015 commentary in Nature Physics, written about this family of algorithms, listed four caveats taken from the HHL template: loading the input, applying the needed unitary, conditioning, and reading the output. For quantum PCA the second is solved by the paper’s own trick, the third becomes the requirement of large eigenvalues, and the first and fourth remain the questions to ask of any claim.",
      ],
    },
    {
      heading: "Open questions twelve years on",
      body: [
        "The asymptotic story of the paper is settled: the copy count is optimal, the phase-estimation cost has a better schedule, and the classical-data speedup is polynomial in the sampling model. What remains open is practical and is mostly about where cheap copies of an interesting state come from.",
      ],
      bullets: [
        "Is there a sensing or simulation task where many copies of a state are naturally produced and the top eigenvector is the quantity of interest, so that the Huang et al. separation becomes a measured gain?",
        "What does controlled density matrix exponentiation cost on error-corrected hardware once Fredkin gates are compiled into a fault-tolerant gate set, with the O(log d) gates per step from Kimmel et al.’s Remark 2 multiplied by the copy count?",
        "How far do estimators like virtual DME, which replace physical evolution with classical reweighting, extend before their repetition overhead grows?",
        "How does noise in the copies themselves, not only in the gates, change the single-qubit picture of shrink and drag, and does it keep the larger eigenvalue as the controlling constant?",
      ],
      after: [
        "Cerezo, Verdon, Huang, Cincio and Coles, say in the abstract of their 2022 review in Nature Computational Science that quantum machine learning could speed up data analysis especially for quantum data. That is the setting in which Lloyd, Mohseni and Rebentrost first posed the question of a state taking part in its own analysis.",
      ],
    },
  ],
  refs: [
    { title: "Quantum principal component analysis", url: "https://arxiv.org/abs/1307.0401", publisher: "arXiv:1307.0401, S. Lloyd, M. Mohseni, P. Rebentrost", note: "Opened 30 December 2026. Abstract page: submitted 1 July 2013, v2 of 16 September 2013, DOI 10.1038/nphys3029, title and three authors confirmed. Also opened the full text at arxiv.org/pdf/1307.0401 and checked the affiliations, the partial-swap identity with its O(Δt²) error, n = O(t²ε⁻¹‖ρ − σ‖²) ≤ O(t²/ε), the O(R log d) against O(R d log d) comparison, the remark on eigenvalues of order 1/d, Equation 2 for the phase-estimation output, the O(1/ε³) copies, the qRAM construction and the proposed applications." },
    { title: "Quantum principal component analysis (journal version)", url: "https://www.nature.com/articles/nphys3029", publisher: "Nature Physics 10, 631–633 (2014)", note: "Opened 30 December 2026. Checked volume 10, issue 9, pages 631–633, received 2 October 2013, accepted 13 June 2014, published 27 July 2014, and the affiliations MIT and Google Research." },
    { title: "Hamiltonian simulation with optimal sample complexity", url: "https://arxiv.org/pdf/1608.00281", publisher: "arXiv:1608.00281, S. Kimmel, C. Y.-Y. Lin, G. H. Low, M. Ozols, T. J. Yoder; npj Quantum Information, DOI 10.1038/s41534-017-0013-7", note: "Opened 30 December 2026. Full text and abstract page. Checked the 31 July 2016 submission date, Theorem 5 (Θ(t²/δ) copies, lower bound for δ ≤ 1/6 and δ/t ≤ 1/(6π)), Theorem 7 (Ω(1/δ) for pure states), Remark 2 (O(log D · t²/δ) single-qubit and Fredkin gates) and Corollary 22 (O(1/ε²) copies for phase estimation against O(1/ε³) in the 2013 paper)." },
    { title: "Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions", url: "https://arxiv.org/abs/1811.00414", publisher: "arXiv:1811.00414, E. Tang; Physical Review Letters 127, 060503 (2021)", note: "Opened 30 December 2026. Abstract page. Checked versions of 31 October 2018, 25 November 2019 and 6 August 2021, the journal reference and DOI 10.1103/PhysRevLett.127.060503, the sampling input model, the classical counterparts to the PCA and nearest-centroid algorithms, and the conclusion that they are only polynomially slower." },
    { title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning", url: "https://arxiv.org/abs/1910.06151", publisher: "arXiv:1910.06151, N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang; DOI 10.1145/3357713.3384314", note: "Opened 30 December 2026. Abstract page. Checked the 14 October 2019 submission date, the dimension-independent classical singular value transformation under sampling assumptions, and that principal component analysis is among the dequantized tasks listed." },
    { title: "Quantum advantage in learning from experiments", url: "https://arxiv.org/abs/2112.00778", publisher: "arXiv:2112.00778, H.-Y. Huang and 10 co-authors; Science 376, 1182–1186", note: "Opened 30 December 2026. Abstract page (submitted 1 December 2021, DOI 10.1126/science.abn7293) and full text at arxiv.org/pdf/2112.00778. Checked Theorem 2 (at least order 2^(n/2) experiments conventionally, a constant number with quantum memory, for a property of the principal component), and that the hardware runs on up to 40 qubits covered other tasks. The Science volume and pages were checked on Google Research’s publication page for the paper." },
    { title: "Demonstration of Density Matrix Exponentiation Using a Superconducting Quantum Processor", url: "https://research.chalmers.se/publication/528313/file/528313_Fulltext.pdf", publisher: "Physical Review X 12, 011005 (2022), M. Kjaergaard and co-authors; arXiv:2001.08838", note: "Opened 30 December 2026. Full text hosted by Chalmers. Checked the two-transmon setup, the DME2 variant with quantum measurement emulation, 335 ns per step, CZ fidelity 0.9972 ± 0.0035, single-qubit Clifford fidelity 0.9987, process fidelities 0.91 (θ = π/2, 4 steps, depth 25) and 0.87 (θ = π, 8 steps, depth 49), state fidelity above 0.90 at depth 73, and the authors’ remark on fault-tolerant hardware. The arXiv abstract page 2001.08838, also opened, gives the earlier title, 23 authors and the 23 January 2020 submission." },
    { title: "Resonant quantum principal component analysis", url: "https://arxiv.org/abs/2104.02476", publisher: "arXiv:2104.02476, Z. Li and co-authors; DOI 10.1126/sciadv.abg2589", note: "Opened 30 December 2026. Abstract page. Checked the nine authors including S. Lloyd and J. Du, the 6 April 2021 submission, the single frequency-scanning probe qubit, the 4 × 4 density matrix, and the 86.0% efficiency and 0.90 fidelity for the first principal component." },
    { title: "State-to-Hamiltonian conversion with a few copies", url: "https://arxiv.org/abs/2509.14791", publisher: "arXiv:2509.14791, K. Wada, J. Kato, H. Harada, N. Yamamoto", note: "Opened 30 December 2026. Abstract page and full text at arxiv.org/pdf/2509.14791. Checked the 19 September 2025 submission, the Θ(T²/ε) baseline, Theorem 1 (O(T² log(T/ε)) copies for general states) and the pure-state result, the construction from controlled partial swaps with one ancilla and classical reweighting, and the repetition overhead. The abstract reports an experimental demonstration; the parts of the full text read for this page give only numerical simulations, so no hardware numbers are quoted here." },
    { title: "Revisiting dequantization and quantum advantage in learning tasks", url: "https://arxiv.org/abs/2112.00811", publisher: "arXiv:2112.00811, J. Cotler, H.-Y. Huang, J. R. McClean", note: "Opened 30 December 2026. Abstract page (v2, 6 December 2021). Checked the result that classical algorithms with sample-and-query access can be exponentially faster than quantum algorithms given only quantum states for some learning tasks." },
    { title: "Read the fine print", url: "https://scottaaronson.com/papers/qml.pdf", publisher: "S. Aaronson, Nature Physics 11, 291–293 (2015), author’s copy", note: "Opened 30 December 2026. The Nature Physics page nphys3272, also opened, gives volume 11, pages 291–293. Checked the four caveats (input loading, applying the unitary, condition number, output readout), that the Lloyd–Mohseni–Rebentrost paper appears in its reference list, and that PCA is named among the problems the new algorithms target. The essay does not analyse quantum PCA in detail." },
    { title: "Challenges and opportunities in quantum machine learning", url: "https://www.nature.com/articles/s43588-022-00311-3", publisher: "Nature Computational Science 2, 567–576 (2022), M. Cerezo, G. Verdon, H.-Y. Huang, L. Cincio, P. J. Coles", note: "Opened 30 December 2026. Checked the citation, DOI 10.1038/s43588-022-00311-3, and the abstract’s framing that quantum machine learning may help most with quantum data." },
  ],
};
