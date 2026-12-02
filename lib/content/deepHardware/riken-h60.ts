import type { DeepProfile } from "../deepTypes";

export const rikenH60: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What RIKEN's own page says",
      body: [
        "RIKEN's news page about the 64-qubit superconducting quantum computer describes integrated circuits with 64 qubits and two special features: two-dimensional integrated circuits and perpendicular wiring packages. The page says the system went online at the end of March (the linked Japanese release is dated March 24, 2023) and is offered through a quantum computing cloud service. Use is limited to non-commercial research by Japanese institutes, and users need a joint research agreement with RIKEN, with opening to users outside Japan under consideration.",
        "The page does not name an installation site beyond crediting RIKEN, and it does not mention four chips or a three-dimensional connection structure, so this page does not describe the internal chip layout.",
      ],
    },
    {
      heading: "What is missing",
      body: [
        "Neither the RIKEN page nor anything else opened for this page publishes a benchmark sheet with two-qubit error rates or coherence times for the 64-qubit system, matching the site's own note that these are not published as a standard sheet. So this page cannot rank the machine against Western or Chinese devices on quality. What it can say is that it is a national-lab system, access is restricted, and it is the base for a larger successor the site's data says was announced in 2025, which this page did not verify.",
      ],
      bullets: [
        "Qubits: 64 (RIKEN).",
        "Online: end of March 2023.",
        "Access: non-commercial, Japanese institutes, joint research agreement.",
        "Not published: standard error-rate and coherence benchmarks.",
      ],
    },
  ],
  refs: [
    { title: "RIKEN news: 64-qubit superconducting quantum computer", url: "https://www.riken.jp/en/news_pubs/news/2023/20230921_3/index.html", publisher: "RIKEN", note: "Opened. Source for the 64 qubits, launch timing and access restrictions." },
  ],
};
