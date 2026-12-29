import type { ResearchPaper } from "../researchTypes";

export const childsKothariSommaLinearSystemsPrecision2017: ResearchPaper = {
  slug: "childs-kothari-somma-linear-systems-precision-2017",
  title: "Quantum algorithm for systems of linear equations with exponentially improved dependence on precision",
  authors: "Andrew M. Childs, Robin Kothari, Rolando D. Somma",
  institution: "University of Maryland (QuICS and UMIACS); Massachusetts Institute of Technology; Los Alamos National Laboratory",
  date: "2017 (preprint 2015)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "The HHL linear-systems algorithm reads eigenvalues with phase estimation, so its cost grows like 1/ε for output error ε. Childs, Kothari and Somma drop phase estimation and apply an approximation of A⁻¹ directly, written as a sum of time evolutions or of Chebyshev polynomials. The cost then grows only with powers of log(1/ε), and a third version is nearly linear in the condition number κ.",
  keyFindings: [
    "The output state |x⟩ = A⁻¹|b⟩/‖A⁻¹|b⟩‖ is prepared to error ε with cost polynomial in log(1/ε), against poly(1/ε) for HHL.",
    "A non-unitary linear-combination-of-unitaries lemma turns any sum Σαᵢ Tᵢ of block-encoded operators into a state-preparation routine with about α/‖A⁻¹|b⟩‖ repetitions.",
    "Fourier route: O(dκ² log^2.5(κ/ε)) matrix queries. Chebyshev route via a quantum walk: O(dκ² log²(dκ/ε)) queries.",
    "With gapped phase estimation and variable-time amplitude amplification the query count drops to Õ(dκ), still polylogarithmic in 1/ε.",
    "Input loading, the condition number and the readout limits of HHL are left unchanged.",
  ],
  realWorldImpact: "The paper moved quantum linear algebra from phase estimation to polynomial and series approximations of functions of a matrix, the approach that quantum singular value transformation later made general. Its solver became the subroutine behind high-precision quantum algorithms for differential equations, and later adiabatic and filtering solvers reached the optimal O(κ log(1/ε)) query count. It did not settle the input, output or dequantization questions that decide whether a practical speedup exists.",
  technicalAbstract: "For a sparse, well-conditioned N × N matrix A and vector b, Harrow, Hassidim and Lloyd gave a quantum algorithm that outputs a state proportional to the solution of Ax = b in time poly(log N, 1/ε), with ε the precision of the output state. The authors give an algorithm whose cost is polynomial in log(1/ε), an exponential improvement in the precision dependence, with essentially the same dependence on the other parameters. The method is a general way to implement any operator that has a suitable Fourier or Chebyshev series, and it avoids quantum phase estimation, whose ε dependence is the bottleneck.",
  venue: "SIAM Journal on Computing, volume 46, pages 1920–1950 (2017); presented at QIP 2016",
  arxiv: "1511.02306",
  reference: "Childs, A. M., Kothari, R., and Somma, R. D. (2017). Quantum algorithm for systems of linear equations with exponentially improved dependence on precision. SIAM Journal on Computing, 46, 1920–1950. DOI 10.1137/16M1087072. arXiv:1511.02306.",
  lastUpdated: "December 29, 2026",
};
