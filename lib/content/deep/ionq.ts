import type { DeepProfile } from "../deepTypes";

export const ionq: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Why trapped ions, and what IonQ is betting on",
      body: [
        "IonQ builds quantum computers from individual charged atoms (ions) held in electromagnetic traps and manipulated with lasers. IonQ's own description stresses two properties of this approach: every ion of a given element is naturally identical, and ion qubits are stable. Identical qubits mean less variation to calibrate away, and stability means information survives longer. The usual cost is speed: ion gates are slower than superconducting gates, so each operation takes more time even if it is cleaner.",
        "IonQ's public strategy is to scale this approach by linking many high-quality traps together rather than building one enormous trap. Its roadmap page describes a modular architecture in which traps are joined by photonic interconnects, support for multiple error-correction schemes, and a software-driven design that lets error rates be customised. The company has used acquisitions to fill gaps in that plan, and reading its roadmap as a list of acquired capabilities is a useful way to understand where the technology comes from.",
      ],
    },
    {
      heading: "The roadmap, in IonQ's own numbers",
      body: [
        "IonQ's roadmap page sets out concrete physical-qubit targets by year. These are company goals, not measurements, and they are among the most aggressive on the public record, so they deserve a close reading.",
      ],
      bullets: [
        "2025: development systems supporting 100 physical qubits for the Tempo system.",
        "2027: 10,000 physical qubits on a single chip.",
        "2028: two interconnected chips with 20,000 physical qubits in one system, with networking coming online.",
        "By 2030: more than 2,000,000 physical qubits, which IonQ says would translate to 40,000 to 80,000 logical qubits, with logical error rates as low as 1E-12 for shallow memory schemes.",
      ],
    },
    {
      heading: "How to read those targets",
      body: [
        "The jump from 100 physical qubits to 10,000 on a single chip is a factor of one hundred in two years, and the jump to 2,000,000 by 2030 is a further factor of two hundred. Two questions decide whether that is plausible. First, can the chip-scale ion-trap technology be fabricated reliably at that density? IonQ's acquisition of Oxford Ionics was aimed at exactly this: the roadmap page describes Oxford Ionics' proprietary 2D ion-trap technology and claims up to 300 times higher trap density than projected one-dimensional systems. Second, can the quality of two-qubit operations stay high as qubit count grows? The roadmap page gives no numeric gate fidelity, describing ion gate fidelity only as 'unmatched', so the physical error rate behind the 1E-12 logical target is not stated on that page.",
        "A useful sanity check is the ratio the company itself provides: 2,000,000 physical qubits for 40,000 to 80,000 logical qubits implies between 25 and 50 physical qubits per logical qubit. That is a much lower overhead than the hundreds or thousands typical in surface-code estimates, so the plan depends on very low physical error rates and efficient codes. If either assumption slips, the logical-qubit count falls quickly.",
      ],
    },
    {
      heading: "The acquisition strategy",
      body: [
        "IonQ's roadmap page describes two acquisitions in detail. The first, Lightsynq, brings quantum-memory-based photonic interconnects that enable asynchronous entanglement; IonQ claims they increase ion-to-ion entanglement rates by up to 50 times compared with solutions without memory. The second, Oxford Ionics, brings the 2D ion-trap technology described above. Business Wire carried an IonQ release in September 2025 announcing completion of the Oxford Ionics acquisition, and trade press at the time reported a purchase price of about $1.07 billion. The roadmap forward-looking statements also reference Qubitekk assets and a majority interest in ID Quantique, a quantum-security company, though the page gives no detail on them.",
        "The pattern is clear: IonQ is assembling a vertically broad company covering computing, networking and security. That breadth can be a strength, because quantum networking links separate machines, but it also means integrating several organisations and technologies at once, which is a separate execution risk from the physics.",
      ],
    },
    {
      heading: "Products and how customers reach them",
      body: [
        "IonQ's systems are offered through the major cloud providers and through direct access, which makes it one of the easier trapped-ion companies to try. Cloud availability and device names change, so check the current list on IonQ's site and on each cloud platform before planning work. On this site, the Hardware Database entries for IonQ Forte and IonQ Tempo describe the processors in more detail, and the Frameworks section explains how to reach ion hardware from Qiskit, Cirq, PennyLane and Amazon Braket.",
      ],
    },
    {
      heading: "Risks and what to watch",
      body: [
        "The main risk is the gap between the roadmap and the measured results. Three checkpoints make the plan testable without relying on press coverage.",
      ],
      bullets: [
        "Does a 10,000-physical-qubit chip appear in 2027, and with what measured two-qubit fidelity across the whole chip, not on a selected pair?",
        "Is photonic networking between chips demonstrated with an entanglement rate and fidelity high enough for error-corrected operation?",
        "Does IonQ publish logical-qubit experiments with measured logical error rates, with the code and the number of rounds stated?",
        "Do independent researchers get access to verify performance claims on the same hardware that customers use?",
        "Are roadmap years, qubit counts or logical-qubit estimates revised in later versions of the roadmap page?",
      ],
    },
  ],
  refs: [
    { title: "IonQ's accelerated roadmap: turning quantum ambition into reality", url: "https://ionq.com/blog/ionqs-accelerated-roadmap-turning-quantum-ambition-into-reality", publisher: "IonQ", note: "Source for roadmap targets by year, the technology approach, Lightsynq and the Oxford Ionics description." },
    { title: "IonQ completes acquisition of Oxford Ionics, rapidly accelerating its quantum computing roadmap", url: "https://www.businesswire.com/news/home/20250917776178/en/ionq-completes-acquisition-of-oxford-ionics-rapidly-accelerating-its-quantum-computing-roadmap", publisher: "Business Wire", note: "Referenced by its headline and date; read the release for terms." },
    { title: "IonQ acquires Oxford Ionics for $1.07 billion, gets quantum-on-a-chip technology", url: "https://www.constellationr.com/insights/news/ionq-acquires-oxford-ionics-107-billion-gets-quantum-chip-technology", publisher: "Constellation Research", note: "Referenced by its headline for the reported price." },
  ],
};
