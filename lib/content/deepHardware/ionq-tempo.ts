import type { DeepProfile } from "../deepTypes";

export const ionqTempo: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What IonQ announced about Tempo",
      body: [
        "IonQ's blog dated October 13, 2025 reports that the company reached #AQ 64 on a Tempo development system, three months ahead of schedule, and describes Tempo as its fifth-generation quantum computer. The computational register was expanded from 36 to 64 qubits, in a single ion chain with all-to-all connectivity. The longer-term roadmap targets a useful 100-qubit register, and a system with two million physical qubits by 2030.",
        "The same post says #AQ 35 was reached in January 2024 and #AQ 36 in December 2024. It gives no numeric gate-fidelity figures and does not name the ion species. The site's hardware table says Tempo is reported to use barium; I did not open a source that confirms it, so treat that as unverified.",
      ],
    },
    {
      heading: "Reading the claims",
      body: [
        "The post states that #AQ 64 can consider over 18 quintillion (2^64) possibilities per circuit execution. It also says this is more than 268,435,456 times #AQ 35, but that figure is 2^28, while going from #AQ 35 to #AQ 64 is a 2^29 increase, so the multiplier in the post appears to be off by a factor of two. The point is not to criticise arithmetic, only to show that #AQ is a marketing-friendly benchmark and numbers should be checked.",
        "A development system is a lab machine, not a commercial product; the site's hardware table lists commercial availability for late 2026, which this page did not verify. Treat 64 as a demonstrated benchmark on a prototype and 100 as a roadmap target.",
      ],
      bullets: [
        "#AQ 64 reached on a Tempo development system (IonQ, October 2025).",
        "Register: 64 qubits, single chain, all-to-all connectivity.",
        "Roadmap targets: 100-qubit register; two million physical qubits by 2030.",
        "Not stated in the post: gate fidelities and ion species.",
      ],
    },
  ],
  refs: [
    { title: "IonQ Hits #AQ 64 Milestone Ahead of Schedule", url: "https://ionq.com/blog/ionq-hits-aq-64-milestone-ahead-of-schedule-and-sets-its-sights-even-higher", publisher: "IonQ blog (October 13, 2025)", note: "Opened. Source for every Tempo figure above." },
  ],
};
