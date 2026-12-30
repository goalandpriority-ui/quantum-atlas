import type { ResearchPaper } from "../researchTypes";

export const niBeatingBreakEvenDiscreteVariable2023: ResearchPaper = {
  slug: "ni-beating-break-even-discrete-variable-2023",
  title: "Beating the break-even point with a discrete-variable-encoded logical qubit",
  authors: "Zhongchu Ni, Sai Li, Xiaowei Deng, Yanyan Cai, Libo Zhang, Weiting Wang, Zhen-Biao Yang, Haifeng Yu, Fei Yan, Song Liu, Chang-Ling Zou, Luyan Sun, Shi-Biao Zheng, Yuan Xu, Dapeng Yu",
  institution: "Southern University of Science and Technology (Shenzhen); Tsinghua University; Fuzhou University; Beijing Academy of Quantum Information Sciences; Hefei National Laboratory; University of Science and Technology of China",
  date: "2023 (preprint 2022)",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "A team in Shenzhen stored one logical qubit in a few exact photon-number states of a superconducting microwave cavity, the smallest binomial code, and repeatedly detected and undid single-photon loss. With two layers of correction the logical qubit kept its information about 16 percent longer than the best unencoded qubit in the same device, the cavity’s own |0⟩, |1⟩ pair.",
  keyFindings: [
    "Code words (|0⟩ + |4⟩)/√2 and |2⟩: a single photon loss flips photon-number parity, so parity is the error syndrome.",
    "Parity was read by a transmon driven with a 22-tone frequency comb of about 255 ns, with detection errors of 1.1 percent (code space) and 2.5 percent (error space).",
    "Fitted logical lifetimes were 755 ± 9 μs with one-layer and 805 ± 18 μs with two-layer correction, with cycles of about 92 and 185 μs.",
    "Against the cavity’s Fock qubit the gains were about 1.1 and 1.2 (1.16 from the figure labels); against the transmon about 8.3 and 8.8.",
    "An extra drive during idling made photon loss error-transparent, so the unknown moment of a loss no longer scrambled the logical phase.",
    "The authors’ error budget puts most of the remaining loss in errors the code cannot catch, chiefly two photons lost within one cycle.",
  ],
  realWorldImpact:
    "The paper showed that break-even, earlier reported with a cat code, is also within reach of a code built from a handful of discrete photon-number states, in a second laboratory and on a different design. It turned the binomial code from a demonstrated memory into a break-even memory and gave a detailed error budget that points to higher-order binomial codes and faster, cleaner parity checks as the next steps.",
  technicalAbstract:
    "The authors encode a logical qubit in the lowest-order binomial code of a three-dimensional superconducting storage cavity, with code words built from Fock states 0, 4 and 2. A dispersively coupled transmon extracts photon-number parity through a frequency-comb pulse that flips it only for odd photon numbers, and real-time feedback applies a recovery that maps the error space back to the code space. Repeating this cycle, with an auxiliary drive that makes idling error-transparent, yields a logical lifetime that exceeds the cavity’s best unencoded qubit by about 16 percent. The authors present the result as evidence that discrete-variable bosonic codes can be hardware-efficient.",
  venue: "Nature, volume 616, pages 56–60 (2023)",
  arxiv: "2211.09319",
  reference:
    "Z. Ni, S. Li, X. Deng, Y. Cai, L. Zhang, W. Wang, Z.-B. Yang, H. Yu, F. Yan, S. Liu, C.-L. Zou, L. Sun, S.-B. Zheng, Y. Xu and D. Yu (2023), “Beating the break-even point with a discrete-variable-encoded logical qubit”, Nature 616, 56–60; DOI 10.1038/s41586-023-05784-4; preprint arXiv:2211.09319, submitted 17 November 2022.",
  lastUpdated: "December 30, 2026",
};
