import type { DeepProfile } from "../deepTypes";

export const healthcare: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A hospital-hosted quantum computer: what was announced",
      body: [
        "On March 20, 2023, Cleveland Clinic announced that an IBM Quantum System One, managed by IBM, was installed on its main campus. The clinic describes it as the first quantum computer dedicated to healthcare research. It sits inside the Cleveland Clinic and IBM Discovery Accelerator, a partnership first announced in 2021 with a ten-year term. The announcement does not state the qubit count.",
        "The stated research aims are quantum pipelines that screen and tune drugs aimed at specific proteins, a quantum-enhanced model for predicting cardiovascular risk after non-cardiac surgery, and using AI to find existing drugs that might help patients with Alzheimer's disease and other conditions. The announcement reports aims, not clinical results. This site did not find a peer-reviewed outcome in the pages opened, so no patient-facing benefit should be assumed.",
      ],
      bullets: [
        "Hardware: IBM Quantum System One at Cleveland Clinic's main campus (qubit count not stated on the page).",
        "Partnership: Cleveland Clinic and IBM Discovery Accelerator, ten years from 2021.",
        "Stated aims: protein-targeted drug screening, cardiovascular risk modelling, drug repurposing with AI.",
      ],
    },
    {
      heading: "What the market research says, and does not say",
      body: [
        "McKinsey's 2026 Quantum Technology Monitor lists chemicals and life sciences among the industries where quantum computing is taking off. It does not rank those industries or put a value on each one. For genomics workloads in particular, a 2025 review by Maurizio and Mazzola argues that Grover-style search loses its quadratic advantage without efficient quantum RAM, so read alignment is not an obvious early win. See the Biotechnology and Genomics page for more.",
      ],
    },
  ],
  refs: [
    {"title": "Cleveland Clinic and IBM unveil first quantum computer dedicated to healthcare research", "url": "https://newsroom.clevelandclinic.org/2023/03/20/cleveland-clinic-and-ibm-unveil-first-quantum-computer-dedicated-to-healthcare-research/", "publisher": "Cleveland Clinic (March 20, 2023)", "note": "Opened. Source for the installation, aims and partnership length."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened. Source for the industry statement."},
    {"title": "Quantum computing for genomics: conceptual challenges and practical perspectives", "url": "https://arxiv.org/abs/2507.04111", "publisher": "arXiv:2507.04111, Maurizio and Mazzola", "note": "Opened (first part). Source for the genomics caveat."},
  ],
};
