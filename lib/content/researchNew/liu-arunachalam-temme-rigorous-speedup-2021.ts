import type { ResearchPaper } from "../researchTypes";

export const liuArunachalamTemmeRigorousSpeedup2021: ResearchPaper = {
  slug: "liu-arunachalam-temme-rigorous-speedup-2021",
  title: "A rigorous and robust quantum speed-up in supervised machine learning",
  authors: "Yunchao Liu, Srinivasan Arunachalam, Kristan Temme",
  institution: "University of California, Berkeley; IBM Quantum, T. J. Watson Research Center",
  date: "2021 (preprint 2020)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Liu, Arunachalam and Temme build a classification task from the discrete logarithm problem on which, if discrete logs are classically hard, no efficient classical learner beats random guessing by more than an inverse polynomial. A standard support vector machine whose kernel is estimated on a fault-tolerant quantum computer learns it to 99% test accuracy, even with shot noise in every kernel entry.",
  keyFindings: [
    "Each label says whether the discrete logarithm of x, base g modulo a prime p, falls in a secret half-length interval; in the raw numbers the labels look random.",
    "Assuming discrete logs are classically hard, no polynomial-time classical learner reaches test accuracy 1/2 + 1/poly(n) on this concept class.",
    "A quantum feature map turns each x into a uniform superposition over 2ᵏ consecutive powers, so the kernel measures how much two exponent intervals overlap.",
    "The SVM with this quantum kernel reaches test accuracy at least 0.99 with probability at least 2/3, in polynomial time.",
    "The guarantee survives finite sampling: with R = O(m⁴) shots per kernel entry for m training points, noisy and exact decision values differ by at most 0.01.",
  ],
  realWorldImpact: "The paper gave the first end-to-end proof that a general-purpose quantum kernel method can beat every efficient classical learner on classical data, without assuming quantum access to the data. The task is artificial and needs Shor-type circuits on fault-tolerant hardware, so it shows that a separation is possible, not that one exists for practical data. Later work tested, generalised and questioned parts of it.",
  technicalAbstract: "The authors ask whether quantum kernel methods can offer a provable speed-up for classical data with only classical access. They construct a family of binary classification problems from the discrete logarithm in the multiplicative group modulo a prime and prove, assuming that discrete logarithms are classically hard, that no efficient classical learner predicts labels inverse-polynomially better than chance. They then give a quantum feature map under which the same problems are linearly separable with a large margin, so an ordinary support vector machine using kernel values estimated on a fault-tolerant quantum computer learns them to high accuracy. The analysis covers additive errors from estimating each kernel entry with a finite number of measurements.",
  venue: "Nature Physics 17, 1013–1017 (2021)",
  arxiv: "2010.02174",
  reference: "Y. Liu, S. Arunachalam and K. Temme (2021). A rigorous and robust quantum speed-up in supervised machine learning. Nature Physics, 17, 1013–1017. DOI: 10.1038/s41567-021-01287-z. arXiv:2010.02174.",
  lastUpdated: "December 30, 2026",
};
