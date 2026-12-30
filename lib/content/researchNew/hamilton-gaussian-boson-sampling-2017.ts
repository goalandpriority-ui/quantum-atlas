import type { ResearchPaper } from "../researchTypes";

export const hamiltonGaussianBosonSampling2017: ResearchPaper = {
  slug: "hamilton-gaussian-boson-sampling-2017",
  title: "Gaussian Boson Sampling",
  authors: "Craig S. Hamilton, Regina Kruse, Linda Sansoni, Sonja Barkhofen, Christine Silberhorn and Igor Jex",
  institution: "Czech Technical University in Prague; Paderborn University",
  date: "2017 (preprint 2016)",
  category: "theory",
  difficulty: 4,
  plainSummary: "Hamilton and five colleagues replaced the single photons of boson sampling with squeezed light, which sources produce on every pulse without heralding. They showed that the chance of each photon-count pattern is set by a matrix function called the hafnian, argued that the resulting sampling task is #P-hard, and showed that it wastes far fewer source attempts than single-photon schemes.",
  keyFindings: [
    "For any Gaussian state with zero displacement, the probability of a photon-count pattern equals a hafnian of a submatrix built from the covariance matrix, divided by a normalising determinant.",
    "With pure squeezed inputs the formula becomes |Haf(B_S)|² times a constant, where B = T·diag(tanh rⱼ)·Tᵀ and T is the interferometer.",
    "Because a permanent is a special hafnian, exact Gaussian boson sampling is #P-hard; hardness of approximate sampling rests on two unproven conjectures.",
    "The authors ask for at least N squeezers and about N² modes for N detected photons, so that two photons rarely share a mode.",
    "Against heralded single-photon schemes the chance of getting N photons rises exponentially; against scattershot boson sampling it rises by about a factor of e.",
  ],
  realWorldImpact: "The large photonic quantum advantage claims, USTC’s Jiuzhang machines and Xanadu’s Borealis, all ran Gaussian boson sampling. The paper also gave classical simulators their target: the hafnian, whose best known exact algorithms still take time exponential in the photon number.",
  technicalAbstract: "The authors define Gaussian Boson Sampling, a sampling problem in which squeezed states, not single photons, are the non-classical input to a linear interferometer, and photon numbers are counted at the outputs. They derive the photon-counting statistics of a general Gaussian state in the Fock basis and show that each probability is given by the hafnian of a matrix. Since computing hafnians is #P-hard, they argue that the sampling problem is hard for classical computers. They then compare the scheme with earlier photonic boson sampling proposals and argue that it gives a higher probability of generating the required photon number and shorter measurement times.",
  venue: "Physical Review Letters, volume 119, article 170501",
  arxiv: "1612.01199",
  reference: "Hamilton, C. S., Kruse, R., Sansoni, L., Barkhofen, S., Silberhorn, C., & Jex, I. (2017). Gaussian Boson Sampling. Physical Review Letters, 119, 170501. DOI: 10.1103/PhysRevLett.119.170501. arXiv:1612.01199 (submitted 4 December 2016, revised 20 April 2017).",
  lastUpdated: "December 29, 2026",
};
