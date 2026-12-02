import type { DeepProfile } from "../deepTypes";

export const pharmaceuticals: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Cytochrome P450 as a candidate advantage problem",
      body: [
        "A paper by Goings and eight co-authors studies cytochrome P450 enzymes. It compares how DMRG with NEVPT2 and CCSD(T) converge for spin gaps in catalytic-cycle models with multireference character, estimates quantum resources for phase estimation with qubitized quantum walks, and compiles them to the surface code to get runtimes comparable to DMRG.",
        "Its conclusion is hedged: models large enough to balance dynamic and multiconfigurational electron correlation have the potential to be a quantum advantage problem. The abstract page does not give qubit counts or runtimes, so none are quoted. The useful lesson is method: pair a quantum estimate with the strongest classical calculation, so that an advantage claim can be tested.",
      ],
    },
    {
      heading: "Pilot programmes",
      body: [
        "Cleveland Clinic and IBM's Discovery Accelerator lists protein-targeted drug screening and drug repurposing among its aims on a clinic-hosted IBM Quantum System One (announced March 20, 2023). Those are aims, not reported drug candidates. McKinsey's 2026 monitor names chemicals and life sciences among industries seeing early traction, without quantifying them.",
      ],
    },
  ],
  refs: [
    {"title": "Reliably assessing the electronic structure of cytochrome P450 on today's classical computers and tomorrow's quantum computers", "url": "https://arxiv.org/abs/2202.01244", "publisher": "arXiv:2202.01244, Goings et al.", "note": "Opened abstract page. Source for method and hedged conclusion."},
    {"title": "Cleveland Clinic and IBM unveil first quantum computer dedicated to healthcare research", "url": "https://newsroom.clevelandclinic.org/2023/03/20/cleveland-clinic-and-ibm-unveil-first-quantum-computer-dedicated-to-healthcare-research/", "publisher": "Cleveland Clinic (March 20, 2023)", "note": "Opened."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened."},
  ],
};
