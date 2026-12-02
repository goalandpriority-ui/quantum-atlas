import type { DeepProfile } from "../deepTypes";

export const climateEnvironment: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Direct air capture: a small hardware experiment",
      body: [
        "An IBM Research Brazil paper explores using quantum computing to speed up the search for solid sorbents for direct air capture. The authors compute potential-energy curves for CO2, N2 and H2O interacting with a single magnesium ion, a stand-in for the open metal site in metal-organic frameworks. On quantum hardware (ibmq_montreal) they ran only the magnesium-ion plus water system, in a four-qubit active space, with error mitigation.",
        "The authors say plainly that they cannot claim agreement within chemical accuracy and that hardware results showed large uncertainties. They call reducing a framework cell of more than 50 atoms to one ion an oversimplification. They also report that their computed binding energies were about six times larger than experimental CO2 binding on Mg-MOF-74 (39 to 47 kJ/mol). The paper's text and table disagree on the iteration and runtime ratios between methods, so those ratios are not quoted here.",
      ],
      bullets: [
        "Hardware run: Mg2+ with H2O only, 4 qubits, 1,024 shots per point.",
        "Not chemically accurate, by the authors' own statement.",
        "N2 results were the least satisfactory.",
      ],
    },
    {
      heading: "Related energy and chemistry sources",
      body: [
        "Climate-relevant chemistry such as catalysts and battery electrolytes shares its resource picture with the Chemicals and Energy pages: useful simulations are fault-tolerant workloads. The Li-ion electrolyte resource-estimate paper and the FeMoco estimates on the Agriculture page show the scale involved. No climate-modelling or weather-forecasting source was opened for this page, so this site makes no sourced claim that quantum computers improve climate models.",
      ],
    },
  ],
  refs: [
    {"title": "Exploration of Quantum Computing in Materials Discovery for Direct Air Capture Applications", "url": "https://arxiv.org/abs/2404.13122", "publisher": "arXiv:2404.13122, IBM Research Brazil authors", "note": "Opened. Source for every number in this section."},
    {"title": "Fault-tolerant resource estimate for quantum chemical simulations: Case study on Li-ion battery electrolyte molecules", "url": "https://arxiv.org/abs/2104.10653", "publisher": "arXiv:2104.10653, Kim et al.", "note": "Opened abstract only."},
    {"title": "A Review of Quantum Computing Technologies in Power System Optimization (PNNL-37598)", "url": "https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-37598.pdf", "publisher": "Pacific Northwest National Laboratory (March 2025)", "note": "Opened. Related grid evidence."},
  ],
};
