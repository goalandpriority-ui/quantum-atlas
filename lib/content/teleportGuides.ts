export const TELEPORT_REVIEWED = "December 2026";

export type TSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "bell" | "outcomes" | "superdense" | "fidelity" | "resources";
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

export const references: { label: string; note: string; href?: string }[] = [
  { label: "C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres and W. K. Wootters, “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels” (1993)", note: "The original teleportation protocol.", href: "/research/bennett-quantum-teleportation-1993" },
  { label: "C. H. Bennett and S. J. Wiesner, “Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states” (1992)", note: "The original superdense coding proposal." },
  { label: "M. Horodecki, P. Horodecki and R. Horodecki, “General teleportation channel, singlet fraction and quasi-distillation” (1999)", note: "The relation between the quality of the shared pair and the teleportation fidelity used in the Noisy entanglement tab." },
  { label: "D. Gottesman and I. Chuang, “Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations” (1999)", note: "Gate teleportation.", href: "/research/gottesman-chuang-teleportation-gates-1999" },
  { label: "Algorithm page: quantum teleportation protocol", note: "A shorter overview on this site.", href: "/algorithms/quantum-teleportation-protocol" },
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
        callout: "The table in the Outcomes guide shows that before the bits arrive, Bob’s qubit is a random-looking mix that says nothing about the message.",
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
        p: ["Only when Bob learns which of the four cases occurred can he apply the right correction. That knowledge travels as classical bits, which cannot beat light. So the speed limit on the whole protocol is set by the classical channel."],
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
        p: ["A single qubit, sent alone, can carry at most one classical bit reliably. If the sender and receiver already share an entangled pair, the sender can fit two bits into the one qubit she sends. This is superdense coding, proposed by Bennett and Wiesner in 1992."],
      },
      {
        h: "The protocol",
        list: [
          "Alice and Bob share (|00⟩ + |11⟩)/√2, with Alice holding the first qubit.",
          "To send two bits, Alice applies one of I, X, Z or X then Z to her qubit. Each choice turns the pair into a different Bell state.",
          "She sends her qubit to Bob.",
          "Bob now holds both. He applies CNOT then Hadamard and measures. The two bits come out with certainty.",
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
      { q: "Does this break any information limit?", a: "No. The limit is on what a qubit can carry without prior entanglement. With a shared pair, the capacity is different, and the total count of qubits sent over all time still balances." },
      { q: "Can an eavesdropper read the bits?", a: "She would need both qubits. With only the one in transit, she sees a completely random qubit." },
      { q: "Is it used in practice?", a: "It has been demonstrated in laboratory experiments. Check the literature for specifics. It is mainly a conceptual example." },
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
        p: ["It supports the idea that entanglement is a resource that can be spent, in fixed exchange rates, to convert between types of communication. In quantum information theory the standard unit is the ebit, one maximally entangled pair."],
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
        h: "The classical benchmark",
        p: ["If Alice measures the qubit and sends the result classically, the best average fidelity Bob can achieve is 2/3, a standard result from the literature. Teleportation beats it when (1 + v)/2 exceeds 2/3, which means v above 1/3. That is the same visibility at which a Werner pair first becomes entangled, as the Entanglement Lab shows."],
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
        p: ["Applying teleportation to one half of an entangled pair moves the entanglement from one place to another. A chain of such steps, known as entanglement swapping, underlies the quantum repeater idea for long-distance networks. The Research and Dictionary pages of this site cover repeaters and swapping in more detail."],
      },
      {
        h: "Gate teleportation",
        p: ["Gottesman and Chuang showed in 1999 that certain gates can be applied by teleporting a qubit through a specially prepared resource state. This idea is used in several designs for fault-tolerant quantum computers. See the Research page."],
      },
      {
        h: "Experiments",
        p: ["Teleportation of photon states was reported in the late 1990s, and it has since been shown over longer distances and between different kinds of matter qubits. Check the original papers and current sources for specific distances, which have kept changing."],
        callout: "The lab uses ideal gates and perfect classical channels. Real implementations have loss, noise and timing limits.",
      },
    ],
    tryIt: [{ label: "Lesson: quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" }, { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" }, { label: "Research: Pompili 2021 multinode network", href: "/research/pompili-multinode-quantum-network-2021" }],
    faq: [
      { q: "Does teleportation make quantum internet possible?", a: "It is one of several required ingredients. Repeaters, memories and entanglement distribution are also needed." },
      { q: "Why teleport instead of sending the photon?", a: "Because loss kills the photon with high probability, while a lost entanglement attempt can simply be repeated before any message is committed." },
      { q: "Is gate teleportation used today?", a: "It is part of several proposed architectures. Check recent literature for experimental status." },
    ],
    related: ["teleportation-and-superdense-coding-compared", "noisy-entanglement-and-fidelity"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
