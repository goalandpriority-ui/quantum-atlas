import type { DeepProfile } from "../deepTypes";

export const rigetti: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The chiplet bet",
      body: [
        "Most superconducting quantum chips are made as one large piece of silicon. The bigger the chip, the more likely that a single manufacturing defect ruins it, so yield drops as qubit count rises. Rigetti's approach is to build small chiplets and join them. Its April 2026 announcement describes Cepheus-1-108Q as a 108-qubit system made from twelve interconnected 9-qubit chiplets, tripling the qubit and chiplet count of its previous 36-qubit system, Cepheus-1-36Q.",
        "The logic is the same as in classical chip design, where many companies moved from monolithic dies to chiplets: test small parts, keep the good ones, and assemble them. In quantum chips the difficulty is that the connections between chiplets must be as good as the connections inside them, because the quantum information passes across them. That is why Rigetti's headline number is not the qubit count but the fidelity of two-qubit gates.",
      ],
    },
    {
      heading: "What Cepheus-1-108Q reports",
      body: [
        "According to Rigetti's April 7, 2026 release, the system has a median two-qubit gate fidelity of 99.1 percent, a gate time of about 60 nanoseconds, and a median single-qubit gate fidelity of 99.9 percent. It is available through Rigetti's own cloud platform and through Amazon Braket, where Rigetti describes it as the first gate-based Braket device with more than 100 qubits.",
        "Put 99.1 percent in context. A two-qubit gate error of 0.9 percent means that on average roughly one in a hundred two-qubit gates fails. A circuit with a thousand two-qubit gates would then be expected to have around nine errors, so such a device is useful for shallow circuits, error-mitigated experiments and benchmarking, not yet for deep algorithms. Rigetti's stated roadmap says it expects a median 99.5 percent two-qubit fidelity on the same system later in 2026, which would cut the expected errors in that thousand-gate circuit to about five.",
        "The release also reports a prototype that reached 99.9 percent two-qubit fidelity at 28 nanoseconds using an adiabatic CZ gate scheme, and says these gates are already used on Cepheus-1-108Q. A prototype result and a fleet-wide median are different things, and the gap between them is the main thing to watch.",
      ],
    },
    {
      heading: "Schedule honesty: the delayed launch",
      body: [
        "Search results for Rigetti in 2026 include a January 2026 update on the 108-qubit system and a trade-press item describing a push-back of the release, followed by the April general-availability release. I did not open the January update or the delay report, so I cannot say here what reason Rigetti gave; the April release itself says Rigetti launched the system in response to growing customer interest. If you are evaluating the company, read the January and April releases side by side and judge whether the timeline and the fidelity goals changed between them.",
        "A delay in itself is ordinary in hardware, and a company that reports it in public is behaving better than one that quietly rewrites a roadmap. The useful question is whether the delay came with a specific technical explanation and a revised, checkable target.",
      ],
    },
    {
      heading: "The roadmap and the quantum-advantage claim",
      body: [
        "The April release says Rigetti will publish a technology roadmap update later in 2026, including how it plans to reach quantum advantage in about three years. That is a time-boxed claim, and it is helpful because it can be checked. The release does not name a larger qubit-count target, so any specific qubit goal you see elsewhere should be traced to the original source before you rely on it.",
        "To judge progress, compare three numbers over time: the median two-qubit fidelity across all couplers (not the best pair), the system size at which that median is reported, and the circuit depth that the company's own benchmarks can run before results become indistinguishable from noise.",
      ],
    },
    {
      heading: "How Rigetti compares",
      body: [
        "Rigetti is small next to IBM and Google, with a narrower focus on superconducting hardware and its chiplet manufacturing process. Compared with trapped-ion machines, its gates are much faster, which helps with the many repeated runs that error mitigation needs, but its two-qubit error rate is higher. Compared with IBM's Nighthawk and Heron, the fidelity figure to look at is the median across the device. On this site the Hardware Database has an entry for the Rigetti Novera, its smaller on-premises system, which is aimed at labs that want hardware they can control directly.",
      ],
    },
    {
      heading: "What to watch",
      body: [],
      bullets: [
        "Does the median two-qubit fidelity on Cepheus-1-108Q reach the stated 99.5 percent in 2026, and across all couplers?",
        "Do the 28-nanosecond, 99.9 percent prototype gates move into the production fleet as a median?",
        "Does the later-2026 roadmap update state qubit counts, fidelities and dates for the quantum-advantage plan?",
        "Do independent users on Amazon Braket report results consistent with Rigetti's published figures?",
      ],
    },
  ],
  refs: [
    { title: "Rigetti announces general availability of 108-qubit system (April 7, 2026)", url: "https://www.nasdaq.com/press-release/rigetti-announces-general-availability-108-qubit-system-2026-04-07", publisher: "Rigetti via Nasdaq", note: "Source for the chiplet design, 99.1% two-qubit fidelity, availability and roadmap statements." },
    { title: "Rigetti Computing provides update on 108-qubit system (January 9, 2026)", url: "https://www.nasdaq.com/press-release/rigetti-computing-provides-update-108-qubit-system-2026-01-09", publisher: "Rigetti via Nasdaq", note: "Listed in search results; I did not open it." },
  ],
};
