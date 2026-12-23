import type { DeepProfile } from "../deepTypes";

export const quantumAmplitudeAmplification: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What Brassard, Høyer, Mosca and Tapp actually proved",
      body: [
        "The paper “Quantum Amplitude Amplification and Estimation” (arXiv quant-ph/0005055, version 1 posted 15 May 2000) was opened in full for this entry. Its setting is a quantum algorithm A that uses no measurements, so that A⁻¹ exists, and a Boolean function χ that splits basis states into good and bad. Equation 1 defines Q = −A S₀ A⁻¹ S_χ, where S_χ flips the sign of every good basis state and S₀ flips the sign of the all-zero state only. With sin²θ_a = a, the paper shows that the plane spanned by the normalised good part |Ψ₁⟩ and bad part |Ψ₀⟩ is left invariant by Q, and that after j rounds the amplitudes are sin((2j + 1)θ_a) and cos((2j + 1)θ_a).",
        "The four results that later papers cite are listed in the table. Two details matter in practice. Theorem 2 needs a to be known, because the round count m = ⌊π/(4θ_a)⌋ is computed from it. And Theorem 3, the unknown-a case, gives an expected cost, not a worst-case one; when a = 0 the procedure, in the paper’s words, otherwise runs forever.",
        "The paper is careful about credit. It says amplitude amplification was discovered by Brassard and Høyer as a generalisation of the boosting step in Grover’s 1996 search paper, and that the stability of the two-dimensional subspace was first observed by Brassard and Høyer and rediscovered by Grover in his 1998 paper. Grover’s abstract (arXiv quant-ph/9712011) makes the matching claim from his side: the search works when the Walsh–Hadamard transform is replaced by almost any quantum operation, which widens both the applications and the choice of hardware operations.",
      ],
      table: {
        caption: "The main statements of Brassard, Høyer, Mosca and Tapp (quant-ph/0005055), as given in the full text opened on 23 December 2026",
        headers: ["Result", "Assumption", "Statement", "Cost"],
        rows: [
          ["Theorem 2", "a > 0 known", "m = ⌊π/(4θ_a)⌋ rounds give a good outcome with probability at least max(1 − a, a)", "m rounds, each one use of A and of A⁻¹, about (π/4)/√a"],
          ["Theorem 3 (QSearch)", "a unknown", "Random round counts from ranges growing by a factor c, with 1 < c < 2, find a good outcome", "Expected Θ(1/√a) uses of A and A⁻¹ if a > 0; does not stop if a = 0"],
          ["Theorem 4", "a > 0 known exactly", "A good outcome is found with certainty", "Θ(1/√a) uses in the worst case"],
          ["Theorem 6", "A classical heuristic with expected time T", "A quantum version finds a solution in expected time O(√T), averaged over the problem distribution", "Proved by running the heuristic inside QSearch"],
        ],
      },
      after: [
        "Boyer, Brassard, Høyer and Tapp’s earlier paper “Tight bounds on quantum searching” (quant-ph/9605034, posted 23 May 1996) supplies the pieces that QSearch generalises: the exact success formula for search, an algorithm for an unknown number of solutions, and a lower bound showing that Grover’s method is within about a factor of 2 of the optimal number of table probes. Because search is a special case of amplitude amplification, that lower bound also shows the 1/√a order cannot be beaten with black-box access.",
      ],
    },
    {
      heading: "A biased four-qubit sampler, traced round by round",
      body: [
        "The Amplitude Amplification lesson works through one-qubit and two-qubit circuits, a = 0.1 and a = 0.01, and the Grover entry uses 512 items with 5 marked. To show something those do not, this page uses a sampler whose good outcomes have unequal weights and whose success probability is not a ratio of counts.",
        "A applies RY(α) to each of four qubits with α = 2 arcsin(√0.2) = 0.927295 radians (53.130°), so each qubit independently reads 1 with probability 0.2. Think of it as a randomized procedure that flips four biased coins. The test χ accepts any outcome with at least three 1s. Five basis states pass: 1111 with probability 0.2⁴ = 0.0016, and the four states with exactly three 1s, each with probability 0.2³ × 0.8 = 0.0064. So a = 0.0016 + 4 × 0.0064 = 0.0272, and θ = arcsin(√0.0272) = 0.165681 radians, or 9.4928°.",
        "The quantity π/(4θ) is 4.7404, so Theorem 2 picks 4 rounds. The real number of rounds that would land exactly on 90° is m̃ = π/(4θ) − 1/2 = 4.2404: four rounds fall 4.57° short, five overshoot by 14.42°. The table gives the exact state after each round, computed for this page with a 16-dimensional NumPy statevector and checked against a Qiskit 2.6.3 circuit built with grover_operator; the two agreed to six decimals at every row.",
      ],
      table: {
        caption: "Rounds of Q on the four-coin sampler (a = 0.0272). Angle is (2k + 1)θ. Computed for this page on 23 December 2026 with Python 3.13 and NumPy 2.5.3, checked with Qiskit 2.6.3",
        headers: ["Rounds k", "Angle (degrees)", "P(good)", "P(1111)", "P(each three-1s state)", "Uses of A or A†"],
        rows: [
          ["0", "9.493", "0.027200", "0.001600", "0.006400", "1"],
          ["1", "28.478", "0.227366", "0.013374", "0.053498", "3"],
          ["2", "47.464", "0.542955", "0.031939", "0.127754", "5"],
          ["3", "66.450", "0.840358", "0.049433", "0.197731", "7"],
          ["4", "85.435", "0.993667", "0.058451", "0.233804", "9"],
          ["5", "104.421", "0.937975", "0.055175", "0.220700", "11"],
          ["6", "123.407", "0.696861", "0.040992", "0.163967", "13"],
          ["7", "142.392", "0.372404", "0.021906", "0.087624", "15"],
          ["8", "161.378", "0.101966", "0.005998", "0.023992", "17"],
          ["9", "180.364", "0.000040", "0.000002", "0.000009", "19"],
        ],
      },
      after: [
        "Three things can be read off the table. First, the ratio between a three-1s state and 1111 is exactly 4 in every row: amplification scales the whole good part and never reweights it, so if the rare outcome 1111 were the one you wanted, you would have to test for it alone. Second, round 9 brings the state almost exactly back to the bad axis (180.36°): over-running by a factor of two is close to the worst possible choice. Third, the cost column grows by 2 per round, because each round runs A† and A once each.",
        "Classical repetition of the same sampler succeeds on a given run with probability 0.0272, so it needs 36.8 runs on average, 167 runs to succeed with 99% probability (1 − 0.9728¹⁶⁷ ≥ 0.99) and 184 runs to match the 0.9937 of four rounds. Nine classical runs, the same number of uses of A, succeed only with probability 0.2198.",
        "Swap A for Hadamards on all four qubits and keep the same test: a becomes 5/16 = 0.3125, θ becomes 33.99°, one round gives 0.9570 and a second round falls to 0.0305. The oracle is identical in both cases; only the starting distribution changed. This is why the round count must be computed from A’s output, not from the number of marked states.",
      ],
    },
    {
      heading: "Landing exactly on the good axis: two fixes for a = 0.0272",
      body: [
        "Four rounds leave a failure probability of 0.0063. When a is known exactly, Section 2.1 of Brassard, Høyer, Mosca and Tapp removes it in two ways; the lesson shows both for a = 0.1 and a = 0.5, and here they are worked out for the sampler.",
        "The phase method replaces the two −1 signs of the last round. The generalised round is Q(φ, ϕ) = −A S₀(φ) A⁻¹ S_χ(ϕ), where S_χ(ϕ) multiplies good states by e^(iϕ) and S₀(φ) multiplies |0000⟩ by e^(iφ). The paper’s Equation 11 is the condition that the state after the last round has no component along |Ψ₀⟩. Writing s and c for the sine and cosine of 9θ (the angle after four rounds), the bad amplitude after a generalised round is c + (e^(iφ) − 1) cos θ (e^(iϕ) s sin θ + c cos θ). Setting this complex number to zero gives two real equations in two unknowns.",
        "Solving numerically from a grid of 169 starting points found exactly two solutions in [0, 2π)²: φ = 0.494248, ϕ = 1.804976 radians (28.318° and 103.418°), and its mirror image φ = 5.788937, ϕ = 4.478209 (331.682° and 256.582°). Either one, applied as a fifth round, gives P(good) = 1 − 4 × 10⁻¹⁵, which is rounding error. Restricting the last round to equal phases φ = ϕ does not help: the best equal-phase choice is φ = ϕ = 0, which makes the round do nothing and leaves 0.993667.",
        "The weakening method keeps every round ordinary but lowers a slightly so that a whole number of rounds lands exactly. With m = ⌈m̃⌉ = 5 rounds, the required angle is θ′ = π/(4m + 2) = π/22 = 8.1818°, so a′ = sin²θ′ = 0.020254. Add one qubit rotated by RY(2.082002) so that it reads 1 with probability a′/a = 0.744614, and call an outcome good only if the four coins pass and the extra qubit reads 1. Five ordinary rounds then give success probability 1.",
      ],
      table: {
        caption: "Ways to finish the four-coin sampler (a = 0.0272). Computed for this page on 23 December 2026",
        headers: ["Plan", "Rounds", "Uses of A or A†", "Extra qubits", "P(good)"],
        rows: [
          ["Theorem 2: stop at ⌊π/(4θ)⌋", "4", "9", "0", "0.993667"],
          ["Round up to ⌈m̃⌉ with ordinary rounds", "5", "11", "0", "0.937975"],
          ["4 ordinary rounds, last round with φ = 0.494248, ϕ = 1.804976", "5", "11", "0", "1.000000"],
          ["Weakened A (a′ = 0.020254), ordinary rounds", "5", "11", "1", "1.000000"],
          ["Classical repetition, 11 runs", "–", "11", "0", "0.261655"],
        ],
      },
      code: {
        caption: "Statevector check of the trace and of the phase-adjusted last round. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3. Output: rounds 0 to 6 give 0.0272, 0.227366, 0.542955, 0.840358, 0.993667, 0.937975, 0.696861; exact last round: 1.0",
        lines: [
          "import numpy as np",
          "ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]])",
          "A = ry(2*np.arcsin(np.sqrt(0.2)))",
          "for _ in range(3): A = np.kron(A, ry(2*np.arcsin(np.sqrt(0.2))))",
          "good = np.array([bin(x).count(\"1\") >= 3 for x in range(16)])",
          "def Q(phi=np.pi, vphi=np.pi):",
          "    s0 = np.ones(16, complex); s0[0] = np.exp(1j*phi)",
          "    sx = np.where(good, np.exp(1j*vphi), 1)",
          "    return -A @ np.diag(s0) @ A.T @ np.diag(sx)",
          "psi = A[:, 0].astype(complex)",
          "for k in range(7):",
          "    print(k, round(float(np.sum(np.abs(psi[good])**2)), 6))",
          "    psi = Q() @ psi",
          "psi = A[:, 0].astype(complex)",
          "for _ in range(4): psi = Q() @ psi",
          "psi = Q(0.494248, 1.804976) @ psi",
          "print(\"exact last round:\", round(float(np.sum(np.abs(psi[good])**2)), 9))",
        ],
      },
      after: [
        "After the exact last round the good outcome is 1111 with probability 1/17 = 0.0588 and each three-1s state with probability 4/17 = 0.2353, the same proportions as before amplification. Both exact methods cost one more round than Theorem 2, which is the price of removing a 0.6% failure chance. Whether that is worth it depends on how expensive a failed run is to detect and repeat; for Brassard and Høyer’s 1997 goal, an algorithm that is never wrong, it is the whole point.",
      ],
    },
    {
      heading: "When a is guessed wrong, and what QSearch costs instead",
      body: [
        "The exact methods depend on knowing a to many digits; the phases above were computed for 0.0272. In a real use, a is often a property of an unknown input. The first table shows what happens if four rounds, the right count for a = 0.0272, are applied to samplers whose true a differs. A true a of 0.03 happens to reach 0.999984, almost the top; a true a of 0.01 drops to 0.6151, and 0.05 to 0.8038, where each would have done better with its own round count.",
      ],
      table: {
        caption: "Success after 4 rounds when the true a differs from 0.0272, against the best fixed count for each true a. Computed for this page on 23 December 2026",
        headers: ["True a", "P(good) after 4 rounds", "Own best ⌊π/(4θ)⌋", "P(good) at own best"],
        rows: [
          ["0.010", "0.615068", "7", "0.995344"],
          ["0.020", "0.916180", "5", "0.999901"],
          ["0.025", "0.980034", "4", "0.980034"],
          ["0.0272", "0.993667", "4", "0.993667"],
          ["0.030", "0.999984", "4", "0.999984"],
          ["0.040", "0.942838", "3", "0.974210"],
          ["0.050", "0.803845", "3", "0.999939"],
        ],
      },
      after: [
        "QSearch, Theorem 3 of Brassard, Høyer, Mosca and Tapp, avoids the guess. At stage l it first runs A once and measures; if that fails, it sets M = ⌈c^l⌉, picks j uniformly from 1 to M, runs A and then j rounds, and measures. The lesson traces Boyer, Brassard, Høyer and Tapp’s λ = 6/5 schedule for a = 0.01. For the sampler, the expected number of uses of A and A† was computed for this page by summing over stages with the closed-form average of sin²((2j + 1)θ) over j, and checked with 200,000 simulated runs for each c.",
        "For c = 1.2 the expectation is 11.85 uses of A or A† (simulation 11.86), with 3.62 rounds of Q on average. For c = 1.5 it is 11.80 (simulation 11.79), with 3.92 rounds. For c = 1.9 it is 20.44, and the simulation gave only 17.78 because rare long runs carry much of the average. All three beat 36.8 classical runs, and the first two cost about 1.3 times the 9 uses of the known-a plan.",
        "One way to see why the paper requires c < 2: once M is large, the average of sin²((2j + 1)θ) over a random j is close to 1/2, so each late stage fails with probability about (1 − a)/2 while its cost grows by a factor c. The expected cost converges only if c(1 − a)/2 < 1. For a = 0.0272 that ratio is 0.584 at c = 1.2, 0.730 at c = 1.5 and 0.924 at c = 1.9, which is why the last case converges so slowly. This is our reading of the condition, not a statement from the paper.",
      ],
    },
    {
      heading: "Oblivious and fixed-point versions: changing what gets reflected",
      body: [
        "Ordinary amplification reflects about the starting state A|0⟩, which requires being able to prepare that state again. Many algorithms apply an operation to an input |ψ⟩ that they cannot copy or re-prepare. Berry, Childs, Cleve, Kothari and Somma met this in “Exponential improvement in precision for simulating sparse Hamiltonians” (arXiv:1312.1414, posted 5 December 2013), opened in full for this entry.",
        "Their Lemma 3.6, in Section 3, assumes a unitary U on μ + n qubits such that, for every n-qubit |ψ⟩, U|0^μ⟩|ψ⟩ = sin θ |0^μ⟩V|ψ⟩ + cos θ |Φ⊥⟩, with |Φ⊥⟩ having no component on |0^μ⟩ in the ancilla. With Π the projector onto |0^μ⟩ on the ancilla, R = 2Π − 1 and S = −U R U† R, they prove that S^ℓ U|0^μ⟩|ψ⟩ = sin((2ℓ + 1)θ)|0^μ⟩V|ψ⟩ + cos((2ℓ + 1)θ)|Φ⊥⟩ for every integer ℓ. The reflection R acts only on the ancilla, so |ψ⟩ never has to be known. The key requirement is that θ is the same for every input.",
        "In their simulation the condition holds with sin²θ = 1/4, so θ = 30° and one application of S, three uses of U in all, produces V|ψ⟩ exactly. The paper credits the idea to Marriott and Watrous’s in-place amplification for the complexity class QMA. Oblivious amplification is now the standard way to make a linear-combination-of-unitaries circuit, which applies V only on a flagged branch, deterministic.",
        "The second change addresses overshoot. Yoder, Low and Chuang (Physical Review Letters 113, 210501, 2014; arXiv:1409.3305) note in their abstract that Grover search and amplitude amplification need the fraction of target states in advance, and that earlier fixed-point methods gave up the quadratic speed-up. Their method varies the phases from round to round so that the success probability stays above a chosen bound for every a above a threshold, with the square-root scaling kept. The Fixed-Point Quantum Search lesson works through it, and the quantum signal processing entry explains the phase-sequence idea it grew into.",
      ],
      bullets: [
        "Ordinary: reflect about A|0⟩; needs a known for an exact count; overshoots if run too long.",
        "Exact (phase-adjusted last round or weakened A): needs a known to full precision; success 1.",
        "QSearch: needs nothing about a, but a time-out if a may be 0; expected cost a constant factor above the known-a count.",
        "Oblivious: reflects about the ancilla only; needs the success amplitude to be the same for every input.",
        "Fixed-point: needs only a lower bound on a; success never falls below the chosen bound.",
      ],
    },
    {
      heading: "Where amplification hides inside other algorithms",
      body: [
        "Amplitude amplification is rarely the whole algorithm. It is usually a step that turns a probabilistic subroutine into a near-deterministic one, or the operator whose rotation angle another step measures. The table lists the common placements and what the starting circuit A is in each.",
      ],
      table: {
        caption: "Common uses of amplitude amplification as a subroutine",
        headers: ["Algorithm", "What A prepares", "What counts as good", "What amplification buys"],
        rows: [
          ["Grover search", "Uniform superposition (Hadamards)", "Marked items", "(π/4)√(N/M) queries instead of about N/M"],
          ["Amplitude estimation and counting", "Any state-preparation circuit", "The flagged branch", "Phase estimation on Q reads θ, giving a with error of order 1/(number of Q uses)"],
          ["Monte Carlo mean estimation (Montanaro, 2015)", "A sample of a random variable, encoded in an ancilla amplitude", "Ancilla in |1⟩", "Near-quadratic saving in samples for bounded-variance estimates"],
          ["Classical heuristics (Brassard, Høyer, Mosca and Tapp, Theorem 6)", "The heuristic run on a superposition of random seeds", "Seeds that give a solution", "Expected time O(√T) against classical T"],
          ["Linear combination of unitaries, HHL", "A block-encoded operator acting on the input", "Ancilla reads the success flag", "Success probability raised from p to near 1 with about 1/√p repetitions; oblivious form when the input is unknown"],
          ["Minimum finding, collision finding", "Uniform or structured superposition", "Values below a threshold, or colliding pairs", "Square-root saving in comparisons or queries"],
        ],
      },
      after: [
        "Montanaro’s “Quantum speedup of Monte Carlo methods” (arXiv:1504.06987, posted April 2015) states in its abstract a near-quadratic speed-up for estimating the mean output of any bounded-variance randomized or quantum subroutine. The Quantum Speed-Ups for Monte Carlo lesson covers it.",
        "In each case the quadratic factor applies to the number of calls of A, not to the total running time. If A is a deep circuit, as in HHL or a Monte Carlo sampler that loads a probability distribution, the saving in calls has to pay for the cost of running A coherently on error-corrected hardware.",
      ],
    },
    {
      heading: "Hardware runs: one-round experiments on up to five qubits",
      body: [
        "Experiments on amplitude amplification itself, as opposed to Grover search with Hadamards, are few and small. The largest systematic study found for this entry is Koch, Pardo and Nieman (Air Force Research Laboratory), “Analysis and Experimental Demonstration of Amplitude Amplification for Combinatorial Optimization”, arXiv:2601.10473, posted in January 2026 and opened in full. They ran single rounds with adjustable oracle and diffusion phases on two to five qubits on IonQ’s aria1 trapped-ion processor and on IBM’s fez and torino (Heron) and kyiv and brisbane (Eagle) superconducting processors, with 10,000 shots per circuit and 100 parameter settings per experiment.",
        "Their figure of merit f_exp equals 1 when the measured probabilities match theory, 0 when the output looks fully scrambled (uniform), and is negative when probabilities sit on the wrong side of uniform. The table gives the authors’ reported values with each vendor’s error mitigation switched on. Experiment 3 is a Grover-type oracle with one marked state and a swept diffusion angle.",
      ],
      table: {
        caption: "Koch, Pardo and Nieman (arXiv:2601.10473), authors’ reported f_exp for Experiment 3, error mitigation on",
        headers: ["Qubits", "IonQ aria1", "IBM fez", "IBM torino", "IBM kyiv", "IBM brisbane"],
        rows: [
          ["2", "0.956", "0.930", "0.901", "0.879", "0.936"],
          ["3", "0.616", "0.850", "0.783", "0.742", "0.706"],
          ["4", "0.394", "0.680", "0.629", "0.455", "0.419"],
          ["5", "0.044", "0.220", "0.169", "−0.122", "−0.125"],
        ],
      },
      after: [
        "The authors report that the highest value overall was 0.959 (IonQ, Experiment 2, two qubits), that mitigation improved f_exp in 55 of 60 runs by 0.39 on average, and that without mitigation values fell far below zero at four and five qubits. These are single rounds: a useful amplification needs about (π/4)/√a rounds of the same circuit in sequence.",
        "An earlier hardware use came through amplitude estimation, which applies powers of Q under control of extra qubits. Woerner and Egger of IBM Research Zurich (“Quantum Risk Analysis”, arXiv:1806.06893, dated 20 June 2018, opened in full) ran a one-period binomial model of a Treasury bill, with target value p = 30%, on the five-qubit IBM Q 5 Yorktown device using one to four evaluation qubits and 8,192 shots per circuit; they show in a figure that the most frequent estimate moves toward 30% as qubits are added. Neither study claims any advantage over classical computation, and none should be read into them.",
      ],
    },
    {
      heading: "The error-correction bill for a square-root gain",
      body: [
        "Because the speed-up is only quadratic, constant factors decide whether it ever pays. Babbush, McClean, Newman, Gidney, Boixo and Neven, “Focus beyond quadratic speedups for error-corrected quantum advantage” (PRX Quantum 2, 010103, 2021; arXiv:2011.04149, opened in full), estimate this with surface-code assumptions: a 1-microsecond code cycle including decoding, code distance about 30, and a Toffoli gate taking about 170 microseconds. Their most generous case is a primitive of only 100 Toffoli gates per quantum step, about 17 milliseconds, against a classical step of at most 33 nanoseconds.",
        "In that setting a quantum method making √M′ calls ties a classical one making M′ calls when √M′ × t_Q = M′ × t_C, so the tie comes after t_Q/t_C quantum steps and takes t_Q²/t_C seconds. With 17 ms and 33 ns this gives 8,758 seconds, the paper’s 2.4 hours; with their simulated-annealing numbers (440 ms and 7 ns) it gives 320 days, matching their table. That is our reconstruction of their arithmetic, checked against their figures.",
      ],
      table: {
        caption: "Break-even times reported by Babbush et al. (2021), Table I, for a quadratic speed-up against S classical cores; the authors’ estimates under their stated surface-code assumptions",
        headers: ["Classical cores S", "Lower-bound primitive: break-even time", "Simulated annealing (512 spins): break-even time", "Quartic speed-up, simulated annealing (for contrast)"],
        rows: [
          ["1", "2.4 hours", "320 days", "2.9 minutes"],
          ["1,000", "100 days", "880 years", "29 minutes"],
          ["1,000,000", "280 years", "880 millennia", "4.9 hours"],
        ],
      },
      after: [
        "For amplitude amplification the same arithmetic gives a threshold on a. If one round cost as little as their 100-Toffoli primitive, the quantum side would only break even on one classical core when the classical method needs about (t_Q/t_C)² ≈ 2.7 × 10¹¹ runs, which means a ≈ 4 × 10⁻¹². With the simulated-annealing step the threshold is about 2.5 × 10⁻¹⁶. These are illustrations computed from the paper’s numbers, ignoring the factor of about 2 for running A and A† in each round.",
        "The authors also show that a faster magic-state factory changes the picture: with Toffoli gates 100 times faster and 1,000 classical cores, their simulated-annealing break-even falls to 32 days, and 1,000 times faster brings it to 7.7 hours. Their conclusion is that quadratic speed-ups are unlikely to give an advantage on early fault-tolerant machines without large improvements in error correction, and that quartic speed-ups are much more practical.",
      ],
    },
    {
      heading: "How to read a claim that uses amplitude amplification",
      body: [
        "Papers and press releases often say an algorithm “uses amplitude amplification for a quadratic speed-up”. The questions below separate what is proven from what is assumed.",
      ],
      bullets: [
        "What is A, and how deep is it? The saving counts calls of A; a deep A makes each call expensive.",
        "Is a known, bounded or unknown? A known a allows the exact count and the exact methods; an unknown one needs QSearch or a fixed-point schedule, a constant factor more.",
        "Is the classical comparison the best classical method, or only repetition of the same sampler? The square-root bound is for black-box access; structure can let classical methods do better.",
        "Is the reported success probability from a simulation or from hardware? Published hardware runs are single rounds on up to five qubits.",
        "Are error-correction costs included? Babbush et al.’s break-even times start at hours and reach centuries for realistic primitives.",
        "If an experiment reports a “high success rate”, is it compared with the ideal sin²((2k + 1)θ) or only with random guessing? Beating 1/N is much easier than matching theory.",
      ],
      after: [
        "The open questions are practical. The 1/√a scaling is optimal for black-box access, so progress must come from cheaper oracles, reflections and state preparation, better error correction, and problems whose best classical baseline really is a long run of an unstructured sampler. Whether such problems exist at sizes where a quadratic gain survives fault tolerance is not settled.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation (full text)", url: "https://arxiv.org/pdf/quant-ph/0005055", publisher: "G. Brassard, P. Høyer, M. Mosca, A. Tapp, arXiv:quant-ph/0005055 (2000)", note: "Opened 23 December 2026. Checked in the full text the definition Q = −A S₀ A⁻¹ S_χ (Equation 1), Theorem 2 (m = ⌊π/4θ_a⌋, success at least max(1 − a, a)), the generalised Q(φ, ϕ) of Equation 10 and the zero-bad-component condition of Equation 11, the weakened-A method with θ′ = π/(4m + 2), Theorem 4, QSearch with 1 < c < 2 and Theorem 3, Theorem 6 on heuristics, and the credit to Brassard and Høyer [4] and Grover [10]." },
    { title: "An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem", url: "https://arxiv.org/abs/quant-ph/9704027", publisher: "G. Brassard, P. Høyer, arXiv:quant-ph/9704027 (1997)", note: "Opened 23 December 2026. Abstract page: checked the submission date of 14 April 1997, that the abstract describes a worst-case polynomial-time exact algorithm for a generalisation of Simon’s problem, and that it combines and generalises Simon’s and Grover’s algorithms." },
    { title: "Quantum computers can search rapidly by using almost any transformation", url: "https://arxiv.org/abs/quant-ph/9712011", publisher: "L. K. Grover, arXiv:quant-ph/9712011; Physical Review Letters 80, 4329 (1998)", note: "Opened 23 December 2026. Abstract page: checked the submission date of 3 December 1997, the DOI pointing to Physical Review Letters, and the abstract’s statement that the search algorithm works when the Walsh–Hadamard transform is replaced by almost any quantum operation." },
    { title: "Tight bounds on quantum searching", url: "https://arxiv.org/abs/quant-ph/9605034", publisher: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, arXiv:quant-ph/9605034 (1996)", note: "Opened 23 December 2026. Abstract page: checked the submission date of 23 May 1996 and that the abstract gives an exact success formula, an algorithm for an unknown number of solutions, approximate counting and a lower bound showing Grover’s algorithm within about a factor of 2 of optimal." },
    { title: "Exponential improvement in precision for simulating sparse Hamiltonians (full text)", url: "https://arxiv.org/pdf/1312.1414", publisher: "D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma, arXiv:1312.1414 (2013)", note: "Opened 23 December 2026. Checked in the full text Lemma 3.6 in Section 3 (U, V, Π, R = 2Π − 1, S = −URU†R and the sin((2ℓ + 1)θ) amplitudes for every integer ℓ), its use with sin²θ = 1/4 where one application of S gives V|ψ⟩ exactly, and the credit to Marriott and Watrous’s in-place QMA amplification; the abstract page gave the 5 December 2013 date." },
    { title: "Fixed-point quantum search with an optimal number of queries", url: "https://arxiv.org/abs/1409.3305", publisher: "T. J. Yoder, G. H. Low, I. L. Chuang, Physical Review Letters 113, 210501 (2014)", note: "Opened 23 December 2026. Abstract page: checked the journal reference, and that the abstract says amplitude amplification needs the target fraction in advance, earlier fixed-point methods lose the quadratic speed-up, and the new method keeps it with an adjustable bound on the failure probability." },
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/abs/1504.06987", publisher: "A. Montanaro, arXiv:1504.06987 (2015)", note: "Opened 23 December 2026. Abstract page: checked the submission date of 27 April 2015 and that the abstract claims a near-quadratic speed-up for estimating the mean output of any bounded-variance randomized or quantum subroutine, and speed-ups for partition-function estimation when combined with quantum walks." },
    { title: "Quantum Risk Analysis (full text)", url: "https://arxiv.org/pdf/1806.06893", publisher: "S. Woerner, D. J. Egger, IBM Research Zurich, arXiv:1806.06893 (2018)", note: "Opened 23 December 2026. Checked that the hardware run was the single-period binomial T-bill model with p = 30% on the five-qubit IBM Q 5 Yorktown (ibmqx2), with m = 1 to 4 evaluation qubits and 8,192 shots per circuit, and that the text reports the trend toward 30% graphically rather than as a table of numbers." },
    { title: "Analysis and Experimental Demonstration of Amplitude Amplification for Combinatorial Optimization (full text)", url: "https://arxiv.org/pdf/2601.10473", publisher: "D. Koch, B. Pardo, K. Nieman, arXiv:2601.10473 (2026)", note: "Opened 23 December 2026. Checked the five devices (IonQ aria1; IBM fez, torino, kyiv, brisbane), two to five qubits, 10,000 shots per circuit, 100 parameter values per experiment, the definition of f_exp, the table of f_exp values with mitigation on, the best value 0.959, and the statement that mitigation helped in 55 of 60 runs by 0.39 on average." },
    { title: "Focus beyond quadratic speedups for error-corrected quantum advantage (full text)", url: "https://arxiv.org/pdf/2011.04149", publisher: "R. Babbush, J. McClean, M. Newman, C. Gidney, S. Boixo, H. Neven, PRX Quantum 2, 010103 (2021)", note: "Opened 23 December 2026. Checked the assumptions (1 µs surface-code cycle, distance about 30, Toffoli about 170 µs, classical step 330 ps per clock cycle), the 2.4-hour and 320-day break-even examples, Table I for quadratic, cubic and quartic speed-ups at 1, 10³ and 10⁶ cores, Table II for faster Toffoli factories, and the conclusion about early fault-tolerant devices." },
  ],
};
