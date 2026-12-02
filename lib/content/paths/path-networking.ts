import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const networking: LearningPathData = {
  id: "networking",
  title: "Quantum Networking and Secure Communication",
  icon: "📡",
  short: "Entanglement, teleportation, key distribution and repeaters: how quantum information travels, and why distance is the hard part.",
  metaTitle: "Quantum Networking and Secure Communication Path: Teleportation, QKD and Repeaters",
  metaDescription:
    "A guided path through quantum communication: entanglement, teleportation, BB84 and E91 key distribution, photon loss, repeaters and the quantum internet, with interactive labs, landmark papers, self-checks and weekly plans.",
  description:
    "A route through the communication side of quantum technology: how entanglement is distributed, how teleportation and key distribution work, why photon loss limits distance, and what quantum repeaters and a quantum internet would need.",
  difficulty: "Intermediate",
  outcome:
    "You can walk through the teleportation protocol and BB84 with numbers, compute how loss limits a fibre link, explain entanglement swapping and the role of repeaters, compare QKD with post-quantum cryptography, and read landmark papers in the area.",
  intro: [
    "Quantum computing gets most of the attention, but quantum communication is the area where practical products and long-distance experiments already exist. Key distribution systems are deployed on fibre links, and satellites have distributed entangled photons over more than a thousand kilometres. At the same time, the area has a sharp technical obstacle: quantum signals cannot be copied or amplified, and light in fibre is lost exponentially with distance.",
    "This path follows the ideas in the order they build on each other. It starts with entanglement and what it can and cannot do, because every protocol relies on it. Teleportation comes next, as the basic way to move a quantum state using entanglement and two classical bits. Then it turns to cryptography, with BB84 and E91 and how much secret key survives for a given error rate. The fourth stage covers the network itself: photon loss, entanglement swapping and repeaters.",
    "Most numbers in the lessons are computed and can be checked with a few lines of code, so you can verify the claims rather than accept them.",
  ],
  fits: [
    "You are interested in quantum key distribution, the quantum internet, or the security applications of quantum physics.",
    "You work in telecommunications, networking or security and want the physics behind the products.",
    "You have studied the basics of qubits and want a focused, applied route.",
    "You are comfortable with simple probability and willing to do small calculations.",
  ],
  notFor: [
    "You want to write algorithms and circuits for computation. The software engineer path is the better route.",
    "You need only the encryption-threat briefing. The cryptography threat path is shorter.",
    "You have never met a qubit. Take the first stage of the curious generalist path first.",
  ],
  selfCheck: [
    "Can you describe what a Bell state is and how it is created with H and CNOT?",
    "Can you explain why entanglement does not allow faster-than-light messaging?",
    "If a fibre loses light at 0.16 dB per kilometre, roughly what fraction of photons survives 100 km?",
    "Do you know why a quantum state cannot be copied?",
    "Can you say what the one-time pad is, and what problem it leaves unsolved?",
  ],
  stages: [
    {
      title: "Entanglement as a communication resource",
      goal: "Understand what entanglement is, what it can do for communication, and what it cannot.",
      steps: [
        lesson("entanglement", {
          why: "Everything in this path depends on entanglement. The lesson also covers Bell’s theorem and the experiments that tested it, which later become the basis of E91 key distribution.",
          focus: [
            "The four Bell states and the circuit that makes them.",
            "Why correlations appear in every basis yet cannot send a message.",
            "The CHSH inequality and the experiments with their numbers.",
          ],
          check: "Why can Alice not use her half of an entangled pair to send Bob a message directly?",
        }),
        lesson("bit-vs-qubit", {
          why: "It contains the Holevo bound and a worked superdense-coding example: the first case where entanglement increases what can be communicated.",
          focus: [
            "The Holevo bound: n qubits deliver at most n classical bits.",
            "Superdense coding in full: two bits with one qubit plus shared entanglement.",
          ],
          check: "How does superdense coding avoid violating the Holevo bound?",
        }),
        page("/dictionary/no-cloning-theorem", "No-Cloning Theorem", "reference", "Dictionary", 10, {
          why: "The reason quantum signals cannot be amplified like classical ones, and the reason eavesdropping is detectable.",
          focus: [
            "The statement of the theorem.",
            "Its two consequences for communication.",
          ],
          check: "Why does the no-cloning theorem make a simple optical amplifier impossible for quantum states?",
        }),
        page("/dictionary/bell-inequality", "Bell Inequality", "reference", "Dictionary", 10, {
          why: "A short reference to the inequality used later to certify entanglement in E91.",
          focus: [
            "The bound for local models.",
          ],
          check: "What is the largest CHSH value that quantum mechanics allows?",
        }),
      ],
      milestone: "You can describe entanglement’s role in communication, including its limits.",
    },
    {
      title: "Teleportation",
      goal: "Learn the protocol, check it numerically, and see how its quality depends on the entangled pair.",
      steps: [
        lesson("quantum-teleportation-lesson", {
          why: "The basic building block of quantum networks: moving a quantum state with shared entanglement and two classical bits.",
          focus: [
            "The four outcomes and the correction for each.",
            "Why Bob’s qubit looks random until the classical bits arrive.",
            "Fidelity, and the classical limit of 2/3.",
          ],
          check: "If the shared pair has fidelity 0.9, what average teleportation fidelity do you expect, and is it above the classical limit?",
        }),
        page("/quantum-teleportation-lab", "Quantum Teleportation Lab", "lab", "Interactive lab", 20, {
          why: "Run the protocol and change the entanglement quality. Watching the fidelity move makes the formula concrete.",
          focus: [
            "Try each of the four measurement outcomes and the correction it needs.",
            "Lower the pair fidelity and watch the result approach the classical limit.",
          ],
          check: "At what pair fidelity does teleportation stop beating the best classical strategy?",
        }),
        page("/algorithms/quantum-teleportation-protocol", "Quantum Teleportation: algorithm page", "algorithm", "Algorithm page", 15, {
          why: "A compact reference version of the protocol with its resource counts.",
          focus: [
            "The resources used: entangled pair, two classical bits, and a Bell measurement.",
          ],
          check: "Which of the three resources limits the speed of teleportation, and why?",
        }),
        page("/research/bennett-quantum-teleportation-1993", "Bennett et al. 1993: Teleporting an unknown quantum state", "paper", "Research summary", 15, {
          why: "The original proposal. Reading the summary after the lesson shows how a classic paper presents the same idea.",
          focus: [
            "What the authors claimed and how they argued it.",
          ],
          check: "What did the 1993 paper need to assume about the sender not knowing the state?",
        }),
      ],
      milestone: "You can run through the four outcomes, state the classical limit, and relate fidelity to the quality of the shared pair.",
    },
    {
      title: "Quantum key distribution",
      goal: "Learn BB84 and E91, how an eavesdropper is detected, how much secret key survives, and how QKD relates to post-quantum cryptography.",
      steps: [
        lesson("quantum-cryptography-lesson", {
          why: "The main lesson for this stage: the one-time pad, BB84 with a worked example, the 25% error rate, key-rate numbers, E91 and the limits of QKD.",
          focus: [
            "Why intercept-and-resend causes 25% errors, and how many test bits are needed.",
            "The secret fraction 1 − 2h(Q), computed for several error rates.",
            "The distance limit and the comparison with post-quantum cryptography.",
          ],
          check: "At a 5% error rate, what fraction of the sifted key is secret, according to the ideal formula?",
        }),
        page("/bb84-quantum-key-lab", "BB84 Quantum Key Lab", "lab", "Interactive lab", 20, {
          why: "Run BB84 with and without an eavesdropper and watch the error rate rise.",
          focus: [
            "Compare the error rate with and without Eve.",
            "Change the number of test bits and see how often the attack is caught.",
          ],
          check: "With 20 test bits, how likely is it that a full intercept-and-resend attacker escapes detection?",
        }),
        page("/algorithms/bb84-protocol", "BB84 Protocol: algorithm page", "algorithm", "Algorithm page", 15, {
          why: "A reference version that lists the steps, resources and security assumptions.",
          focus: [
            "Sifting, error estimation and privacy amplification.",
          ],
          check: "Why is the classical channel required to be authenticated?",
        }),
        page("/algorithms/e91-protocol", "E91 Protocol: algorithm page", "algorithm", "Algorithm page", 15, {
          why: "The entanglement-based alternative. Comparing it with BB84 shows two different routes to the same goal.",
          focus: [
            "Where the Bell test replaces the disturbance test.",
          ],
          check: "What does a CHSH value near 2 tell Alice and Bob about their channel?",
        }),
        page("/algorithms/device-independent-qkd", "Device-Independent QKD", "algorithm", "Algorithm page", 15, {
          why: "A way to remove trust in the devices, which addresses the practical attacks on real hardware.",
          focus: [
            "The assumptions it removes and the ones it keeps.",
            "The cost in key rate.",
          ],
          check: "What practical attack on a detector does device-independence protect against, and what does it cost?",
        }),
        page("/research/shor-preskill-bb84-security-proof-2000", "Shor and Preskill 2000: a simple proof of BB84 security", "paper", "Research summary", 15, {
          why: "The proof that links BB84 to entanglement purification and error-correcting codes.",
          focus: [
            "The idea of reducing a prepare-and-measure protocol to an entanglement-based one.",
          ],
          check: "Why does a proof for an entanglement-based protocol imply security of the simpler BB84 protocol?",
        }),
        page("/research/lo-ma-chen-decoy-state-qkd-2005", "Lo, Ma and Chen 2005: decoy-state QKD", "paper", "Research summary", 15, {
          why: "The method that makes practical laser-based QKD secure against multi-photon attacks.",
          focus: [
            "Why weak laser pulses are a problem and how decoy pulses help.",
          ],
          check: "What does a decoy state let the sender estimate that she could not otherwise?",
        }),
        page("/dictionary/quantum-key-distribution", "Quantum Key Distribution", "reference", "Dictionary", 10, {
          why: "A reference definition to compare with your own notes.",
          focus: [
            "Where QKD fits in a security architecture.",
          ],
          check: "Write a two-sentence definition of QKD without using the word ‘unbreakable’.",
        }),
      ],
      milestone: "You can run through BB84 with numbers, state the error threshold, and compare QKD with post-quantum cryptography.",
    },
    {
      title: "Networks: loss, swapping and repeaters",
      goal: "Understand why distance is hard, how entanglement swapping and repeaters address it, and how the experiments have progressed.",
      steps: [
        lesson("quantum-networking-fundamentals", {
          why: "The lesson that ties the path together: photon loss, the satellite experiment, entanglement swapping, fidelity decay along a chain, and a repeater model.",
          focus: [
            "How loss grows with distance, with the numbers worked out.",
            "Entanglement swapping with a verified calculation.",
            "The repeater model that turns exponential loss into something feasible.",
          ],
          check: "At 0.16 dB per kilometre, what fraction of photons survives 500 km, and what does that mean for the key rate?",
        }),
        page("/dictionary/entanglement-swapping", "Entanglement Swapping", "reference", "Dictionary", 10, {
          why: "The operation at the heart of repeaters: creating entanglement between parties that never interacted.",
          focus: [
            "How a Bell measurement in the middle creates entanglement at the ends.",
          ],
          check: "After swapping, are the middle qubits still entangled with the ends?",
        }),
        page("/dictionary/quantum-repeater", "Quantum Repeater", "reference", "Dictionary", 10, {
          why: "The proposed solution to the distance problem, defined briefly.",
          focus: [
            "The three ingredients: entanglement generation, swapping and purification.",
          ],
          check: "Why do repeaters need quantum memories?",
        }),
        page("/research/briegel-quantum-repeaters-1998", "Briegel et al. 1998: Quantum repeaters", "paper", "Research summary", 20, {
          why: "The original repeater proposal, showing how the cost can scale polynomially with distance rather than exponentially.",
          focus: [
            "The nested structure of segments and purification.",
          ],
          check: "What scaling did the repeater protocol aim to achieve, and compared with what?",
        }),
        page("/research/liao-satellite-to-ground-qkd-2017", "Liao et al. 2017: Satellite-to-ground QKD", "paper", "Research summary", 15, {
          why: "A satellite link bypasses fibre loss. It is the other practical route to long distances.",
          focus: [
            "The distance achieved and the key rate.",
            "Why free-space loss grows differently from fibre loss.",
          ],
          check: "Why does the loss through space grow more slowly than the loss in fibre over very long distances?",
        }),
        page("/research/hensen-loophole-free-bell-test-2015", "Hensen et al. 2015: Loophole-free Bell test", "paper", "Research summary", 15, {
          why: "The experiment that closed the main loopholes in Bell tests, and the empirical foundation of device-independent protocols.",
          focus: [
            "Which loopholes were closed and how.",
          ],
          check: "Why do loopholes matter for a device-independent security claim?",
        }),
        page("/research/pompili-multinode-quantum-network-2021", "Pompili et al. 2021: A multinode quantum network", "paper", "Research summary", 15, {
          why: "A step beyond point-to-point links: three nodes with memories and entanglement across them.",
          focus: [
            "What a node consists of and what operations were demonstrated.",
          ],
          check: "What does a three-node network allow that a two-node link does not?",
        }),
        page("/research/wehner-quantum-internet-vision-2018", "Wehner et al. 2018: Quantum internet: a vision for the road ahead", "paper", "Research summary", 20, {
          why: "The roadmap of stages of quantum internet development, which the networking lesson also uses.",
          focus: [
            "The stages and the applications each one enables.",
          ],
          check: "Which stage of the roadmap do today’s deployed systems occupy?",
        }),
        page("/dictionary/quantum-internet", "Quantum Internet", "reference", "Dictionary", 10, {
          why: "A short reference to close the path and compare with your own definition.",
          focus: [
            "What a quantum internet is meant to do that a classical network cannot.",
          ],
          check: "Name two applications of a quantum internet other than key distribution.",
        }),
      ],
      milestone: "You can explain the distance problem, the role of swapping and repeaters, and the status of the main experiments.",
    },
  ],
  paces: [
    {
      name: "Steady: six weeks, about three hours a week",
      summary: "One stage every one to two weeks, with time for the labs and for checking calculations.",
      weeks: [
        { label: "Week 1", tasks: "Stage 1. Check the superdense-coding example by hand." },
        { label: "Week 2", tasks: "Stage 2. Run all four teleportation outcomes in the lab." },
        { label: "Weeks 3–4", tasks: "Stage 3. Work the BB84 example by hand and run the key lab with and without an eavesdropper." },
        { label: "Week 5", tasks: "Stage 4: the networking lesson, swapping and repeaters." },
        { label: "Week 6", tasks: "Stage 4: the papers. Write a half-page summary of how the field gets from here to a quantum internet." },
      ],
    },
    {
      name: "Fast: three weeks, about six hours a week",
      summary: "For readers who already know entanglement and want to reach the applications.",
      weeks: [
        { label: "Week 1", tasks: "Skim stage 1, then do stage 2." },
        { label: "Week 2", tasks: "Stage 3, without the optional algorithm pages." },
        { label: "Week 3", tasks: "Stage 4, choosing three of the papers." },
      ],
    },
  ],
  pitfalls: [
    "Believing entanglement carries messages. It carries correlation, and teleportation needs two classical bits to finish.",
    "Equating QKD with ‘unbreakable’. The protocol has proofs under stated assumptions, and real devices have been attacked through implementation flaws.",
    "Ignoring the authenticated classical channel. QKD needs a short pre-shared secret to authenticate, then extends it.",
    "Underestimating loss. Photon loss grows exponentially with fibre length, so the key rate collapses at long distance without repeaters or satellites.",
    "Treating teleportation as moving matter. It transfers a quantum state, using up the entanglement, with no matter or energy sent.",
  ],
  afterwards: [
    { href: "/learning-paths/crypto", label: "Cryptography Threat path", why: "Places QKD beside post-quantum cryptography in a migration plan." },
    { href: "/learning-paths/hardware", label: "Hardware and Error Correction path", why: "The memories and detectors in a network are hardware too." },
    { href: "/algorithms/quantum-digital-signatures", label: "Quantum digital signatures", why: "An application that goes beyond key distribution." },
    { href: "/industries/telecommunications", label: "Quantum in telecommunications", why: "How the industry is approaching deployment." },
  ],
  faq: [
    { q: "Is quantum key distribution available today?", a: "Yes, commercial QKD systems and long-distance experiments exist, but with distance limits and the need for special hardware. The cryptography lesson explains the limits, and the satellite paper summary shows what long-distance experiments have achieved." },
    { q: "Can entanglement send information faster than light?", a: "No. Measurement results on each side look random until the two parties compare notes over an ordinary channel. The entanglement lesson and the teleportation lesson both show this." },
    { q: "What is a quantum repeater?", a: "A device that extends entanglement over long distances by creating entanglement over short segments, swapping to join them, and purifying to fix errors. It does not copy or amplify the signal, which is impossible." },
    { q: "Do I need a physics background?", a: "Not for most of this path. The lessons explain the physics they use. The research summaries are best read after the lessons." },
  ],
};
