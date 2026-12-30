import type { ResearchPaper } from "../researchTypes";

export const wangNoiseInducedBarrenPlateaus2021: ResearchPaper = {
  slug: "wang-noise-induced-barren-plateaus-2021",
  title: "Noise-induced barren plateaus in variational quantum algorithms",
  authors: "Samson Wang, Enrico Fontana, M. Cerezo, Kunal Sharma, Akira Sone, Lukasz Cincio, Patrick J. Coles",
  institution: "Los Alamos National Laboratory; Imperial College London; University of Strathclyde; National Physical Laboratory; Louisiana State University; University of Maryland; Aliro Technologies",
  date: "2021 (preprint 2020)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "This paper proved that hardware noise by itself can flatten the training landscape of a variational quantum algorithm. Under local Pauli noise, every gradient and every cost difference shrinks exponentially with circuit depth, so if depth must grow in proportion to the number of qubits, gradients shrink exponentially in the number of qubits, whatever the starting angles.",
  keyFindings: [
    "For local Pauli noise of strength q < 1 acting before and after each of L layers, the noisy cost approaches its maximally mixed value Tr[O]/2ⁿ exponentially in L.",
    "Every partial derivative obeys a bound of the same shape, so if L grows linearly with n the gradient vanishes exponentially in n for any q < 1.",
    "The bound covers QAOA, unitary coupled cluster and hardware-efficient circuits; tying parameters together or training layer by layer does not remove it.",
    "QAOA MaxCut simulations with a noise model from IBM’s Ourense device fell below the Goemans–Williamson guarantee at 8 or more nodes with p = 4.",
    "On the ibmq_montreal processor, measured gradients of a Hamiltonian variational ansatz fell roughly exponentially with n up to about 9 qubits, then reached the shot-noise floor.",
  ],
  realWorldImpact: "The result turned noise from a nuisance into a scaling limit: a variational circuit that must get deeper as the problem grows loses its gradients on hardware with unital noise, and clever initialisation cannot fix that. It pushed work towards shallow ansätze, towards asking whether error mitigation can restore gradients (the same group later showed a broad class cannot without exponential cost), and towards non-unital noise, which behaves differently.",
  technicalAbstract: "The authors ask whether noise on near-term devices places a fundamental limit on variational quantum algorithms. For a general layered ansatz with local Pauli noise between layers, they prove that the cost function concentrates around the value it takes on the maximally mixed state and that its partial derivatives are bounded by a quantity decaying exponentially in the number of layers. When depth grows linearly with qubit number this is an exponentially vanishing gradient, which they call a noise-induced barren plateau, different in origin from barren plateaus tied to random initialisation. The ansatz includes the quantum alternating operator ansatz and unitary coupled cluster, and QAOA numerics with a realistic hardware noise model show the effect.",
  venue: "Nature Communications 12, 6961 (2021)",
  arxiv: "2007.14384",
  reference: "S. Wang, E. Fontana, M. Cerezo, K. Sharma, A. Sone, L. Cincio and P. J. Coles (2021). Noise-induced barren plateaus in variational quantum algorithms. Nature Communications 12, 6961. DOI: 10.1038/s41467-021-27045-6. arXiv:2007.14384.",
  lastUpdated: "December 29, 2026",
};
