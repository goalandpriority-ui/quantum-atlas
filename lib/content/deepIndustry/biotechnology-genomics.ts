import type { DeepProfile } from "../deepTypes";

export const biotechnologyGenomics: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A sober review of genomics",
      body: [
        "A July 2025 review by Maurizio and Mazzola assesses whether quantum computing can speed up central genomics tasks. It argues that Grover's quadratic speedup vanishes under realistic assumptions, because loading genomic data into superposition is costly without efficient quantum RAM. It says quantum machine learning has so far shown advantages only on artificial datasets.",
        "The authors see near-term advantage as possible only for a narrow set of hard optimisation tasks, such as parts of assembly, gene selection and inference, that map to quantum models with little overhead, and they stress that classical heuristics are strong competitors. They call for time-to-solution scaling analysis against strong baselines. Their stated challenges include data loading, slow fault-tolerant gates, QUBO conversion overhead, trainability and the presence of errors in genomic data.",
      ],
      bullets: [
        "Data loading can cancel a Grover speedup.",
        "Classical approximate solvers are strong competitors.",
        "Claims of advantage need scaling analysis against strong classical baselines.",
      ],
    },
    {
      heading: "Clinical-research partnerships",
      body: [
        "Cleveland Clinic and IBM's Discovery Accelerator aims at protein-targeted drug screening, a cardiovascular risk model and drug repurposing. These are aims, not reported results. McKinsey lists chemicals and life sciences among the industries seeing early traction.",
      ],
    },
  ],
  refs: [
    {"title": "Quantum computing for genomics: conceptual challenges and practical perspectives", "url": "https://arxiv.org/abs/2507.04111", "publisher": "arXiv:2507.04111, Maurizio and Mazzola", "note": "Opened (first part). Source for the review's conclusions."},
    {"title": "Cleveland Clinic and IBM unveil first quantum computer dedicated to healthcare research", "url": "https://newsroom.clevelandclinic.org/2023/03/20/cleveland-clinic-and-ibm-unveil-first-quantum-computer-dedicated-to-healthcare-research/", "publisher": "Cleveland Clinic (March 20, 2023)", "note": "Opened."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened."},
  ],
};
