import type { DeepProfile } from "../deepTypes";

export const originWukong: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What is documented about Wukong",
      body: [
        "A PostQuantum article on Origin Quantum's Wukong reports that Origin Quantum of Hefei, China launched the machine on January 6, 2024, as a 72-qubit superconducting processor and the company's third generation. The article says the chip has 72 functional qubits plus 126 coupler qubits, 198 physical qubits in total, with the couplers enhancing connectivity. The control system is called 'Tianji', which the article says enabled the first automated batch testing of quantum chips in China. The machine was opened for remote use after launch.",
        "The article cites company-reported usage: over 8 million remote visits from users in more than 120 countries and about 180,000 tasks in the first three months, and over 20 million visits and more than 339,000 jobs by early 2025. These are company figures and are not independently verified.",
      ],
    },
    {
      heading: "What is not documented",
      body: [
        "The same article says Origin has not reported a quantum-advantage experiment on Wukong and gives no numbers for coherence times, readout fidelity or two-qubit gate fidelity. Statements such as 'internationally competitive' coherence and performance 'approaching that of Western counterparts' are asserted without benchmarks. So this page can list what the machine is but cannot rank it against IBM, Google or Rigetti chips on error rates.",
        "The article also carries a correction that Wukong is not China's first home-grown superconducting quantum computer, since earlier Chinese machines predate it. The site's hardware table says independent research on the device reports decoherence well below Western chips; this page did not open that research and does not repeat the claim.",
      ],
      bullets: [
        "Qubits: 72 functional plus 126 coupler qubits (198 physical).",
        "Launched: January 6, 2024, Hefei.",
        "Usage figures: company-reported, unverified.",
        "Missing: published gate fidelities and coherence times, any advantage experiment.",
      ],
    },
  ],
  refs: [
    { title: "Origin Quantum Wukong", url: "https://postquantum.com/industry-news/origin-quantum-wukong/", publisher: "PostQuantum", note: "Opened. Source for the qubit counts, launch date, usage figures and the lack of published benchmarks." },
  ],
};
