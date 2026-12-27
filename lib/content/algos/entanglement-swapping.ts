import type { Algorithm } from "../algorithmTypes";

export const entanglementSwappingAlgorithm: Algorithm = {
  slug: "entanglement-swapping",
  name: "Entanglement Swapping",
  year: "1993",
  inventor: "Marek Żukowski, Anton Zeilinger, Michael A. Horne and Artur K. Ekert",
  category: "foundational",
  speedupType: "none-proven",
  difficulty: 3,
  summary: "Entanglement swapping takes two entangled pairs, A–B and C–D, and makes a joint Bell measurement on B and C; afterwards A and D share an entangled pair although they never interacted. It is the joining step of quantum repeater designs and the heralding step of event-ready Bell tests.",
  problem: "Two distant parties want to share an entangled pair, but a photon sent the whole way through fibre is lost with a probability that grows exponentially with distance, and no amplifier can boost a qubit without disturbing it. The task is to create entanglement between two endpoints that have no direct quantum channel, using only pairs that each span a shorter link, local operations at a middle station and classical messages, and to know (to herald) when it has worked.",
  howItWorks: "A middle station holds one qubit from each of two pairs. It measures those two qubits in the Bell basis, which has four outcomes, each with probability 1/4 for perfect input pairs. The measurement uses up the middle entanglement and leaves the two outer qubits in the Bell state that matches the outcome. The station sends the two-bit outcome to one endpoint, which applies I, Z, X or ZX to turn every case into the same target state, or simply relabels its later measurement results. With photons and linear optics only two of the four outcomes can be identified, so a swap succeeds at most half the time.",
  realWorldImpact: "Swapping has moved from a 1998 tabletop photon experiment to a working ingredient of network testbeds. Hensen and colleagues at Delft used an event-ready version in 2015 to close the detection and locality loopholes in a Bell test between electron spins 1.3 km apart, and Pompili and colleagues swapped entanglement through the middle node of a three-node diamond network in 2021. Field experiments with telecom photons, such as a 2017 test over 103 km of fibre by Sun and colleagues, show it can run over deployed fibre. None of these yet delivers long-distance entanglement faster than direct transmission would; that requires memories, purification and better Bell measurements.",
  lastUpdated: "December 27, 2026",
  overview: [
    "Entanglement swapping is a protocol, not a speed-up algorithm. Its input is two entangled pairs that share no particle; its output is one entangled pair between the two particles that were furthest apart. The cost is the two middle particles, one Bell-state measurement (a joint measurement that asks which of the four maximally entangled two-qubit states a pair is in) and two classical bits. No computational advantage is claimed or involved, which is why this page lists its speed-up type as none proven.",
    "The protocol is teleportation applied to a qubit that is itself half of an entangled pair. The Quantum Teleportation Protocol page covers the teleportation of a single unknown state, with its own noise model and hardware records; this page treats what is specific to swapping: the herald it provides, what happens to partially entangled inputs, how the type of noise decides how far a chain of swaps can go, and the loss budget of photonic swaps. The worked numbers here differ from the dictionary entry’s Werner examples and were computed for this page.",
    "Three facts organise the rest of the page. First, a perfect swap preserves perfect entanglement but cannot add any on average: noisy inputs give a noisier output. Second, a photonic swap without quantum memories does not beat fibre loss, because both photons must survive their half-links in the same attempt. Third, the herald, the detector click that says a swap happened, is useful even when swaps are rare, because it lets an experiment count every trial instead of discarding failures after the fact.",
  ],
  history: [
    "The 2022 Nobel Prize scientific background credits Bennett and colleagues’ 1993 teleportation paper with first discussing the idea, and says that later the same year Marek Żukowski, Anton Zeilinger, Michael Horne and Artur Ekert coined the term. Their letter, “Event-ready-detectors Bell experiment via entanglement swapping”, appeared in Physical Review Letters volume 71, pages 4287–4290, and proposed a Bell test in which detecting one photon from each of two independent sources announces that the other two are entangled.",
    "Jian-Wei Pan, Dik Bouwmeester, Harald Weinfurter and Zeilinger reported the first experiment in Physical Review Letters in 1998 (volume 80, page 3891). As the Nobel background describes it, a UV pulse passed twice through one BBO crystal to make two photon pairs; photons 2 and 3 met on a beam splitter, and a coincidence projected them onto the singlet state Ψ⁻, after which fourfold coincidences showed that photons 1 and 4 were entangled.",
    "Briegel, Dür, Cirac and Zoller made swapping the backbone of the quantum repeater in 1998: connect short pairs by Bell measurements, purify, connect again, in nested levels. Bose, Vedral and Knight analysed swapping of partially entangled pure states in a paper posted in December 1998, and Calsamiglia and Lütkenhaus proved in 2000 that linear optics with vacuum ancillas cannot identify four equally likely Bell states with probability above 50%.",
    "The event-ready idea reached its intended use in 2015, when Hensen and colleagues at Delft heralded spin–spin entanglement with a photonic Bell measurement at a station between two laboratories 1,280 m apart and reported a loophole-free CHSH violation. In 2021 the same group’s three-node network (Pompili and colleagues) swapped entanglement through a memory-equipped middle node with real-time heralding.",
  ],
  intuition: [
    "Think of each Bell pair as a correlated pair whose correlation holds in every measurement basis at once. When the middle station measures B and C jointly, it learns a relation between them (for example “B and C agree in the Z basis and disagree in the X basis”) and nothing about either one alone. Because A is tied to B and D is tied to C, that relation is inherited by A and D. The station has transferred a correlation, not a particle.",
    "Nothing travels from A to D. Before the outcome is known, the state of A and D averaged over the four outcomes is completely mixed, so neither endpoint can see any change, and no signal is faster than light. Only after the two classical bits arrive can the endpoints sort their data into the right Bell state.",
    "A swap cannot repair damage on average: the worked example below shows the average entanglement of the output limited by the inputs. Making pairs better needs a separate protocol, entanglement purification.",
  ],
  steps: [
    "Create pair 1 between node A and the middle station M (qubits A and B), and pair 2 between M and node D (qubits C and D). In repeater designs each pair is heralded and stored in a memory until its partner exists.",
    "At M, perform a Bell-state measurement on B and C. With matter qubits this is a CNOT from B to C, a Hadamard on B and two single-qubit readouts; with photons it is interference on a beam splitter followed by detection.",
    "Read the two-bit outcome. For two perfect Φ⁺ inputs, the outcomes Φ⁺, Φ⁻, Ψ⁺ and Ψ⁻ each occur with probability 1/4 and leave A and D in that same Bell state.",
    "Send the two bits to A or D. The receiving node applies I, Z, X or ZX respectively (or tracks the Pauli in software, a Pauli frame) so that every outcome yields Φ⁺ between A and D.",
    "In a chain of n links, perform n − 1 swaps, either one after another or in a nested order (adjacent pairs first, then pairs of pairs), with purification between levels when the target fidelity demands it.",
  ],
  workedExample: [
    "This page uses inputs that the lessons and dictionary do not: two identical pure but partially entangled pairs, cos θ|00⟩ + sin θ|11⟩ with θ = π/8. Each has cos²θ = 0.8536, concurrence sin 2θ = 0.7071 and entanglement entropy 0.6009 ebit. Numbers were computed in NumPy on 27 December 2026; θ is an illustrative choice.",
    "Projecting the middle qubits onto the Bell basis gives unequal outcome probabilities. Φ⁺ and Φ⁻ each occur with probability (cos⁴θ + sin⁴θ)/2 = 0.375, and leave A and D, after correction, in 0.9856|00⟩ + 0.1691|11⟩, a weaker pair with concurrence 2cos²θ sin²θ/(cos⁴θ + sin⁴θ) = 1/3. Ψ⁺ and Ψ⁻ each occur with probability cos²θ sin²θ = 0.125 and leave a perfect Bell pair with concurrence 1.",
    "So a quarter of the time the swap hands A and D a maximally entangled pair, better than either input, and three quarters of the time a worse one. The average concurrence is 0.75 × 1/3 + 0.25 × 1 = 0.5, which equals 0.7071 × 0.7071, the product of the input concurrences. The average entanglement entropy falls from 0.6009 to 0.3905 ebit.",
    "Bose, Vedral and Knight pointed out this effect: the Ψ outcomes are a heralded way to concentrate entanglement, and the quantity they call E_S (twice the smaller squared Schmidt coefficient, here 2 sin²θ = 0.2929) is conserved on average. The NumPy check gives 0.75 × 0.0572 + 0.25 × 1 = 0.2929. The deep sections give the full trace, the code and a second example with noisy links.",
  ],
  complexity: [
    { label: "Quantum resources per swap", value: "Two input pairs and one Bell-state measurement on the two middle qubits; one output pair (the two middle qubits are consumed)" },
    { label: "Classical communication", value: "Two bits from the middle station to one endpoint, for qubit pairs; the correction is a single Pauli gate or a relabelling" },
    { label: "Success probability, matter qubits", value: "Deterministic in principle (CNOT, Hadamard, two readouts); real devices add gate and readout errors and status checks, as Pompili et al. 2021 report" },
    { label: "Success probability, linear optics", value: "At most 1/2 with vacuum ancillas (Calsamiglia and Lütkenhaus 2000); 1/4 when only Ψ⁻ is identified, as in Sun et al. 2017; both multiplied by detector efficiency squared" },
    { label: "Fidelity of one swap of two Werner pairs", value: "F′ = F² + (1 − F)²/3, assuming perfect operations; 0.97 → 0.9412 (computed here); lower with imperfect gates and measurements, per Briegel et al. 1998" },
    { label: "Loss scaling without memories", value: "Herald probability ∝ 10^(−αL/10) for total length L at α dB/km, the same exponent as direct transmission, because both half-links must succeed in one attempt" },
  ],
  hardwareNeeds: [
    "Entangled-pair sources on each link. Photonic experiments use spontaneous parametric down-conversion; Sun and colleagues (2017) clocked two independent time-bin sources at 1 GHz. Matter-node experiments entangle a spin with an emitted photon and herald spin–spin entanglement by detecting photons, as in Hensen et al. 2015 and Pompili et al. 2021.",
    "A Bell-state measurement at the middle. For photons this needs indistinguishable photons arriving together on a beam splitter and fast single-photon detectors; Sun and colleagues report that a detector recovery time of about 40 ns kept them from identifying Ψ⁺ as well as Ψ⁻. For matter qubits it needs a two-qubit gate between a communication qubit and a memory, which took about 1 ms in Pompili and colleagues’ middle node.",
    "Quantum memory at nodes that must wait. In the 2021 three-node experiment the carbon-13 memory at the middle node decayed with a constant of about 1,800 entanglement attempts, and the protocol timed out after 450 attempts.",
    "Fast classical links and feed-forward. Pompili and colleagues report about 100 µs for the feed-forward step; without it, results must be sorted after the fact and the output pair cannot be used live.",
  ],
  applications: [
    "Quantum repeaters: joining short heralded links into long ones, with purification or error correction between levels, as in the Briegel–Dür–Cirac–Zoller scheme.",
    "Event-ready and loophole-free Bell tests: the herald tells the experimenters when a pair exists, so lost particles do not open the detection loophole; Hensen et al. 2015 is the main example.",
    "Device-independent and measurement-device-independent key distribution: a heralded pair is the resource for device-independent QKD, and the untrusted relay in MDI-QKD performs a Bell measurement of the same kind on photons from two senders.",
    "Multi-node networks: delivering entanglement between nodes with no direct link, for example the outer nodes of Delft’s three-node network, and as a step toward teleporting between non-neighbouring nodes.",
  ],
  limitations: [
    "It cannot improve fidelity on average. For Werner inputs the white-noise weights multiply; for the illustrative F = 0.97 links on this page, a plain chain stops violating the CHSH inequality after 8 links (computed in the deep sections).",
    "Photonic swaps are probabilistic: linear optics identifies at most two of four Bell states, and each photon must be detected, so the herald rate falls with the square of detector efficiency.",
    "Without memories, splitting a fibre link at a midpoint station heralds pairs but does not raise the rate above direct transmission’s exponential scaling.",
    "Real nodes add errors at every step. Pompili and colleagues report elementary links near 0.81 fidelity and a swapped pair at 0.551 averaged over outcomes, lower than the 0.672 an ideal swap of two such Werner links would give (this page’s calculation).",
  ],
  misconceptions: [
    "“Swapping sends entanglement faster than light.” The outer pair is only usable after two classical bits arrive; before that, its averaged state is maximally mixed.",
    "“Swapping creates entanglement from nothing.” It consumes two pairs to make one, and the output is never better on average than the inputs allow.",
    "“The particles must interact or share a source.” The 1998 experiment’s point was that photons 1 and 4 never interacted; Sun et al. 2017 used independent sources with separate clocks.",
    "“Any Bell measurement will do.” A partial Bell measurement halves the success rate or worse, and an imperfect one lowers the output fidelity at every connection.",
  ],
  howItCompares: [
    "Against direct transmission: a photon sent over the full distance has the same loss exponent as a memoryless midpoint swap, but no herald. With memories and many segments, swapping changes the scaling, as the Quantum Networking Fundamentals lesson works out in a toy model.",
    "Against teleportation: identical circuit, different input. Teleportation sends an unknown state; swapping sends half of a pair, and the result is checked with Bell tests or fidelity estimates rather than state-by-state comparison.",
    "Against purification: purification consumes several noisy pairs on the same link to make one better pair; swapping consumes pairs on adjacent links to make one longer pair. Repeaters alternate the two.",
  ],
  whyItMatters: [
    "Every long-distance entanglement scheme with intermediate stations, whether a first-generation repeater, a memory-based network or an error-corrected link, contains a Bell measurement that swaps entanglement. Its loss budget and error propagation are the basis for judging repeater claims.",
  ],
  faq: [
    {
      q: "Is entanglement swapping the same as teleportation?",
      a: "The circuit is the same: a Bell measurement, two classical bits and a Pauli correction. In teleportation the input is an unknown single-qubit state; in swapping it is one half of an entangled pair, so what moves is the entanglement with a third particle.",
    },
    {
      q: "What is the success probability of an entanglement swap?",
      a: "With qubits that support a CNOT and readout, all four Bell outcomes can be distinguished and an ideal swap always succeeds. With photons and linear optics, Calsamiglia and Lütkenhaus proved a 50% ceiling for four equally likely Bell states; Sun and colleagues’ 2017 field test identified only Ψ⁻, giving 25% before detector losses.",
    },
    {
      q: "What fidelity do you get after swapping two noisy pairs?",
      a: "For two Werner pairs with fidelity F and perfect operations, F′ = F² + (1 − F)²/3, so 0.97 becomes 0.9412. Briegel and colleagues’ 1998 connection formula adds factors for gate and measurement errors; with all three error parameters at 0.99 the same two links give 0.9095 (computed here).",
    },
    {
      q: "How many swaps can you chain before Bell violation is lost?",
      a: "It depends on the noise, not only the fidelity. For depolarising (Werner) links with F = 0.97, the CHSH value drops below 2 after 8 links. For pure dephasing links of the same fidelity, the computed CHSH value stays just above 2 even at 32 links, and an even mix of the two noises loses violation at 11 links.",
    },
    {
      q: "Does a midpoint swap help with fibre loss?",
      a: "Not by itself. Each photon crosses half the distance, but both must arrive in the same attempt, so the probability is 10^(−αL/20) squared, which is the full-length loss again. The gain comes when a memory holds one half-link while the other keeps trying.",
    },
    {
      q: "Can a swap make a pair more entangled than the inputs?",
      a: "For some outcomes, yes. Swapping two cos θ|00⟩ + sin θ|11⟩ pairs with θ = π/8 yields a perfect Bell pair 25% of the time but a weaker pair the other 75%, and the average concurrence equals the product of the input concurrences, 0.5.",
    },
    {
      q: "Has entanglement swapping been done over long distances or with satellites?",
      a: "The longest fibre test reviewed here is Sun and colleagues’ 2017 field experiment over 103 km of fibre with about 29 dB total loss, at about three fourfold events per hour. The Micius satellite has distributed entangled pairs between stations 1,203 km apart, but this page did not find a satellite entanglement-swapping result among the sources it reviewed.",
    },
  ],
  related: [
    "quantum-teleportation-protocol",
    "entanglement-purification",
    "e91-protocol",
    "device-independent-qkd",
    "mdi-qkd",
    "superdense-coding",
  ],
  relatedLearnSlug: "quantum-networking-fundamentals",
  lessonLinks: [
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
    { slug: "entropy-and-entanglement-measures", title: "Entropy and Entanglement Measures" },
  ],
  termLinks: [
    { slug: "entanglement-swapping", title: "Entanglement Swapping" },
    { slug: "quantum-repeater", title: "Quantum Repeater" },
    { slug: "bell-state", title: "Bell State" },
    { slug: "concurrence", title: "Concurrence" },
    { slug: "heralded-entanglement", title: "Heralded Entanglement" },
  ],
};
