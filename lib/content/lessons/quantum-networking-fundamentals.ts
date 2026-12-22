import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const networkingLesson: Lesson = {
  slug: "quantum-networking-fundamentals",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Networking Fundamentals",
  seoTitle: "Quantum Networking Explained: Photon Loss, Entanglement Swapping, Purification, Repeaters and the Six Stages of a Quantum Internet",
  description:
    "How quantum networks work and why they are hard: fibre loss with computed numbers, the Micius satellite link checked against its own dB figures, entanglement swapping as a runnable circuit, Werner-state fidelity along a chain, the BBPSSW purification step, a repeater toy model with exact waiting times, the three-node Delft network, remote CNOT gates and the six stages of the quantum internet.",
  intro: [
    "A quantum network moves quantum information between places. That one ability would let two parties share keys whose security rests on physics, let small quantum processors act together, and let distant labs share entanglement. Every one of these uses needs the same raw material: Bell pairs shared between distant nodes.",
    "Classical networks beat loss by copying and amplifying signals. Quantum networks cannot, because an unknown qubit cannot be copied. This lesson works out what replaces amplification. We compute how fast photons vanish in fibre, check the Micius satellite numbers against the attenuation the authors report, run entanglement swapping as a circuit, follow fidelity down a chain of swaps, compute one round of entanglement purification exactly, and build a repeater model whose waiting times are computed rather than guessed.",
    "You need the entanglement lesson, the Bell-states and CHSH lesson, and the density-matrix lesson in this level. The entropy lesson in this level treats entanglement measures for Werner states in depth; here we use Werner states only as a noise model. The teleportation and cryptography lessons in Level 7 build on this one.",
  ],
  youWillLearn: [
    "Why quantum signals cannot be amplified, and how fibre loss grows with distance, with numbers for three fibre specifications.",
    "What the Micius satellite experiment measured, and how its 12-orders-of-magnitude claim follows from its reported attenuation.",
    "How entanglement swapping works, checked with amplitudes and with a four-qubit circuit you can run.",
    "How fidelity decays along a chain of swaps, and how one round of BBPSSW purification raises it.",
    "Why repeaters need memories, using a toy model with exact expected waiting times.",
    "What the three-node Delft network achieved, read from its full text, and what its rates mean for remote gates.",
    "The six stages of the quantum internet roadmap, and where real experiments sit.",
  ],
  prerequisites: [
    { slug: "entanglement", title: "Entanglement" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
    { slug: "density-matrices-mixed-states", title: "Density Matrices & Mixed States" },
    { slug: "entropy-and-entanglement-measures", title: "Entropy and Entanglement Measures" },
  ],
  next: [
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "quantum-channels-and-kraus-operators", title: "Quantum Channels and Kraus Operators" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site (NumPy 2.5.3). The circuit widgets are QuantumAtlas simulations of noiseless unitary circuits. Each reference was opened on 22 December 2026, and its note says what was checked there. Experimental and hardware figures are the authors’ reported values at the date of their paper; the fibre figures are the manufacturer’s specification.",
  sections: [
    {
      id: "why",
      heading: "Why build a quantum network",
      blocks: [
        p("Wehner, Elkouss and Hanson, in their roadmap for a quantum internet, list what networks of increasing power would allow: key distribution whose security, in their words, relies only on the laws of quantum mechanics; secure identification and position verification; blind quantum computing; longer baselines for telescopes; clock synchronisation; and, at the top stages, distributed quantum computation. We return to their stages at the end of this lesson."),
        p("All of these need one basic ability: a quantum connection between two distant places. In practice that connection is entanglement, a Bell pair with one qubit at each end. With a Bell pair and two classical bits, a qubit state can be teleported from one end to the other (we check the amplitudes later). So distributing Bell pairs is the core job of a quantum network, and the rest of this lesson is about doing that over real distances."),
        callout("Qubits that move, qubits that stay", "DiVincenzo’s 2000 paper on the physical implementation of quantum computation adds two requirements for communication to his five for computing: the ability to interconvert stationary and flying qubits, and the ability faithfully to transmit flying qubits between specified locations. He expects photons to be the flying qubit of choice. A quantum network is built from nodes that store matter qubits, joined by channels that carry photons."),
      ],
    },
    {
      id: "loss",
      heading: "The central enemy: photon loss",
      blocks: [
        p("Fibre loss is quoted in decibels per kilometre. If the loss is α dB/km, the fraction of photons that survive a length L is:"),
        math([
          "T(L) = 10^(−αL/10)",
          "loss in dB = αL,     L for a factor of 10 = 10/α km",
        ], "Transmission through fibre. With α = 0.16 dB/km the signal falls by a factor of 10 every 62.5 km."),
        p("Three loss figures appear in the sources for this lesson. Yin and colleagues, in the Micius satellite paper, use 0.16 dB/km for the best commercial telecom fibre. Corning’s product sheet for its SMF-28 Ultra fibre gives a maximum attenuation of 0.18 dB/km at 1550 nm (and 0.32 dB/km at 1310 nm). The Wehner–Elkouss–Hanson roadmap says loss for telecom-band photons can be as low as 0.2 dB/km."),
        table(
          ["Fibre loss", "Source", "Survival at 100 km", "Survival at 200 km", "Survival at 1,200 km"],
          [
            ["0.16 dB/km", "Micius paper (best commercial fibre)", "0.025", "6.3 × 10⁻⁴", "6.3 × 10⁻²⁰"],
            ["0.18 dB/km", "Corning SMF-28 Ultra, maximum at 1550 nm", "0.016", "2.5 × 10⁻⁴", "2.5 × 10⁻²²"],
            ["0.20 dB/km", "Wehner et al. roadmap", "0.010", "1.0 × 10⁻⁴", "1.0 × 10⁻²⁴"],
          ],
          "Computed from T = 10^(−αL/10). A change of 0.04 dB/km becomes a factor of 10^4.8 over 1,200 km."
        ),
        example(
          "How long does one photon take to arrive?",
          "Take α = 0.16 dB/km and L = 1,200 km. The loss is 192 dB, so T = 10^(−19.2) = 6.3 × 10⁻²⁰.",
          "Suppose, as an illustration, a source emits 10⁹ photons per second. The arrival rate is 10⁹ × 6.3 × 10⁻²⁰ = 6.3 × 10⁻¹¹ per second.",
          "That is one photon every 1.6 × 10¹⁰ seconds, about 500 years.",
          "Direct transmission over long fibre is therefore not slow but useless. Because the loss is exponential in length, no realistic speed-up of the source rescues it."
        ),
        diagram("link-loss", "Photon survival in fibre at 0.16 dB/km on a logarithmic axis, with marks at 100 km (0.025), 500 km (10⁻⁸) and 1,200 km (6 × 10⁻²⁰). The straight line is exponential loss."),
        h3("Why not amplify?"),
        p("A classical repeater receives a weak signal, regenerates it and sends it on. That works because classical bits can be copied. The roadmap paper states the quantum version plainly: qubits cannot be copied, and because they cannot be amplified, something new, such as quantum repeaters, is needed. The no-cloning lesson in Level 1 proves why copying fails."),
        h3("Loss is not only in the fibre"),
        p("Photons are also lost where matter meets light: not every emission is collected into the fibre, and detectors miss some photons. The Delft three-node experiment discussed below reports a per-attempt detection probability of 3.6 × 10⁻⁴ for one node over a 30 m fibre. In decibels that is 10 log₁₀(1/3.6 × 10⁻⁴) = 34.4 dB, the same as 215 km of fibre at 0.16 dB/km. In a laboratory network, the interfaces, not the fibre, set the loss."),
      ],
    },
    {
      id: "satellite",
      heading: "Going through space: the Micius satellite link",
      blocks: [
        p("Most of a photon’s path from orbit to the ground is near-vacuum. Yin and colleagues used this in 2017. Their full text describes the Micius satellite, 635 kg, in a Sun-synchronous orbit at about 500 km. An on-board source produced 5.9 million entangled photon pairs per second. One photon of each pair went to Delingha and the other to Lijiang, ground stations 1,203 km apart, along two downlinks whose summed length ranged from 1,600 to 2,400 km."),
        table(
          ["Quantity", "Reported value"],
          [
            ["Ground-station separation", "1,203 km"],
            ["Summed downlink length", "1,600 to 2,400 km"],
            ["Two-downlink attenuation", "64 to 82 dB"],
            ["Source rate", "5.9 million pairs per second"],
            ["Received coincidence rate", "1.1 Hz on average, signal-to-noise about 8:1"],
            ["Link time", "About 275 s per pass, once each night"],
            ["Bell (CHSH) value", "2.37 ± 0.09, under strict Einstein locality conditions"],
          ],
          "Values as reported by Yin et al. (abstract and full text)."
        ),
        example(
          "Checking the 12 orders of magnitude",
          "The abstract says the satellite link is more efficient than sending the two photons through the best commercial fibre (0.16 dB/km) by over 12 orders of magnitude. The full text also gives 17 orders for 0.2 dB/km fibre, without showing the calculation.",
          "Fibre over 1,200 km at 0.16 dB/km loses 192 dB. The satellite downlinks lose 64 to 82 dB. The difference is 110 to 128 dB, which is 11.0 to 12.8 orders of magnitude.",
          "At 0.2 dB/km the fibre loses 240 dB, giving 158 to 176 dB, or 15.8 to 17.6 orders.",
          "So the paper’s 12 and 17 match the upper end of the reported attenuation range. Treating 1,200 km of fibre as the comparison is my reading; the full text does not show its working."
        ),
        example(
          "Does 1.1 Hz fit the attenuation?",
          "At 64 dB: 5.9 × 10⁶ × 10^(−6.4) = 2.3 pairs per second. At 82 dB: 5.9 × 10⁶ × 10^(−8.2) = 0.037 per second.",
          "The reported average of 1.1 Hz lies inside that range. It corresponds to an average loss of 10 log₁₀(5.9 × 10⁶/1.1) = 67.3 dB.",
          "In one 275 s pass that is about 300 pairs. A useful link, but a few hundred pairs per night is far from a network service."
        ),
        p("How strong is the Bell violation? For CHSH, any local hidden-variable model gives at most 2; checking all sixteen ±1 assignments confirms this. The quantum maximum is 2√2 ≈ 2.83, which I confirmed as the largest eigenvalue of the CHSH operator for the standard angles. The measured 2.37 ± 0.09 is (2.37 − 2)/0.09 = 4.1 standard errors above 2. It is clearly quantum, and clearly below the ideal, so the delivered pairs are noisy."),
      ],
    },
    {
      id: "swapping",
      heading: "Entanglement swapping",
      blocks: [
        p("The tool that replaces amplification is entanglement swapping. Alice shares a Bell pair with Bob (qubits A and B), and Bob shares another with Charlie (C with Bob, D with Charlie). Bob performs a Bell-state measurement on B and C. Afterwards A and D are entangled, though they never interacted. The roadmap paper describes a repeater in exactly these terms: it first makes entanglement with each end node, then teleports one qubit onto the other, a step known as entanglement swapping."),
        example(
          "Verifying swapping with amplitudes",
          "Start with |Φ⁺⟩_AB ⊗ |Φ⁺⟩_CD, where |Φ⁺⟩ = (|00⟩ + |11⟩)/√2.",
          "Project B and C onto each Bell state. Each of the four outcomes has probability 1/4.",
          "The pair (A, D) is left in Φ⁺ for outcome Φ⁺, in Φ⁻ = (|00⟩ − |11⟩)/√2 for outcome Φ⁻, in Ψ⁺ = (|01⟩ + |10⟩)/√2 for Ψ⁺, and in Ψ⁻ = (|01⟩ − |10⟩)/√2 for Ψ⁻.",
          "Bob sends the outcome (two bits) to Charlie, who applies I, Z, X or ZX to turn the pair into Φ⁺.",
          "Before the message arrives, Alice’s qubit alone has the density matrix I/2: no information has moved faster than light."
        ),
        circuit({
          title: "Entanglement swapping with deferred corrections, then a check",
          n: 4,
          cols: [
            [g.H(0), g.H(2)],
            [g.CX(0, 1), g.CX(2, 3)],
            [g.CX(1, 2)],
            [g.H(1)],
            [g.CX(2, 3)],
            [g.CZ(1, 3)],
            [g.CX(0, 3)],
            [g.H(0)],
          ],
          shots: 1024,
          predict: "q0 = A, q1 = B, q2 = C, q3 = D. The first two columns make Bell pairs on (A, B) and (C, D). CX(B→C) then H(B) is Bob’s Bell measurement turned into a change of basis. Instead of measuring and sending bits, the corrections are applied as gates controlled by B and C (the deferred-measurement form). The last two columns undo a Φ⁺ pair on (A, D). If swapping worked, which bits are fixed and which are random?",
          explain: "Four outcomes, 0000, 0010, 0100 and 0110, each with probability 1/4 (q0 is the rightmost bit). A (q0) and D (q3) always read 0, so the pair (A, D) was exactly Φ⁺ before the undo step. B and C read random bits: these are Bob’s four equally likely Bell outcomes. In a lab the corrections are sent as two classical bits, and the final CX between A and D is only a simulator check; real distant nodes cannot apply it. QuantumAtlas simulation.",
        }),
        p("Swapping is teleportation in another guise: Bob teleports his half of the first pair to Charlie, using the second pair as the channel. Repeating it along a chain of nodes extends entanglement over a distance far longer than any single link."),
      ],
    },
    {
      id: "fidelity",
      heading: "Fidelity decays along the chain",
      blocks: [
        p("Real links are noisy. A convenient noise model is the Werner state: the Bell state mixed with white noise. The entropy lesson in this level shows, with the partial-transpose test, that it is entangled exactly when w > 1/3; here we only need how it behaves under swapping."),
        math([
          "ρ(w) = w |Φ⁺⟩⟨Φ⁺| + (1 − w) I/4",
          "F = ⟨Φ⁺|ρ|Φ⁺⟩ = (1 + 3w)/4,     w = (4F − 1)/3",
          "swap(ρ(w₁), ρ(w₂)) = ρ(w₁ w₂)",
        ], "The swap rule was checked numerically: for (0.9, 0.8) the swapped and corrected pair is exactly ρ(0.72)."),
        p("Because the parameters multiply, a chain of k equal links ends with w^k. The table shows what that does to fidelity."),
        table(
          ["Per-link w (F)", "Links swapped", "End-to-end w", "End-to-end F"],
          [
            ["0.95 (0.963)", "2", "0.903", "0.927"],
            ["0.95", "4", "0.815", "0.861"],
            ["0.95", "12", "0.540", "0.655"],
            ["0.90 (0.925)", "4", "0.656", "0.742"],
            ["0.90", "12", "0.282", "0.462 (not entangled)"],
            ["0.80 (0.850)", "12", "0.069", "0.302 (not entangled)"],
            ["0.99 (0.9925)", "12", "0.886", "0.915"],
            ["0.99", "48", "0.617", "0.713"],
          ],
          "Computed from w^k and F = (1 + 3w)/4."
        ),
        example(
          "How good must each link be?",
          "Suppose 12 links must deliver an end-to-end fidelity of 0.9. Then w_end = (4 × 0.9 − 1)/3 = 0.867.",
          "Each link needs w = 0.867^(1/12) = 0.988, which is F = 0.991.",
          "For w = 0.9 per link, entanglement survives while 0.9^k > 1/3. That holds for k ≤ 10 (0.9¹⁰ = 0.349) and fails at k = 11 (0.9¹¹ = 0.314).",
          "Swapping extends range, but it compounds noise. Long chains need either near-perfect links or a way to restore fidelity along the way."
        ),
      ],
    },
    {
      id: "purification",
      heading: "Purification: trading pairs for fidelity",
      blocks: [
        p("Bennett, Brassard, Popescu, Schumacher, Smolin and Wootters (1995) showed that two distant parties can use local operations and classical messages on many impure pairs to prepare fewer pairs of arbitrarily high purity, provided the starting fidelity is above 1/2. Their recurrence step, as described in the full text, works on two pairs at a time."),
        ol(
          "Both parties apply a CNOT from their qubit of pair 1 (source) to their qubit of pair 2 (target): a bilateral CNOT.",
          "Both measure their target qubit in the Z basis and compare results over a classical channel.",
          "If the results agree, keep the source pair; if not, discard it. The target pair is always consumed.",
          "Randomise the kept pair back into Werner form (the paper uses random bilateral rotations), so the step can be repeated."
        ),
        math([
          "F′ = [F² + (1 − F)²/9] / [F² + 2F(1 − F)/3 + 5(1 − F)²/9]",
          "P(keep) = F² + 2F(1 − F)/3 + 5(1 − F)²/9",
        ], "The recurrence printed by Bennett et al. I simulated the four-qubit protocol with density matrices for F from 0.6 to 0.95; fidelity and keep probability match the formula to five decimals."),
        table(
          ["Input F", "Output F′", "Keep probability", "Gain F′ − F"],
          [
            ["0.55", "0.5603", "0.580", "+0.010"],
            ["0.60", "0.6204", "0.609", "+0.020"],
            ["0.70", "0.7353", "0.680", "+0.035"],
            ["0.80", "0.8382", "0.769", "+0.038"],
            ["0.90", "0.9264", "0.876", "+0.026"],
          ],
          "Computed from the recurrence. At F = 0.5 the output is again 0.5, which is why 1/2 is the threshold."
        ),
        example(
          "Climbing from 0.80 to 0.95",
          "Each round takes two pairs and keeps one with probability P. On average a round therefore costs 2/P input pairs per output pair, and rounds multiply.",
          "Round 1: F = 0.8382, P = 0.769, so 2.60 raw pairs per output.",
          "Round 2: F = 0.8736, P = 0.808, cumulative 6.44. Round 3: F = 0.9045, P = 0.846, cumulative 15.2.",
          "Round 4: F = 0.9300, P = 0.881, cumulative 34.6. Round 5: F = 0.9500, P = 0.911, cumulative 76.",
          "So about 76 raw pairs of fidelity 0.8 are spent, on average, for one pair of fidelity 0.95. This ignores the memory time needed to hold pairs while others are made, which makes the real cost higher."
        ),
        p("Briegel, Dür, Cirac and Zoller turned this into the quantum repeater (1998). Their abstract states the problem: over noisy channels, the error probability grows exponentially with channel length. Their answer links a chain of imperfect pairs using a nested purification protocol, and the abstract says it tolerates general errors at the percent level. The next section shows the other half of the argument: why splitting the distance helps at all."),
      ],
    },
    {
      id: "repeater",
      heading: "Why repeaters change the scaling: a toy model",
      blocks: [
        p("Here is the simplest model I could build. Divide the distance L into n equal segments of length l = L/n. In each segment, an attempt to create a pair succeeds with probability p = 10^(−0.016 l), as if the photons together cross length l at 0.16 dB/km. A successful pair is held in a memory. When all n links exist, the inner nodes swap. Memories and swaps are taken as perfect, an assumption for illustration only."),
        diagram("repeater-chain", "Neighbouring nodes share entangled pairs first; Bell measurements at the middle nodes then stitch them into one long pair between the ends."),
        p("With all links attempted in parallel each round, the number of rounds needed is the maximum of n independent geometric waiting times. Its exact expectation, and a common approximation, are:"),
        math([
          "E[rounds] = Σ_{k≥0} [1 − (1 − (1 − p)^k)^n]",
          "E[rounds] ≈ H_n / p,     H_n = 1 + 1/2 + … + 1/n",
        ], "Both computed. A Monte Carlo run of 200,000 trials for n = 12, p = 0.0251 gave a mean of 122.5, matching the exact sum."),
        table(
          ["Segments n", "Length each", "p per attempt", "H_n / p", "Exact E[rounds]"],
          [
            ["1 (direct)", "1,200 km", "6.3 × 10⁻²⁰", "1.6 × 10¹⁹", "1.6 × 10¹⁹"],
            ["2", "600 km", "2.5 × 10⁻¹⁰", "6.0 × 10⁹", "≈ 6.0 × 10⁹"],
            ["4", "300 km", "1.6 × 10⁻⁵", "1.31 × 10⁵", "1.31 × 10⁵"],
            ["8", "150 km", "0.0040", "683", "682"],
            ["12", "100 km", "0.025", "124", "122"],
            ["24", "50 km", "0.16", "24", "22"],
            ["48", "25 km", "0.40", "11", "9.3"],
          ],
          "Toy model: perfect memories and swaps, no decoherence. The approximation is good when p is small and overestimates when p is large."
        ),
        p("Direct transmission needs about 10¹⁹ rounds; 12 segments need about 122. Loss is exponential in length, but the repeater splits one exponentially hard task into n easier ones, and the cost of waiting for the slowest grows only like the harmonic number H_n, roughly the logarithm of n."),
        example(
          "Why the memory is the whole point",
          "Remove the memories: every segment must succeed in the same round, or everything restarts.",
          "Then the success probability per round is p^n = (10^(−0.016 L/n))^n = 10^(−0.016 L), exactly the direct-transmission value.",
          "For L = 1,200 km that is 6.3 × 10⁻²⁰ whether n is 2, 4 or 12. Without storage, repeater stations buy nothing.",
          "The gain in the table comes entirely from holding finished links while the others keep trying."
        ),
        callout("What the toy model hides", "Real memories lose their state while they wait, and the link that finishes first waits longest. Bell measurements on photons do not always succeed. Fidelity falls at each swap, and purification costs extra pairs, as the previous two sections computed. The model shows the shape of the scaling, from exponential to nearly linear, not a design figure."),
      ],
    },
    {
      id: "timing",
      heading: "Time: the speed of light and the cost of waiting",
      blocks: [
        p("The toy model counted rounds, not seconds. Each attempt must be heralded: news of success travels back through fibre at the group velocity c/n_g. Corning’s sheet gives an effective group index of 1.4682 at 1550 nm for SMF-28 Ultra, so with the exact SI speed of light c = 299,792,458 m/s, light in that fibre moves at 2.04 × 10⁸ m/s."),
        example(
          "Putting time into the 12-segment chain",
          "Segments of 100 km with a detection station at each midpoint, 50 km from each node. The photon takes 50 km / (2.04 × 10⁸ m/s) = 0.245 ms to reach it, and the herald another 0.245 ms to return. One attempt cycle is at least 0.49 ms, at most about 2,040 attempts per second per link.",
          "With 122.5 expected rounds, the 12 links take about 122.5 × 0.49 ms = 60 ms.",
          "The swap outcomes must then reach an end node. Over 1,200 km that is 1,200 km / (2.04 × 10⁸ m/s) = 5.9 ms.",
          "Total about 66 ms, so this idealised chain delivers about 15 end-to-end pairs per second.",
          "Every memory in the chain must hold its pair for tens of milliseconds, longer for the links that finish first."
        ),
        example(
          "Adding interface losses (an illustration)",
          "Suppose, only as an illustration, each node’s emission-to-detection chain has efficiency 0.3, so both photons pass with probability 0.3² = 0.09.",
          "Per attempt on a 100 km segment: p = 0.09 × 0.0251 = 0.00226.",
          "Expected rounds for 12 links: H₁₂/p = 3.103/0.00226 ≈ 1,373 (the exact sum gives 1,372).",
          "At 0.49 ms per round that is 0.67 s per end-to-end pair, and the memories must now last most of a second. Every factor of 2 in per-node efficiency is a factor of 4 in p, because two photons must survive."
        ),
      ],
    },
    {
      id: "delft",
      heading: "What has been demonstrated: a three-node network",
      blocks: [
        p("Pompili and colleagues (2021) built a three-node network in Delft. Each node uses the electron spin of a nitrogen-vacancy centre in diamond as its communication qubit; the middle node, Bob, also uses a carbon-13 nuclear spin as a memory qubit. The figures below are from their full text."),
        table(
          ["Feature", "As reported"],
          [
            ["Layout", "Alice in a separate lab about 7 m away, 30 m fibre to Bob; Bob and Charlie about 2 m apart on one table, 2 m fibre"],
            ["Emission wavelength", "637.25 nm (the NV zero-phonon line)"],
            ["Link fidelities", "Alice–Bob 0.820(5) and 0.811(5); Bob–Charlie 0.808(5) and 0.811(4), for Ψ⁺ and Ψ⁻"],
            ["Link rates", "9 Hz (Alice–Bob), 7 Hz (Bob–Charlie)"],
            ["Detection probability per attempt", "3.6 × 10⁻⁴ and 4.4 × 10⁻⁴ (A–B link), 4.2 × 10⁻⁴ and 3.0 × 10⁻⁴ (B–C link)"],
            ["Attempt duration", "3.8 µs (A–B), 5.0 µs (B–C)"],
            ["GHZ state", "Fidelity 0.538(18), about one per 90 s"],
            ["Alice–Charlie by swapping", "0.587(28) for outcome 00, 0.551(13) averaged; about one per 40 s"],
            ["Memory", "Decay constant 1,843 ± 32 attempts; intrinsic T₂* = 11.6(2) ms"],
          ],
          "From Pompili et al., full text. Numbers in brackets are the reported uncertainty in the last digits."
        ),
        example(
          "How good is the swap, compared with the ideal?",
          "Average the two reported fidelities per link: 0.8155 for Alice–Bob and 0.8095 for Bob–Charlie. As Werner states, w = 0.754 and 0.746.",
          "An ideal swap gives w = 0.754 × 0.746 = 0.562, so F = (1 + 3 × 0.562)/4 = 0.672.",
          "The measured average is 0.551. The gap of about 0.12 comes from the real swap and memory, which add noise; the Werner model is my simplification of the links.",
          "Above 0.5 certifies entanglement. The 0.551(13) is (0.551 − 0.5)/0.013 = 3.9 standard errors above 0.5; the GHZ value 0.538(18) is 2.1 above."
        ),
        example(
          "Where does the time go?",
          "If an attempt on the Alice–Bob link took 3.8 µs and succeeded with probability 3.6 × 10⁻⁴, the attempt loop alone would give 3.6 × 10⁻⁴ / 3.8 × 10⁻⁶ ≈ 95 successes per second; adding both nodes’ detection probabilities gives about 210.",
          "The reported rate is 9 Hz, an order of magnitude lower. So the attempt loop is not the only cost. The paper describes a timeout after 450 attempts and charge-and-resonance checks; I do not break the gap down further.",
          "The memory decay constant of 1,843 attempts at 3.8 µs each is about 7.0 ms of attempting, the same order as T₂* = 11.6 ms.",
          "At 9 Hz the mean wait for one link is 111 ms, about 10 times T₂*. A memory that decays in milliseconds cannot bank pairs made a tenth of a second apart, which is why the swap succeeds only about once per 40 s."
        ),
        p("The numbers show an early but real stage. Entanglement between non-neighbouring nodes, heralded in real time and, as the authors describe it, without post-selection, with a memory qubit, is a genuine step. The distances are metres and the end-to-end rate is one event per 40 s."),
      ],
    },
    {
      id: "transport",
      heading: "Teleportation and remote gates",
      blocks: [
        p("Once two nodes share a Bell pair, they can move an unknown qubit. The Level 7 lesson treats teleportation in full; the amplitudes are short enough to check here."),
        example(
          "Teleporting the state 0.6|0⟩ + 0.8i|1⟩",
          "Alice holds a|0⟩ + b|1⟩ with a = 0.6, b = 0.8i (|a|² + |b|² = 0.36 + 0.64 = 1) and shares Φ⁺ with Bob.",
          "She measures her two qubits in the Bell basis. Each outcome has probability 1/4.",
          "Bob’s qubit is (0.6, 0.8i) for Φ⁺, (0.6, −0.8i) for Φ⁻ (fix with Z), (0.8i, 0.6) for Ψ⁺ (fix with X), and (−0.8i, 0.6) for Ψ⁻ (fix with X, then Z).",
          "Without the two bits, Bob’s average state is I/2 and carries no information. Alice’s copy is destroyed by her measurement, as no-cloning demands."
        ),
        h3("A CNOT between two machines"),
        p("Eisert, Jacobs, Papadopoulos and Plenio (2000) worked out the minimum resources for gates between distant qubits. Their Theorem 1 says a nonlocal CNOT needs, and can be done with, one shared ebit and one classical bit in each direction. The protocol, in the form I simulated: Alice applies CNOT from her data qubit A to her half of the ebit and measures that half; Bob flips his half if her bit is 1, so his half now carries A’s value in the computational basis; Bob applies CNOT from his half to his data qubit B, then measures his half in the X basis; Alice applies Z to A if Bob’s bit is 1."),
        circuit({
          title: "Remote CNOT from one ebit, with deferred corrections",
          n: 4,
          cols: [
            [g.H(0), g.H(1)],
            [g.CX(1, 2)],
            [g.CX(0, 1)],
            [g.CX(1, 2)],
            [g.CX(2, 3)],
            [g.H(2)],
            [g.CZ(2, 0)],
            [g.CX(0, 3)],
            [g.H(0)],
          ],
          shots: 1024,
          predict: "q0 = A (Alice’s data, put in |+⟩), q1 = Alice’s half of the ebit, q2 = Bob’s half, q3 = B (Bob’s data, |0⟩). The ebit is made in columns 1 and 2. The two classical messages are replaced by controlled gates: CX(q1→q2) and CZ(q2→q0). A real CNOT from |+⟩ onto |0⟩ makes Φ⁺, and the last two columns undo Φ⁺ on (A, B). What do A and B read?",
          explain: "Four outcomes, 0000, 0010, 0100 and 0110, each with probability 1/4 (q0 is the rightmost bit). A and B always read 0, so the remote protocol produced exactly the Bell pair a direct CNOT would. The ebit qubits read random bits, the two messages. I also checked in NumPy that the protocol equals CNOT(A→B) on twelve input pairs. The final CX between A and B is a simulator check only. QuantumAtlas simulation.",
        }),
        example(
          "What the Delft rates would mean for remote gates",
          "Suppose a computation split over two machines needs 1,000 remote CNOTs, so 1,000 Bell pairs.",
          "At the reported 9 Hz and 7 Hz, 1,000 pairs take 111 s and 143 s on the two links.",
          "If each gate instead needed an end-to-end pair through the middle node, at one per 40 s, 1,000 gates would take about 11 hours.",
          "And the pairs cannot be stockpiled: with T₂* = 11.6 ms, a pair made 111 ms before its turn has long dephased. Rates and memory times must both rise by orders of magnitude before splitting a computation pays off."
        ),
        p("Linking superconducting processors adds another step: their qubits work with microwave photons, which do not travel through optical fibre. Mirhosseini, Sipahigil, Kalaee and Painter (2020) converted a transmon’s microwave excitation into a phonon of a nanomechanical resonator and then into an optical photon. Their abstract reports optical photons generated from the qubit with signal-to-noise above 1, and frames such transducers as a route to networks of superconducting processors."),
      ],
    },
    {
      id: "classical",
      heading: "Classical versus quantum networks",
      blocks: [
        table(
          ["Feature", "Classical network", "Quantum network"],
          [
            ["Signal loss", "Regenerate and amplify", "Cannot amplify an unknown state; 0.16–0.20 dB/km compounds exponentially"],
            ["Copying data", "Routers copy packets freely", "No copying; teleportation moves a state, using up a pair"],
            ["Unit of service", "Packets delivered", "Heralded Bell pairs, each with a fidelity"],
            ["Extending range", "Regenerating repeaters", "Swapping plus memories, with purification"],
            ["Waiting", "Buffers hold data cheaply", "Memories decohere; at Delft T₂* = 11.6 ms"],
            ["Control traffic", "Mostly in-band", "A classical channel is required for heralds and corrections"],
            ["Typical rate", "Gbit/s and above", "9 Hz per link at Delft; 1.1 Hz from Micius"],
          ],
          "Rows trace back to sections of this lesson and the sources cited there."
        ),
        p("Two rows deserve care. The rate row compares unlike units: one Bell pair can carry one teleported qubit, not one bit of data. And the control row shows that a quantum internet runs alongside the classical internet rather than replacing it."),
        callout("A common misreading", "Entanglement does not send a message by itself. Each end’s qubit looks random (density matrix I/2) until the classical bits arrive, so no signal outruns light."),
      ],
    },
    {
      id: "stages",
      heading: "The six stages of a quantum internet",
      blocks: [
        p("Wehner, Elkouss and Hanson describe networks gaining capability stage by stage. The table summarises their stage descriptions and example applications in my words."),
        table(
          ["Stage", "Name", "What the network can do", "Examples given"],
          [
            ["1", "Trusted repeater", "Keys relayed hop by hop by QKD; end nodes share a key only if every intermediate node is trusted; no end-to-end qubits", "Metropolitan networks of this kind already exist, the paper notes"],
            ["2", "Prepare and measure", "First end-to-end quantum function: any node prepares a one-qubit state, another measures it", "QKD, two-party cryptography, position verification, imperfect coin flipping"],
            ["3", "Entanglement distribution", "End-to-end entanglement, deterministic or heralded; end nodes need no memory", "Device-independent QKD"],
            ["4", "Quantum memory", "End nodes store qubits with universal local control", "Blind computing, secret sharing, longer telescope baselines, leader election, time-limited clock synchronisation"],
            ["5", "Few-qubit fault-tolerant", "Local operations done fault-tolerantly on a few logical qubits", "Clock synchronisation, distributed quantum computation"],
            ["6", "Quantum computing", "Quantum computers exchanging quantum information arbitrarily", "Leader election, fast Byzantine agreement, weak coin flipping with arbitrarily small bias"],
          ],
          "From the roadmap paper. Applications are the paper’s examples, not promises."
        ),
        p("The paper itself says long-distance networks are at the lowest stage, with elements of higher stages shown at short distances. Placing the two experiments of this lesson is my own reading: Micius distributed entanglement with no memories at the ends, which is the capability of stage 3 at one link. Delft added a memory qubit and swapping between non-neighbours, features of stage 4, over metres. Neither is a quantum internet."),
        callout("Why stage 1 exists", "Trusted-repeater networks accept a compromise: QKD over short hops, with keys passed along by nodes that must be trusted. The roadmap calls them a stepping stone that can later be upgraded to true quantum repeaters, which remove the need for that trust."),
      ],
    },
    {
      id: "components",
      heading: "What a node needs, and the security picture",
      blocks: [
        ol(
          "A matter qubit that can be stored and controlled: the Delft nodes use NV electron spins, with a carbon-13 spin as memory. DiVincenzo’s paper relates his criteria to approaches from atomic physics and quantum optics to superconducting electronics and quantum dots.",
          "A matter–light interface that emits a photon entangled with the qubit. Delft’s photons are at 637.25 nm, far from the 1310 and 1550 nm windows in Corning’s fibre sheet. The roadmap notes that single-photon wavelength conversion can bridge such gaps, and asks for converters above about 50% efficiency with low noise.",
          "A memory that outlasts the wait for neighbouring links: tens of milliseconds even in the ideal 12-segment chain above, against T₂* = 11.6 ms at Delft.",
          "Bell-state measurement plus a classical channel for outcomes, heralds and corrections.",
          "Real-time control: Delft’s nodes used micro-controllers exchanging heralding signals for feed-forward."
        ),
        h3("Security applications"),
        p("The roadmap describes quantum key distribution as letting two nodes establish an encryption key whose security relies only on quantum mechanics, and notes that the key stays secure even if a large quantum computer is built later. Three points keep this in proportion."),
        ul(
          "QKD distributes keys; the data is then encrypted with that key by ordinary means.",
          "Security has conditions. The roadmap gives sufficient conditions in terms of how far real operations are from ideal ones (distances estimated with the diamond norm): transmission plus measurement error at most 0.11 for BB84, and preparation plus measurement error at most 0.057 for device-independent QKD.",
          "Distance is limited by the loss computed in this lesson, which is why trusted-repeater chains and satellites are used today."
        ),
        p("Post-quantum cryptography answers a related worry by different means. On 13 August 2024 NIST released its first three finalised standards, FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), which NIST says are designed to withstand attacks from a quantum computer. They run on ordinary hardware and need no quantum channel."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Entanglement allows instant messaging", "Swapping and teleportation need classical bits; alone, each end holds I/2."],
            ["Repeater stations help even without memories", "Without memories every segment must succeed together, and p^n equals the direct-transmission probability."],
            ["Longer chains are fine if each link is good", "Werner parameters multiply: 12 links at F = 0.925 end unentangled."],
            ["Purification is free", "Going from F = 0.80 to 0.95 costs about 76 raw pairs per output with BBPSSW."],
            ["The satellite link is a quantum internet", "It delivered about 1.1 pairs per second for a few minutes per night between two stations."],
            ["The Delft network is a quantum internet", "Three nodes over metres, with one end-to-end pair per 40 s."],
            ["QKD makes everything unbreakable", "It secures key exchange under stated error thresholds; the data is still encrypted classically."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["What fraction of photons survive 200 km of fibre at 0.16 dB/km, and at 0.18 dB/km?", "At 0.16: 10^(−3.2) = 6.3 × 10⁻⁴. At 0.18: 10^(−3.6) = 2.5 × 10⁻⁴, about 2.5 times worse."],
          ["What fibre length gives 20 dB of loss at 0.16, 0.18 and 0.20 dB/km?", "20/0.16 = 125 km, 20/0.18 = 111 km, 20/0.20 = 100 km."],
          ["Micius downlinks lost 64 to 82 dB. How many orders of magnitude better is that than 1,200 km of 0.16 dB/km fibre?", "The fibre loses 192 dB. 192 − 82 = 110 dB and 192 − 64 = 128 dB, so 11.0 to 12.8 orders."],
          ["A source makes 5.9 × 10⁶ pairs per second and the channel loses 70 dB. What coincidence rate do you expect?", "5.9 × 10⁶ × 10⁻⁷ = 0.59 pairs per second."],
          ["Two Werner pairs have w = 0.9 and w = 0.8. What are the swapped pair’s w and F?", "w = 0.72, F = (1 + 3 × 0.72)/4 = 0.79."],
          ["With w = 0.95 per link, how many links can be swapped before entanglement is lost?", "0.95^k > 1/3 needs k < 21.4. So 21 links keep w = 0.341 (entangled); 22 links give w = 0.324 (not entangled)."],
          ["Apply one BBPSSW round to Werner pairs with F = 0.7. What are F′ and the keep probability?", "Numerator 0.49 + 0.09/9 = 0.50. Denominator 0.49 + 2(0.7)(0.3)/3 + 5(0.09)/9 = 0.49 + 0.14 + 0.05 = 0.68. F′ = 0.50/0.68 = 0.735, kept with probability 0.68."],
          ["Why is F = 1/2 the threshold for BBPSSW?", "At F = 0.5 the recurrence gives F′ = 0.25 + 0.25/9 over 0.25 + 1/6 + 5/36, which is 0.2778/0.5556 = 0.5. Below 1/2 the step does not raise fidelity."],
          ["In the toy model with 8 segments of 150 km, about how many rounds are expected?", "p = 10^(−2.4) = 0.0040 and H₈ = 2.718, so about 683; the exact sum gives 682."],
          ["In the same model without memories, what is the per-round success probability for 4 segments over 1,200 km?", "(10^(−0.016 × 300))⁴ = 10^(−19.2) = 6.3 × 10⁻²⁰, the same as direct transmission."],
          ["With group index 1.4682, how long does a herald take over 75 km?", "v = 299,792,458/1.4682 = 2.04 × 10⁸ m/s, so 75,000/2.04 × 10⁸ = 0.37 ms."],
          ["What resources does a remote CNOT need according to Eisert et al.?", "One shared ebit and one classical bit in each direction; their Theorem 1 says this is both necessary and sufficient."]
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Satellite-based entanglement distribution over 1200 kilometers",
      url: "https://arxiv.org/pdf/1707.01339",
      publisher: "arXiv 1707.01339, J. Yin et al., Science 356, 1140 (2017)",
      note: "Opened 22 December 2026. Abstract page and full text: 1,203 km station separation, 1,600–2,400 km summed downlinks, Bell value 2.37 ± 0.09, over 12 orders of magnitude versus 0.16 dB/km fibre; full text gives Micius at about 500 km, 5.9 million pairs per second, 64–82 dB two-downlink attenuation, 1.1 Hz average coincidences, about 275 s per nightly pass, and 17 orders for 0.2 dB/km fibre.",
    },
    {
      title: "Quantum repeaters for communication",
      url: "https://arxiv.org/abs/quant-ph/9803056",
      publisher: "arXiv quant-ph/9803056, H.-J. Briegel, W. Dür, J. I. Cirac, P. Zoller (1998)",
      note: "Opened 22 December 2026. Abstract only: error probability grows exponentially with channel length; a chain of imperfect pairs is linked by nested purification; tolerates general errors at the percent level.",
    },
    {
      title: "Purification of noisy entanglement and faithful teleportation via noisy channels",
      url: "https://www.arxiv.org/pdf/quant-ph/9511027",
      publisher: "arXiv quant-ph/9511027, C. H. Bennett, G. Brassard, S. Popescu, B. Schumacher, J. A. Smolin, W. K. Wootters (1995)",
      note: "Opened 22 December 2026. Full text: purification works for fidelity above 1/2; recurrence step with bilateral XOR, Z measurement of the target pair, keep on agreement, random bilateral rotation back to Werner form; the printed formula for F′ used here.",
    },
    {
      title: "Quantum internet: A vision for the road ahead",
      url: "https://qutech.nl/wp-content/uploads/2018/10/Quantum-internet-A-vision.pdf",
      publisher: "S. Wehner, D. Elkouss, R. Hanson, Science 362 (2018), author copy at QuTech",
      note: "Opened 22 December 2026. Qubits cannot be copied or amplified, so repeaters are needed; repeater described as entanglement swapping; six stages with functionality and example applications; stage 3 needs no memory; trusted-repeater description; 0.2 dB/km telecom loss; wavelength conversion above about 50%; sufficient QKD conditions 0.11 (BB84, transmission plus measurement error) and 0.057 (device-independent, preparation plus measurement error); long-distance networks at the lowest stage.",
    },
    {
      title: "Realization of a multi-node quantum network of remote solid-state qubits",
      url: "https://arxiv.org/pdf/2102.04471",
      publisher: "arXiv 2102.04471, M. Pompili et al., Science (2021)",
      note: "Opened 22 December 2026. Full text: node layout and fibre lengths (30 m, 2 m), 637.25 nm emission, link fidelities and 9 Hz / 7 Hz rates, detection probabilities per attempt and attempt durations, GHZ 0.538(18) at about 1/(90 s), swap fidelities 0.587(28) and 0.551(13) at about 1/(40 s), memory constant 1,843 attempts, T₂* = 11.6 ms, 450-attempt timeout, real-time heralding and feed-forward.",
    },
    {
      title: "The Physical Implementation of Quantum Computation",
      url: "https://arxiv.org/pdf/quant-ph/0002077",
      publisher: "arXiv quant-ph/0002077, D. P. DiVincenzo (2000)",
      note: "Opened 22 December 2026. Full text: requirements 6 and 7 (interconvert stationary and flying qubits; transmit flying qubits between specified locations) and the expectation that photons will be the flying qubit of choice; abstract lists the physical systems surveyed.",
    },
    {
      title: "Optimal local implementation of nonlocal quantum gates",
      url: "https://arxiv.org/pdf/quant-ph/0005101",
      publisher: "arXiv quant-ph/0005101, J. Eisert, K. Jacobs, P. Papadopoulos, M. B. Plenio, Phys. Rev. A 62, 052317 (2000)",
      note: "Opened 22 December 2026. Full text: Theorem 1, one ebit and one classical bit in each direction are necessary and sufficient for a nonlocal CNOT, and the protocol steps, which I re-derived and simulated.",
    },
    {
      title: "Quantum transduction of optical photons from a superconducting qubit",
      url: "https://arxiv.org/abs/2004.04838",
      publisher: "arXiv 2004.04838, M. Mirhosseini, A. Sipahigil, M. Kalaee, O. Painter (2020)",
      note: "Opened 22 December 2026. Abstract only: microwave excitation of a transmon converted via a piezoelectric nanomechanical resonator to an optical photon, signal-to-noise above unity, framed as a route to networks of superconducting processors.",
    },
    {
      title: "Corning SMF-28 Ultra Optical Fiber product information",
      url: "https://csmedia.corning.com/media/worldwide/coc/documents/Fiber/product-information-sheets/PI-1424-AEN.pdf",
      publisher: "Corning Incorporated",
      note: "Opened 22 December 2026. Maximum attenuation 0.32 dB/km at 1310 nm and 0.18 dB/km at 1550 nm; effective group index 1.4676 at 1310 nm and 1.4682 at 1550 nm (manufacturer’s specification).",
    },
    {
      title: "NIST Releases First 3 Finalized Post-Quantum Encryption Standards",
      url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards",
      publisher: "NIST, 13 August 2024",
      note: "Opened 22 December 2026. Release date, the three standards FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), and NIST’s statement that they are designed to withstand attacks from a quantum computer.",
    },
  ],
};
