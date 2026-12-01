import type { DeepProfile } from "../deepTypes";

export const google: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Why Google's error-correction result matters",
      body: [
        "Quantum error correction has a catch that is easy to miss. Adding qubits to a code adds protection, but it also adds more places for errors to occur. Whether the extra protection wins depends on how good the individual qubits and gates are. If they are too noisy, a bigger code is worse than a smaller one. If they are good enough, a bigger code is better, and the logical error rate falls the larger the code gets. The dividing line is called the threshold, and until 2024 no experiment had shown a surface code clearly operating on the right side of it as it was scaled up.",
        "Google Quantum AI's paper 'Quantum error correction below the surface code threshold' reported exactly that. Using the Willow processor, the team ran surface codes of increasing size and measured how the logical error changed. The abstract reports a distance-7 surface code built from 101 physical qubits, with a logical error rate of 0.143 percent, plus or minus 0.003 percent, per error-correction cycle. Each time the code distance went up by two, the logical error fell by a factor the paper calls Lambda, measured at 2.14 plus or minus 0.02.",
        "Two other numbers in the abstract show how demanding the experiment was. The error-correction cycle took 1.1 microseconds, so the full cycle of measuring and resetting qubits repeats about nine hundred thousand times per second. And the decoder, the classical software that interprets the error signals, ran in real time, with an average latency of 63 microseconds at distance 5, sustained for up to a million cycles. A real-time decoder is essential, because a slow decoder would let errors pile up faster than they could be corrected.",
      ],
      bullets: [
        "Distance-7 surface code: 101 physical qubits, 0.143 percent logical error per cycle.",
        "Error suppression: Lambda of 2.14 per two-step increase in code distance.",
        "Cycle time: 1.1 microseconds; real-time decoder latency 63 microseconds at distance 5.",
        "Beyond break-even: the logical memory outlived its best physical qubit by a factor of about 2.4.",
      ],
    },
    {
      heading: "What 'beyond break-even' means, and what it does not",
      body: [
        "Break-even is the point where a logical qubit lasts longer than the best single physical qubit used to build it. If it does not, encoding is pointless, because you would have been better off using one qubit unprotected. The paper reports a logical memory that outlives its best physical qubit by a factor of 2.4 plus or minus 0.3. That is a modest margin, but it is on the correct side of the line, and it comes from a code that shrinks its errors as it grows.",
        "It is just as important to be clear about what the experiment did not do. It demonstrated a quantum memory: keeping one logical qubit alive and error-free for many cycles. It did not run a logical algorithm with logical gates between several logical qubits, which is the harder task that fault-tolerant computing ultimately needs. The paper also reports that the repetition-code experiments, which push to very large distances, are limited by rare correlated error events, roughly once per hour of operation (about three billion cycles). Those rare events are a reminder that the error models used in theory do not fully capture real hardware, and that reaching the very low error rates needed for long algorithms will require understanding and removing them.",
        "Google's own staged roadmap reflects this. Willow sits after the milestone of a first error-corrected prototype and before the milestone of a long-lived logical qubit with very low error. The distance between those two is where most of the remaining engineering lives.",
      ],
    },
    {
      heading: "Quantum Echoes: a different kind of claim",
      body: [
        "In 2019 Google's Sycamore ran random circuit sampling, a task designed to be hard to simulate but without any practical use. A weakness of that task is that its output is a list of random bitstrings. You can check the statistics of the list, but you cannot easily confirm that another machine would give the same answer, and the task answers no question anyone cares about.",
        "The 2025 Quantum Echoes experiment tried to fix both problems. Google's research blog describes an algorithm built around an out-of-time-order correlator, or OTOC, an observable that describes how quickly a quantum system scrambles information. In the experiment, the qubits first evolve forward through a random circuit, one qubit is then perturbed, the evolution is run backward, and a probe measures what is left. The signal that comes back is the 'echo', and its strength reveals how the perturbation spread through the system.",
        "The result is an expectation value, a single number averaged over many runs. Google argues that, unlike random bitstrings, such values are verifiable: they should come out the same on any sufficiently good quantum computer, so another machine, or a natural quantum system, can check them. That argument is the core of why Google calls the result a verifiable quantum advantage.",
        "On the numbers, Google's blog says the Willow experiment took about two hours and estimates that a classical supercomputer would need about 13,000 times longer. A figure caption estimates the Frontier supercomputer would need about 3.2 years to simulate each second-order data point. Note that the blog gives two qubit counts in different places: its general description cites 103 qubits, while the caption for the second-order data says 65 of the 105 available qubits were used. When you quote the result, specify which measurement you mean.",
      ],
    },
    {
      heading: "How Google tried to break its own claim",
      body: [
        "Advantage claims are only as strong as the classical methods they were tested against, and Google's 2019 claim was later narrowed when better classical simulation methods appeared. For Quantum Echoes the authors say they implemented and estimated the cost of nine classical simulation algorithms, and describe roughly ten person-years of classical 'red teaming' of the result. They argue that an exact description of a 65-qubit system requires storing about 2 to the power 65 complex numbers, more than any supercomputer can hold, and that quantum Monte Carlo methods fail here because they cannot correctly handle the signs of probability amplitudes.",
        "Treat this as a strong effort but not as a final verdict. A claim of this kind stays open until other groups have tried, and failed, to find a faster classical method. The published results are a good model for how to evaluate any advantage claim: look for the list of classical algorithms that were tried, the cost estimates, and an invitation to beat them.",
      ],
    },
    {
      heading: "The chemistry demonstration, and why Google says it is not yet beyond classical",
      body: [
        "Alongside the main result, Google and UC Berkeley applied the technique to two organic molecules dissolved in liquid crystal, measured with nuclear magnetic resonance (NMR) at Berkeley's Pines Magnetic Resonance Center and simulated on Willow. The idea is that the echo technique could eventually help learn the Hamiltonian, the mathematical description of how a molecule's spins interact, from experimental data.",
        "Google is explicit about the limits. The blog states that this initial demonstration is 'not yet beyond classical', which it attributes to the complexity of simulating real systems and to the chip's performance limits. It also notes the NMR work was a pre-print that had not been through peer review, and that the results are sensitive to molecular details. Hamiltonian learning is presented as a future route to practical applications, not as an application delivered today. This is the right way to read the chemistry claim: a proof of principle, not a product.",
      ],
    },
    {
      heading: "Two hardware tracks: superconducting and neutral atoms",
      body: [
        "In March 2026 Google announced that it would add neutral atom quantum computing to its superconducting programme. Google's blog explains the reasoning in terms of two dimensions. Superconducting processors have scaled to circuits with millions of gate and measurement cycles, each lasting about a microsecond, which makes them strong in the time dimension, and their next task is demonstrating architectures with tens of thousands of qubits. Neutral atoms have scaled to arrays of about ten thousand qubits, with cycles taking milliseconds, which makes them strong in the space dimension, thanks to any-to-any connectivity that suits efficient algorithms and error-correcting codes. Their outstanding challenge is demonstrating deep circuits with many cycles.",
        "The neutral atom effort has three stated pillars: adapting error correction to the connectivity of atom arrays, using Google's computing resources to simulate hardware and set error budgets, and developing experimental hardware that works at application scale with fault-tolerant performance. Physicist Adam Kaufman joins to lead the experimental effort and a growing team in Boulder, Colorado, while remaining a JILA Fellow and CU Boulder faculty member. QuEra, a neutral atom company in which Google is an investor, remains a collaborator.",
        "On timing, Google says it is 'increasingly confident' that commercially relevant quantum computers based on superconducting technology will be available by the end of this decade, and it gives no timeline for neutral atom systems. That asymmetry is worth noticing: the new track is a hedge and a research programme, not yet a delivery date.",
      ],
    },
    {
      heading: "Google's approach compared with IBM's",
      body: [
        "Both companies build superconducting qubits, but they have made different bets about error correction. Google's published results use the surface code on a square grid with nearest-neighbour connections, which is well understood and needs only local wiring, at the price of many physical qubits per logical qubit. IBM is betting on qLDPC codes, which promise far fewer physical qubits but need long-range connections that are harder to build. Google has published the strongest experimental evidence for below-threshold scaling so far, while IBM has published the more detailed public timeline. Neither company has yet shown a full fault-tolerant computation.",
        "Access also differs. IBM runs a public cloud service with a large user base. Google's hardware has been limited to its own researchers and selected collaborators, with an early-access programme for research proposals opened in 2026. For a learner, that means Google's results are read, not run, and the practical tool is Cirq, which works on a laptop simulator without special access.",
      ],
    },
    {
      heading: "The cryptography connection",
      body: [
        "Google researchers have also shaped the debate about when quantum computers might threaten today's encryption. In 2025, Craig Gidney of Google Quantum AI published an estimate that RSA-2048 could be factored with fewer than one million noisy physical qubits in under a week, assuming a 0.1 percent physical error rate and a one-microsecond cycle, much lower than his own 2019 estimate of about twenty million qubits. Estimates like this depend heavily on assumptions, and they are projections, not demonstrations. Today's machines are far from that scale. But they are one reason why standards bodies and companies are moving to post-quantum cryptography now, rather than waiting.",
      ],
    },
    {
      heading: "What to watch next",
      body: [
        "To judge Google's progress without relying on headlines, track a short list of concrete signals.",
      ],
      bullets: [
        "A long-lived logical qubit: does Google report logical error rates far below the 0.143 percent per cycle of the distance-7 code, using larger codes?",
        "Logical operations: does an experiment move from keeping one logical qubit alive to performing gates between several logical qubits?",
        "Independent checks of Quantum Echoes: do other groups, classical or quantum, reproduce or beat the 13,000-times estimate?",
        "Rare correlated errors: are the once-per-hour failure events identified and removed?",
        "Neutral atom results: does the new Boulder team publish error-correction or deep-circuit results, and on what schedule?",
        "Access: do more outside researchers get hands-on use of Willow-class hardware through the early-access programme?",
      ],
    },
  ],
  refs: [
    { title: "Quantum error correction below the surface code threshold (arXiv:2408.13687)", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI, arXiv", note: "Source for the distance-7 code, Lambda, logical error per cycle, cycle time and decoder latency." },
    { title: "A verifiable quantum advantage", url: "https://research.google/blog/a-verifiable-quantum-advantage/", publisher: "Google Research", note: "Source for the OTOC description, the 13,000 times estimate, red-teaming, and the NMR limits." },
    { title: "Building superconducting and neutral atom quantum computers", url: "https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/", publisher: "Google", note: "Source for the dual-track reasoning, program pillars, Adam Kaufman's role and the end-of-decade statement." },
    { title: "Our Quantum Echoes algorithm is a big step toward real-world applications for quantum computing", url: "https://blog.google/technology/research/quantum-echoes-willow-verifiable-quantum-advantage/", publisher: "Google" },
  ],
};
