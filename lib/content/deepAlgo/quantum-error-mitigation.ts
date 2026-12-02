import type { DeepProfile } from "../deepTypes";

export const quantumErrorMitigation: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Reducing noise without error correction",
      body: [
        "Error mitigation is a family of techniques that reduce the effect of noise on results from noisy circuits without full error correction. Temme, Bravyi and Gambetta's 'Error mitigation for short-depth quantum circuits' (arXiv 1612.02058, December 2016) presents two methods for reducing the effect of noise and decoherence on expectation values.",
        "The first is zero-noise extrapolation: estimate the result at several noise levels, then extrapolate back to zero noise using Richardson's deferred approach, which cancels the leading powers of the noise. The second is quasi-probability resampling: sample randomised circuits according to a quasi-probability distribution so that the errors cancel on average. The authors describe both as deliberately simple and requiring no additional qubit resources.",
      ],
    },
    {
      heading: "The cost that is not free",
      body: [
        "Mitigation trades hardware for sampling. The abstract says the circuit size these techniques can handle is limited by how quickly errors accumulate, and it gives no overhead figures, so the cost has to be checked in the full paper or in later work. In general, the number of repetitions needed to keep the statistical error fixed grows quickly as circuits get deeper, which is why mitigation helps on short circuits and cannot replace error correction for long ones.",
      ],
      bullets: [
        "Zero-noise extrapolation: run at amplified noise, fit, extrapolate to zero.",
        "Quasi-probability resampling: invert the noise statistically using randomised circuits.",
        "No extra qubits, but more circuit runs.",
        "Target: expectation values (energies, observables), not full output distributions.",
      ],
    },
  ],
  refs: [
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058v1", publisher: "arXiv (Temme, Bravyi, Gambetta)", note: "Opened. Source for the two methods and the no-extra-qubits statement." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. A typical expectation-value workload that mitigation targets." },
  ],
};
