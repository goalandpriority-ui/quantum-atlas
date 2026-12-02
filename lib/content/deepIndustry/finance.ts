import type { DeepProfile } from "../deepTypes";

export const finance: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What JPMorgan's certified-randomness experiment shows",
      body: [
        "JPMorganChase and collaborators ran a certified-randomness protocol in which a quantum computer acts as an untrusted server that receives challenge circuits one at a time. The page says the team verified at least 71,313 bits of entropy, on a 56-qubit Quantinuum System Model H2 trapped-ion machine. Partners named are Quantinuum, Oak Ridge National Laboratory, Argonne National Laboratory and The University of Texas at Austin, and the result appeared in Nature. The post is dated March 26, 2025.",
        "Two limits are stated on the same page. Verification is computationally demanding and used four supercomputers, including Frontier. The entropy guarantee also rests on an assumption about how powerful an adversary can be, stated relative to the world's largest supercomputer. Read the Nature paper for the exact terms. This is a cryptographic primitive, not a pricing or trading speedup, so it should not be read as evidence that banks already have a quantum advantage in their core workloads.",
      ],
    },
    {
      heading: "What a derivative-pricing advantage would need",
      body: [
        "A paper by Goldman Sachs and IBM Quantum authors estimates the resources for pricing two benchmark derivatives: a three-underlying basket autocallable and a one-underlying TARF. For the autocallable the paper gives about 8 thousand logical qubits and a T-depth of about 54 million. For the TARF it gives about 11.5 thousand logical qubits and a T-depth of about 82 million.",
        "The authors say a useful advantage would need the program to run in roughly one second, which implies a logical T-gate rate near 10 MHz. They note that current fault-tolerant targets sit around 10 kHz, orders of magnitude slower. The analysis assumes geometric Brownian motion for asset prices, and the authors acknowledge that one of their methods assumes a normalisation step that has not yet been achieved. These are estimates for a hypothetical machine, not measurements.",
      ],
      bullets: [
        "Autocallable: about 8k logical qubits, T-depth about 5.4 x 10^7 (paper's re-parameterization method, target error 2 x 10^-3).",
        "TARF: about 11.5k logical qubits, T-depth about 8.2 x 10^7.",
        "Required logical T-rate for one-second runtime: about 10 MHz; the paper cites about 10 kHz for current fault-tolerant targets.",
      ],
    },
  ],
  refs: [
    {"title": "Certified randomness with a quantum computer", "url": "https://www.jpmorganchase.com/about/technology/news/certified-randomness", "publisher": "JPMorganChase (March 26, 2025)", "note": "Opened. Source for the 71,313-bit, 56-qubit and partner details."},
    {"title": "A Threshold for Quantum Advantage in Derivative Pricing", "url": "https://arxiv.org/abs/2012.03819", "publisher": "arXiv:2012.03819, Goldman Sachs and IBM Quantum authors", "note": "Opened (first part of the paper). Source for the resource estimates and assumptions."},
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened. Lists financial services among the industries where quantum computing is taking off, without quantifying value."},
  ],
};
