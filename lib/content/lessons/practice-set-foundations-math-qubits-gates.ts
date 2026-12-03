import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const practiceFoundationsLesson: Lesson = {
  slug: "practice-set-foundations-math-qubits-gates",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Practice Set 1: Qubits, Gates and Entanglement with Worked Solutions",
  seoTitle: "Quantum Computing Practice Problems with Solutions: Qubits, Gates, Bloch Sphere, Bell States and Entanglement (Set 1)",
  description: "Fourteen solved practice problems on qubit states, probabilities, quantum gates, matrix algebra, Bell states and entanglement, with step-by-step answers computed and checked numerically.",
  intro: [
    "This is the first of three practice sets. It covers the material from the Math Foundations, Foundations and Core Principles levels: amplitudes and probabilities, the single-qubit gates, tensor products and the simplest test for entanglement.",
    "Each problem has a hidden answer. Click a question to open its solution. Try it on paper first; the learning is in the attempt, not in reading the answer.",
    "Every number in the solutions was calculated with NumPy, and I checked each one with an assertion in the code that generated this page (for example, that U†U = I where claimed). Where a problem uses a standard identity, such as XZ = −ZX, I confirmed it numerically.",
  ],
  youWillLearn: [
    "How to normalise a state and read off probabilities.",
    "How to multiply, compare and test gate matrices.",
    "How to build a Bell state and tell entangled from product states.",
    "How fast the number of amplitudes grows with qubits.",
  ],
  prerequisites: [
    { slug: "what-is-a-qubit", title: "What is a Qubit?" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  next: [
    { slug: "practice-set-algorithms", title: "Practice Set 2: Quantum Algorithms" },
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 3, 2026",
  refsNote: "All answers are my own numerical calculations. No external source was needed for this set beyond standard definitions of the gates.",
  sections: [
    {
      id: "states",
      heading: "States, amplitudes and probabilities",
      blocks: [
        p("Try each problem on paper first. Then open the answer to compare. Every number in the solutions was computed with NumPy, and I re-checked that each result is consistent (for example, that probabilities add to 1)."),
        check(
          ["A1. The unnormalised state (1 + i)|0⟩ + 1|1⟩ is given. Normalise it and find the probabilities of measuring 0 and 1.", "The squared length is |1+i|² + |1|² = 2 + 1 = 3, so divide by √3 = 1.7321. The normalised amplitudes are (1+i)/√3 and 1/√3. P(0) = 2/3 = 0.6667 and P(1) = 1/3 = 0.3333. They add to 1, as they must."],
          ["A2. A qubit is in the state 0.6|0⟩ + 0.8i|1⟩. Is it normalised? What are P(0), P(1), and the average value of Z?", "0.6² + 0.8² = 0.36 + 0.64 = 1, so yes. The factor i has size 1 and does not change probabilities. P(0) = 0.36, P(1) = 0.64. The average of Z (which is +1 for outcome 0 and −1 for outcome 1) is 0.36 − 0.64 = -0.28."],
          ["A3. The gate Ry(θ) turns |0⟩ into cos(θ/2)|0⟩ + sin(θ/2)|1⟩. For θ = π/3, find P(0) and P(1).", "cos(π/6) = 0.866 and sin(π/6) = 0.5. So P(0) = cos²(π/6) = 0.75 and P(1) = 0.25. Check: 0.75 + 0.25 = 1."],
          ["A4. Which point on the Bloch sphere is Ry(π/2)|0⟩, and what is P(0)?", "Ry(π/2)|0⟩ = (|0⟩ + |1⟩)/√2 = |+⟩, which points along the +x axis, so the Bloch vector is (1, 0, 0). P(0) = cos²(π/4) = 0.5."],
        ),
      ],
    },
    {
      id: "gates",
      heading: "Gates and matrices",
      blocks: [
        check(
          ["B1. Compute XZ and ZX. Are they equal?", "XZ = [[0, −1], [1, 0]] and ZX = [[0, 1], [−1, 0]]. They are not equal; in fact XZ = −ZX. Order matters for gates, so a circuit read left to right is a product written right to left."],
          ["B2. What do HH and H|1⟩ give?", "HH = I (the identity), because H applied twice returns the original state. H|1⟩ = (|0⟩ − |1⟩)/√2 = |−⟩. Measuring |−⟩ gives 0 or 1 with probability 0.5 each, just like |+⟩; the sign is invisible until another H is applied."],
          ["B3. Show that T² = S and S² = Z, where T = diag(1, e^(iπ/4)) and S = diag(1, i).", "Squaring a diagonal matrix squares its entries. T²: e^(iπ/4)² = e^(iπ/2) = i, so T² = diag(1, i) = S. S²: i² = −1, so S² = diag(1, −1) = Z. So Z = S² = T⁴, which is the phase pattern used in the phase estimation lesson."],
          ["B4. Is [[1, 1], [0, 1]] a valid quantum gate? What about [[1, 0], [0, i]]?", "A gate must be unitary: U†U = I. For [[1,0],[0,i]], the conjugate transpose is [[1,0],[0,−i]], and the product is the identity, so it is valid (it is the S gate). For [[1,1],[0,1]], U†U = [[1,1],[1,2]], which is not the identity, so it is not a valid gate. It would change the total probability."],
          ["B5. Rx(π) = [[cos(π/2), −i sin(π/2)], [−i sin(π/2), cos(π/2)]]. Simplify it and compare with X.", "cos(π/2) = 0 and sin(π/2) = 1, so Rx(π) = [[0, −i], [−i, 0]] = −iX. It flips |0⟩ and |1⟩ just like X, but with an extra global phase of −i. A global phase cannot be detected by measurement, so the two gates act the same in practice."],
          ["B6. The commutator is [X, Y] = XY − YX. Compute it.", "XY = iZ and YX = −iZ, so [X, Y] = iZ − (−iZ) = 2iZ. I checked this numerically. The fact that X and Y do not commute is the reason you cannot measure both at once with certainty."],
        ),
      ],
    },
    {
      id: "multi",
      heading: "Several qubits and entanglement",
      blocks: [
        check(
          ["C1. Write the two-qubit state |+⟩ ⊗ |0⟩ and its probabilities.", "|+⟩ = (|0⟩ + |1⟩)/√2, so |+⟩⊗|0⟩ = (|00⟩ + |10⟩)/√2. The amplitudes in the order 00, 01, 10, 11 are 0.7071, 0, 0.7071, 0, so P(00) = P(10) = 0.5."],
          ["C2. Start from |00⟩. Apply H to the first qubit, then CNOT with the first qubit as control. What state results?", "After H: (|00⟩ + |10⟩)/√2. The CNOT flips the second qubit when the first is 1, so |10⟩ becomes |11⟩. The result is (|00⟩ + |11⟩)/√2, a Bell state, with P(00) = P(11) = 0.5 and P(01) = P(10) = 0. Measuring one qubit tells you the other."],
          ["C3. A two-qubit state has amplitudes (a, b, c, d) for 00, 01, 10, 11. It is a product state exactly when ad = bc. Test (½, ½, ½, ½) and (1/√2, 0, 0, 1/√2).", "For (½, ½, ½, ½): ad = ¼ and bc = ¼, equal, so it is a product state (it is |+⟩|+⟩). For (1/√2, 0, 0, 1/√2): ad = ½ and bc = 0, not equal, so it is entangled. This is the quickest test for two qubits; it does not extend to three or more."],
          ["C4. How many complex amplitudes describe n qubits? How much memory do 20 qubits need at 16 bytes per amplitude?", "2ⁿ amplitudes. For 20 qubits that is 1,048,576 amplitudes, and 16 × 1,048,576 = 16,777,216 bytes, which is about 16.8 megabytes, or exactly 16 MiB. For 30 qubits the same arithmetic gives 17.2 GB, which is why classical simulation gets hard so quickly."],
        ),
      ],
    },
    {
      id: "key",
      heading: "Answer key and how to use this set",
      blocks: [
        p("Work through the sections in order: states, gates, then several qubits. If you miss a problem, go back to the lesson named below it and redo the matching example before continuing."),
        table(
          ["Problem", "Final answer"],
          [
            ["A1", "P(0)=2/3, P(1)=1/3"],
            ["A2", "Normalised; ⟨Z⟩ = −0.28"],
            ["A3", "P(0)=0.75, P(1)=0.25"],
            ["A4", "Bloch vector (1,0,0); P(0)=0.5"],
            ["B1", "XZ = −ZX"],
            ["B2", "HH = I; H|1⟩ = |−⟩"],
            ["B3", "T²=S, S²=Z"],
            ["B4", "Second matrix is not unitary"],
            ["B5", "Rx(π) = −iX"],
            ["B6", "[X,Y] = 2iZ"],
            ["C1", "P(00)=P(10)=0.5"],
            ["C2", "Bell state"],
            ["C3", "First is product; second is entangled"],
            ["C4", "2ⁿ amplitudes; 16,777,216 bytes for 20 qubits"],
          ],
          "Quick answer key. Cover the right column and try each one first."
        ),
        p("If you get stuck on A, read What is a Qubit and The Math of a Qubit. For B, read Quantum Gates. For C, read Multi-Qubit Systems and Entanglement."),
      ],
    },
  ],
  refs: [
  ],
};
