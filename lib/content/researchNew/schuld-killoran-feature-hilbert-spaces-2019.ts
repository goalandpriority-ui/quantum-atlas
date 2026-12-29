import type { ResearchPaper } from "../researchTypes";

export const schuldKilloranFeatureHilbertSpaces2019: ResearchPaper = {
  slug: "schuld-killoran-feature-hilbert-spaces-2019",
  title: "Quantum machine learning in feature Hilbert spaces",
  authors: "Maria Schuld, Nathan Killoran",
  institution: "Xanadu, Toronto",
  date: "2019 (preprint March 2018)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Schuld and Killoran point out that loading a data point into a quantum state is the same thing as a feature map in classical kernel methods, with the Hilbert space as the feature space. That gives two designs: let the quantum device estimate a kernel for a classical support vector machine, or train a circuit as a linear classifier in that space. They illustrate both with squeezed light.",
  keyFindings: [
    "Any encoding circuit x → |φ(x)⟩ defines a kernel κ(x, x′) = ⟨φ(x)|φ(x′)⟩, and the models it supports are linear functions of the feature state.",
    "Simple encodings give known kernels: basis encoding a delta kernel, amplitude encoding a linear kernel, copies a polynomial kernel, a product of rotations a cosine kernel.",
    "A squeezing feature map, with the data in the squeezing phase, gives a closed-form kernel whose width is set by the squeezing strength c.",
    "A two-mode photonic circuit with 4 layers and 32 parameters was trained in simulation as an explicit classifier on the 2D moons data.",
    "The authors note squeezed states are Gaussian and classically simulable, so a real quantum benefit would need non-Gaussian feature maps.",
  ],
  realWorldImpact: "Together with the IBM paper by Havlíček and coauthors, posted six weeks later, this paper set up the feature-map and quantum-kernel view that most quantum machine learning theory now uses. Later work turned it into the statement that supervised quantum models are kernel methods, and also found its limits: kernel values that concentrate on many qubits, strong classical baselines and no shown advantage on ordinary data.",
  technicalAbstract: "The authors argue that kernel methods and quantum computing share one idea: computing in a very large space. They treat the encoding of an input into a quantum state as a nonlinear feature map into Hilbert space, so that the inner product of encoded states is a kernel. Two kinds of classifier follow. In the implicit design a quantum device estimates kernel values, possibly ones that are hard to compute classically, and a classical method such as a support vector machine does the learning. In the explicit design a variational circuit acts as a linear model in Hilbert space. Both are shown with a squeezing-based feature map in a continuous-variable system and tested in simulation on two-dimensional benchmark data.",
  venue: "Physical Review Letters 122, 040504 (2019)",
  arxiv: "1803.07128",
  reference: "M. Schuld and N. Killoran (2019). Quantum machine learning in feature Hilbert spaces. Physical Review Letters 122, 040504. DOI: 10.1103/PhysRevLett.122.040504. arXiv:1803.07128.",
  lastUpdated: "December 30, 2026",
};
