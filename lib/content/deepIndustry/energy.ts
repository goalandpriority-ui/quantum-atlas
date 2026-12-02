import type { DeepProfile } from "../deepTypes";

export const energy: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What a national laboratory review found about the grid",
      body: [
        "A March 2025 report from Pacific Northwest National Laboratory (PNNL-37598), prepared for the U.S. Department of Energy, reviews quantum methods for four power-system problems: optimal power flow, unit commitment, economic dispatch, and intelligent switching and topology optimisation. Its headline finding is that quantum algorithms have yet to demonstrate clear outperformance over classical methods in grid optimisation.",
        "On specifics, the report says HHL-based power-flow methods are limited by noise and deep circuits and have a theoretical runtime worse than leading classical power-flow methods. Hybrid approaches dominate the unit-commitment literature, and one method scales to 1,020 units but has not been benchmarked directly against classical solvers. Economic-dispatch work has mostly used quantum-inspired algorithms on classical CPUs on small systems. It recommends qubit-efficient formulations, alternatives to HHL such as variational linear solvers, and benchmarking against classical methods on representative grid test cases.",
      ],
    },
    {
      heading: "Unit commitment survey and battery chemistry",
      body: [
        "A January 2026 arXiv survey groups unit-commitment work into annealing-based, variational hybrid, quantum machine learning and quantum-inspired methods. Only the abstract was opened, so this page does not report its results.",
        "On the chemistry side, a fault-tolerant resource estimate for Li-ion battery electrolyte molecules, by Kim and co-authors, targets a photonic fusion-based architecture and says its techniques could potentially cut runtime by an order of magnitude. The absolute qubit and runtime figures were not in the text opened here. Battery chemistry is a longer-term, fault-tolerant workload, not a near-term grid tool.",
      ],
    },
  ],
  refs: [
    {"title": "A Review of Quantum Computing Technologies in Power System Optimization (PNNL-37598)", "url": "https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-37598.pdf", "publisher": "Pacific Northwest National Laboratory (March 2025)", "note": "Opened. Source for the findings on grid optimisation."},
    {"title": "A Survey on Applications of Quantum Computing for Unit Commitment", "url": "https://arxiv.org/abs/2601.01777", "publisher": "arXiv:2601.01777", "note": "Opened abstract only."},
    {"title": "Fault-tolerant resource estimate for quantum chemical simulations: Case study on Li-ion battery electrolyte molecules", "url": "https://arxiv.org/abs/2104.10653", "publisher": "arXiv:2104.10653, Kim et al.", "note": "Opened abstract only. No absolute resource numbers were visible."},
  ],
};
