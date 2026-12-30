import type { ResearchPaper } from "../researchTypes";

export const bernien51AtomQuantumSimulator2017: ResearchPaper = {
  slug: "bernien-51-atom-quantum-simulator-2017",
  title: "Probing many-body dynamics on a 51-atom quantum simulator",
  authors: "Hannes Bernien, Sylvain Schwartz, Alexander Keesling and 9 others (senior authors Markus Greiner, Vladan Vuletić and Mikhail D. Lukin)",
  institution: "Harvard University, Massachusetts Institute of Technology, Harvard-Smithsonian Center for Astrophysics (ITAMP) and Caltech",
  date: "2017",
  category: "hardware",
  difficulty: 3,
  plainSummary:
    "The Harvard–MIT team lined up as many as 51 rubidium atoms in laser tweezers and used Rydberg excitation to make them act as a programmable chain of interacting spins. Slow laser sweeps produced crystals in which every second, third or fourth atom is excited. After a sudden quench the crystal kept flipping to its mirror image and back, an effect later named quantum many-body scars.",
  keyFindings: [
    "Feedback rearrangement in up to 101 tweezers gave defect-free chains of more than 50 rubidium-87 atoms, coupled through the 70S Rydberg state.",
    "Spacings of 5.74, 3.57 and 2.87 μm produced Z2, Z3 and Z4 crystals, where every second, third or fourth atom ends up excited.",
    "The perfect 51-atom Z2 crystal appeared in 0.11(2)% of 18,439 runs, or 0.9(2)% after the authors corrected for detection errors.",
    "Correlations decayed over 3.03(6) sites, shorter than the 4.48(3) sites of a thermal state with the same defect density, so the state was not thermal.",
    "After a quench to zero detuning the crystal revived with a period 1.38(1) times the single-atom Rabi period, with a decay time of about 0.88 μs.",
  ],
  realWorldImpact:
    "The paper made reconfigurable Rydberg atom arrays a serious platform for analog quantum simulation, at a size where the full 2⁵¹-amplitude state cannot be stored directly, although tensor-network methods reproduced some of its observables. Its unexpected revivals started the theory of quantum many-body scars. The same platform reached 256 atoms in two dimensions by 2021.",
  technicalAbstract:
    "The authors combine optical-tweezer arrays of individually trapped cold atoms, assembled without defects by measurement and feedback, with strong Rydberg interactions to build a programmable Ising-type spin model with tunable interactions and up to 51 qubits. Adiabatic detuning sweeps take the chain across phase transitions into spatially ordered states that break translational symmetry, and the authors verify that these states are prepared with high fidelity for the system size. They then study dynamics: a sudden quench across the phase boundary produces coherent oscillations of the crystalline order that persist for several periods, behaviour the authors say calls for further theoretical study of thermalization.",
  venue: "Nature, volume 551, issue 7682, pages 579–584 (published online 29 November 2017); DOI 10.1038/nature24622",
  arxiv: "1707.04344",
  reference:
    "Bernien, H., Schwartz, S., Keesling, A., Levine, H., Omran, A., Pichler, H., Choi, S., Zibrov, A. S., Endres, M., Greiner, M., Vuletić, V., and Lukin, M. D. (2017). Probing many-body dynamics on a 51-atom quantum simulator. Nature, 551, 579–584. DOI 10.1038/nature24622. Preprint arXiv:1707.04344 (13 July 2017).",
  lastUpdated: "December 30, 2026",
};
