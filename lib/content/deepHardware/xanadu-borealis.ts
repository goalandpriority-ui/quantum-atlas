import type { DeepProfile } from "../deepTypes";

export const xanaduBorealis: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What Borealis did",
      body: [
        "Xanadu's Nature paper 'Quantum computational advantage with a programmable photonic processor' (Madsen et al., 2022) reports Borealis, a photonic processor programmable across its gates, where earlier photonic machines were largely limited to static gate sequences. The device performs Gaussian boson sampling on 216 squeezed modes with three-dimensional connectivity, using a time-multiplexed, photon-number-resolving architecture. Events register up to 219 photons, with a mean photon number of 125.",
        "The authors estimate that the best known algorithms on the best available supercomputers would take more than 9,000 years to produce one exact sample from the programmed distribution, while Borealis takes about 36 microseconds. They describe this runtime advantage as over 50 million times as extreme as earlier photonic machines. Each run specifies 1,296 real parameters.",
      ],
    },
    {
      heading: "Caveats the authors themselves state",
      body: [
        "There is no known efficient way to verify Gaussian boson sampling output classically, so the ground truth is defined by the programmed squeezing and transfer matrix and not by a full independent check. In small 16-mode, low-photon cases, fidelities exceeded 99% and total variation distance was at most 6.5%. Cross-entropy tests for 10 to 26 photons beat five classical spoofing methods, but the authors leave open whether better spoofing algorithms exist. The 9,000-year figure depends on stated assumptions, including a supercomputer speed estimated from LINPACK ratios. Average net transmittance is about 33% for the largest experiment, so loss is the main engineering limit.",
        "The paper frames Borealis as a milestone toward fault-tolerant photonic computing and presents no practical application. The site's hardware table lists loss as the dominant error source, consistent with the paper's discussion.",
      ],
      bullets: [
        "Modes: 216 squeezed modes; up to 219 photons detected.",
        "Reported: about 36 microseconds on the device versus an estimated 9,000+ years classically.",
        "Net transmittance: about 33% in the largest run.",
        "Open question: could better classical spoofing algorithms exist (authors say yes, possibly).",
      ],
    },
  ],
  refs: [
    { title: "Quantum computational advantage with a programmable photonic processor", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9159949", publisher: "Nature 606 (2022), via PubMed Central", note: "Opened. Source for every Borealis figure above." },
    { title: "The Computational Complexity of Linear Optics", url: "https://arxiv.org/abs/1011.3245", publisher: "arXiv (Aaronson, Arkhipov)", note: "Opened. Theory behind boson sampling." },
  ],
};
