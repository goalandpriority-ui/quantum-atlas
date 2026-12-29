import type { ResearchPaper } from "../researchTypes";

export const liBenjaminVariationalSimulator2017: ResearchPaper = {
  slug: "li-benjamin-variational-simulator-2017",
  title: "Efficient variational quantum simulator incorporating active error minimisation",
  authors: "Ying Li and Simon C. Benjamin",
  institution: "Department of Materials, University of Oxford",
  date: "2017 (preprint November 2016)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Li and Benjamin proposed simulating quantum dynamics by moving the angles of a short fixed circuit forward in time, using quantities measured on a noisy quantum chip and a linear equation solved classically. They also proposed raising the hardware error rate on purpose and extrapolating results back to zero error, an idea now called zero-noise extrapolation.",
  keyFindings: [
    "Time evolution becomes a linear equation M λ̇ = V for the circuit angles; every entry of M and V is estimated with a one-ancilla interference circuit.",
    "Noise that shrinks every measured entry by the same factor leaves the solution λ̇ unchanged; only uneven noise between circuits causes error.",
    "Boosting each gate’s error by a factor r and fitting a straight line through r = 1 and r = 2 removes the first-order error term.",
    "On a three-spin Ising ring at 0.1 % two-qubit error, the authors report a state distance about ten times lower than an optimised Trotter circuit.",
    "The authors estimate their protocol could support hundreds of gates at two-qubit error rates of 10⁻³ to 10⁻⁴.",
  ],
  realWorldImpact: "The paper started two lines of work at once. Its variational dynamics framework was reworked by Yuan and colleagues in 2019 into the McLachlan form used today, and extended to imaginary time for ground states. Its error extrapolation, proposed independently of Temme, Bravyi and Gambetta, became zero-noise extrapolation, first shown on hardware by Kandala and colleagues at IBM in 2019. Neither part has produced a simulation beyond classical reach.",
  technicalAbstract: "The authors ask whether quantum hardware with modest qubit numbers and imperfect gates could simulate the dynamics of physical and chemical systems before fault-tolerant machines exist. They describe a variational method in which a classical computer integrates equations of motion for the parameters of a trial circuit while a quantum co-processor supplies the needed overlaps, with every quantum operation assumed noisy. They then boost the physical error rate deliberately and extrapolate measured values to the zero-error limit. In numerical tests against an optimised Trotter decomposition, the method is reported to be efficient and markedly more tolerant of accumulated gate errors.",
  venue: "Physical Review X, volume 7, article 021050 (2017)",
  arxiv: "1611.09301",
  reference: "Y. Li and S. C. Benjamin (2017). Efficient variational quantum simulator incorporating active error minimization. Physical Review X 7, 021050. DOI: 10.1103/PhysRevX.7.021050. arXiv:1611.09301.",
  lastUpdated: "December 29, 2026",
};
