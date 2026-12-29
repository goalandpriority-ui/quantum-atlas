import type { ResearchPaper } from "../researchTypes";

export const lanyonDigitalQuantumSimulationTrappedIons2011: ResearchPaper = {
  slug: "lanyon-digital-quantum-simulation-trapped-ions-2011",
  title: "Universal digital quantum simulation with trapped ions",
  authors: "B. P. Lanyon, C. Hempel, D. Nigg, and 11 others (including M. Müller, P. Zoller, R. Blatt and C. F. Roos)",
  institution: "Institut für Quantenoptik und Quanteninformation (Austrian Academy of Sciences) and the Institutes for Experimental and Theoretical Physics, University of Innsbruck",
  date: "2011",
  category: "hardware",
  difficulty: 3,
  plainSummary: "The Innsbruck ion-trap group used a small, gate-based quantum computer of two to six calcium ions to imitate the time evolution of several spin models, slicing each evolution into short Trotter steps built from a handful of laser gates. They measured how close each simulation came to the exact dynamics and showed that interactions the hardware lacks can be built from the ones it has.",
  keyFindings: [
    "Two-spin Ising model with J = 2B: process fidelity rose from 61(1)% with one Trotter step to 91(1)% with four, against ideal values of 61% and 98%.",
    "After four steps at fixed resolution, Ising, XY and XYZ models reached process fidelities of 88(1)%, 85(1)% and 79(1)%, using 8, 16 and 28 gates.",
    "A three-body interaction σz σx σx was simulated with process fidelity bounded between 85(1)% and 91(1)%.",
    "A six-body interaction on six ions was bounded between 56(1)% and 77(1)% using 512 measurement settings instead of about 3 million.",
    "The authors traced most of the damping to laser intensity fluctuations of 1–2%, not to qubit coherence, which lasted about 30 ms against 1–2 ms runs.",
  ],
  realWorldImpact: "This was an early systematic test of Lloyd’s 1996 proposal on real hardware. It showed the Trotter trade-off between finer steps and more gate errors, and gave a recipe for building many-body terms from Mølmer–Sørensen gates and single-ion rotations. The same group used the toolkit for a lattice gauge theory in 2016, and product-formula simulations are now a standard test for trapped-ion and superconducting machines.",
  technicalAbstract: "The authors test the digital route to quantum simulation, in which a target Hamiltonian’s evolution is approximated by a sequence of gates, on a trapped-ion processor. With sequences of up to 100 gates on up to 6 qubits they reproduce the full time dynamics of several spin models, including Ising, XY and XYZ couplings, a time-dependent field and many-body interactions that the hardware cannot produce directly. They quantify each simulation with process tomography or with upper and lower bounds on the process fidelity, and argue that the errors of separately characterised operations can be chained to estimate the error of a larger simulation.",
  venue: "Science, volume 334, page 57 (2011)",
  arxiv: "1109.1512",
  reference: "Lanyon, B. P., Hempel, C., Nigg, D., Müller, M., Gerritsma, R., Zähringer, F., Schindler, P., Barreiro, J. T., Rambach, M., Kirchmair, G., Hennrich, M., Zoller, P., Blatt, R., and Roos, C. F. (2011). Universal digital quantum simulation with trapped ions. Science, 334, 57. DOI 10.1126/science.1208001. arXiv:1109.1512.",
  lastUpdated: "December 29, 2026",
};
