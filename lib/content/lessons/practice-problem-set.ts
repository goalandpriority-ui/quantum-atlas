import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const practiceLesson: Lesson = {
  slug: "practice-problem-set",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Practice Problem Set",
  seoTitle: "Quantum Computing Practice Problems with Worked Solutions: Qubits, Gates, Entanglement, Grover, Shor, Error Correction and Cryptography",
  description:
    "Thirty-six quantum computing practice problems with worked solutions, grouped by topic: qubits and measurement, gates and circuits, entanglement, algorithms, error correction, hardware and networking, and cryptography. Every numerical answer was computed and checked with numpy.",
  intro: [
    "Reading a lesson and solving a problem use different muscles. This page collects thirty-six problems that cover the whole course, from the Born rule to BB84, each with a worked solution you can reveal after trying it yourself.",
    "Every numerical answer was computed by me with numpy or plain Python, so you can trust the arithmetic. The problems reuse numbers from the lessons, so if one feels familiar, that is deliberate: seeing the same result from a different direction is how it sticks.",
    "How to use this page: cover the answer, try the problem on paper, then compare. If you get stuck, the topic line before each group tells you which lesson to revisit.",
  ],
  youWillLearn: [
    "To apply the Born rule, shot statistics and basic gate identities to concrete numbers.",
    "To track states through small circuits, including Bell, GHZ and teleportation.",
    "To compute Grover, phase-estimation and Shor quantities by hand.",
    "To work with error-correction scaling, loss and key-rate numbers.",
    "To spot which lesson to revisit for each kind of mistake.",
  ],
  prerequisites: [
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
  ],
  next: [],
  checkedOn: "December 2, 2026",
  refsNote:
    "This page opens no new sources. All arithmetic was computed by me in Python with numpy. The physical facts used (the 0.16 dB/km fibre loss figure, the surface-code qubit count 2d² − 1, the error-suppression factor Λ = 2.14 and the BB84 25% error) are taken from the earlier lessons, where their sources are listed. I did not re-verify them here.",
  sections: [
    {
      id: "how",
      heading: "How to get the most from this page",
      blocks: [
        p("Work in the order you like, but always write down your own answer before opening the solution. A wrong answer you notice is worth more than a right answer you only read."),
        table(
          ["Group", "Problems", "Revisit if you struggle"],
          [
            ["Qubits and measurement", "1 to 6", "What is a qubit, Bit vs qubit, The math of a qubit, Superposition"],
            ["Gates and circuits", "7 to 12", "Quantum gates, Reading a circuit diagram, Linear algebra"],
            ["Entanglement and teleportation", "13 to 18", "Multi-qubit systems, Entanglement, Teleportation"],
            ["Algorithms", "19 to 25", "Quantum algorithms, Grover, Shor, Design patterns"],
            ["Errors and hardware", "26 to 31", "Error correction, Hardware, Path to fault tolerance"],
            ["Networking and cryptography", "32 to 36", "Networking, Cryptography"],
          ],
          "A map of the problem set. Problems are numbered across groups."
        ),
        callout("Check your units and conventions", "In Qiskit, qubit 0 is the rightmost character of a bitstring. Many wrong answers in circuit problems come from reading the string backwards."),
      ],
    },
    {
      id: "g1",
      heading: "Qubits and measurement",
      blocks: [
        check(
          ["1. A qubit is in the state (3|0⟩ + 4i|1⟩)/5. Find the probabilities of measuring 0 and 1.", "|3/5|² = 0.36 and |4i/5|² = 0.64. These sum to 1, so the state is normalised. The factor i changes the phase and does not change these probabilities."],
          ["2. You measure a qubit with P(1) = 0.3 in 1,000 shots. What count of 1s should you expect, and how large is the typical spread?", "Expect 300. The spread of the estimated probability is √(0.3 × 0.7 / 1000) = 0.0145, which is about 14.5 counts. A result between 285 and 315 would be unremarkable."],
          ["3. How many shots do you need to estimate a probability near 0.5 to within ±0.01 (one standard deviation)?", "σ = √(0.25/N) = 0.01 gives N = 0.25 / 0.0001 = 2,500 shots. To halve the error you need four times the shots."],
          ["4. A qubit is prepared as Ry(π/3)|0⟩ = cos(π/6)|0⟩ + sin(π/6)|1⟩. What is P(1)?", "P(1) = sin²(π/6) = 0.25."],
          ["5. For the state in problem 4, what is ⟨Z⟩?", "⟨Z⟩ = P(0) − P(1) = 0.75 − 0.25 = 0.5, which equals cos(π/3)."],
          ["6. Measuring |0⟩ in the X basis (that is, after a Hadamard): what are the probabilities?", "H|0⟩ = |+⟩, so a measurement in the computational basis after H gives 0 and 1 each with probability 0.5."]
        ),
      ],
    },
    {
      id: "g2",
      heading: "Gates and circuits",
      blocks: [
        check(
          ["7. Show that H Z H = X.", "Multiply the matrices: H Z H = X, which I checked numerically. Intuitively, H swaps the Z and X bases, so a Z flip in the H-rotated frame is an X flip."],
          ["8. What does H do to |1⟩, and why does the sign matter?", "H|1⟩ = (|0⟩ − |1⟩)/√2 = |−⟩. Measuring immediately gives 50/50 as for |+⟩, but a second H sends |−⟩ to |1⟩ and |+⟩ to |0⟩. The sign is invisible until interference reveals it."],
          ["9. A circuit applies X to qubit 1 only on 3 qubits (Qiskit order). What bitstring do you measure?", "q2 q1 q0 = 0 1 0, so the string is '010'. Qubit 0 is the rightmost character."],
          ["10. Apply H then CNOT (control 0, target 1) to |00⟩. What is the output state?", "H gives (|00⟩ + |10⟩)/√2, and CNOT flips the target when the control is 1, giving (|00⟩ + |11⟩)/√2, the Bell state. Measuring gives 00 or 11 with probability 0.5 each, never 01 or 10."],
          ["11. Is H·H equal to the identity? What does that tell you about gates?", "Yes: H² = I. All quantum gates are unitary and reversible, and some, such as H, X and Z, are their own inverses."],
          ["12. A 30-qubit state vector uses 16 bytes per amplitude. How much memory does it need?", "2³⁰ × 16 bytes = 17.2 GB (16 GiB). Each added qubit doubles this, which is why classical simulation stops around the high 30s to 40s for ordinary machines."]
        ),
      ],
    },
    {
      id: "g3",
      heading: "Entanglement and teleportation",
      blocks: [
        check(
          ["13. Is (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 entangled?", "No. It equals |+⟩ ⊗ |+⟩, a product state. Entanglement means a two-qubit state cannot be written as a product."],
          ["14. In (|000⟩ + |111⟩)/√2, what is the probability that the three outcomes are not all equal?", "Zero. Only 000 and 111 appear, each with probability 0.5."],
          ["15. What is the purity of one half of a Bell pair?", "The reduced state is I/2, and tr(ρ²) = 0.25 + 0.25 = 0.5, the minimum for one qubit. A maximally entangled pair has maximally mixed halves."],
          ["16. Two parties share Werner pairs with weight w = 0.9. What is the best CHSH value?", "S = 2√2 × 0.9 = 2.55, above the classical limit 2. It falls to 2 at w = 0.707."],
          ["17. In teleportation, how likely is each of the four measurement outcomes, and how many classical bits are sent?", "Each has probability 1/4, whatever the state being teleported. Two classical bits are sent."],
          ["18. Why does teleportation not allow faster-than-light messaging?", "Before Bob receives the two classical bits, his qubit is in the maximally mixed state I/2 averaged over outcomes, so it carries no information about the state. The bits travel at light speed or slower."]
        ),
      ],
    },
    {
      id: "g4",
      heading: "Algorithms",
      blocks: [
        check(
          ["19. Grover search on N = 64 with one marked item: how many rounds, and what success probability?", "θ = arcsin(1/8). The optimum is (π/4)√64 − 1/2 ≈ 5.77, so use 6 rounds. P = sin²(13θ) = 0.9966. With 5 rounds P = 0.9635, and with 7 rounds it drops to 0.907."],
          ["20. Find the order of 2 modulo 15 and the factors this gives.", "Powers of 2 mod 15 are 2, 4, 8, 1, so the order is r = 4. Then gcd(2² − 1, 15) = 3 and gcd(2² + 1, 15) = 5. So 15 = 3 × 5."],
          ["21. Find the order of 7 mod 15 and the factors.", "Powers: 7, 4, 13, 1, so r = 4. gcd(7² − 1, 15) = gcd(48, 15) = 3 and gcd(7² + 1, 15) = gcd(50, 15) = 5."],
          ["22. Phase estimation with 3 counting qubits is given φ = 0.375. What is measured?", "0.375 × 8 = 3 exactly, so the outcome is 3 with probability 1."],
          ["23. For a = 0.04, how many amplification rounds are best, and what is the success probability?", "θ = arcsin(0.2) = 0.2014, the best k is 3, and P = sin²(7θ) = 0.974."],
          ["24. VQE energy E(θ) = cos θ + 0.5 sin θ. Compute the parameter-shift gradient at θ = π/2.", "[E(π) − E(0)] / 2 = [−1 − 1] / 2 = −1. Direct differentiation gives −sin θ + 0.5 cos θ = −1 at π/2, which agrees."],
          ["25. A search space has 10⁶ items. About how many Grover rounds, and how many classical checks on average?", "(π/4) × 1,000 = 785 rounds. Classical average is about 500,000 checks. The saving is in the count of oracle calls, not in total running time."]
        ),
      ],
    },
    {
      id: "g5",
      heading: "Errors and hardware",
      blocks: [
        check(
          ["26. A 3-bit repetition code with majority vote has bit-flip probability p = 0.1 per bit. What is the logical error probability?", "The vote fails if 2 or 3 bits flip: 3p² − 2p³ = 0.03 − 0.002 = 0.028. This is lower than 0.1, so coding helps when p is small."],
          ["27. Repeat problem 26 with a 5-bit code.", "Sum over 3, 4 or 5 flips: 0.0086. Larger codes help further while p is below the break-even point."],
          ["28. How many physical qubits does a distance-d surface code patch use with the 2d² − 1 count? Give d = 3, 5, 7.", "17, 49 and 97."],
          ["29. A surface-code logical error rate is 3 × 10⁻³ at d = 3, and each step d → d + 2 divides it by Λ = 2.14. What are the rates at d = 5 and d = 7?", "3 × 10⁻³ / 2.14 = 1.40 × 10⁻³ at d = 5 and 6.55 × 10⁻⁴ at d = 7. This is an illustration with an assumed starting value."],
          ["30. Why does a larger code distance not always lower the logical error rate?", "Suppression only happens when the physical error rate is below the threshold. Above it, bigger codes have more places to fail and do worse."],
          ["31. Trotter error: when you double the number of steps r, how does the operator error change?", "It halves for a first-order formula (0.799, 0.362, 0.176 for r = 1, 2, 4 in the lesson’s example, roughly halving each time), at the cost of twice the gates."]
        ),
      ],
    },
    {
      id: "g6",
      heading: "Networking and cryptography",
      blocks: [
        check(
          ["32. At 0.16 dB/km, what fraction of photons survives 100 km, 50 km and 20 km?", "10^(−0.16 × L / 10): 0.0251 at 100 km, 0.158 at 50 km, 0.479 at 20 km."],
          ["33. In BB84, what error rate does a full intercept-and-resend attack produce, and why?", "25%. Eve guesses the wrong basis half the time, and when she does, Bob’s result is random, so he errs half of the time: 1/2 × 1/2 = 1/4."],
          ["34. How many test bits make the chance of missing that attack below 10⁻⁵?", "0.75ᵏ < 10⁻⁵ gives k > 40, so about 41 bits. For reference 0.75²⁰ = 0.0032 and 0.75⁴⁰ = 1.0 × 10⁻⁵."],
          ["35. Alice sends 20,000 qubits, half are sifted, 1,000 are spent on testing, and the observed error is 2%. How long is the final key with the ideal rate 1 − 2h(Q)?", "Sifted 10,000, minus 1,000 = 9,000, times 0.717 = about 6,450 bits."],
          ["36. Name one advantage and one limitation of QKD compared with post-quantum cryptography.", "Advantage: security rests on physical law and not on a computational assumption. Limitation: it needs special hardware and loses photons exponentially with distance, and it gives keys but no signatures."]
        ),
      ],
    },
    {
      id: "worked",
      heading: "Worked multi-step problems",
      blocks: [
        p("The short problems above test one idea each. Real questions mix several. Here are four longer ones, solved step by step."),
        example(
          "A. Trace a circuit (Qiskit bit order)",
          "Circuit on 3 qubits: H on q0, CNOT(q0 → q1), CNOT(q1 → q2), then X on q2. What are the outcomes?",
          "After H and the two CNOTs the state is (|000⟩ + |111⟩)/√2, the GHZ state.",
          "X on q2 flips the leftmost character of each bitstring, because q2 is leftmost: 000 becomes 100 and 111 becomes 011.",
          "So the measurement gives '100' or '011', each with probability 0.5, and never anything else."
        ),
        example(
          "B. Is the device noisy or just unlucky?",
          "A Bell-state circuit should give only 00 and 11. On hardware you run 2,000 shots and 60 shots show 01 or 10, an error rate of 3%.",
          "If the true error were zero, any wrong outcome would be impossible, so 60 is not statistical luck.",
          "To see how far the error rate is from a single fluctuation, use the spread for a true rate of 3%: √(2000 × 0.03 × 0.97) = 7.6 counts. This tells you how precisely 60 pins down the rate (60 ± 7.6, so 3.0% ± 0.4%).",
          "Conclusion: the device has a real error near 3% on this circuit. Calibration, readout error and gate error all contribute, and the shots alone cannot separate them."
        ),
        example(
          "C. A BB84 key budget",
          "Alice sends 100,000 qubits. Half survive sifting: 50,000. They sacrifice 5,000 of these to test, and find 3% errors.",
          "Key bits available: 50,000 − 5,000 = 45,000.",
          "h(0.03) = 0.194, so the ideal secret fraction is 1 − 2 × 0.194 = 0.611.",
          "Final key: 45,000 × 0.611 = about 27,500 bits. That is 27.5% of the qubits sent.",
          "Now suppose the link is 50 km of fibre at 0.16 dB/km, so 15.8% of photons arrive. Of 10⁸ pulses per second, only 10⁸ × 0.158 × 0.5 = 7.9 × 10⁶ become sifted bits per second, before the other losses. This is an upper bound under ideal assumptions."
        ),
        example(
          "D. Is a teleportation link good enough?",
          "Without entanglement, the best average teleportation fidelity (measure and send) is 2/3. With a shared pair of fidelity F, the average is (2F + 1)/3.",
          "For F = 0.9: (1.8 + 1)/3 = 0.933, clearly above 2/3.",
          "For F = 0.5: (1 + 1)/3 = 2/3. At that point the quantum link does no better than the classical strategy.",
          "So any F above 0.5 beats 2/3 on average, but practical claims need the margin to exceed the measurement uncertainty, as in the satellite experiment where 0.80 ± 0.01 was about 13 standard deviations above 2/3."
        ),
      ],
    },
    {
      id: "close",
      heading: "Where to go next",
      blocks: [
        p("If you got most of these right, you have the core of the subject. If some groups felt weak, go back to the lessons in the table at the top. The problems reuse the lessons’ numbers on purpose, so the revisit is quick."),
        p("To go further, try writing your own circuits in a simulator, change the numbers in a worked example and predict the outcome before running it, or pick one lesson and explain it aloud to someone else. Teaching is the hardest test of whether something has stuck."),
      ],
    },
  ],
  refs: [
    { title: "Course lessons referenced by this problem set", url: "https://quantumatlas.in/learn", publisher: "QuantumAtlas Learning Centre", note: "Sources for the underlying facts are listed at the end of each lesson. No new external sources are used on this page." },
  ],
};
