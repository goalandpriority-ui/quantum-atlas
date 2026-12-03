import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const practiceAlgorithmsLesson: Lesson = {
  slug: "practice-set-algorithms",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Practice Set 2: Quantum Algorithms with Worked Solutions",
  seoTitle: "Quantum Algorithms Practice Problems with Solutions: Grover, Deutsch–Jozsa, Bernstein–Vazirani, QFT, Phase Estimation, Shor, VQE and QAOA (Set 2)",
  description: "Sixteen solved problems on Grover’s algorithm, Deutsch–Jozsa, Bernstein–Vazirani, the quantum Fourier transform, phase estimation, Shor’s order finding, VQE and QAOA, with answers computed in code.",
  intro: [
    "The second practice set covers the algorithm lessons. Each problem hides its solution until you open it. The numbers in the solutions were computed with NumPy and standard Python, and the sets of results that overlap with other lessons on this site (phase estimation, VQE, QAOA) match the tables there.",
    "These problems are for self-study. Where a result depends on a textbook formula that I did not open a source for, the solution says so.",
  ],
  youWillLearn: [
    "Compute Grover success probabilities and iteration counts.",
    "Run Deutsch–Jozsa and Bernstein–Vazirani by counting queries.",
    "Read the output of the QFT and of phase estimation.",
    "Factor small numbers by finding an order.",
    "Evaluate VQE energies, parameter-shift gradients and shot costs.",
  ],
  prerequisites: [
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
  ],
  next: [
    { slug: "practice-set-hardware-physics-qiskit", title: "Practice Set 3: Hardware, Physics and Qiskit" },
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 3, 2026",
  refsNote: "All results are my own calculations. The Grover formula sin²((2k+1)θ) with θ = arcsin(1/√N) is the standard one; I did not open a source for it in this session,. I evaluated it directly in code and did not run a separate simulation of Grover’s circuit for this set.",
  sections: [
    {
      id: "grover",
      heading: "Grover’s algorithm",
      blocks: [
        p("Each problem has a hidden answer. Click the question to open the worked solution. All numbers were computed in code."),
        check(
          ["A1. Grover search on N = 8 items with one marked item. What is the success probability after 0, 1, 2, 3 and 4 iterations? Which count is best?", "With θ = arcsin(1/√N), the success probability after k iterations is sin²((2k+1)θ). For N = 8: k=0: 0.125, k=1: 0.7812, k=2: 0.9453, k=3: 0.3301, k=4: 0.0122. The best is k = 2, with 0.9453. After k = 3 the probability falls to 0.3301: running too long overshoots the target. Classical search needs about 4 checks on average and 8 in the worst case."],
          ["A2. For N = 1,048,576 (2²⁰) items with one marked, roughly how many Grover iterations are needed? How many checks does a classical search need on average?", "About (π/4)√N = (π/4) × 1024 = 804.2, so about 804 iterations. A classical search checks N/2 = 524,288 items on average. The ratio is 652 to 1 in queries. Each Grover iteration is a more complex operation than one classical check, so this is a comparison of queries, not of running time."],
          ["A3. With M = 4 marked items among N = 1,024, how does the optimal iteration count change?", "The count is about (π/4)√(N/M) = (π/4) × √256 = (π/4) × 16 = 12.6, so about 13 iterations, compared with 25.1 (about 25) for a single marked item. More marked items means fewer iterations. I derived this from the standard formula, which I did not re-open a source for here."],
        ),
      ],
    },
    {
      id: "dj",
      heading: "Deutsch–Jozsa and Bernstein–Vazirani",
      blocks: [
        check(
          ["B1. A function takes 3 bits and is promised to be constant or balanced. How many queries does a deterministic classical algorithm need in the worst case? How many does Deutsch–Jozsa need?", "There are 2³ = 8 inputs. A balanced function returns 0 on half of them, so after 4 identical answers you still cannot be certain; the worst case needs 2ⁿ⁻¹ + 1 = 5 queries. Deutsch–Jozsa needs 1 query. For n = 10 the classical worst case is 513 queries and the quantum count is still 1."],
          ["B2. Bernstein–Vazirani: the hidden string is s = 101 and the oracle computes s·x mod 2. How many queries does the classical and the quantum method need, and what does the quantum circuit output?", "Classically you query the three unit strings 100, 010, 001 and read one bit of s from each: 3 queries. The quantum circuit uses 1 query and outputs the bit string 101 with probability 1. I simulated it: H on all qubits, the phase oracle (−1)^(s·x), then H again."],
        ),
      ],
    },
    {
      id: "qft",
      heading: "Fourier transform and phase estimation",
      blocks: [
        check(
          ["C1. Write the QFT of |1⟩ on 3 qubits (N = 8).", "QFT|1⟩ = (1/√8) Σₖ e^(2πi·k/8)|k⟩. Every amplitude has size 1/√8 = 0.3536, so all eight outcomes are equally likely, and only the phases differ. The phases in turns are 0, 1/8, 2/8, …, 7/8. Measuring right after the QFT would reveal nothing, which is why the QFT is used inside algorithms and not alone."],
          ["C2. In phase estimation with 3 counting qubits, the eigenphase is φ = 3/8. What does the circuit output, and with what probability?", "3/8 = 0.011 in binary, which equals 3/2³ exactly, so the circuit outputs 011 with probability 1. My full circuit simulation confirmed this. The T gate (φ = 1/8) similarly gives 001."],
          ["C3. For φ = 0.3 and 4 counting qubits, which outcome is most likely, and how likely is it?", "2⁴ × 0.3 = 4.8, so the nearest integers are 4 and 5. In my simulation the most likely outcome is 0101 (that is 5, reading 5/16 = 0.3125) with probability 0.8756. The estimate 0.3125 is off by 0.0125, less than half of one bin width 1/16 = 0.0625."],
        ),
      ],
    },
    {
      id: "shor",
      heading: "Shor’s algorithm",
      blocks: [
        check(
          ["D1. Use the order r of a = 7 modulo N = 15 to find the factors of 15.", "Compute powers of 7 mod 15 until you reach 1. The order is r = 4. Since r is even, take y = 7^(r/2) mod 15 = 4. Then gcd(y − 1, 15) = gcd(3, 15) = 3, and gcd(y + 1, 15) = gcd(5, 15) = 5. So 15 = 3 × 5."],
          ["D2. Use the order r of a = 2 modulo N = 21 to find the factors of 21.", "Compute powers of 2 mod 21 until you reach 1. The order is r = 6. Since r is even, take y = 2^(r/2) mod 21 = 8. Then gcd(y − 1, 21) = gcd(7, 21) = 7, and gcd(y + 1, 21) = gcd(9, 21) = 3. So 21 = 7 × 3."],
          ["D3. For a = 4 and N = 15, find the order. Does the method give factors?", "The order of 4 mod 15 is r = 2. Then y = 4^1 mod 15 = 4, and gcd(3, 15) = 3 and gcd(5, 15) = 5. So 15 = 3 × 5. It works here even though r is small."],
          ["D4. Phase estimation on a = 2, N = 21 (order 6) with t = 5 counting qubits fails to resolve the order. Why?", "The eigenphases are multiples of 1/6, which are not powers-of-two fractions. With only 32 bins, neighbouring peaks overlap. In my simulation, 5 counting qubits gave no useful probability of recovering 6, and 8 counting qubits gave the exact order directly in 28.5% of runs. Textbooks recommend about 2·log₂N counting qubits, which is the rule I stated in the phase-estimation lesson without an opened source."],
        ),
      ],
    },
    {
      id: "vqe",
      heading: "VQE and QAOA",
      blocks: [
        check(
          ["E1. For H = Z + 0.5X and the ansatz Ry(θ)|0⟩, E(θ) = cos θ + 0.5 sin θ. Compute E at θ = 0, 2 and 3.6052, and say what the minimum is.", "E(0) = 1, E(2) = 0.0385, and E(3.6052) = -1.11803. The exact minimum is −√(1 + 0.25) = -1.118034, reached at θ = π + arctan(0.5) = 3.6052."],
          ["E2. Use the parameter-shift rule to find dE/dθ at θ = 1.0.", "dE/dθ = [E(θ + π/2) − E(θ − π/2)] / 2. Here E(1 + π/2) = -0.57132 and E(1 − π/2) = 0.57132, so the slope is -0.57132. The analytic derivative −sin(1) + 0.5 cos(1) = -0.57132 agrees."],
          ["E3. A VQE energy estimate has variance 0.27. How many shots does it take to reach a standard error of 0.01? How many for 0.001?", "Standard error = √(variance/S), so S = variance / error². For 0.01: 0.27 / 0.0001 = 2700 shots. For 0.001: 0.27 / 0.000001 = 270,000 shots. Ten times more precision costs a hundred times more shots."],
          ["E4. A triangle graph has best Max-Cut value 2. What is the average cut of a uniformly random assignment, and what ratio does that give?", "Each of the 3 edges is cut with probability ½, so the average is 1.5, and the ratio is 1.5 / 2 = 0.75. In my QAOA simulation, a triangle reaches an average of 2.0 (ratio 1.0) already at depth p = 1."],
        ),
      ],
    },
    {
      id: "key",
      heading: "Answer key",
      blocks: [
        table(
          ["Problem", "Final answer"],
          [
            ["A1", "Best k = 2, P = 0.9453"],
            ["A2", "≈ 804 Grover iterations vs 524,288 classical"],
            ["A3", "≈ 13 iterations"],
            ["B1", "5 classical queries vs 1"],
            ["B2", "101 with 1 query"],
            ["C1", "Equal magnitudes; phases k/8"],
            ["C2", "011 with P = 1"],
            ["C3", "0101 with P = 0.8756"],
            ["D1", "15 = 3 × 5 via order 4"],
            ["D2", "21 = 7 × 3 via order 6"],
            ["D3", "order 2; 15 = 3 × 5"],
            ["D4", "Peaks overlap; t too small"],
            ["E1", "Minimum −1.118034"],
            ["E2", "−0.57132"],
            ["E3", "2,700 and 270,000 shots"],
            ["E4", "Average 1.5, ratio 0.75"],
          ],
          "Quick answer key."
        ),
      ],
    },
  ],
  refs: [
  ],
};
