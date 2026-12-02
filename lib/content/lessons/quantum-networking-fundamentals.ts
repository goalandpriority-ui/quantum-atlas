import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const networkingLesson: Lesson = {
  slug: "quantum-networking-fundamentals",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Networking Fundamentals",
  seoTitle: "Quantum Networking Explained: Photon Loss, Entanglement Swapping, Repeaters and the Six Stages of a Quantum Internet",
  description:
    "How quantum networks work and why they are hard: photon loss in fibre with computed numbers, the satellite entanglement experiment, entanglement swapping verified, how fidelity degrades along a chain, a worked repeater model, the three-node Delft network, and the six stages of the quantum internet with what each enables.",
  intro: [
    "A single quantum computer is limited by how many qubits fit in one machine. A network of quantum devices could overcome that limit, and could also do things no classical network can: share secret keys whose security rests on physics, link distant quantum processors, or distribute entanglement between far-apart places. A quantum network is a way to move quantum information from one place to another.",
    "This is harder than it sounds. Classical networks fight noise by copying and amplifying signals. Neither is allowed for quantum information, because of the no-cloning theorem. This lesson explains what replaces them. We compute how fast photons are lost in fibre, see how entanglement swapping extends entanglement, work through a model that shows why repeaters turn an impossible task into a feasible one, and look at what has been demonstrated, from a 1,200-kilometre satellite link to a three-node laboratory network.",
    "You need the entanglement and gates lessons from Level 2 and the density-matrix lesson in this level for the fidelity calculations. The teleportation and cryptography lessons in Level 7 build on this one.",
  ],
  youWillLearn: [
    "Why quantum signals cannot be amplified, and why photon loss is the central problem.",
    "How loss grows with distance in fibre, with the numbers worked out.",
    "What the satellite experiment measured and why space helps.",
    "How entanglement swapping works, with a verified calculation.",
    "How fidelity decays along a chain of swaps, and why purification is needed.",
    "A repeater model that shows the exponential-to-feasible change.",
    "The six stages of quantum internet development and what each one enables.",
  ],
  prerequisites: [
    { slug: "entanglement", title: "Entanglement" },
    { slug: "density-matrices-mixed-states", title: "Density Matrices & Mixed States" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
  ],
  next: [
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "path-to-fault-tolerance", title: "Path to Fault Tolerance" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the abstract of the 2017 satellite entanglement paper (arXiv 1707.01339), the abstract of the Briegel–Dür–Cirac–Zoller repeater paper (quant-ph/9803056), the Wehner–Elkouss–Hanson roadmap for the quantum internet and the Pompili et al. three-node network paper (arXiv 2102.04471). Entanglement swapping and the Werner-state fidelity rule were checked numerically with matrices. The repeater model is a deliberately simple toy calculation that I wrote for this lesson. It assumes perfect memories and swaps, and it is not a result from the repeater paper, whose abstract does not describe its scaling. Teleportation, the classical teleportation bound of 2/3 and the details of quantum key distribution are standard background that I did not reopen.",
  sections: [
    {
      id: "why",
      heading: "Why build a quantum network",
      blocks: [
        p("Three motivations drive the field."),
        ul(
          "Communication: to share encryption keys or other secrets with security guaranteed by the laws of quantum mechanics rather than by the difficulty of a calculation.",
          "Distributed computing: to link several small quantum processors into one larger one, which could overcome the limits of cooling, wiring and fabrication seen in the hardware lesson.",
          "Sensing and timing: to share entanglement between distant clocks or telescopes to get measurements more accurate than any classical scheme allows."
        ),
        p("All three need the same basic ability: to establish a quantum connection between two places far apart. That connection is usually entanglement, a Bell pair shared between a qubit at each end. Once two parties share a Bell pair, they can teleport a quantum state between them with the help of two classical bits per qubit (the topic of a later lesson). So distributing entanglement is the core job of a quantum network."),
        callout("Qubits that move, qubits that stay", "Matter qubits (atoms, ions, spins, superconducting circuits) are good for storing and processing. Photons are good for moving. DiVincenzo’s criteria 6 and 7, from the hardware lesson, ask for exactly this: the ability to interconvert stationary and flying qubits, and to transmit flying qubits between places. A quantum network is built from nodes with matter qubits, joined by channels that carry photons."),
      ],
    },
    {
      id: "loss",
      heading: "The central enemy: photon loss",
      blocks: [
        p("Photons travel well in optical fibre, but not perfectly. Each kilometre absorbs and scatters a fraction of the light. Fibre loss is measured in decibels per kilometre (dB/km), and the fraction of photons that survive a length L is 10^(−αL/10), where α is the loss in dB/km."),
        p("The satellite paper I opened quotes the best commercial telecom fibre as having a loss of 0.16 dB/km. We use that number below."),
        example(
          "How many photons survive?",
          "α = 0.16 dB/km. The survival fraction is 10^(−0.016 L) for L in km.",
          "100 km: 10^(−1.6) = 0.025. About 1 photon in 40 arrives.",
          "500 km: 10^(−8) = 10⁻⁸. About 1 in a hundred million.",
          "1,200 km: 10^(−19.2) = 6.3 × 10⁻²⁰. About 1 in 1.6 × 10¹⁹.",
          "Suppose a source emits 10⁹ photons per second, a very fast one. At 1,200 km, the arrival rate is 10⁹ × 6.3 × 10⁻²⁰ = 6.3 × 10⁻¹¹ per second, which is one photon per 1.6 × 10¹⁰ seconds, about 500 years.",
          "So direct transmission over long fibre is not slow, it is impossible. The loss grows exponentially with distance: every 62.5 km the arrival rate drops by a factor of 10."
        ),
        diagram("link-loss", "Photon survival in fibre. The straight line on a logarithmic axis is exponential loss."),
        h3("Why not amplify?"),
        p("Classical communication solves this with repeaters and amplifiers: receive a weak signal, boost it and send it on. Quantum information cannot be copied, and an amplifier works by effectively copying and boosting. The roadmap paper by Wehner, Elkouss and Hanson, which I opened, states this directly: qubits cannot be copied or amplified, so the repetition and amplification that classical networks use to overcome noise are unavailable. Quantum repeaters are needed instead, in which entanglement is generated over short links and extended by entanglement swapping."),
        p("Photons can also be lost in other ways: at the interface between matter and light (not every emitted photon is captured), at detectors that miss some photons, and in connectors. For long-distance work, the fibre loss dominates."),
      ],
    },
    {
      id: "satellite",
      heading: "Going through space: the satellite experiment",
      blocks: [
        p("Most of a photon’s journey through the atmosphere is in near-vacuum, where nothing is absorbed. Only the thin lower atmosphere and the spreading of the beam cause loss. This suggests sending photons through space instead of fibre."),
        p("In 2017, Yin and colleagues reported distributing entangled photon pairs from a satellite to two ground stations separated by 1,203 km. According to the abstract I opened, the combined path length ranged from 1,600 to 2,400 km, and the received pairs violated a Bell inequality with a value of 2.37 ± 0.09, under strict Einstein locality conditions. They also state that the effective link efficiency at 1,200 km is over 12 orders of magnitude higher than sending both photons directly through the best commercial telecom fibre, at 0.16 dB/km."),
        example(
          "Checking the satellite claim",
          "Direct fibre for 1,200 km: survival 10^(−19.2) ≈ 6 × 10⁻²⁰, from the example above.",
          "A gain of over 12 orders of magnitude brings this to about 10⁻⁸ or better. So the satellite link is of order one photon in 10⁸ or better, rather than one in 10¹⁹.",
          "The Bell value 2.37 is above the classical limit of 2 and below the quantum maximum of 2√2 = 2.83. With the uncertainty ±0.09, it exceeds 2 by about four standard errors ((2.37 − 2)/0.09 = 4.1).",
          "So the link is useful and clearly quantum, but far from perfect: the value is well below the ideal 2.83, which means noise and loss reduce the quality of the entanglement."
        ),
        p("Satellites cannot connect everything. They need clear skies, careful pointing and relatively few ground stations. They are one tool among several, and fibre networks with repeaters are the other main route."),
      ],
    },
    {
      id: "swapping",
      heading: "Entanglement swapping",
      blocks: [
        p("The tool that replaces amplification is entanglement swapping. Suppose Alice shares a Bell pair with Bob (qubits A and B) and Bob also shares a Bell pair with Charlie (qubits C and D, with C held by Bob and D by Charlie). Bob now performs a Bell-state measurement on his two qubits, B and C. Afterwards, Alice’s qubit A and Charlie’s qubit D are entangled, although they have never interacted."),
        example(
          "Verifying swapping with amplitudes",
          "Start with the product of two Bell pairs |Φ⁺⟩_AB ⊗ |Φ⁺⟩_CD, where |Φ⁺⟩ = (|00⟩ + |11⟩)/√2.",
          "Project qubits B and C onto each of the four Bell states in turn. I computed the result for each projection: every one of the four outcomes occurs with probability 1/4.",
          "For outcome Φ⁺ the remaining pair (A, D) is in the state (|00⟩ + |11⟩)/√2, a perfect Bell pair. For outcome Φ⁻ it is (|00⟩ − |11⟩)/√2. For Ψ⁺ it is (|01⟩ + |10⟩)/√2. For Ψ⁻ it is (|01⟩ − |10⟩)/√2.",
          "So whichever outcome Bob gets, A and D end up in a Bell state, but which one depends on the outcome. Bob tells Charlie the outcome (two classical bits), and Charlie applies a simple correction (a Pauli gate) to turn it into the desired Bell state.",
          "The two classical bits travel no faster than light, so no information is sent faster than light. Alone, A and D’s reduced states stay maximally mixed until the message arrives."
        ),
        p("This is quantum teleportation in a slightly different guise: Bob teleports his half of the first pair to Charlie, using the second pair as the channel. By repeating the swap along a chain of nodes, entanglement can be extended across a distance far greater than any single link."),
      ],
    },
    {
      id: "fidelity",
      heading: "Fidelity decays along the chain",
      blocks: [
        p("Real links are noisy. A convenient model of a noisy Bell pair is the Werner state: the Bell state mixed with white noise, ρ = w|Φ⁺⟩⟨Φ⁺| + (1 − w) I/4. The parameter w runs from 0 (pure noise) to 1 (perfect). Its fidelity with the ideal Bell state is F = (1 + 3w)/4, and it is entangled when w > 1/3, that is F > 1/2."),
        p("When two Werner pairs with parameters w₁ and w₂ are swapped, the new pair is again a Werner state with parameter w₁w₂. I verified this rule numerically. So the noise parameters multiply along a chain, just like the surviving signal in the density-matrix lesson."),
        table(
          ["Per-link w", "Links swapped", "End-to-end w", "End-to-end fidelity F"],
          [
            ["0.95 (F = 0.963)", "2", "0.903", "0.927"],
            ["0.95", "4", "0.815", "0.861"],
            ["0.95", "12", "0.540", "0.655"],
            ["0.90 (F = 0.925)", "4", "0.656", "0.742"],
            ["0.90", "12", "0.282", "0.462 (not entangled)"],
            ["0.80 (F = 0.850)", "12", "0.069", "0.302 (not entangled)"],
          ],
          "Computed from w^k and F = (1 + 3w)/4."
        ),
        p("The message is sharp. A chain of 12 links, each with a good-looking fidelity of 0.925, ends in a pair that is no longer entangled at all. Swapping extends the range, but it also compounds the noise. For long chains the links must be of very high quality, or the quality must be restored along the way."),
        h3("Purification"),
        p("Entanglement purification takes several noisy pairs and, using local operations and classical communication, produces fewer pairs of higher fidelity, at the cost of discarding some. The original repeater proposal of Briegel, Dür, Cirac and Zoller, whose abstract I opened, is exactly such a scheme: imperfect entangled pairs are linked in a chain using a nested purification protocol, and the abstract says the scheme tolerates general errors at the percent level. It also states the problem being solved: over noisy channels, the error probability for communication grows exponentially with the channel length."),
      ],
    },
    {
      id: "repeater",
      heading: "Why repeaters change the scaling: a toy model",
      blocks: [
        p("Let us compare direct transmission with a chain of repeater segments in the simplest possible model. Divide the distance L into n equal segments. In each segment, nodes try to create a Bell pair by sending photons to a midpoint, and each attempt succeeds with probability p = 10^(−0.016 l), where l = L/n is the segment length (this assumes the two photons of the attempt together cross a length l). A successful pair is stored in a quantum memory. When all n links exist, the nodes swap and the end nodes are entangled."),
        diagram("repeater-chain", "Neighbours entangle first, then Bell measurements at the middle nodes join the links into one long pair."),
        p("If memories are perfect and the links are attempted in parallel, the expected number of rounds to get all n links is about H_n / p, where H_n = 1 + 1/2 + … + 1/n is the harmonic number. This is the expected waiting time for the slowest of n independent links."),
        table(
          ["Segments n", "Length each", "Success p per attempt", "Expected rounds (H_n/p)"],
          [
            ["1 (direct)", "1,200 km", "6.3 × 10⁻²⁰", "1.6 × 10¹⁹"],
            ["2", "600 km", "2.5 × 10⁻¹⁰", "6.0 × 10⁹"],
            ["4", "300 km", "1.6 × 10⁻⁵", "1.3 × 10⁵"],
            ["8", "150 km", "0.0040", "683"],
            ["12", "100 km", "0.025", "124"],
            ["24", "50 km", "0.16", "24"],
            ["48", "25 km", "0.40", "11"],
          ],
          "Toy model: perfect memories and swaps, no decoherence. Computed from the formulas above."
        ),
        p("The change is dramatic. Direct transmission needs about 10¹⁹ rounds. Splitting into 12 repeater segments needs about 124. The reason is that the loss is exponential in length, but the repeater breaks one exponentially hard problem into n easy ones, and the cost of combining them grows only like the logarithm of n (harmonic numbers grow slowly)."),
        callout("What the toy model hides", "Real memories lose their stored state with time, and a link that waits for its slowest neighbour decoheres while it waits. Bell-state measurements on photons succeed only part of the time. Fidelity falls at each swap, as the previous section showed, and purification costs extra pairs. The point of the model is the shape of the scaling, exponential to near-linear, not the number 124."),
        p("This is why quantum memories are the key component. A repeater needs to hold entanglement long enough for neighbouring links to be made, and the memory time needs to exceed the waiting time."),
      ],
    },
    {
      id: "delft",
      heading: "What has been demonstrated: a three-node network",
      blocks: [
        p("The most complete small network experiment I opened is the three-node quantum network of Pompili and colleagues (arXiv 2102.04471). Each node uses the electron spin of a nitrogen-vacancy centre in diamond as a communication qubit. The middle node, Bob, also has a carbon-13 nuclear spin as a memory qubit."),
        table(
          ["Feature", "As reported in the paper"],
          [
            ["Layout", "Alice in a separate lab about 7 m away, connected to Bob by a 30 m fibre; Bob and Charlie about 2 m apart on one table, linked by a 2 m fibre"],
            ["Link fidelity", "Above 0.8 on both links"],
            ["Heralded entanglement rate", "9 Hz (Alice–Bob), 7 Hz (Bob–Charlie)"],
            ["Three-node GHZ state", "Heralded about once per 90 s, fidelity 0.538 ± 0.018 (above 0.5 certifies genuine multipartite entanglement)"],
            ["Entanglement between Alice and Charlie", "Via Bob’s Bell-state measurement and feed-forward; fidelity 0.587 ± 0.028 for outcome ‘00’ and 0.551 ± 0.013 averaged over outcomes; about one per 40 s"],
            ["Memory", "Superposition states decayed with a constant of about 1,800 entanglement attempts; intrinsic dephasing, T₂* ≈ 11.6 ms, accounts for most of this"],
            ["Operation", "Real-time heralding and feed-forward between microcontrollers, without post-selection"],
          ],
          "From the paper’s abstract and results as retrieved."
        ),
        example(
          "How good is the swap, compared with the ideal?",
          "Take the two links as Werner states with fidelity 0.8, the lower bound reported. Then w = (4 × 0.8 − 1)/3 = 0.733.",
          "An ideal swap gives w² = 0.538, which means F = (1 + 3 × 0.538)/4 = 0.653.",
          "The measured average fidelity for Alice–Charlie is 0.551. This is below the ideal estimate of 0.653 (which uses the lowest reported link fidelity of 0.8; the actual links may be somewhat better). The gap shows that the swap itself and the memory add noise.",
          "A fidelity above 0.5 certifies that the Alice–Charlie pair is entangled. The measured 0.551 ± 0.013 is 3.9 standard errors above 0.5, so the entanglement is established, but modest.",
          "Compare with what long chains need: for a chain of many links, each link and swap must be much better than this."
        ),
        p("The numbers show a field at an early but real stage. Entanglement between non-neighbouring nodes, delivered without post-selection, with a quantum memory, is a genuine milestone. The distances (metres) and the rates (a few per second down to one per 40 s) are far from what a useful network needs."),
      ],
    },
    {
      id: "teleport",
      heading: "Teleportation as the transport service",
      blocks: [
        p("Once two nodes share a Bell pair, they can use it to move an unknown qubit state from one to the other. Level 7 treats teleportation in full, but the numbers are short enough to check here, because they show why classical messages are essential."),
        example(
          "Teleporting a state with amplitudes (0.6, 0.8i)",
          "Alice holds a qubit in the unknown state a|0⟩ + b|1⟩ with a = 0.6 and b = 0.8i (so |a|² + |b|² = 0.36 + 0.64 = 1). She shares a Bell pair with Bob.",
          "She performs a Bell-state measurement on her qubit and her half of the pair. I computed Bob’s resulting state for each of the four outcomes. Each outcome has probability 1/4.",
          "Outcome Φ⁺: Bob’s qubit is (0.6, 0.8i), exactly the original. Outcome Φ⁻: (0.6, −0.8i), which needs a Z correction. Outcome Ψ⁺: (0.8i, 0.6), which needs an X correction. Outcome Ψ⁻: (−0.8i, 0.6), which needs X then Z.",
          "Alice sends her two-bit outcome to Bob, and Bob applies the matching correction. Without the message, Bob’s qubit is a random-looking mixture of the four possibilities, so averaged over outcomes he has no information about the state.",
          "The state arrives complete, but Alice no longer has it (her Bell measurement destroyed it), consistent with no-cloning."
        ),
        p("Teleportation costs one Bell pair and two classical bits per qubit. A quantum network is therefore, at its core, a service for making Bell pairs available where they are needed, plus a classical network for the correction bits. This also explains why classical and quantum networks are built together."),
      ],
    },
    {
      id: "timing",
      heading: "Time: the speed of light and the cost of waiting",
      blocks: [
        p("The toy model counted rounds, not seconds. But the nodes must learn whether each attempt succeeded, and that news travels at the speed of light in fibre, about 2 × 10⁸ m/s (a standard figure that I did not reopen). For long segments this sets a hard limit on the attempt rate."),
        example(
          "Putting time into the 12-segment chain",
          "Segments of 100 km with a midpoint station 50 km away from each node. A photon takes 50 km / (2 × 10⁸ m/s) = 0.25 ms to reach the midpoint, and the herald takes another 0.25 ms to come back. An attempt cycle therefore lasts at least 0.5 ms, or at most 2,000 attempts per second per link.",
          "With about 124 rounds expected in the toy model, that is 124 × 0.5 ms ≈ 62 ms to establish all 12 links.",
          "Then the swap outcomes must reach an end node. The distance is 1,200 km, so the one-way message takes 1,200 km / (2 × 10⁸ m/s) = 6 ms.",
          "Total of about 68 ms, so the chain delivers on the order of 15 end-to-end pairs per second in this idealised model.",
          "In a real system the memories must survive at least 68 ms, plus whatever extra waiting accumulates. That already tells us what memory time is required, and why the memory coherence figure in an experiment is as important as the entanglement rate."
        ),
        h3("Efficiency of the interfaces"),
        p("The toy model used only fibre loss. Real nodes lose photons in several places: the matter qubit does not always emit into the fibre, couplers and converters lose some, and detectors miss some."),
        example(
          "Adding interface losses (assumed values)",
          "Suppose, only as an illustration, that each node’s emission-to-detection chain has an overall efficiency of 0.3, so that both photons together pass with probability 0.3² = 0.09. This number is assumed, not taken from a source.",
          "Per attempt on a 100 km segment: p = 0.09 × 0.025 = 0.0023, instead of 0.025.",
          "The expected number of rounds for 12 links becomes H₁₂/p = 3.10/0.0023 ≈ 1,373, ten times larger than the 124 of the fibre-only model.",
          "Hence the experimental effort on efficient photon collection and detection: every factor of two in efficiency per node is a factor of four in the success probability."
        ),
      ],
    },
    {
      id: "distributed",
      heading: "Linking processors: remote gates",
      blocks: [
        p("A network can also connect quantum computers. A standard construction, which I give as background and did not reopen a source for, performs a CNOT between a qubit in one machine and a qubit in another using one shared Bell pair, local operations, and two classical bits. So a remote two-qubit gate costs about one Bell pair."),
        example(
          "The rate limits the circuit",
          "Suppose a computation split across two machines needs 1,000 remote gates.",
          "At the Bell-pair rates reported in the Delft experiment, 9 Hz for one link and 7 Hz for the other, 1,000 pairs take about 1,000/9 = 111 s and 1,000/7 = 143 s.",
          "Inside one machine, gates take microseconds or less, so a 1,000-gate segment that would take about a millisecond locally takes minutes when each gate needs a remote pair.",
          "The ratio is roughly 10⁵. That is the gap between local and remote operation, and it explains why partitioning a computation to minimise remote gates is important, and why entanglement rates must rise by orders of magnitude before distributed computing can be competitive with simply building a bigger single machine.",
          "I give the time for local gates only as an order of magnitude, from the cycle time of about 1 µs quoted in the hardware lesson."
        ),
        callout("The IBM modular roadmap in this light", "The roadmap quoted in the fault-tolerance lesson uses multiple cryogenic modules linked by couplers inside one system. That is networking over metres or less, with very different constraints from fibre links over kilometres. Short-range links between modules are already part of the plans of hardware companies."),
      ],
    },
    {
      id: "classical",
      heading: "Classical versus quantum networks",
      blocks: [
        p("The comparison below collects the differences that the earlier sections derived. Each row can be traced back to a section of this lesson."),
        table(
          ["Feature", "Classical network", "Quantum network"],
          [
            ["Signal loss", "Amplify and regenerate every few tens of km", "Cannot amplify an unknown state (no-cloning); loss compounds as 0.16 dB/km"],
            ["Copying data", "Routers copy packets freely", "Copying an unknown qubit is impossible; teleportation moves, not copies"],
            ["Unit of service", "Packets delivered", "Bell pairs delivered, heralded, with a fidelity"],
            ["Extending range", "Repeaters", "Entanglement swapping plus memories, optionally purification"],
            ["Waiting", "Buffers hold data cheaply", "Memories decohere, so waiting has a hard time limit"],
            ["Control traffic", "Mostly in-band", "A classical channel is required for corrections and heralds"],
            ["Typical rate", "Gbit/s and above", "Hz for the memory-based link reported at Delft"],
          ],
          "Differences between classical and quantum networks, as derived in this lesson."
        ),
        p("Two rows deserve a second look. The rate row compares units that are not the same thing, because one Bell pair carries one qubit of teleported state, not one bit of data, so the gap is not simply nine orders of magnitude. And the classical-control row shows that a quantum internet is an addition to the classical one, not a replacement."),
        callout("A common misreading", "Entanglement does not send a message by itself. Bob’s half of a pair looks random until Alice’s classical bits arrive, which is why no signal travels faster than light."),
      ],
    },
    {
      id: "stages",
      heading: "The six stages of a quantum internet",
      blocks: [
        p("Wehner, Elkouss and Hanson proposed a roadmap in which quantum networks gain capabilities stage by stage. I opened the paper and list the stages and what each enables, as they describe them."),
        table(
          ["Stage", "Name", "What the network can do", "Example applications"],
          [
            ["1", "Trusted repeater networks", "Key distribution over short links through intermediate nodes that must be trusted; no end-to-end qubit transmission", "Quantum key distribution over metropolitan distances"],
            ["2", "Prepare and measure networks", "Any node can prepare a qubit and send it to any other node, which measures it", "Key distribution without trusting intermediate nodes, secure identification, position verification"],
            ["3", "Entanglement distribution networks", "Entanglement created end to end, with heralding; no quantum memory needed at the ends", "Device-independent key distribution"],
            ["4", "Quantum memory networks", "End nodes have memory and universal local control", "Blind quantum computing, secret sharing, longer telescope baselines, simple leader election, clock synchronisation"],
            ["5", "Few-qubit fault-tolerant networks", "Nodes perform fault-tolerant operations on a small number of logical qubits", "Higher-accuracy clock synchronisation, distributed quantum computation"],
            ["6", "Quantum computing networks", "Full-scale quantum computers exchanging quantum information arbitrarily", "Fast Byzantine agreement, secure multiparty quantum computation, weak coin flipping with arbitrarily small bias"],
          ],
          "From the roadmap paper as retrieved. Application lists are the paper’s examples, not guarantees."
        ),
        p("The staging makes it possible to place experiments. The satellite link of the earlier section distributes entanglement, which belongs to the third stage in its capability but without memory at the ends in that experiment. The three-node network, with a memory qubit and entanglement between non-neighbouring nodes, has features of the fourth stage on a small laboratory scale. Neither is a quantum internet. Stages five and six need the fault-tolerant machinery of the previous level."),
        callout("Why stage 1 exists", "Trusted-repeater networks use a pragmatic shortcut. Key distribution works over short links, and intermediate nodes pass keys along. It is useful today but requires trusting the nodes, so it gives up the end-to-end security that is the main appeal. Real repeaters, which avoid that trust, are what stages two to four are about."),
      ],
    },
    {
      id: "components",
      heading: "What a quantum network node needs",
      blocks: [
        ol(
          "A matter qubit that can be addressed individually and stored: a trapped ion, an atom, a spin in diamond, or a superconducting circuit, as in the hardware lesson.",
          "A matter–light interface that emits a photon entangled with the qubit, efficiently, at a wavelength that travels well in fibre (usually in the telecom band, which is why fibre loss figures like 0.16 dB/km are relevant). Different matter qubits emit at different wavelengths, so conversion is often needed.",
          "A memory long enough to hold entanglement while neighbouring links are made. The Delft experiment’s memory decayed over about 1,800 attempts, mainly from dephasing with T₂* ≈ 11.6 ms.",
          "Bell-state measurement and classical communication to report the outcome, so corrections can be applied in time.",
          "Heralding: a classical signal that says an attempt succeeded, so that only successful links are used. The three-node experiment ran real-time heralding and feed-forward without post-selection.",
          "Control software and timing synchronisation across the network."
        ),
        p("These requirements overlap with those of quantum computers, which is why network and computing hardware develop together. A superconducting chip, for instance, works at microwave frequencies and cannot send microwave photons far, so linking superconducting machines needs a transducer between microwaves and optical photons. That is an active research area, and I mention it from general knowledge without a source opened here."),
      ],
    },
    {
      id: "security",
      heading: "A note on security applications",
      blocks: [
        p("The best-known application of quantum networks is quantum key distribution (QKD), in which two parties establish a shared secret key and any eavesdropper disturbs the quantum signals in a detectable way. The roadmap paper lists it among the applications of the earliest stages. A later lesson, in Level 7, treats the protocols in detail. Two points belong here."),
        ul(
          "QKD only distributes keys. The messages themselves are encrypted with ordinary methods, and the key is used for that.",
          "Real QKD systems are limited by the same loss that limits everything else in this lesson. Distance is the main practical constraint, which is why repeaters and satellites matter for it, and why trusted-repeater chains are used today."
        ),
        p("QKD protects against a different threat from post-quantum cryptography. The latter replaces the mathematical problems that Shor’s algorithm breaks with ones believed hard for quantum computers, and runs on ordinary hardware. The NIST standards mentioned in the Shor lesson are of that kind. The two approaches address overlapping concerns by different means."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Entanglement allows instant messaging", "Swapping and teleportation need classical messages that travel no faster than light. Alone, each end’s state is random."],
            ["Quantum networks can use amplifiers like fibre-optic networks", "Quantum states cannot be copied or amplified. Repeaters use entanglement swapping and purification instead."],
            ["Longer chains are just as good if each link is good", "Fidelity multiplies along a chain: 12 links of fidelity 0.925 end with no entanglement."],
            ["A satellite link is a quantum internet", "It distributes entanglement between two ground stations, which is one capability, with low rates and clear-sky requirements."],
            ["The Delft network is a quantum internet", "It is a laboratory network of three nodes over metres, with a few entanglement events per second at best."],
            ["QKD makes encryption unbreakable in all respects", "It secures key exchange under its assumptions. Implementations have practical limits and the data must still be encrypted with that key."],
            ["Memory time is a minor detail", "Memory must outlast the waiting time for the slowest link. It is the central component of a repeater."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["What fraction of photons survive 200 km of fibre at 0.16 dB/km?", "10^(−0.016 × 200) = 10^(−3.2) = 6.3 × 10⁻⁴."],
          ["What fibre length reduces the signal by a factor of 100?", "20 dB / 0.16 dB/km = 125 km."],
          ["The satellite Bell value is 2.37 ± 0.09. How far above the classical limit 2, in standard errors?", "(2.37 − 2)/0.09 = 4.1."],
          ["In swapping two perfect Bell pairs, what is the probability of each of the four Bell outcomes?", "1/4 each."],
          ["Two Werner pairs have w = 0.9 and w = 0.8. What is the swapped pair’s w and F?", "w = 0.72, F = (1 + 3 × 0.72)/4 = 0.79."],
          ["How many swapped links of w = 0.9 are needed before the pair stops being entangled (w ≤ 1/3)?", "0.9ᵏ ≤ 0.333 for k ≥ 10.4, so 11 links (10 links give w = 0.349, still entangled)."],
          ["In the toy model, what is H_4?", "1 + 1/2 + 1/3 + 1/4 = 2.083."],
          ["In the toy model with n = 8 segments of 150 km, about how many rounds are expected?", "p = 10^(−2.4) = 0.0040 and H₈ = 2.718, so about 2.718/0.0040 ≈ 683."],
          ["Why does the toy model’s answer overstate what a real repeater achieves?", "It assumes perfect memories, perfect swaps and no decoherence while waiting. Real systems lose fidelity at each step and while waiting."],
          ["Which stage of the quantum internet roadmap first allows end-to-end qubit transmission?", "Stage 2, prepare and measure networks."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Satellite-based entanglement distribution over 1200 kilometers", url: "https://arxiv.org/abs/1707.01339", publisher: "arXiv 1707.01339, J. Yin et al., Science 2017", note: "Abstract opened. 1,203 km between ground stations, Bell value 2.37 ± 0.09, link efficiency over 12 orders of magnitude higher than fibre at 0.16 dB/km." },
    { title: "Quantum repeaters for communication", url: "https://arxiv.org/abs/quant-ph/9803056", publisher: "arXiv quant-ph/9803056, H.-J. Briegel, W. Dür, J. I. Cirac, P. Zoller, 1998", note: "Abstract opened. Nested purification, tolerance of errors at the percent level, error growth with channel length. Its abstract does not state a scaling law." },
    { title: "Quantum internet: A vision for the road ahead", url: "https://qutech.nl/wp-content/uploads/2018/10/Quantum-internet-A-vision.pdf", publisher: "S. Wehner, D. Elkouss, R. Hanson, Science 362 (2018)", note: "Opened. Six stages and their applications; no copying or amplification of qubits." },
    { title: "Realization of a multi-node quantum network of remote solid-state qubits", url: "https://arxiv.org/abs/2102.04471", publisher: "arXiv 2102.04471, M. Pompili et al., Science 2021", note: "Opened. Three NV-centre nodes; link fidelities above 0.8; Alice–Charlie fidelity 0.551 average; memory results." },
    { title: "Physics 219 Quantum Computation: lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Free notes covering teleportation and entanglement distribution. Not reopened for this page." },
  ],
};
