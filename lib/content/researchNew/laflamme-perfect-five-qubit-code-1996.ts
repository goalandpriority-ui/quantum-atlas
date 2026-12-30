import type { ResearchPaper } from "../researchTypes";

export const laflammePerfectFiveQubitCode1996: ResearchPaper = {
  slug: "laflamme-perfect-five-qubit-code-1996",
  title: "Perfect Quantum Error Correcting Code",
  authors: "Raymond Laflamme, Cesar Miquel, Juan Pablo Paz, Wojciech Hubert Zurek",
  institution: "Los Alamos National Laboratory (Theoretical Astrophysics, T-6); Universidad de Buenos Aires",
  date: "1996",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "Shor’s 1995 code needed nine qubits to protect one qubit against any error on a single qubit, and Steane’s needed seven. Laflamme, Miquel, Paz and Zurek wrote down a code that does the same job with five, and showed by counting that five is the fewest a code of their type can use. Every one of the 32 dimensions of five qubits is used, which is why they called it perfect.",
  keyFindings: [
    "Two explicit five-qubit codewords, each a signed superposition of eight basis states, protect one qubit against any error acting on one of the five qubits.",
    "A counting condition, 2(3n + 1) ≤ 2ⁿ, says how many qubits a code with orthogonal error spaces needs; n = 5 is the smallest solution and meets it with equality, 32 = 32.",
    "The decoder is the encoding network run backwards; measuring four qubits gives 16 outcomes: no error, or one of 15 single-qubit errors.",
    "After decoding, the input qubit needs at most a bit flip, a sign flip or both; the paper’s table lists five distinct fixing operations.",
    "The code is not a classical linear code: the paper argues the constraints cannot be met with only positive amplitudes.",
  ],
  realWorldImpact: "The five-qubit code became the standard example of the smallest code that corrects every single-qubit error, and of a perfect code that saturates the quantum Hamming bound. It was quickly re-derived in the stabilizer language and used to test fault-tolerant syndrome circuits. It has since been run on NMR, superconducting and diamond spin processors, though larger codes such as the surface code now dominate hardware plans.",
  technicalAbstract: "The authors give a code that stores one qubit in five and protects it against general errors on any one of the five. An encoding network built from controlled-NOT, single-qubit rotation and conditional phase gates maps the input qubit and four blank qubits to the code space. Running the same network in reverse decodes the state. Measuring the four auxiliary qubits at the output then identifies which of 16 possibilities occurred, no error or one of 15 single-qubit errors, and a simple unitary on the remaining qubit restores the original state. A counting argument shows that five qubits is the fewest such a code can use.",
  venue: "Physical Review Letters 77 (issue 1), 198 (1996)",
  arxiv: "quant-ph/9602019",
  reference: "R. Laflamme, C. Miquel, J. P. Paz and W. H. Zurek (1996). Perfect quantum error correcting code. Physical Review Letters, 77(1), 198. arXiv:quant-ph/9602019 (submitted 27 February 1996).",
  lastUpdated: "December 30, 2026",
};
