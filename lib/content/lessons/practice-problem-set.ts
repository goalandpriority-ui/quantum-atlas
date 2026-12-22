import type { Lesson } from "../lessonTypes";
import { p, h3, ul, example, callout, table, check, circuit, g } from "../lessonBuild";

// Message angle for the teleportation widget: RY(2π/3)|0⟩ has P(1) = sin²(π/3) = 0.75.
const TELE = (2 * Math.PI) / 3;

export const practiceLesson: Lesson = {
  slug: "practice-problem-set",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Practice Problem Set",
  seoTitle: "Quantum Computing Capstone Practice Problems: Teleportation, Entanglement Swapping, Fibre Loss, Surface-Code Numbers, ML-KEM Key Sizes, Shor Resource Estimates and Stabilizer Simulation, with Worked Solutions",
  description:
    "A mixed, cross-level capstone problem set: thirty-two problems that each need two or more parts of the course at once, from teleportation through noisy Werner pairs and entanglement swapping to fibre and satellite links, the quantum Hamming bound and Google’s surface-code figures, ML-KEM sizes from FIPS 203, the Gidney–Ekerå and Gidney RSA-2048 estimates, BB84 detection statistics and Aaronson–Gottesman stabilizer simulation. Every answer is worked in full and checked in NumPy; outside figures come from sources opened on 22 December 2026.",
  intro: [
    "This is the fourth practice set in the Learning Centre, and the only one whose problems refuse to stay inside one topic. The other three drill one area each: qubits, gates and entanglement; algorithms; and Qiskit, noise and physics. Here every problem needs at least two levels of the course at once, the way a real question does. A teleportation fidelity depends on a noise model, a fibre link is only useful if its pairs still pass a Bell test, and a resource estimate leans on a number an experiment published.",
    "There are thirty-two numbered problems in six groups, three longer worked problems, a table of thresholds you can derive yourself, and three circuits you can run in the browser. Every number on the page was computed for this site in NumPy 2.5.3. Every outside figure comes from a source opened on 22 December 2026 and named where it is used, from a satellite experiment and Google Quantum AI’s surface-code paper to NIST’s FIPS 203 and two RSA resource estimates.",
    "Use it as a test of whether the course holds together in your head. Write your answer before revealing the solution. Every step is shown, so you can find the exact line where your reasoning and mine split. The opening line of each group names the lessons to revisit if the group goes badly.",
  ],
  youWillLearn: [
    "How noise on a shared pair, written as a Werner weight w, sets teleportation fidelity, CHSH value and the partial-transpose test at once, and why their thresholds differ.",
    "How entanglement swapping multiplies Werner weights, and how many links a chain can have before the Bell test fails.",
    "How fibre loss in decibels turns into pair rates, and how to read a satellite experiment’s efficiency claim as a number.",
    "How the quantum Hamming bound explains why five qubits is the smallest non-degenerate code that corrects any single-qubit error.",
    "How to recompute Λ, a memory lifetime and an illustrative code distance from Google Quantum AI’s published error rates.",
    "How to reproduce ML-KEM key and ciphertext sizes from the FIPS 203 formulas and compare RSA-2048 resource estimates six years apart.",
  ],
  prerequisites: [
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
  ],
  next: [
    { slug: "project-bb84-simulation-with-noise", title: "Project: A BB84 Simulation with Noise" },
    { slug: "fault-tolerant-resource-estimate-worked", title: "A Fault-Tolerant Resource Estimate, Worked" },
    { slug: "judging-quantum-advantage-claims", title: "Judging Quantum Advantage Claims" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The problems, explanations, worked examples and numbers on this page were written and computed for this site. Every probability, fidelity, CHSH value, loss figure, bound, key size, resource count and memory size was checked by direct computation in NumPy 2.5.3, including full density-matrix calculations of teleportation and entanglement swapping with Werner pairs and a numerical search over CHSH measurement settings. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 22 December 2026, and the note on each says what was checked there. Hardware and experimental figures are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "how",
      heading: "How this set differs from the other three",
      blocks: [
        p("Each of the other practice sets tests one area in depth. Here a problem usually starts in one lesson and finishes in another: a fidelity from the density-matrix lesson becomes an input to a networking question, or a published error rate becomes an input to a resource estimate. A stall shows you where two parts of your knowledge do not yet connect."),
        table(
          ["Group", "Problems", "Draws on"],
          [
            ["Entanglement as a resource", "1 to 7", "Teleportation, density matrices, Bell states and CHSH"],
            ["Links and networks", "8 to 12", "Networking fundamentals, photonic qubits"],
            ["Error correction across levels", "13 to 18", "Error correction, stabilizers, the surface code"],
            ["Cryptography by the numbers", "19 to 24", "Shor’s algorithm, post-quantum standards, BB84"],
            ["Simulation and complexity", "25 to 28", "State vectors, the Clifford group, complexity"],
            ["Checking claims", "29 to 32", "Reading papers, advantage claims, everything above"],
          ],
          "A map of the thirty-two problems. Single-topic drills are in the three sibling practice sets."
        ),
        p("Two conventions run through the page. First, a Werner state is the mixture ρ(w) = w|Φ⁺⟩⟨Φ⁺| + (1 − w)I/4, where |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 and w is a weight between 0 and 1. It models a Bell pair hit by depolarising noise, and its fidelity with |Φ⁺⟩ is F = w + (1 − w)/4 = (3w + 1)/4. Second, circuit widgets show results with q0 as the rightmost bit, as Qiskit does, and when only some qubits are measured the displayed string lists them with the highest-numbered on the left."),
        callout("What counts as an answer", "Each solution states the formula, the inputs and where each input came from: computed, chosen as an illustration, or reported by a named source. Use the same three labels in your own answers."),
      ],
    },
    {
      id: "g1",
      heading: "Entanglement as a resource",
      blocks: [
        p("Revisit the teleportation lesson, the density-matrix lesson and the Bell-states-and-CHSH lesson if this group goes badly. One shared Bell pair is called an e-bit. Teleportation uses one e-bit and two classical bits to move one qubit; superdense coding, its mirror image, uses one e-bit and one transmitted qubit to move two classical bits."),
        check(
          ["1. Alice must send 1,000 classical bits to Bob, and separately 1,000 qubits. With unlimited shared e-bits, how many qubits must travel for the first job, and how many classical bits for the second? How many e-bits does each use?", "Superdense coding carries two classical bits per transmitted qubit and consumes one e-bit each time, so 1,000 bits need 500 qubits and 500 e-bits. Teleportation carries one qubit per two classical bits and consumes one e-bit each time, so 1,000 qubits need 2,000 classical bits and 1,000 e-bits. The e-bits themselves had to be distributed beforehand by quantum transmission."],
          ["2. In superdense coding Alice encodes (c, d) = (1, 1) by applying Z and then X to her half of |Φ⁺⟩. Bob applies CNOT (Alice’s qubit as control) and then H on Alice’s qubit. Track the state and give his measurement.", "Write qubits as (A, B). Z on A gives (|00⟩ − |11⟩)/√2. X on A gives (|10⟩ − |01⟩)/√2. CNOT with A as control flips B when A = 1: (|11⟩ − |01⟩)/√2 = ((|1⟩ − |0⟩)/√2) ⊗ |1⟩. H sends (|1⟩ − |0⟩)/√2 to −|1⟩. The state is −|1⟩|1⟩: Bob reads d = 1 from A and c = 1 from B with certainty. The minus sign is a global phase. I simulated all four messages: each decodes with probability 1."],
          ["3. Alice teleports the state RY(2π/3)|0⟩. What is the probability of each of her four Bell-measurement outcomes, and what is P(1) when Bob measures after his corrections?", "RY(2π/3)|0⟩ = cos(π/3)|0⟩ + sin(π/3)|1⟩ = 0.5|0⟩ + 0.866|1⟩. Each of Alice’s four outcomes has probability 1/4, whatever the input. After the corrections Bob holds the input exactly, so P(1) = sin²(π/3) = 0.75. The first widget below reproduces both numbers."],
          ["4. Alice and Bob share a Werner pair with w = 0.9 and use it for teleportation with the usual corrections. What is the fidelity F of the pair, and what average teleportation fidelity do they get?", "F = (3w + 1)/4 = (2.7 + 1)/4 = 0.925. The average teleportation fidelity over input states is (2F + 1)/3 = (1.85 + 1)/3 = 0.95, which simplifies to (1 + w)/2. I checked this by running the protocol on the full 8 × 8 density matrix for 2,000 random input states: the average came out at 0.9500. For comparison, Derka, Bužek and Ekert give (N + 1)/(N + 2) as the best mean fidelity for estimating a qubit state from N copies, a result they attribute to Massar and Popescu. With N = 1 that is 2/3, which bounds any scheme that measures the qubit and sends Bob a classical description."],
          ["5. For a Werner pair with w = 0.6, does the partial-transpose test show entanglement, does the pair beat 2/3 in teleportation, and does it violate the CHSH inequality?", "Partial transpose: the smallest eigenvalue of the partially transposed ρ(w) is (1 − 3w)/4, which is −0.2 at w = 0.6. A negative eigenvalue proves entanglement (the next section shows why). Teleportation: (1 + w)/2 = 0.80, above 2/3. CHSH: the best value is 2√2 w = 1.697, below 2, so no violation. Entangled and useful, yet no Bell violation."],
          ["6. Two Werner pairs, one with w₁ = 0.9 between Alice and Charlie and one with w₂ = 0.8 between Charlie and Bob, are joined by entanglement swapping: Charlie makes a Bell measurement on his two qubits and sends the result to Bob, who corrects. What is the weight of the Alice–Bob pair, its CHSH value and its teleportation fidelity?", "For Werner inputs and the standard corrections, swapping multiplies weights: w = w₁w₂ = 0.72. I checked this on the full 16 × 16 density matrix, tracing out Charlie’s qubits after each of his four outcomes and applying Bob’s correction: the result has fidelity 0.79 with |Φ⁺⟩, which is (3 × 0.72 + 1)/4. CHSH: 2√2 × 0.72 = 2.036, only just above 2. Teleportation: (1 + 0.72)/2 = 0.86."],
          ["7. Entanglement swapping links two parties who never interacted. Why can Charlie not use it to send Bob a message faster than light?", "Before Bob hears Charlie’s two-bit result, his description of the Alice–Bob pair must average over Charlie’s four outcomes. I computed that average for two perfect input pairs: it is exactly I/4, the maximally mixed two-qubit state, with no correlation at all. The correlation exists only conditioned on the result, and the result travels by an ordinary channel."]
        ),
      ],
    },
    {
      id: "thresholds",
      heading: "Three thresholds on one noisy pair",
      blocks: [
        p("Problems 4 to 6 used three tests on the same family of states. Deriving them side by side shows that entanglement is not one bar but several, each set by what you want the pair to do."),
        example(
          "Deriving the thresholds for ρ(w)",
          "Why partial transposition detects entanglement. A separable state is a mixture Σᵢ pᵢ αᵢ ⊗ βᵢ of product states. Transposing the second factor gives Σᵢ pᵢ αᵢ ⊗ βᵢᵀ, and each βᵢᵀ is still a valid density matrix, so the result has no negative eigenvalue. A negative eigenvalue after partial transposition therefore rules out separability.",
          "Applying it. Write ρ(w) in the basis |00⟩, |01⟩, |10⟩, |11⟩. The diagonal is ((1 + w)/4, (1 − w)/4, (1 − w)/4, (1 + w)/4) and the only off-diagonal entries are w/2 between |00⟩ and |11⟩. Partial transposition on the second qubit moves the w/2 to the |01⟩–|10⟩ corner, giving the block [[(1 − w)/4, w/2], [w/2, (1 − w)/4]] with eigenvalues (1 − w)/4 ± w/2. The smaller, (1 − 3w)/4, is negative exactly when w > 1/3.",
          "Teleportation. With the standard corrections the output is the input with weight w and the maximally mixed state otherwise, so the average fidelity is w × 1 + (1 − w) × 1/2 = (1 + w)/2. This exceeds 2/3 exactly when w > 1/3.",
          "CHSH. The correlations of ρ(w) are ⟨XX⟩ = w, ⟨YY⟩ = −w and ⟨ZZ⟩ = w. With Alice measuring Z and X and Bob measuring (Z + X)/√2 and (Z − X)/√2, the CHSH sum is 4 × w/√2 = 2√2 w. A numerical search over all measurement directions for w = 0.9, 3,000 random starts each refined locally, found no value above 2.5456 = 2√2 × 0.9. So the threshold is w > 1/√2 = 0.7071.",
          "I computed all three in NumPy for w from 0.3 to 1; they match the closed forms to four decimal places.",
          "Reading the result: between w = 1/3 and w = 0.7071 a pair is provably entangled and beats classical teleportation, yet fails this Bell test."
        ),
        table(
          ["Weight w", "Fidelity F", "Partial-transpose min", "Best CHSH", "Teleportation fidelity"],
          [
            ["1.00", "1.000", "−0.500", "2.828", "1.000"],
            ["0.90", "0.925", "−0.425", "2.546", "0.950"],
            ["0.80", "0.850", "−0.350", "2.263", "0.900"],
            ["0.7071", "0.780", "−0.280", "2.000", "0.854"],
            ["0.60", "0.700", "−0.200", "1.697", "0.800"],
            ["1/3", "0.500", "0.000", "0.943", "0.667"],
            ["0.30", "0.475", "+0.025", "0.849", "0.650"],
          ],
          "Werner-pair thresholds, computed in NumPy 2.5.3. Entanglement is proved when the partial-transpose minimum is negative, a CHSH violation needs more than 2, and a teleportation advantage needs more than 0.667."
        ),
      ],
    },
    {
      id: "g2",
      heading: "Links and networks",
      blocks: [
        p("Revisit the networking-fundamentals and photonic-qubits lessons if this group goes badly. The loss figure used throughout is 0.16 dB per kilometre, the value Yin and colleagues give in their abstract for commercial telecom fibre when they compare it with their satellite link. A loss of x decibels leaves a fraction 10^(−x/10)."),
        check(
          ["8. At 0.16 dB/km, what fraction of photons survives 25 km, 50 km and 100 km? Over what length is exactly half lost?", "Loss is 0.16L dB, so the surviving fraction is 10^(−0.016L): 0.398 at 25 km, 0.158 at 50 km and 0.0251 at 100 km. Half survive when 0.016L = log₁₀2 = 0.30103, so L = 18.8 km. The rule of thumb that 3 dB means one half gives 18.75 km, close but not exact, because 3 dB is a factor of 0.501, not 0.5."],
          ["9. A source halfway along a 1,200 km fibre sends one photon of each entangled pair in each direction. What fraction of pairs arrives whole? With an illustrative source of 10⁹ pairs per second, how long between delivered pairs?", "Each photon crosses 600 km, 96 dB, so both together lose 192 dB: the pair survives with probability 10^(−19.2) = 6.31 × 10⁻²⁰. At 10⁹ pairs per second that is 6.31 × 10⁻¹¹ pairs per second, one pair every 1.58 × 10¹⁰ seconds, about 502 years. The source rate is my illustration; a source a thousand times faster still leaves half a year between pairs."],
          ["10. Yin and colleagues state in their abstract that their satellite link, distributing pairs to two stations 1,203 km apart, had an effective efficiency more than 12 orders of magnitude higher than direct bidirectional transmission through fibre at 0.16 dB/km. Reading that baseline as the 600 km plus 600 km fibre of problem 9, what lower bound does it put on the satellite link’s pair efficiency, and what pair rate would the illustrative 10⁹-per-second source give?", "Twelve orders of magnitude above 6.31 × 10⁻²⁰ is 6.31 × 10⁻⁸. At 10⁹ pairs per second that is about 63 delivered pairs per second, against one pair in five centuries through fibre. The two-halves reading of the baseline is mine and the abstract says only more than 12 orders, so 6.3 × 10⁻⁸ is a floor under that reading."],
          ["11. The same abstract reports a Bell (CHSH) value of 2.37 ± 0.09. How many standard errors is that above the classical bound of 2? If the delivered pairs were Werner states, what weight w would give S = 2.37?", "(2.37 − 2)/0.09 = 4.1 standard errors. For a Werner state S = 2√2 w, so w = 2.37/2.828 = 0.838. The Werner model is my assumption; the abstract gives no state fidelity."],
          ["12. A chain of n links, each delivering a Werner pair with w = 0.95, is joined by perfect swaps. What is the largest n for which the end-to-end pair still violates CHSH, and the largest for which it still beats 2/3 in teleportation? Repeat the CHSH question for w = 0.99.", "The end-to-end weight is wⁿ. CHSH needs wⁿ > 0.7071: 0.95⁶ = 0.735 passes and 0.95⁷ = 0.698 fails, so six links. Teleportation needs wⁿ > 1/3: 0.95²¹ = 0.341 passes and 0.95²² = 0.324 fails, so 21 links. With w = 0.99, 0.99³⁴ = 0.711 passes and 0.99³⁵ = 0.703 fails, so 34 links. The decay is exponential either way, so swapping alone cannot carry a pair across a long chain: some step must raise the fidelity along the way."],
        ),
      ],
    },
    {
      id: "g3",
      heading: "Error correction across levels",
      blocks: [
        p("Revisit the error-correction, stabilizer-formalism and surface-code lessons if this group goes badly. The surface-code numbers come from Google Quantum AI’s paper Quantum error correction below the surface code threshold: its abstract reports Λ = 2.14 ± 0.02, a distance-7 memory on 101 qubits with 0.143% ± 0.003% logical error per cycle, and a distance-5 real-time decoder with 63 µs average latency at a 1.1 µs cycle. The full paper gives 2d² − 1 qubits per logical qubit (49 data and 48 measure qubits at d = 7, plus 4 leakage-removal qubits) and, for its neural-network decoder, 6.50 × 10⁻³ per cycle at d = 3 and 3.03 × 10⁻³ at d = 5."),
        check(
          ["13. A non-degenerate code that encodes one logical qubit in n physical qubits and corrects every error on up to t qubits must give each such error its own syndrome. With n − 1 stabilizer generators there are 2^(n−1) syndromes, and counting X, Y or Z on each affected qubit gives the quantum Hamming bound 2^(n−1) ≥ Σⱼ₌₀ᵗ C(n, j)3ʲ. What is the smallest n for t = 1?", "For t = 1 the bound reads 2^(n−1) ≥ 1 + 3n. n = 3: 4 against 10, fails. n = 4: 8 against 13, fails. n = 5: 16 against 16, holds with equality. So five qubits is the minimum for a non-degenerate single-error-correcting code, and such a code uses every syndrome value. Laflamme, Miquel, Paz and Zurek describe exactly this in their abstract: one logical qubit in five, the minimal number, with sixteen alternatives (no error plus fifteen one-qubit errors) told apart by measuring four extra qubits, and 2⁴ = 16."],
          ["14. Using the same bound, what is the smallest n allowed for t = 2?", "Now 2^(n−1) ≥ 1 + 3n + 9n(n − 1)/2. n = 9: 256 against 352, fails. n = 10: 512 against 436, holds. So the bound allows n = 10 and forbids anything smaller for a non-degenerate code. The bound is necessary only: it does not promise a ten-qubit two-error code, and degenerate codes, where different errors act identically on the code space, escape the count."],
          ["15. A code of distance d corrects t = ⌊(d − 1)/2⌋ arbitrary errors. Give t and the surface-code qubit count 2d² − 1 for d = 3, 5, 7 and 9. Why does Google’s distance-7 device have 101 qubits rather than 97?", "d = 3: t = 1, 17 qubits. d = 5: t = 2, 49 qubits. d = 7: t = 3, 97 qubits. d = 9: t = 4, 161 qubits. The count is d² data qubits plus d² − 1 measure qubits. The paper’s distance-7 memory adds 4 leakage-removal qubits, which are not part of the 2d² − 1 count, giving 97 + 4 = 101."],
          ["16. From the paper’s per-cycle logical error rates 6.50 × 10⁻³ (d = 3), 3.03 × 10⁻³ (d = 5) and 1.43 × 10⁻³ (d = 7), compute the two suppression ratios and their geometric mean. How does this compare with the reported Λ = 2.14 ± 0.02?", "6.50/3.03 = 2.145 and 3.03/1.43 = 2.119. The geometric mean is √(6.50/1.43) = 2.132, about 0.01 below 2.14 and inside the quoted ±0.02. Two cautions: the d = 3 and d = 5 values are for one decoder (another gives slightly higher rates), and the reported Λ comes from the paper’s own fit, not my three-point ratio."],
          ["17. With 0.143% logical error per cycle and, as an illustration, the 1.1 µs cycle time the abstract gives for its real-time decoding run, after how many cycles has the memory’s chance of having failed reached 50%? What is the chance it survives 1,000 cycles?", "Survival after k cycles is (1 − 0.00143)ᵏ. Setting this to 0.5 gives k = ln 0.5 / ln 0.99857 = 484 cycles, about 0.53 ms at 1.1 µs per cycle. Survival over 1,000 cycles is 0.99857¹⁰⁰⁰ = 0.239. A useful computation runs for many millions of cycles, which is why distance has to grow."],
          ["18. Suppose, as an illustration only, that Λ stayed at 2.14 for every step d → d + 2 beyond 7. What distance would bring the logical error per cycle below 10⁻⁹, and how many qubits would one such logical qubit use?", "From 1.43 × 10⁻³ at d = 7 you need 2.14ᵏ > 1.43 × 10⁶, so k > ln(1.43 × 10⁶)/ln 2.14 = 18.6, and k = 19 steps. That gives d = 7 + 38 = 45, a rate of 7.5 × 10⁻¹⁰ (at d = 43 it would still be 1.6 × 10⁻⁹), and 2 × 45² − 1 = 4,049 qubits for one logical qubit. No experiment has shown Λ holding over that range; the worked fault-tolerance lesson builds a full estimate with stated assumptions instead of a straight extrapolation."],
        ),
      ],
    },
    {
      id: "g4",
      heading: "Cryptography by the numbers",
      blocks: [
        p("Revisit the Shor’s algorithm lesson, the post-quantum cryptography lesson and the quantum cryptography lesson if this group goes badly. NIST’s announcement of 13 August 2024 names three finished standards: FIPS 203 (ML-KEM, from CRYSTALS-Kyber) for general encryption by key encapsulation, FIPS 204 (ML-DSA, from CRYSTALS-Dilithium) for signatures, and FIPS 205 (SLH-DSA, from SPHINCS+) as a backup signature method."),
        check(
          ["19. FIPS 203 gives the encapsulation key as 384k + 32 bytes, the decapsulation key as 768k + 96 bytes and the ciphertext as 32(d_u k + d_v) bytes, with (k, d_u, d_v) = (2, 10, 4), (3, 10, 4) and (4, 11, 5) for ML-KEM-512, ML-KEM-768 and ML-KEM-1024. Compute all nine sizes.", "ML-KEM-512: 384 × 2 + 32 = 800, 768 × 2 + 96 = 1,632, 32 × (20 + 4) = 768. ML-KEM-768: 1,184, 2,400 and 32 × (30 + 4) = 1,088. ML-KEM-1024: 1,568, 3,168 and 32 × (44 + 5) = 1,568. All nine agree with Table 3 of FIPS 203, which also lists a 32-byte shared secret for every set."],
          ["20. In a key exchange with ML-KEM-768, one side sends an encapsulation key and the other returns a ciphertext. How many bytes cross the wire, and how does that compare with RSA-2048, where a public modulus and a ciphertext are each 2,048 bits?", "1,184 + 1,088 = 2,272 bytes. For RSA-2048, 2,048 bits is 256 bytes each way, 512 bytes in total. The ratio is 2,272/512 = 4.4. Over a million exchanges that is 2.27 GB against 0.51 GB of key material, before certificates, signatures and protocol overhead."],
          ["21. Gidney and Ekerå’s 2019 abstract gives, for an n-bit RSA modulus, 3n + 0.002n lg n logical qubits, 0.3n³ + 0.0005n³ lg n Toffoli gates and a measurement depth of 500n² + n² lg n, assuming a 10⁻³ physical gate error, a 1 µs surface-code cycle and a 10 µs reaction time. Evaluate these for n = 2,048.", "lg 2,048 = 11. Logical qubits: 6,144 + 0.002 × 2,048 × 11 = 6,144 + 45 = 6,189. Toffolis: 2,048³ = 8.59 × 10⁹, so 0.3 × 8.59 × 10⁹ + 0.0005 × 8.59 × 10⁹ × 11 = 2.58 × 10⁹ + 4.7 × 10⁷ = 2.62 × 10⁹. Measurement depth: 500 × 4.19 × 10⁶ + 4.19 × 10⁶ × 11 = 2.14 × 10⁹. The 20 million physical qubits and 8 hours in the paper’s title come from turning these logical counts into a physical layout, which the abstract does not spell out."],
          ["22. Gidney’s 2025 abstract states that a 2048-bit RSA integer could be factored in less than a week with less than a million noisy qubits, under a 0.1% uniform gate error, a 1 µs cycle and a 10 µs reaction time, against 20 million qubits and 8 hours in 2019. Compare the two by qubit count, run time and the product of the two.", "Qubits fall by a factor of 20. Run time rises from 8 hours to at most 168 hours, a factor of at most 21. The products are 2 × 10⁷ × 28,800 s = 5.76 × 10¹¹ qubit-seconds in 2019 and at most 10⁶ × 604,800 s = 6.05 × 10¹¹ in 2025, so the new bound is about 1.05 times the 2019 figure. The new estimate trades time for space; the abstract credits the longer run time mainly to more Toffoli gates and fewer magic-state factories."],
          ["23. Bennett and Brassard showed that an eavesdropper who measures and resends every photon causes disagreements in 1/4 of the bits that Alice and Bob later compare in matching bases. How many compared bits make the chance of missing that attack below 10⁻⁶?", "Each compared bit reveals the attack with probability 1/4, so the attack stays hidden with probability 0.75ᵏ. 0.75⁴⁸ = 1.007 × 10⁻⁶, just above the target, and 0.75⁴⁹ = 7.55 × 10⁻⁷, below it. So 49 bits."],
          ["24. The reprinted BB84 paper records where it was first presented. Where, and what are its four polarisation states and two bases?", "It was presented at the International Conference on Computers, Systems and Signal Processing in Bangalore, India, on 10 to 12 December 1984. It uses photons polarised at 0°, 45°, 90° and 135°: the rectilinear basis (0° and 90°) and the diagonal basis (45° and 135°), which it calls conjugate, so that a photon prepared in one basis gives a random result when measured in the other. That conjugacy is the source of problem 23’s 1/4: a wrong basis half the time, then a wrong bit half of those times."]
        ),
      ],
    },
    {
      id: "g5",
      heading: "Simulation and complexity",
      blocks: [
        p("Revisit the Clifford-group, stabilizer-formalism and complexity lessons if this group goes badly; the state-vector simulator project builds the general simulator priced in problem 25. The stabilizer facts come from Aaronson and Gottesman’s Improved simulation of stabilizer circuits. Their full paper stores a state as a tableau of 2n rows of 2n + 1 bits, simulates each CNOT, Hadamard and phase gate in O(n) time and each measurement in O(n²), and their abstract describes a program, CHP, that handles thousands of qubits easily."),
        check(
          ["25. At 16 bytes per complex amplitude, how much memory does a general 50-qubit state vector take? A 1,000-qubit one?", "2⁵⁰ × 16 bytes = 1.80 × 10¹⁶ bytes, which is 18.0 petabytes or exactly 16 pebibytes. For 1,000 qubits the count is 2¹⁰⁰⁰ × 16 bytes, about 10³⁰² bytes, a number with no meaning as storage."],
          ["26. How many bits does the Aaronson–Gottesman tableau need for 50 qubits, 1,000 qubits and a million qubits?", "2n(2n + 1) bits. n = 50: 10,100 bits, 1,262.5 bytes. n = 1,000: 4,002,000 bits, about 500 kB. n = 10⁶: 4.0 × 10¹² bits, 500 GB."],
          ["27. Using the paper’s O(n) per gate and O(n²) per measurement, roughly compare the work for a 1,000-qubit GHZ circuit (one H, 999 CNOTs, then 1,000 measurements).", "Gates: about 1,000 gates × n = 10⁶ elementary steps. Measurements: 1,000 × n² = 10⁹ steps. Measurements dominate a thousandfold, and the total is polynomial. A GHZ state on 1,000 qubits is entangled across every cut, yet it is cheap to simulate."],
          ["28. Which of the three widget circuits below are stabilizer circuits, and what does that say about them?", "Superdense coding and entanglement swapping use only H, X, Z, CNOT and CZ, all Clifford gates, so both are stabilizer circuits that a tableau simulates efficiently at any size. The teleportation widget prepares its message with RY(2π/3), which is not a Clifford gate; everything after the preparation is Clifford. Useful protocols, but no evidence of computational speed-up: entanglement alone does not make a computation hard to simulate."],
        ),
      ],
    },
    {
      id: "g6",
      heading: "Checking claims",
      blocks: [
        p("These problems use everything above to test statements of the kind found in press releases and abstracts. The lessons on judging advantage claims and reading research papers develop the method in full; here the claims are invented unless a source is named."),
        check(
          ["29. A vendor claims a 1,000 km quantum key distribution link over fibre at 0.16 dB/km with no repeaters, trusted nodes or satellite. Check it with a 10⁹ pulses-per-second source and a perfect detector.", "The loss is 160 dB, a transmission of 10⁻¹⁶. At 10⁹ pulses per second that is 10⁻⁷ detections per second, one every 10⁷ seconds, or 116 days, before any sifting, error correction or detector noise. Ask which of lower-loss fibre, intermediate nodes or a satellite the claim leaves out."],
          ["30. A paper reports a CHSH value of 2.10 ± 0.08 for pairs sent over a network. Is that a convincing Bell violation, and what Werner weight would it suggest?", "(2.10 − 2)/0.08 = 1.25 standard errors above 2, too few to claim a violation with confidence; compare problem 11, where 2.37 ± 0.09 was 4.1 standard errors. Under the Werner model the central value suggests w = 2.10/2.828 = 0.742, and the threshold table says such a pair is still entangled. A weak violation is not evidence against entanglement."],
          ["31. An article states that RSA-2048 will fall to a quantum computer with one million qubits. Using problems 21 and 22, what is missing?", "The run time and the error model. Gidney’s 2025 abstract pairs less than a million noisy qubits with less than a week of running, a 0.1% uniform gate error, 1 µs cycles and a 10 µs reaction time. A machine that matches the qubit count but not the error rate or speed does not meet the estimate. And the estimate states resources that would suffice under those assumptions, not that such a machine exists."],
          ["32. Combine problems 6, 12 and 17: a network stores each half of a pair in a memory like Google’s distance-7 device while waiting for the next link. Why does problem 17’s lifetime matter for problem 12’s chain?", "Swapping needs both neighbouring links to be ready at once, so pairs wait in memory, and a memory that fails with probability 0.143% per cycle has about a 50% chance of having failed after 484 cycles. Any wait longer than that ruins the pair however good the swap. Worked problem A below puts numbers on the waiting time."]
        ),
      ],
    },
    {
      id: "worked",
      heading: "Three worked problems in full",
      blocks: [
        p("The short problems test one connection each. These three make several connections in a row, the way a design question or a referee report would."),
        example(
          "A. A two-link entanglement network, with and without memory",
          "Setup: Alice and Bob are 100 km apart with a node, Charlie, in the middle. Each 50 km link has a pair source at its midpoint, so each photon crosses 25 km, and arriving pairs are Werner states with w = 0.97 (an illustrative value).",
          "Per-attempt success of one link: each photon loses 25 × 0.16 = 4 dB, so the pair loses 8 dB and survives with p = 10^(−0.8) = 0.158.",
          "Without memory, Charlie can swap only when both links succeed in the same attempt: probability p² = 0.0251, one success per 39.8 attempts on average. That equals the 100 km direct-fibre figure of problem 8: splitting a link buys nothing if nothing can wait.",
          "With memory that holds a pair indefinitely, the wait is until both links have succeeded at least once. The expected number of attempts is 2/p − 1/(1 − (1 − p)²) = 12.62 − 3.44 = 9.19, which I confirmed with 200,000 simulated trials (mean 9.18). That is 4.3 times faster than without memory.",
          "Quality: the swapped pair has w = 0.97² = 0.9409, fidelity 0.956, CHSH 2√2 × 0.9409 = 2.661 and teleportation fidelity 0.970.",
          "The catch: if each node’s memory were a logical qubit failing at 0.143% per cycle and an attempt took 100 cycles (an illustrative figure), 9.19 attempts would mean about 900 cycles of storage, past the 484-cycle half-life of problem 17."
        ),
        example(
          "B. Why five, and what two errors would cost",
          "Question: how small can a non-degenerate code be that corrects any error on one qubit, and on two?",
          "Each correctable error needs its own syndrome. For one logical qubit in n physical qubits there are n − 1 stabilizer generators, hence 2^(n−1) syndromes.",
          "Errors on at most one qubit: 1 + 3n of them. The first n with 2^(n−1) ≥ 1 + 3n is n = 5, where both sides equal 16.",
          "Errors on at most two: 1 + 3n + 9n(n − 1)/2. The first n that fits is n = 10, where 512 ≥ 436.",
          "Laflamme and colleagues’ five-qubit code meets the first bound with nothing to spare. The second bound only rules sizes out: it shows that a non-degenerate two-error code needs at least ten qubits, not that one with ten exists.",
          "Compare the surface code of problem 15, which spends 49 qubits on t = 2 at distance 5, nearly five times the bound’s floor of ten. The surface-code lesson explains what that extra cost buys."
        ),
        table(
          ["n", "2^(n−1)", "Errors to label, t = 1", "Fits?", "Errors to label, t = 2", "Fits?"],
          [
            ["3", "4", "10", "No", "37", "No"],
            ["4", "8", "13", "No", "67", "No"],
            ["5", "16", "16", "Yes", "106", "No"],
            ["7", "64", "22", "Yes", "211", "No"],
            ["9", "256", "28", "Yes", "352", "No"],
            ["10", "512", "31", "Yes", "436", "Yes"],
          ],
          "The quantum Hamming bound for one encoded qubit, computed in NumPy 2.5.3."
        ),
        example(
          "C. From a Shor estimate to a clock and a calendar",
          "Question: what do Gidney’s 2025 bounds mean in surface-code cycles, and what logical error rate would such a run need?",
          "Less than a week at a 1 µs cycle is fewer than 7 × 24 × 3,600 / 10⁻⁶ = 6.05 × 10¹¹ cycles.",
          "The 2019 run of 8 hours was 2.88 × 10¹⁰ cycles at the same cycle time, 21 times fewer.",
          "Suppose, as an illustration, that about 6 × 10³ logical qubits (problem 21’s 2019 count, as a stand-in) must all survive about 6 × 10¹¹ cycles with a 10% total chance of any failure. The per-qubit, per-cycle logical error would need to be about 0.1/(6 × 10³ × 6 × 10¹¹) = 2.8 × 10⁻¹⁷. Problem 18’s 10⁻⁹ is nowhere near enough for this job.",
          "The fault-tolerant resource estimate lesson does the full accounting, with factories and routing."
        ),
      ],
    },
    {
      id: "run",
      heading: "Run three of the protocols",
      blocks: [
        p("The widget simulator applies only unitary gates and has no mid-circuit measurement, so the teleportation and swapping circuits use the deferred-measurement form: the classically controlled corrections become controlled gates acting before the final readout. The statistics are the same. Predict before you run."),
        circuit({
          title: "Teleporting RY(2π/3)|0⟩ with deferred measurement",
          n: 3,
          cols: [
            [g.RY(0, TELE), g.H(1)],
            [g.CX(1, 2)],
            [g.CX(0, 1)],
            [g.H(0)],
            [g.CX(1, 2)],
            [g.CZ(0, 2)],
          ],
          measure: [2],
          shots: 1024,
          predict: "q0 holds the message cos(π/3)|0⟩ + sin(π/3)|1⟩, and q1 and q2 share a Bell pair. After Alice’s CNOT and H, the CNOT from q1 and the CZ from q0 play the roles of Bob’s X and Z corrections. Only Bob’s qubit q2 is measured. What fraction of shots should read 1? (Problem 3.)",
          explain: "q2 reads 1 with probability 0.75 and 0 with probability 0.25, the message’s own statistics. Measuring all three qubits gives each pattern of q1 q0 a total probability of 0.25 (0.0625 + 0.1875), so Alice’s outcomes reveal nothing about the message. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Entanglement swapping: q0 and q3 end up as a Bell pair",
          n: 4,
          cols: [
            [g.H(0), g.H(2)],
            [g.CX(0, 1), g.CX(2, 3)],
            [g.CX(1, 2)],
            [g.H(1)],
            [g.CX(2, 3)],
            [g.CZ(1, 3)],
          ],
          measure: [0, 3],
          shots: 1024,
          predict: "Two Bell pairs are made, (q0, q1) and (q2, q3). Charlie holds q1 and q2 and makes a Bell measurement (CNOT then H); the controlled X and Z on q3 are Bob’s corrections. Only q0 and q3 are measured, shown as q3 q0. They never interacted. Which outcomes appear? (Problems 6 and 7.)",
          explain: "Only 00 and 11 appear, each with probability 0.5: q0 and q3 are perfectly correlated. Adding H on both before measuring still gives only 00 and 11, so the correlation holds in the X basis too, as it must for |Φ⁺⟩. Every gate here is Clifford. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Superdense coding: sending the two bits c = 1, d = 0",
          n: 2,
          cols: [
            [g.H(0)],
            [g.CX(0, 1)],
            [g.X(0)],
            [g.CX(0, 1)],
            [g.H(0)],
          ],
          shots: 1024,
          predict: "q0 is Alice’s half of the e-bit and q1 is Bob’s. Alice encodes c = 1 with X and d = 0 by not applying Z, then sends q0. Bob decodes with CNOT and H; q1 gives c and q0 gives d. The display shows q1 q0. What string appears? (Problems 1 and 2.)",
          explain: "Every shot reads 10: q1 = 1 is c and q0 = 0 is d. Adding Z on q0 after the X gives 11; leaving out the X gives 00, or 01 with Z alone. Read the string the wrong way round and you decode (0, 1), the usual slip. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "wrong-answers",
      heading: "Typical wrong answers and what they reveal",
      blocks: [
        p("These are the wrong answers I would expect, with the step that most likely produced each: my own judgement, not data from a study of learners."),
        table(
          ["Problem", "Typical wrong answer", "Likely cause"],
          [
            ["4", "0.925", "Gave the pair fidelity F instead of the teleportation fidelity (2F + 1)/3"],
            ["5", "Not entangled, because no CHSH violation", "Treated a Bell violation as the test for entanglement"],
            ["6", "w = 0.85", "Averaged the two weights instead of multiplying them"],
            ["9", "One pair every few seconds", "Applied the 600 km loss to one photon only"],
            ["13", "n = 3", "Counted only bit flips, so 1 + n instead of 1 + 3n"],
            ["15", "101 = 2 × 7² − 1", "Missed the 4 leakage-removal qubits outside the code"],
            ["19", "Ciphertext 1,184 for ML-KEM-768", "Used the encapsulation-key formula for the ciphertext"],
            ["23", "k = 4", "Took 1/4 as the miss probability instead of 3/4"],
          ],
          "Wrong answers and their usual causes."
        ),
        p("Look at problem 6 as an example. Averaging w₁ = 0.9 and w₂ = 0.8 gives 0.85, which sounds reasonable and leads to a confident CHSH value of 2.40. The true weight is 0.72 and the true value 2.036, barely a violation. The error is a wrong model, not a slip: each swap passes on the noise of both links."),
        h3("Three checks before you accept any answer here"),
        ul(
          "Range: a probability, fidelity or Werner weight outside 0 to 1, or a CHSH value above 2√2 = 2.828, is wrong whatever the method.",
          "Direction: more distance, more swaps or more cycles must make things worse; if your number improves, a sign or an exponent is reversed.",
          "Source: say whether each input was computed, chosen as an illustration or reported by a named source. An answer that mixes the three without saying so cannot be checked by anyone else."
        ),
      ],
    },
    {
      id: "close",
      heading: "Where to go next",
      blocks: [
        p("If most of these came out right, you can move a number from one lesson into another and know what it means when it arrives. The projects are the natural next step. The BB84 simulation project turns problem 23 into a working key-distillation pipeline, the surface-code simulation project produces its own version of problem 16’s ratios, and the fault-tolerant resource estimate lesson does problem 18 and worked problem C properly."),
        p("If one group went badly, return to the lessons named in its opening line and try the group again a few days later, without looking at the solutions first."),
      ],
    },
  ],
  refs: [
    { title: "Satellite-based entanglement distribution over 1200 kilometers", url: "https://arxiv.org/abs/1707.01339", publisher: "J. Yin et al., arXiv:1707.01339 (Science 356, 1140, 2017)", note: "Opened 22 December 2026. Abstract checked: entangled pairs sent from a satellite to two ground stations 1,203 km apart; Bell value 2.37 ± 0.09; effective link efficiency more than 12 orders of magnitude higher than direct bidirectional transmission through telecom fibre with 0.16 dB/km loss." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687", note: "Opened 22 December 2026, abstract and full text (arxiv.org/pdf/2408.13687). Abstract: Λ = 2.14 ± 0.02; distance-7 memory on 101 qubits at 0.143% ± 0.003% per cycle; 2.4 ± 0.3 beyond the best physical qubit; distance-5 real-time decoding with 63 µs average latency and a 1.1 µs cycle. Full text: 2d² − 1 qubits per logical qubit, 49 data plus 48 measure plus 4 leakage-removal qubits at d = 7, and neural-network-decoder rates of 6.50 × 10⁻³ (d = 3) and 3.03 × 10⁻³ (d = 5) per cycle." },
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "C. H. Bennett and G. Brassard, arXiv:2003.06557 (reprint of the 1984 paper)", note: "Opened 22 December 2026, full text (arxiv.org/pdf/2003.06557). Checked: presented at the International Conference on Computers, Systems and Signal Processing, Bangalore, 10 to 12 December 1984; photons polarised at 0°, 45°, 90° and 135° in two conjugate bases; a measure-and-resend eavesdropper induces disagreement in 1/4 of the photons later re-measured in the original basis." },
    { title: "NIST Releases First 3 Finalized Post-Quantum Encryption Standards", url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards", publisher: "National Institute of Standards and Technology", note: "Opened 22 December 2026. Checked: dated 13 August 2024; FIPS 203 (ML-KEM, from CRYSTALS-Kyber) for general encryption, FIPS 204 (ML-DSA, from CRYSTALS-Dilithium) for signatures, FIPS 205 (SLH-DSA, from SPHINCS+) as a backup signature method." },
    { title: "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard", url: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf", publisher: "National Institute of Standards and Technology", note: "Opened 22 December 2026. Checked: size formulas 384k + 32 (encapsulation key), 768k + 96 (decapsulation key) and 32(d_u k + d_v) (ciphertext); Table 2 values of k, d_u and d_v for the three parameter sets; Table 3 sizes (800/1,632/768, 1,184/2,400/1,088 and 1,568/3,168/1,568 bytes, with a 32-byte shared secret); security categories 1, 3 and 5." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/abs/1905.09749", publisher: "C. Gidney and M. Ekerå, arXiv:1905.09749", note: "Opened 22 December 2026. Abstract checked: 10⁻³ physical gate error, 1 µs surface-code cycle, 10 µs reaction time; 3n + 0.002n lg n logical qubits, 0.3n³ + 0.0005n³ lg n Toffolis and 500n² + n² lg n measurement depth. The 20 million qubits and 8 hours appear in the title, not in the abstract." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "C. Gidney, arXiv:2505.15917 (May 2025)", note: "Opened 22 December 2026. Abstract checked: less than a million noisy qubits and less than a week, against 20 million qubits and 8 hours in 2019; 0.1% uniform gate error, 1 µs cycle, 10 µs reaction time; the longer run time attributed mainly to more Toffoli gates and fewer magic-state factories." },
    { title: "Improved simulation of stabilizer circuits", url: "https://arxiv.org/abs/quant-ph/0406196", publisher: "S. Aaronson and D. Gottesman, arXiv:quant-ph/0406196", note: "Opened 22 December 2026, abstract and full text (arxiv.org/pdf/quant-ph/0406196). Checked: a tableau of 2n rows of 2n + 1 bits (destabilizers and stabilizers, each with a phase bit); O(n) time per CNOT, Hadamard or phase gate and O(n²) per measurement; the CHP program handles thousands of qubits easily." },
    { title: "Perfect quantum error correcting code", url: "https://arxiv.org/abs/quant-ph/9602019", publisher: "R. Laflamme, C. Miquel, J. P. Paz and W. H. Zurek, arXiv:quant-ph/9602019", note: "Opened 22 December 2026. Abstract checked: one qubit encoded in five, described as the minimal number; sixteen alternatives (no error plus fifteen one-qubit errors) identified by measuring four extra qubits." },
    { title: "Universal algorithm for optimal estimation of quantum states from finite ensembles", url: "https://arxiv.org/abs/quant-ph/9707028", publisher: "R. Derka, V. Bužek and A. K. Ekert, arXiv:quant-ph/9707028", note: "Opened 22 December 2026, full text (arxiv.org/pdf/quant-ph/9707028). Checked: for spin-1/2 the optimal mean fidelity from N copies is (N + 1)/(N + 2), attributed to Massar and Popescu; N = 1 gives the 2/3 classical teleportation benchmark used here (my arithmetic)." },
  ],
};
