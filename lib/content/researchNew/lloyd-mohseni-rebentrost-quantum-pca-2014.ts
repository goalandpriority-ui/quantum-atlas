import type { ResearchPaper } from "../researchTypes";

export const lloydMohseniRebentrostQuantumPca2014: ResearchPaper = {
  slug: "lloyd-mohseni-rebentrost-quantum-pca-2014",
  title: "Quantum principal component analysis",
  authors: "Seth Lloyd, Masoud Mohseni, Patrick Rebentrost",
  institution: "Massachusetts Institute of Technology; Google Research",
  date: "2014 (preprint 2013)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "The paper shows that copies of an unknown quantum state ρ can be used to run the evolution e^(−iρt), so the state acts as its own Hamiltonian. Feeding that evolution into phase estimation samples the largest eigenvalues of ρ and leaves the matching eigenvectors in a register, a quantum form of principal component analysis.",
  keyFindings: [
    "A small partial swap between a working register and one fresh copy of ρ, followed by discarding the copy, moves the register one short step under the Hamiltonian ρ.",
    "Repeating the step n times applies e^(−iρt) to accuracy ε with n = O(t²/ε) copies; Kimmel and co-authors later proved this count cannot be beaten.",
    "Phase estimation with ρ as input returns eigenvalue r_i with probability r_i, so the principal components appear most often.",
    "For a state close to rank R the paper claims time O(R log d), against O(R d log d) for compressive tomography.",
    "The method needs a few large eigenvalues; if all are near 1/d the evolution time grows like d.",
  ],
  realWorldImpact: "Density matrix exponentiation, the paper’s main tool, became a standard primitive and was run on a two-transmon processor at MIT, published in 2022. No useful principal component analysis has run on quantum hardware. Tang showed in 2018 that for classical data loaded through QRAM-style access the speedup is only polynomial, so the remaining case for an exponential gain is data that is already quantum.",
  technicalAbstract: "The authors argue that an unknown state need not only be measured: given several copies of a system in state ρ, one can apply the unitary e^(−iρt) to another register. This uses the copies coherently and allows the eigenvectors belonging to the large eigenvalues of ρ to be found and the eigenvalues estimated, which the paper calls quantum principal component analysis. The paper states that this runs exponentially faster than existing methods for the same task, proposes uses in state and process self-tomography, state discrimination and machine learning on large data sets, and notes that the same trick exponentiates non-sparse, low-rank matrices.",
  venue: "Nature Physics, volume 10, issue 9, pages 631–633",
  arxiv: "1307.0401",
  reference: "Lloyd, S., Mohseni, M., & Rebentrost, P. (2014). Quantum principal component analysis. Nature Physics, 10(9), 631–633. DOI 10.1038/nphys3029. arXiv:1307.0401.",
  lastUpdated: "December 30, 2026",
};
