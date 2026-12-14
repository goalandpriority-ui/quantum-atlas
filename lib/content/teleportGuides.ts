import type { Reference } from "@/lib/content/gatesGuide";

export const TELEPORT_REVIEWED = "13 December 2026";

export type TSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "bell" | "outcomes" | "superdense" | "fidelity" | "resources";
  code?: { title: string; code: string; note?: string }[];
};

export type TeleportGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: TSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "C. H. Bennett et al., “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels”, Physical Review Letters 70, 1895 (1993), abstract", url: "https://ui.adsabs.harvard.edu/abs/10.1103/PhysRevLett.70.1895/abstract", note: "The original protocol: a shared EPR pair, a joint measurement by Alice, and a classical message that lets Bob rebuild the state Alice destroyed." },
  { label: "C. H. Bennett and S. J. Wiesner, “Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states”, Physical Review Letters 69, 2881 (1992), abstract", url: "https://link.aps.org/abstract/PRL/v69/p2881", note: "The superdense coding proposal: one of four operations on one particle of an EPR pair, read back by a joint measurement." },
  { label: "K. Mattle, H. Weinfurter, P. G. Kwiat and A. Zeilinger, “Dense coding in experimental quantum communication”, Physical Review Letters 76, 4656 (1996)", url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week9/Dense_coding_Zeilinger1996.pdf", note: "The first dense coding experiment, with polarization-entangled photons and three distinguishable messages per photon." },
  { label: "D. Bouwmeester et al., “Experimental quantum teleportation”, Nature 390, 575 (1997), abstract", url: "https://ui.adsabs.harvard.edu/abs/10.1038/37539/abstract", note: "Teleportation of a photon’s polarization using a joint measurement with one photon of an entangled pair." },
  { label: "S. Popescu, “Bell’s inequalities versus teleportation: What is nonlocality?”, Physical Review Letters 72, 797 (1994), abstract", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.72.797", note: "Shows that some mixed states violate no Bell-type inequality and can still be used for teleportation." },
  { label: "M. Horodecki, P. Horodecki and R. Horodecki, “General teleportation channel, singlet fraction and quasi-distillation”, arXiv:quant-ph/9807091", url: "https://arxiv.org/abs/quant-ph/9807091", note: "The theorem f = (F d + 1)/(d + 1) linking the best teleportation fidelity to the singlet fraction, used in the noisy entanglement guide." },
  { label: "D. Gottesman and I. L. Chuang, “Quantum Teleportation is a Universal Computational Primitive”, arXiv:quant-ph/9908010, published in Nature 402, 390 (1999)", url: "https://www.arxiv.org/abs/quant-ph/9908010", note: "Gate teleportation: useful gates made by teleporting qubits through special entangled states." },
  { label: "J.-G. Ren et al., “Ground-to-satellite quantum teleportation”, arXiv:1707.00934", url: "https://arxiv.org/abs/1707.00934", note: "Teleportation from a ground observatory to a low Earth orbit satellite over up to 1400 km, average fidelity 0.80 ± 0.01." },
  { label: "S. L. N. Hermans et al., “Qubit teleportation between non-neighboring nodes in a quantum network”, arXiv:2110.11373", url: "https://arxiv.org/pdf/2110.11373", note: "Three-node network of nitrogen-vacancy centres; teleportation from Charlie to Alice after entanglement swapping at Bob, fidelity 0.702(11) against the classical bound of 2/3." },
  { label: "IBM Quantum Learning, Basics of quantum information: Superdense coding", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/superdense-coding.md", note: "The protocol in Z-then-X form, Bob’s decoding, and the link to Holevo’s theorem." },
  { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/introduction", note: "The e-bit as a unit of entanglement, contrasted with one bit of shared randomness." },
  { label: "IBM Quantum Learning, Utility-scale quantum computing: Teleportation", url: "https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/teleportation", note: "Teleportation as a dynamic circuit with mid-circuit measurement and if_test, run on IBM hardware." },
];

export const guides: TeleportGuide[] = [
  {
    slug: "what-quantum-teleportation-is",
    title: "What quantum teleportation is, and what it is not",
    summary: "Moving an unknown qubit from Alice to Bob using a shared entangled pair and two classical bits. No matter moves, and nothing outruns light.",
    minutes: 7,
    sections: [
      {
        h: "The task",
        p: ["Alice holds a qubit in a state she does not know. She wants Bob, far away, to end up with a qubit in exactly that state. She cannot measure the qubit to find the state, because one measurement of an unknown state gives only a little information and destroys it. She cannot copy it, because of the no-cloning theorem. And sending the qubit itself may be impossible if the channel is lossy."],
      },
      {
        h: "What teleportation uses",
        list: [
          "A shared entangled pair, one qubit with Alice and one with Bob, made earlier.",
          "Two classical bits, sent from Alice to Bob by an ordinary channel.",
          "A few gates and measurements on each side.",
        ],
        p: ["At the end Bob holds the message qubit, and Alice’s original is destroyed. The state has moved, not been copied."],
      },
      {
        h: "What it is not",
        list: [
          "It is not matter transport. Only the quantum state moves, and Bob’s qubit was already there.",
          "It is not faster than light. Bob cannot use his qubit until the two classical bits arrive, and those travel at light speed at best.",
          "It does not copy. Alice’s qubit is consumed by her measurement.",
        ],
        callout: "The outcomes table in the step-by-step part shows that before the bits arrive, Bob’s qubit is a random-looking mix that says nothing about the message.",
      },
      {
        h: "Why the no-cloning theorem survives",
        p: ["The no-cloning theorem says no process can take an unknown state and produce two copies of it. Teleportation respects this because there is never a moment when both Alice and Bob hold the state. Alice’s joint measurement turns her qubit and her half of the pair into two classical bits, and from then on nothing at her end depends on the message. Bob’s qubit only becomes the message once he applies the correction. In the 1993 paper’s words, Bob ends up with an exact replica of the state that Alice destroyed."],
      },
    ],
    tryIt: [{ label: "Teleport a qubit tab", href: "/quantum-teleportation-lab" }, { label: "Myth: teleportation moves matter", href: "/myths/quantum-teleportation-moves-matter" }, { label: "Lesson: quantum teleportation", href: "/learn/quantum-teleportation-lesson" }],
    faq: [
      { q: "Is the person or object transported?", a: "No. Only the quantum state of one qubit is transferred, to a qubit that already exists at the destination." },
      { q: "Why two classical bits?", a: "There are four possible corrections Bob might need, and two bits name one of four." },
      { q: "Does the shared pair get used up?", a: "Yes. It is consumed by the protocol." },
    ],
    related: ["teleportation-step-by-step", "why-teleportation-is-not-faster-than-light"],
  },
  {
    slug: "teleportation-step-by-step",
    title: "Teleportation step by step, with the amplitudes",
    summary: "The circuit, stage by stage, and the algebra showing why Bob’s qubit is the message up to a known correction.",
    minutes: 10,
    sections: [
      {
        h: "The setup",
        p: ["Three qubits. q0 holds the message |ψ⟩ = α|0⟩ + β|1⟩. q1 and q2 start as the Bell pair (|00⟩ + |11⟩)/√2, with q1 given to Alice and q2 to Bob. The lab’s Teleport tab shows the eight amplitudes at every stage."],
      },
      {
        h: "Alice’s two gates",
        list: [
          "A CNOT with q0 as control and q1 as target.",
          "A Hadamard on q0.",
        ],
        p: ["These two gates are the Bell-basis measurement in disguise: they turn the four Bell states of (q0, q1) into the four values 00, 01, 10, 11 that can be read out directly."],
      },
      {
        h: "The key rearrangement",
        p: ["Write the full state and group terms by the values of q0 and q1. After the two gates it becomes an equal sum of four terms, each a basis state of q0 q1 times a version of the message on Bob’s qubit:"],
        formula: [
          "½ [ |00⟩(α|0⟩ + β|1⟩) + |01⟩(α|1⟩ + β|0⟩) + |10⟩(α|0⟩ − β|1⟩) + |11⟩(α|1⟩ − β|0⟩) ]",
        ],
      },
      {
        h: "Measure, send, correct",
        p: ["Alice measures q0 and q1, getting one of the four results with probability ¼ each. Bob’s qubit collapses to the matching version of the message. She sends the two bits. Bob applies X if the second bit is 1, then Z if the first bit is 1, and recovers |ψ⟩ exactly. The table is produced by the lab’s simulator."],
        table: "outcomes",
      },
      {
        h: "What the numbers show",
        p: ["All four results are equally likely, and before the correction Bob’s qubit overlaps the message by an amount that varies, averaging 50 percent over all messages. After the correction the overlap is 100 percent in every row."],
      },
      {
        h: "Working the uncorrected overlaps by hand",
        p: ["The before column of the table has a simple pattern. Write the message as a point on the Bloch sphere with components x = sin θ cos φ, y = sin θ sin φ and z = cos θ. When Bob holds the message with X applied, his overlap with the true message is x squared. With Z applied it is z squared, and with both it is y squared. For the lab’s default message, θ = 70° and φ = 40°, that gives 0.518, 0.117 and 0.365, the same values the simulator prints for results 01, 10 and 11. The three squares always add up to 1, so together with the perfect 00 row the four rows always average to exactly one half."],
        formula: ["|⟨ψ|X|ψ⟩|² = x²,  |⟨ψ|Z|ψ⟩|² = z²,  |⟨ψ|XZ|ψ⟩|² = y²,  x² + y² + z² = 1"],
      },
    ],
    tryIt: [{ label: "Teleport a qubit tab: step through the five stages", href: "/quantum-teleportation-lab" }],
    faq: [
      { q: "Does the message need to be known to the sender?", a: "No. The protocol works for any state, including entangled ones, without anyone learning the amplitudes." },
      { q: "Why are the corrections X and Z?", a: "The four versions of Bob’s qubit differ from the message by the Pauli operators I, X, Z and XZ, each of which is undone by itself." },
      { q: "What if Alice gets 00?", a: "Bob’s qubit is already the message and he does nothing." },
    ],
    related: ["what-quantum-teleportation-is", "bell-states-and-the-bell-measurement"],
  },
  {
    slug: "why-teleportation-is-not-faster-than-light",
    title: "Why teleportation cannot send signals faster than light",
    summary: "Before the classical bits arrive, Bob’s qubit is perfectly random for every message. The average of the four cases is the centre of the Bloch sphere.",
    minutes: 7,
    sections: [
      {
        h: "The worry",
        p: ["Alice’s measurement seems to change Bob’s qubit instantly, and the qubit ends up as the message. Does that send information instantly?"],
      },
      {
        h: "What Bob can actually observe",
        p: ["Bob does not know which of the four results Alice got. From his side, his qubit is in one of four states with probability ¼ each. Averaging them gives the maximally mixed state, whatever the message was. The Why no faster-than-light tab shows the averaged Bloch vector as (0, 0, 0) for every message you try."],
        callout: "A state that is identical for every possible message carries no information about the message.",
      },
      {
        h: "What the bits add",
        p: ["Only when Bob learns which of the four cases occurred can he apply the right correction. That knowledge travels as classical bits, which cannot beat light. So the speed limit on the whole protocol is set by the classical channel.", "Experiments show the same thing. In the three-node network of Hermans and colleagues, switching off the feed-forward of Alice’s bits dropped the fidelity to 0.501, the value expected from a completely mixed qubit."],
      },
      {
        h: "Same as other entanglement effects",
        p: ["This is the same pattern as in the Bell-test experiments: the correlations are real, but each side’s local results look random until compared through an ordinary channel. See the myths page for the general claim that entanglement cannot send messages."],
      },
    ],
    tryIt: [{ label: "Why no faster-than-light tab", href: "/quantum-teleportation-lab" }, { label: "Myth: entanglement and faster-than-light messages", href: "/myths/entanglement-faster-than-light-messages" }],
    faq: [
      { q: "Does the state change instantly at Bob’s end?", a: "In the standard description, yes, but he cannot tell. His local state looks the same before and after Alice’s measurement unless he knows her result." },
      { q: "Could Bob guess the correction?", a: "With probability ¼ he guesses right, and then he cannot tell whether he did." },
      { q: "So what is faster than light, if anything?", a: "Nothing usable. The correlations do not carry information." },
    ],
    related: ["teleportation-step-by-step", "noisy-entanglement-and-fidelity"],
  },
  {
    slug: "bell-states-and-the-bell-measurement",
    title: "Bell states and the Bell measurement",
    summary: "The four maximally entangled two-qubit states, how they are made, and how CNOT plus Hadamard tells them apart.",
    minutes: 8,
    sections: [
      {
        h: "The four states",
        p: ["Four orthogonal two-qubit states are each maximally entangled. They form a basis, the Bell basis, just as 00, 01, 10 and 11 form the standard basis. The table lists them as the lab’s simulator builds them."],
        table: "bell",
      },
      {
        h: "Making one",
        p: ["Start with |ab⟩. Apply a Hadamard to the first qubit and then a CNOT from the first to the second. The two bits a and b select which of the four Bell states appears."],
      },
      {
        h: "Measuring in the Bell basis",
        p: ["Run the same circuit backwards: CNOT, then Hadamard on the first qubit, then measure both qubits in the standard basis. The two bits you read say which Bell state the pair was in. This is exactly what Alice does in teleportation, and what Bob does in superdense coding."],
      },
      {
        h: "Why this matters",
        p: ["Neither teleportation nor superdense coding needs anything beyond Bell states, the CNOT gate, the Hadamard gate and measurement. They are the standard first examples of what entanglement is for."],
      },
    ],
    tryIt: [{ label: "Superdense coding tab", href: "/quantum-teleportation-lab" }, { label: "Dictionary: Bell state", href: "/dictionary/bell-state" }, { label: "Entanglement Lab", href: "/entanglement-visualizer" }],
    faq: [
      { q: "Why are they called Bell states?", a: "After John Bell, whose inequality tests the correlations they produce." },
      { q: "Are all maximally entangled two-qubit states Bell states?", a: "Every maximally entangled two-qubit state can be turned into one of them by local operations on each qubit." },
      { q: "Can I tell them apart with single-qubit measurements?", a: "Not all four. The Bell measurement needs an operation that acts on both qubits together." },
      { q: "Is the Bell measurement easy with photons?", a: "Not fully. In the 1996 dense coding experiment of Mattle and colleagues the interferometric analyser told apart only three of the four Bell states." },
    ],
    related: ["superdense-coding", "teleportation-step-by-step"],
  },
  {
    slug: "superdense-coding",
    title: "Superdense coding: two classical bits in one qubit",
    summary: "With a shared Bell pair, sending a single qubit can deliver two classical bits. The full protocol, case by case.",
    minutes: 8,
    sections: [
      {
        h: "The claim",
        p: ["A single qubit, sent alone, can carry at most one classical bit reliably. If the sender and receiver already share an entangled pair, the sender can fit two bits into the one qubit she sends. This is superdense coding, proposed by Bennett and Wiesner in 1992. In their paper the roles are swapped: Alice prepares the pair and sends one particle to Bob, Bob applies one of four operations and returns it, and Alice reads which operation he used by measuring both particles together."],
      },
      {
        h: "The protocol",
        list: [
          "Alice and Bob share (|00⟩ + |11⟩)/√2, with Alice holding the first qubit.",
          "To send two bits, Alice applies one of I, X, Z or X then Z to her qubit. Each choice turns the pair into a different Bell state.",
          "She sends her qubit to Bob.",
          "Bob now holds both. He applies CNOT then Hadamard and measures. The two bits come out with certainty.",
          "IBM’s course writes the same protocol with Z for the second bit and X for the first, applied in that order. Swapping the order only changes a global sign, which no measurement can see.",
        ],
        table: "superdense",
      },
      {
        h: "Why it is not a free lunch",
        p: ["The shared pair had to be distributed earlier, which costs a qubit sent through the network. Counting every qubit that crosses the channel, the total is two qubits for two bits. The advantage is that the pair can be sent in advance, when the channel is idle, leaving the later transmission with a rate of two bits per qubit."],
      },
    ],
    tryIt: [{ label: "Superdense coding tab: try all four messages", href: "/quantum-teleportation-lab" }],
    faq: [
      { q: "Does this break any information limit?", a: "No. Holevo’s theorem limits a qubit to one classical bit when no entanglement is shared. With a shared pair the capacity is different, and counting the qubit that delivered the pair, two qubits still carry two bits." },
      { q: "Can an eavesdropper read the bits?", a: "She would need both qubits. With only the one in transit, she sees a completely random qubit." },
      { q: "Has it been done in a laboratory?", a: "Yes. Mattle, Weinfurter, Kwiat and Zeilinger demonstrated it with entangled photons in 1996. Their analyser could tell apart three of the four Bell states, so each photon carried one of three messages, a factor of 1.58 over one bit." },
    ],
    related: ["bell-states-and-the-bell-measurement", "teleportation-and-superdense-coding-compared"],
  },
  {
    slug: "teleportation-and-superdense-coding-compared",
    title: "Teleportation and superdense coding: two sides of one idea",
    summary: "One uses a shared pair and classical bits to move a qubit. The other uses a shared pair and a qubit to move classical bits.",
    minutes: 6,
    sections: [
      {
        h: "The resource count",
        table: "resources",
      },
      {
        h: "Reading it",
        p: ["Teleportation turns one entangled pair and two classical bits into one qubit of communication. Superdense coding turns one entangled pair and one qubit into two classical bits. Each is the other run in reverse, with the roles of the two kinds of information exchanged."],
      },
      {
        h: "What they share",
        list: [
          "Both start from the same Bell pair.",
          "Both use the Bell measurement circuit, CNOT then Hadamard.",
          "Both rely on the four Pauli operations I, X, Z and XZ being distinguishable through the pair.",
        ],
      },
      {
        h: "Why this symmetry matters",
        p: ["It supports the idea that entanglement is a resource that can be spent, in fixed exchange rates, to convert between types of communication. In quantum information theory the standard unit is the ebit, one maximally entangled pair. IBM’s course contrasts an e-bit with one bit of shared randomness: the second gives correlated coin flips, but it cannot power either protocol."],
      },
    ],
    tryIt: [{ label: "Teleport a qubit tab", href: "/quantum-teleportation-lab" }, { label: "Superdense coding tab", href: "/quantum-teleportation-lab" }],
    faq: [
      { q: "What is an ebit?", a: "One maximally entangled pair of qubits, used as a unit of entanglement." },
      { q: "Can you teleport and superdense-code with the same pair?", a: "Only one at a time. Each use consumes the pair." },
      { q: "Is one more useful than the other?", a: "Teleportation is the more widely used idea, in networks and in gate teleportation." },
    ],
    related: ["superdense-coding", "teleportation-in-quantum-networks"],
  },
  {
    slug: "noisy-entanglement-and-fidelity",
    title: "Noisy entanglement: how good must the shared pair be?",
    summary: "The quality of the shared pair sets the quality of teleportation. Exact formulas for a pair mixed with noise, and the 2/3 benchmark.",
    minutes: 9,
    sections: [
      {
        h: "A model of a noisy pair",
        p: ["Real pairs are never perfect. The lab models the pair as a Werner state: with weight v a perfect Bell pair, and with weight 1 − v completely random noise. The Bell-state weights are v + (1 − v)/4 for the intended state and (1 − v)/4 for each of the other three."],
        formula: ["ρ = v·|Φ+⟩⟨Φ+| + (1 − v)·I/4"],
      },
      {
        h: "Teleportation fidelity",
        p: ["When the pair is a different Bell state, Bob’s result is the message with a Pauli error applied, which overlaps a random message by only 1/3 on average. Averaging over the four Bell states with their weights gives the fidelity (1 + v)/2. The lab confirms this by running the full protocol for every Bell state and many random messages."],
        formula: ["average teleportation fidelity = (1 + v)/2"],
      },
      {
        h: "The general rule behind it",
        p: ["The Horodeckis proved in 1999 that the best fidelity any teleportation scheme can reach with a shared state is fixed by its singlet fraction F, the largest overlap the state can be given with a maximally entangled pair: f = (F d + 1)/(d + 1) for d-level systems. For qubits d = 2, and the Werner pair has F = (1 + 3v)/4, which gives (1 + v)/2 again. Their paper uses the same rule to show that bound entangled states teleport no better than a classical channel."],
        formula: ["f = (F d + 1)/(d + 1), and with d = 2: f = (2F + 1)/3"],
      },
      {
        h: "The classical benchmark",
        p: ["If Alice measures the qubit and sends the result classically, the best average fidelity Bob can achieve is 2/3. Network experiments such as Hermans et al. (2022) quote this as the classical bound they must beat. Teleportation beats it when (1 + v)/2 exceeds 2/3, which means v above 1/3. That is the same visibility at which a Werner pair first becomes entangled, as the Entanglement Lab shows."],
        table: "fidelity",
      },
      {
        h: "Superdense coding with noise",
        p: ["The chance of decoding both bits correctly is the weight of the intended Bell state, (1 + 3v)/4. At v = 0 it is 25 percent, which is guessing, and it climbs to 100 percent at v = 1."],
      },
    ],
    tryIt: [{ label: "Noisy entanglement tab", href: "/quantum-teleportation-lab" }, { label: "Teleportation fidelity calculator", href: "/calculators/teleportation-fidelity-calculator" }, { label: "Entanglement Lab", href: "/entanglement-visualizer" }],
    faq: [
      { q: "Can a noisy pair be improved?", a: "Entanglement distillation can produce fewer, better pairs from many poor ones. The lab does not simulate it." },
      { q: "Why 1/3 and not 1/2?", a: "A Werner state is entangled when v exceeds 1/3. At exactly 1/3 the teleportation fidelity equals the classical benchmark 2/3." },
      { q: "Can a pair be useless for Bell tests and still good for teleportation?", a: "Yes. Popescu showed in 1994 that some mixed states violate no Bell-type inequality and can still be used for teleportation." },
      { q: "Does noise on the classical bits matter?", a: "In real systems classical communication is protected by ordinary error correction, so it is assumed reliable." },
    ],
    related: ["why-teleportation-is-not-faster-than-light", "teleportation-in-quantum-networks"],
  },
  {
    slug: "teleportation-in-quantum-networks",
    title: "Teleportation in quantum networks and quantum computers",
    summary: "Why teleportation is a core building block: moving qubits between nodes, extending entanglement, and applying gates.",
    minutes: 8,
    sections: [
      {
        h: "Moving qubits without sending them",
        p: ["Photons are easy to send but fragile; matter qubits are good memories but hard to move. Teleportation lets a stored qubit’s state be moved to another node using only a shared pair and classical bits, so the fragile quantum part of the journey carries only entanglement, which can be checked and repeated until it works."],
      },
      {
        h: "Extending entanglement",
        p: ["Applying teleportation to one half of an entangled pair moves the entanglement from one place to another. A chain of such steps, known as entanglement swapping, underlies the quantum repeater idea for long-distance networks. In the Hermans experiment the middle node Bob swapped his two links so that Alice and Charlie, who never interacted, shared a pair with an estimated fidelity of 0.61. The Research and Dictionary pages of this site cover repeaters and swapping in more detail."],
      },
      {
        h: "Gate teleportation",
        p: ["Gottesman and Chuang showed in 1999 that useful gates can be applied by teleporting a qubit through a specially prepared entangled state. Their paper concludes that a quantum computer can be built from single-qubit operations, Bell measurements and GHZ states, and gives simple constructions for many fault-tolerant gates."],
      },
      {
        h: "Experiments",
        p: ["Bouwmeester and colleagues reported teleporting the polarization of a photon in Nature in 1997. Ren and colleagues teleported six input states from a ground observatory to a low Earth orbit satellite over up to 1400 km, with an average fidelity of 0.80 ± 0.01. Hermans and colleagues teleported a qubit between two nitrogen-vacancy nodes that share no direct link, after entanglement swapping at a middle node, with a fidelity of 0.702(11). The papers guide below gives the details."],
        callout: "The lab uses ideal gates and perfect classical channels. Real implementations have loss, noise and timing limits.",
      },
    ],
    tryIt: [{ label: "Lesson: quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" }, { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" }, { label: "Research: Pompili 2021 multinode network", href: "/research/pompili-multinode-quantum-network-2021" }],
    faq: [
      { q: "Does teleportation make quantum internet possible?", a: "It is one of several required ingredients. Repeaters, memories and entanglement distribution are also needed." },
      { q: "Why teleport instead of sending the photon?", a: "Because loss kills the photon with high probability, while a lost entanglement attempt can simply be repeated before any message is committed." },
      { q: "Is gate teleportation used today?", a: "It appears in many fault-tolerant designs, following the Gottesman and Chuang constructions. This page does not track which machines run it." },
    ],
    related: ["teleportation-and-superdense-coding-compared", "noisy-entanglement-and-fidelity"],
  },
  {
    slug: "check-teleportation-in-python",
    title: "Check teleportation and superdense coding in Python",
    summary: "Short scripts that rebuild the lab’s numbers with NumPy and Qiskit: the four outcomes, the no-signalling average, the noisy-pair formula, superdense coding, and teleportation as a dynamic circuit.",
    minutes: 12,
    sections: [
      {
        h: "Why rebuild the numbers",
        p: ["Everything the lab shows comes from a small state-vector simulator. The scripts below repeat each claim with independent code, so you can see that the tables are not hand-typed. They were run on 13 December 2026 with Python 3.13, NumPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4, and the printed output is copied under each one. Seeds are fixed so the sampled counts repeat."],
      },
      {
        h: "The four outcomes, amplitude by amplitude",
        p: ["The first script builds the three-qubit state with the lab’s default message, polar angle 70° and phase 40°, applies Alice’s CNOT and Hadamard, and then looks at Bob’s qubit for each of Alice’s four results. It prints the probability of the result, the overlap with the message before Bob corrects, and the overlap after he applies X for the second bit and Z for the first."],
        code: [{ title: "Teleportation with plain NumPy", code: `import numpy as np

# Basis order |q0 q1 q2>, q0 is the leftmost bit.
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]])
Z = np.diag([1, -1])
I = np.eye(2)

def kron(*ops):
    out = np.array([[1.0]])
    for op in ops:
        out = np.kron(out, op)
    return out

def cnot(control, target, n=3):
    dim = 2 ** n
    U = np.zeros((dim, dim))
    for i in range(dim):
        bits = [(i >> (n - 1 - k)) & 1 for k in range(n)]
        if bits[control]:
            bits[target] ^= 1
        j = sum(b << (n - 1 - k) for k, b in enumerate(bits))
        U[j, i] = 1
    return U

theta, phi = np.radians(70), np.radians(40)
psi = np.array([np.cos(theta / 2), np.exp(1j * phi) * np.sin(theta / 2)])
bell = np.array([1, 0, 0, 1]) / np.sqrt(2)
state = np.kron(psi, bell)

state = cnot(0, 1) @ state
state = kron(H, I, I) @ state

for m0 in (0, 1):
    for m1 in (0, 1):
        idx = (m0 << 2) | (m1 << 1)
        bob = state[[idx, idx + 1]]
        p = np.vdot(bob, bob).real
        bob = bob / np.sqrt(p)
        before = abs(np.vdot(psi, bob)) ** 2
        fixed = np.linalg.matrix_power(Z, m0) @ np.linalg.matrix_power(X, m1) @ bob
        after = abs(np.vdot(psi, fixed)) ** 2
        print(f"{m0}{m1}  p={p:.3f}  before={before:.3f}  after={after:.3f}")`, note: "Output: 00 p=0.250 before=1.000 after=1.000; 01 p=0.250 before=0.518 after=1.000; 10 p=0.250 before=0.117 after=1.000; 11 p=0.250 before=0.365 after=1.000. These match the lab’s simulator to every printed digit, and the four before values average to 0.500." }],
      },
      {
        h: "Why Bob learns nothing on his own",
        p: ["Before the bits arrive, Bob holds one of four states: the message with I, X, Z or XZ applied, each with probability ¼. The second script averages those four density matrices for random messages. The result is always I/2, whose Bloch vector is the centre of the sphere. A state that is the same for every message cannot carry the message."],
        code: [{ title: "The average Bob sees", code: `import numpy as np

X = np.array([[0, 1], [1, 0]])
Z = np.diag([1, -1])
paulis = [np.eye(2), X, Z, X @ Z]  # the four versions Bob may hold

rng = np.random.default_rng(3)
for trial in range(3):
    v = rng.normal(size=2) + 1j * rng.normal(size=2)
    psi = v / np.linalg.norm(v)
    rho = np.outer(psi, psi.conj())
    avg = sum(P @ rho @ P.conj().T for P in paulis) / 4
    bloch = [np.trace(avg @ s).real for s in (X, np.array([[0, -1j], [1j, 0]]), Z)]
    print(np.round(avg, 6).real.tolist(), np.round(bloch, 6).tolist())`, note: "Output, three random messages: [[0.5, 0.0], [0.0, 0.5]] with Bloch vector [0.0, 0.0, 0.0] every time." }],
      },
      {
        h: "The noisy-pair formula, checked two ways",
        p: ["The third script teleports random messages through a Werner pair. It adds up the overlap for each of the four possible Pauli errors, weighted by the pair’s Bell-state weights, and compares the average with (1 + v)/2 and with the Horodecki rule (2F + 1)/3. All three agree, including the threshold case v = 1/3, where the fidelity is exactly 2/3."],
        code: [{ title: "Werner pair fidelity", code: `import numpy as np

def werner_fidelity(v, samples=20000, seed=11):
    """Teleport random messages through a Werner pair and average the fidelity."""
    X = np.array([[0, 1], [1, 0]])
    Z = np.diag([1, -1])
    errors = [np.eye(2), X, Z, X @ Z]
    weights = [v + (1 - v) / 4] + [(1 - v) / 4] * 3
    rng = np.random.default_rng(seed)
    total = 0.0
    for _ in range(samples):
        a = rng.normal(size=2) + 1j * rng.normal(size=2)
        psi = a / np.linalg.norm(a)
        total += sum(w * abs(np.vdot(psi, E @ psi)) ** 2 for w, E in zip(weights, errors))
    return total / samples

for v in (1.0, 0.6, 1 / 3, 0.0):
    F_singlet = (1 + 3 * v) / 4          # weight of the intended Bell state
    horodecki = (2 * F_singlet + 1) / 3   # f = (F d + 1)/(d + 1) with d = 2
    print(f"v={v:.3f}  sampled={werner_fidelity(v):.4f}  (1+v)/2={(1 + v) / 2:.4f}  Horodecki={horodecki:.4f}")`, note: "Output: v=1.000 gives 1.0000 three times; v=0.600 gives 0.8000; v=0.333 gives 0.6667; v=0.000 gives 0.5000." }],
        callout: "The sampled value lands on the formula exactly, not just on average. For any pure message the overlaps under X, Y and Z are the squares of its Bloch components, which add up to 1. So every single message, not only the average, has fidelity (1 + v)/2.",
      },
      {
        h: "Superdense coding on a simulator",
        p: ["The fourth script runs the superdense protocol in Qiskit for all four messages, with the shared pair on qubits 0 and 1 and Alice holding qubit 0. Each message decodes correctly in all 1000 shots. Qiskit prints qubit 1 on the left, so the string reads c then d, which is the same order as the message."],
        code: [{ title: "Superdense coding with Qiskit Aer", code: `from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def superdense(bits):
    c, d = int(bits[0]), int(bits[1])
    qc = QuantumCircuit(2)
    qc.h(0)
    qc.cx(0, 1)          # shared pair; qubit 0 is Alice's
    if d:
        qc.z(0)
    if c:
        qc.x(0)
    qc.cx(0, 1)          # Bob, holding both qubits, decodes
    qc.h(0)
    qc.measure_all()
    return qc

sim = AerSimulator(seed_simulator=5)
for msg in ("00", "01", "10", "11"):
    counts = sim.run(transpile(superdense(msg), sim), shots=1000).result().get_counts()
    print(msg, counts)`, note: "Output: 00 → {'00': 1000}, 01 → {'01': 1000}, 10 → {'10': 1000}, 11 → {'11': 1000}." }],
      },
      {
        h: "Teleportation as a dynamic circuit",
        p: ["On real hardware Bob’s corrections must be applied after Alice’s measurements in the same run, using mid-circuit measurement and classical feed-forward. Qiskit writes this with if_test, as in IBM’s teleportation lesson. The fifth script teleports the 70°, 40° message, undoes the message on Bob’s qubit, and measures it. With the corrections, the check reads 0 in every shot. Without them, it reads 1 about half the time, which is the 50 percent overlap that the NumPy script found."],
        code: [{ title: "Teleportation with if_test in Qiskit", code: `from qiskit import QuantumCircuit, ClassicalRegister, QuantumRegister, transpile
from qiskit_aer import AerSimulator
import numpy as np

def teleport_circuit(feed_forward=True):
    theta, phi = np.radians(70), np.radians(40)
    q = QuantumRegister(3, "q")
    m = ClassicalRegister(2, "m")       # Alice's two bits
    out = ClassicalRegister(1, "out")   # check on Bob's qubit
    qc = QuantumCircuit(q, m, out)
    qc.u(theta, phi, 0, q[0])           # the message
    qc.h(q[1]); qc.cx(q[1], q[2])       # shared pair
    qc.cx(q[0], q[1]); qc.h(q[0])       # Alice's Bell-basis rotation
    qc.measure(q[0], m[0]); qc.measure(q[1], m[1])
    if feed_forward:
        with qc.if_test((m[1], 1)):
            qc.x(q[2])
        with qc.if_test((m[0], 1)):
            qc.z(q[2])
    qc.u(-theta, 0, -phi, q[2])         # undo the message: inverse of U(theta, phi, 0)
    qc.measure(q[2], out[0])
    return qc

sim = AerSimulator(seed_simulator=21)
for ff in (True, False):
    counts = sim.run(transpile(teleport_circuit(ff), sim), shots=4000).result().get_counts()
    ones = sum(n for k, n in counts.items() if k.split()[0] == "1")
    print("feed-forward" if ff else "no correction", "-> check reads 1 in", ones, "of 4000 shots")`, note: "Output: with feed-forward the check reads 1 in 0 of 4000 shots; with no correction it reads 1 in 1967 of 4000 shots." }],
        callout: "IBM’s lesson warns that dynamic circuits tend to have higher error rates on hardware because of the mid-circuit measurement, and its hardware run of the same circuit shows a visible share of wrong results. The simulator here is ideal.",
      },
    ],
    tryIt: [{ label: "Teleport a qubit tab", href: "/quantum-teleportation-lab" }, { label: "Circuit Builder", href: "/circuit-builder" }, { label: "Qiskit framework guide", href: "/frameworks/qiskit" }],
    faq: [
      { q: "Do I need Qiskit for the first three scripts?", a: "No. They use only NumPy. Qiskit and Qiskit Aer are needed for the superdense coding and dynamic circuit examples." },
      { q: "Why undo the message at the end of the dynamic circuit?", a: "Measuring Bob’s qubit directly would give random-looking bits for a general message. Applying the inverse of the preparation turns a perfect teleport into a qubit that always reads 0, which is easy to count." },
      { q: "Will the hardware give 0 wrong shots too?", a: "No. Real gates and measurements are noisy. The point of the simulator run is to show what the ideal protocol does." },
    ],
    related: ["teleportation-step-by-step", "noisy-entanglement-and-fidelity"],
  },
  {
    slug: "what-the-papers-and-experiments-report",
    title: "What the original papers and the experiments report",
    summary: "The protocols as their authors stated them, the first photon experiments, and two later teleportation results with the numbers they give.",
    minutes: 10,
    sections: [
      {
        h: "Teleportation, 1993",
        p: ["Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters described an unknown quantum state being taken apart into purely classical information and purely nonclassical EPR correlations, and later rebuilt from them. Alice and Bob must share an EPR pair in advance. Alice makes a joint measurement on her half of the pair and the unknown system, and sends Bob the classical result. Bob can then turn his particle into an exact replica of the state, which Alice’s measurement destroyed. Every element of the lab, the shared pair, the joint measurement, the two bits and the correction, is in that abstract."],
      },
      {
        h: "Superdense coding, 1992",
        p: ["A year earlier Bennett and Wiesner had asked the reverse question. Operations on one particle of an EPR pair cannot change the statistics of measurements on the other particle alone. Even so, they showed that the four states reachable by acting on one particle allow two bits to be encoded reliably in one spin-½ particle, as long as the receiver measures both particles together."],
      },
      {
        h: "The first experiments",
        list: [
          "Dense coding, 1996: Mattle, Weinfurter, Kwiat and Zeilinger used polarization-entangled photons. Their Bell-state analyser could tell apart three of the four states, so each photon carried one of three messages. They sent ASCII text in 15 trits instead of 24 bits and reported a channel capacity increase by a factor of 1.58. A footnote notes that with their measured signal-to-noise ratio the actual capacity was about 1.13 bits.",
          "Teleportation, 1997: Bouwmeester and colleagues teleported the polarization of a photon. One photon carried the polarization to be sent; it was measured jointly with one photon of an entangled pair, leaving the other photon of the pair with that polarization.",
        ],
        p: ["Both experiments show the same practical limit: with photons and linear optics, the full four-outcome Bell measurement is hard, so early results identified only some of the outcomes."],
      },
      {
        h: "Teleportation and Bell inequalities",
        p: ["Popescu pointed out in 1994 that the nonlocality used in teleportation is not the same as the nonlocality measured by Bell inequalities. Some mixed states violate no Bell-type inequality and can still be used for teleportation. The noisy entanglement guide shows the same thing with numbers: a Werner pair beats the classical benchmark as soon as v exceeds 1/3."],
      },
      {
        h: "The singlet-fraction theorem",
        p: ["The Horodeckis proved that for any shared state of two d-level systems, the best teleportation fidelity reachable by local operations and classical communication is f = (F d + 1)/(d + 1), where F is the best singlet fraction those operations can reach. The theorem covers completely general schemes. One of its consequences, stated in their abstract, is that no bound entangled state teleports better than a classical channel."],
      },
      {
        h: "Gate teleportation",
        p: ["Gottesman and Chuang showed how to make a range of useful gates by teleporting qubits through specially prepared entangled states. The difficult part of a gate can be moved into the preparation of the resource state, which can be checked before it is used. Their paper draws the conclusion that a universal quantum computer can be built from single-qubit operations, Bell measurements and GHZ states."],
      },
      {
        h: "Teleportation to a satellite",
        p: ["Ren and colleagues teleported qubits from a ground observatory to a satellite in low Earth orbit, over distances of up to 1400 km. They used six input states drawn from mutually unbiased bases and measured an average fidelity of 0.80 ± 0.01, well above the classical limit of 2/3."],
      },
      {
        h: "Teleportation across a network",
        p: ["Hermans and colleagues built a line of three nodes, Alice, Bob and Charlie, each a nitrogen-vacancy centre in diamond, with a nearby carbon-13 nuclear spin as memory at Bob and Charlie. They made entanglement on the Alice–Bob and Bob–Charlie links, swapped it at Bob, and stored the result in Charlie’s memory. The shared Alice–Charlie pair had an estimated fidelity of 0.61. Teleportation from Charlie to Alice then reached an average fidelity of 0.702(11) over six cardinal states, at a rate of one every 117 seconds, more than three standard deviations above 2/3."],
        list: [
          "Teleporting every prepared state, without discarding any runs, gave 0.688(10), still above the classical bound.",
          "Without the feed-forward of Alice’s bits, the fidelity fell to 0.501, as the no-signalling guide predicts.",
        ],
        callout: "As a rough comparison with the lab: if the 0.61 pair were a Werner pair, its visibility would be about 0.48, and the lab’s formula would give a teleportation fidelity near 0.74. The measured 0.702 is lower, as expected when real gates and readout add errors that the lab leaves out.",
      },
    ],
    tryIt: [{ label: "Noisy entanglement tab", href: "/quantum-teleportation-lab" }, { label: "Research: Bennett et al. 1993", href: "/research/bennett-quantum-teleportation-1993" }, { label: "Research: Gottesman and Chuang 1999", href: "/research/gottesman-chuang-teleportation-gates-1999" }],
    faq: [
      { q: "Which came first, teleportation or superdense coding?", a: "Superdense coding, in Bennett and Wiesner’s 1992 paper. The teleportation paper followed in 1993." },
      { q: "Why do experiments report fidelity against 2/3?", a: "Because 2/3 is the best average fidelity reachable by measuring the state and sending classical data. Beating it shows that entanglement did real work." },
      { q: "Does the satellite result mean a quantum internet exists?", a: "No. It shows teleportation over a long free-space link. A network also needs memories, repeaters and reliable entanglement distribution." },
    ],
    related: ["teleportation-in-quantum-networks", "noisy-entanglement-and-fidelity"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
