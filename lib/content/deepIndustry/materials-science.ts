import type { DeepProfile } from "../deepTypes";

export const materialsScience: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What the resource estimates say about materials chemistry",
      body: [
        "Materials simulation is the application where resource estimates are most concrete. The FeMoco estimate by Lee and co-authors reports about 2,142 logical qubits and 5.3 x 10^9 Toffoli gates, and about four million physical qubits and under four days at a 0.1% gate error. A separate fault-tolerant estimate for Li-ion battery electrolyte molecules, by Kim and co-authors, targets a photonic architecture and says its techniques could potentially reduce runtime by an order of magnitude, though the absolute figures were not visible in the text opened.",
        "These are paper estimates. The only hardware experiment opened for this cluster, a direct-air-capture study on a four-qubit active space, did not reach chemical accuracy by its authors' own statement.",
      ],
    },
    {
      heading: "Industry challenge winners",
      body: [
        "In the Airbus and BMW Group Quantum Computing Challenge, the University of Southern California won the quantum simulation category for work using quantum technologies on material properties including energy absorption and binding, and TU Delft won the open category for composite layering design. The press release reports proposals, not production results.",
      ],
    },
  ],
  refs: [
    {"title": "Even more efficient quantum computations of chemistry through tensor hypercontraction", "url": "https://arxiv.org/abs/2011.03494", "publisher": "arXiv:2011.03494, Lee et al.", "note": "Opened (first part)."},
    {"title": "Fault-tolerant resource estimate for quantum chemical simulations: Case study on Li-ion battery electrolyte molecules", "url": "https://arxiv.org/abs/2104.10653", "publisher": "arXiv:2104.10653, Kim et al.", "note": "Opened abstract only."},
    {"title": "Exploration of Quantum Computing in Materials Discovery for Direct Air Capture Applications", "url": "https://arxiv.org/abs/2404.13122", "publisher": "arXiv:2404.13122, IBM Research Brazil authors", "note": "Opened."},
    {"title": "Quantum leaps: winners of Airbus and BMW Group's Quantum Computing Challenge", "url": "https://www.airbus.com/en/newsroom/press-releases/2024-12-quantum-leaps-winners-of-airbus-and-bmw-groups-quantum-computing", "publisher": "Airbus (December 2024)", "note": "Opened."},
  ],
};
