import type { DeepProfile } from "../deepTypes";

export const bosonSampling: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The Aaronson-Arkhipov argument",
      body: [
        "BosonSampling was introduced by Scott Aaronson and Alex Arkhipov in 'The Computational Complexity of Linear Optics' (arXiv 1011.3245, November 2010). The model sends identical photons through a linear-optical network and measures, without adaptation, how many photons land in each output mode. The authors say this model is not known or believed to be universal for quantum computation.",
        "Their result is about hardness of simulation. If a polynomial-time classical algorithm could sample exactly from the network's output distribution, then P^#P would equal BPP^NP and the polynomial hierarchy would collapse to its third level, which complexity theorists consider very unlikely. The main result extends this to approximate or noisy classical simulation, but it depends on two unproven conjectures: the Permanent-of-Gaussians Conjecture and the Permanent Anti-Concentration Conjecture. The authors give supporting evidence but do not prove them, so the hardness claim is conditional.",
      ],
    },
    {
      heading: "Why this is a sampling task, not a useful computation",
      body: [
        "The output probabilities involve permanents of matrices, which are believed hard to compute classically, so the sampling task looks hard for classical computers. But the task has no known practical application, and verifying that a device sampled the right distribution is itself hard at large size. That is the main criticism of sampling-based demonstrations: they show a gap in a defined task, not a solution to a business problem.",
      ],
      bullets: [
        "Exact classical simulation: would collapse the polynomial hierarchy.",
        "Approximate or noisy simulation: same collapse, assuming two unproven conjectures.",
        "Practical use: none known; value is as a test of quantum advantage.",
      ],
    },
    {
      heading: "Experiments and classical rebuttals",
      body: [
        "Photonic experiments have run BosonSampling at growing scale, and classical researchers have responded with improved simulation methods that exploit photon loss and noise. This pattern, quantum claim then better classical simulation, is normal in this field and means any specific advantage claim should be re-checked against the latest classical results. This page did not open the individual experimental papers.",
      ],
    },
  ],
  refs: [
    { title: "The Computational Complexity of Linear Optics", url: "https://arxiv.org/abs/1011.3245", publisher: "arXiv (S. Aaronson, A. Arkhipov)", note: "Opened. Source for the model, the collapse result and the two conjectures." },
  ],
};
