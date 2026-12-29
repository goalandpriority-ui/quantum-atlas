import type { DeepProfile } from "./deepTypes";
import { shorsAlgorithm } from "./deepAlgo/shors-algorithm";
import { groversAlgorithm } from "./deepAlgo/grovers-algorithm";
import { vqe } from "./deepAlgo/vqe";
import { qaoa } from "./deepAlgo/qaoa";
import { hhlAlgorithm } from "./deepAlgo/hhl-algorithm";
import { quantumPhaseEstimation } from "./deepAlgo/quantum-phase-estimation";
import { quantumFourierTransform } from "./deepAlgo/quantum-fourier-transform";
import { deutschJozsa } from "./deepAlgo/deutsch-jozsa";
import { bernsteinVazirani } from "./deepAlgo/bernstein-vazirani";
import { simonsAlgorithm } from "./deepAlgo/simons-algorithm";
import { quantumAmplitudeAmplification } from "./deepAlgo/quantum-amplitude-amplification";
import { quantumAmplitudeEstimation } from "./deepAlgo/quantum-amplitude-estimation";
import { quantumCounting } from "./deepAlgo/quantum-counting";
import { bb84Protocol } from "./deepAlgo/bb84-protocol";
import { e91Protocol } from "./deepAlgo/e91-protocol";
import { bosonSampling } from "./deepAlgo/boson-sampling";
import { quantumSupremacySampling } from "./deepAlgo/quantum-supremacy-sampling";
import { quantumTeleportationProtocol } from "./deepAlgo/quantum-teleportation-protocol";
import { adiabaticQuantumComputation } from "./deepAlgo/adiabatic-quantum-computation";
import { quantumAnnealing } from "./deepAlgo/quantum-annealing";
import { quantumErrorCorrectionCodes } from "./deepAlgo/quantum-error-correction-codes";
import { quantumPca } from "./deepAlgo/quantum-pca";
import { quantumSupportVectorMachine } from "./deepAlgo/quantum-support-vector-machine";
import { quantumKernelEstimation } from "./deepAlgo/quantum-kernel-estimation";
import { quantumSingularValueTransformation } from "./deepAlgo/quantum-singular-value-transformation";
import { quantumSignalProcessing } from "./deepAlgo/quantum-signal-processing";
import { quantumWalkSearch } from "./deepAlgo/quantum-walk-search";
import { qramArchitecture } from "./deepAlgo/qram-architecture";
import { swapTest } from "./deepAlgo/swap-test";
import { quantumCollisionFinding } from "./deepAlgo/quantum-collision-finding";
import { quantumMinimumFinding } from "./deepAlgo/quantum-minimum-finding";
import { quantumMonteCarloIntegration } from "./deepAlgo/quantum-monte-carlo-integration";
import { quantumErrorMitigation } from "./deepAlgo/quantum-error-mitigation";
import { quantumNaturalGradient } from "./deepAlgo/quantum-natural-gradient";
import { quantumImaginaryTimeEvolution } from "./deepAlgo/quantum-imaginary-time-evolution";
import { quantumSecretSharing } from "./deepAlgo/quantum-secret-sharing";
import { quantumMetropolisSampling } from "./deepAlgo/quantum-metropolis-sampling";
import { deviceIndependentQkd } from "./deepAlgo/device-independent-qkd";
import { quantumGibbsSampling } from "./deepAlgo/quantum-gibbs-sampling";
import { quantumGradientDescent } from "./deepAlgo/quantum-gradient-descent";
import { quantumSemidefiniteProgramming } from "./deepAlgo/quantum-semidefinite-programming";
import { quantumGenerativeAdversarialNetwork } from "./deepAlgo/quantum-generative-adversarial-network";
import { quantumBoltzmannMachine } from "./deepAlgo/quantum-boltzmann-machine";
import { variationalQuantumLinearSolver } from "./deepAlgo/variational-quantum-linear-solver";
import { trotterSuzukiDecomposition } from "./deepAlgo/trotter-suzuki-decomposition";
import { quantumMeanEstimation } from "./deepAlgo/quantum-mean-estimation";
import { linearCombinationOfUnitaries } from "./deepAlgo/linear-combination-of-unitaries";
import { quantumAnomalyDetection } from "./deepAlgo/quantum-anomaly-detection";
import { quantumKMeans } from "./deepAlgo/quantum-k-means";
import { quantumMaxCut } from "./deepAlgo/quantum-max-cut";
import { quantumCounterfeitCoin } from "./deepAlgo/quantum-counterfeit-coin";
import { quantumWalkGraphIsomorphism } from "./deepAlgo/quantum-walk-graph-isomorphism";
import { quantumRandomAccessCoding } from "./deepAlgo/quantum-random-access-coding";
import { quantumRejectionSampling } from "./deepAlgo/quantum-rejection-sampling";
import { kitaevSixStateProtocol } from "./deepAlgo/kitaev-six-state-protocol";
import { iterativePhaseEstimation } from "./deepAlgo/iterative-phase-estimation";
import { quantumApproximateCounting } from "./deepAlgo/quantum-approximate-counting";
import { quantumApproximateTsp } from "./deepAlgo/quantum-approximate-tsp";
import { quantumBeliefPropagation } from "./deepAlgo/quantum-belief-propagation";
import { quantumDigitalSignatures } from "./deepAlgo/quantum-digital-signatures";
import { quantumOptimalTransport } from "./deepAlgo/quantum-optimal-transport";
import { quantumPagerank } from "./deepAlgo/quantum-pagerank";
import { quantumZenoEffectAlgorithms } from "./deepAlgo/quantum-zeno-effect-algorithms";
import { hiddenSubgroupProblem } from "./deepAlgo/hidden-subgroup-problem";
import { shorsDiscreteLogarithm } from "./deepAlgo/shors-discrete-logarithm";
import { regevFactoring } from "./deepAlgo/regev-factoring";
import { kuperbergDihedralHsp } from "./deepAlgo/kuperberg-dihedral-hsp";
import { hallgrenPellsEquation } from "./deepAlgo/hallgren-pells-equation";
import { quantumElementDistinctness } from "./deepAlgo/quantum-element-distinctness";
import { quantumTriangleFinding } from "./deepAlgo/quantum-triangle-finding";
import { quantumBacktracking } from "./deepAlgo/quantum-backtracking";
import { gluedTreesQuantumWalk } from "./deepAlgo/glued-trees-quantum-walk";
import { nandTreeEvaluation } from "./deepAlgo/nand-tree-evaluation";
import { qubitization } from "./deepAlgo/qubitization";
import { qdrift } from "./deepAlgo/qdrift";
import { quantumKrylovMethods } from "./deepAlgo/quantum-krylov-methods";
import { robustPhaseEstimation } from "./deepAlgo/robust-phase-estimation";
import { adaptVqe } from "./deepAlgo/adapt-vqe";
import { unitaryCoupledCluster } from "./deepAlgo/unitary-coupled-cluster";
import { variationalQuantumDeflation } from "./deepAlgo/variational-quantum-deflation";
import { quantumSubspaceExpansion } from "./deepAlgo/quantum-subspace-expansion";
import { variationalQuantumSimulation } from "./deepAlgo/variational-quantum-simulation";
import { quantumDifferentialEquationSolvers } from "./deepAlgo/quantum-differential-equation-solvers";
import { quantumConvolutionalNeuralNetwork } from "./deepAlgo/quantum-convolutional-neural-network";
import { quantumAutoencoder } from "./deepAlgo/quantum-autoencoder";
import { quantumBornMachine } from "./deepAlgo/quantum-born-machine";
import { dataReuploadingClassifier } from "./deepAlgo/data-reuploading-classifier";
import { quantumReservoirComputing } from "./deepAlgo/quantum-reservoir-computing";
import { quantumRecommendationSystems } from "./deepAlgo/quantum-recommendation-systems";
import { variationalQuantumClassifier } from "./deepAlgo/variational-quantum-classifier";
import { quantumHamiltonianLearning } from "./deepAlgo/quantum-hamiltonian-learning";
import { classicalShadows } from "./deepAlgo/classical-shadows";
import { shadowTomography } from "./deepAlgo/shadow-tomography";
import { superdenseCoding } from "./deepAlgo/superdense-coding";
import { entanglementSwapping } from "./deepAlgo/entanglement-swapping";
import { entanglementPurification } from "./deepAlgo/entanglement-purification";
import { b92Protocol } from "./deepAlgo/b92-protocol";
import { mdiQkd } from "./deepAlgo/mdi-qkd";
import { twinFieldQkd } from "./deepAlgo/twin-field-qkd";
import { continuousVariableQkd } from "./deepAlgo/continuous-variable-qkd";
import { wiesnerQuantumMoney } from "./deepAlgo/wiesner-quantum-money";
import { quantumCoinFlipping } from "./deepAlgo/quantum-coin-flipping";
import { blindQuantumComputation } from "./deepAlgo/blind-quantum-computation";
import { hadamardTest } from "./deepAlgo/hadamard-test";
import { dqc1TraceEstimation } from "./deepAlgo/dqc1-trace-estimation";
import { solovayKitaevAlgorithm } from "./deepAlgo/solovay-kitaev-algorithm";
import { quantumStatePreparation } from "./deepAlgo/quantum-state-preparation";
import { quantumArithmeticAdders } from "./deepAlgo/quantum-arithmetic-adders";
import { quantumCircuitCutting } from "./deepAlgo/quantum-circuit-cutting";
import { measurementBasedQuantumComputation } from "./deepAlgo/measurement-based-quantum-computation";
import { magicStateDistillation } from "./deepAlgo/magic-state-distillation";
import { latticeSurgery } from "./deepAlgo/lattice-surgery";
import { randomizedBenchmarking } from "./deepAlgo/randomized-benchmarking";
import { groverAdaptiveSearch } from "./deepAlgo/grover-adaptive-search";
import { decodedQuantumInterferometry } from "./deepAlgo/decoded-quantum-interferometry";
import { recursiveQaoa } from "./deepAlgo/recursive-qaoa";
import { warmStartQaoa } from "./deepAlgo/warm-start-qaoa";
import { certifiedRandomness } from "./deepAlgo/certified-randomness";
import { yamakawaZhandryAdvantage } from "./deepAlgo/yamakawa-zhandry-advantage";
import { bravyiGossetKoenigShallowCircuits } from "./deepAlgo/bravyi-gosset-koenig-shallow-circuits";
import { jonesPolynomialApproximation } from "./deepAlgo/jones-polynomial-approximation";
import { quantumMatrixProductVerification } from "./deepAlgo/quantum-matrix-product-verification";
import { quantumFingerprinting } from "./deepAlgo/quantum-fingerprinting";
import { quantumRepeaterProtocols } from "./deepAlgo/quantum-repeater-protocols";
import { probabilisticErrorCancellation } from "./deepAlgo/probabilistic-error-cancellation";
import { zeroNoiseExtrapolation } from "./deepAlgo/zero-noise-extrapolation";
import { quantumObliviousTransfer } from "./deepAlgo/quantum-oblivious-transfer";
import { quantumPositionVerification } from "./deepAlgo/quantum-position-verification";
import { surfaceCodeDecoding } from "./deepAlgo/surface-code-decoding";
import { iqpSampling } from "./deepAlgo/iqp-sampling";

// Deep-dive profiles for algorithms. Add a slug here after writing its file in lib/content/deepAlgo/.
export const algorithmDeep: Record<string, DeepProfile> = {
  "shors-algorithm": shorsAlgorithm,
  "grovers-algorithm": groversAlgorithm,
  "vqe": vqe,
  "qaoa": qaoa,
  "hhl-algorithm": hhlAlgorithm,
  "quantum-phase-estimation": quantumPhaseEstimation,
  "quantum-fourier-transform": quantumFourierTransform,
  "deutsch-jozsa": deutschJozsa,
  "bernstein-vazirani": bernsteinVazirani,
  "simons-algorithm": simonsAlgorithm,
  "quantum-amplitude-amplification": quantumAmplitudeAmplification,
  "quantum-amplitude-estimation": quantumAmplitudeEstimation,
  "quantum-counting": quantumCounting,
  "bb84-protocol": bb84Protocol,
  "e91-protocol": e91Protocol,
  "boson-sampling": bosonSampling,
  "quantum-supremacy-sampling": quantumSupremacySampling,
  "quantum-teleportation-protocol": quantumTeleportationProtocol,
  "adiabatic-quantum-computation": adiabaticQuantumComputation,
  "quantum-annealing": quantumAnnealing,
  "quantum-error-correction-codes": quantumErrorCorrectionCodes,
  "quantum-pca": quantumPca,
  "quantum-support-vector-machine": quantumSupportVectorMachine,
  "quantum-kernel-estimation": quantumKernelEstimation,
  "quantum-singular-value-transformation": quantumSingularValueTransformation,
  "quantum-signal-processing": quantumSignalProcessing,
  "quantum-walk-search": quantumWalkSearch,
  "qram-architecture": qramArchitecture,
  "swap-test": swapTest,
  "quantum-collision-finding": quantumCollisionFinding,
  "quantum-minimum-finding": quantumMinimumFinding,
  "quantum-monte-carlo-integration": quantumMonteCarloIntegration,
  "quantum-error-mitigation": quantumErrorMitigation,
  "quantum-natural-gradient": quantumNaturalGradient,
  "quantum-imaginary-time-evolution": quantumImaginaryTimeEvolution,
  "quantum-secret-sharing": quantumSecretSharing,
  "quantum-metropolis-sampling": quantumMetropolisSampling,
  "device-independent-qkd": deviceIndependentQkd,
  "quantum-gibbs-sampling": quantumGibbsSampling,
  "quantum-gradient-descent": quantumGradientDescent,
  "quantum-semidefinite-programming": quantumSemidefiniteProgramming,
  "quantum-generative-adversarial-network": quantumGenerativeAdversarialNetwork,
  "quantum-boltzmann-machine": quantumBoltzmannMachine,
  "variational-quantum-linear-solver": variationalQuantumLinearSolver,
  "trotter-suzuki-decomposition": trotterSuzukiDecomposition,
  "quantum-mean-estimation": quantumMeanEstimation,
  "linear-combination-of-unitaries": linearCombinationOfUnitaries,
  "quantum-anomaly-detection": quantumAnomalyDetection,
  "quantum-k-means": quantumKMeans,
  "quantum-max-cut": quantumMaxCut,
  "quantum-counterfeit-coin": quantumCounterfeitCoin,
  "quantum-walk-graph-isomorphism": quantumWalkGraphIsomorphism,
  "quantum-random-access-coding": quantumRandomAccessCoding,
  "quantum-rejection-sampling": quantumRejectionSampling,
  "kitaev-six-state-protocol": kitaevSixStateProtocol,
  "iterative-phase-estimation": iterativePhaseEstimation,
  "quantum-approximate-counting": quantumApproximateCounting,
  "quantum-approximate-tsp": quantumApproximateTsp,
  "quantum-belief-propagation": quantumBeliefPropagation,
  "quantum-digital-signatures": quantumDigitalSignatures,
  "quantum-optimal-transport": quantumOptimalTransport,
  "quantum-pagerank": quantumPagerank,
  "quantum-zeno-effect-algorithms": quantumZenoEffectAlgorithms,
  "hidden-subgroup-problem": hiddenSubgroupProblem,
  "shors-discrete-logarithm": shorsDiscreteLogarithm,
  "regev-factoring": regevFactoring,
  "kuperberg-dihedral-hsp": kuperbergDihedralHsp,
  "hallgren-pells-equation": hallgrenPellsEquation,
  "quantum-element-distinctness": quantumElementDistinctness,
  "quantum-triangle-finding": quantumTriangleFinding,
  "quantum-backtracking": quantumBacktracking,
  "glued-trees-quantum-walk": gluedTreesQuantumWalk,
  "nand-tree-evaluation": nandTreeEvaluation,
  "qubitization": qubitization,
  "qdrift": qdrift,
  "quantum-krylov-methods": quantumKrylovMethods,
  "robust-phase-estimation": robustPhaseEstimation,
  "adapt-vqe": adaptVqe,
  "unitary-coupled-cluster": unitaryCoupledCluster,
  "variational-quantum-deflation": variationalQuantumDeflation,
  "quantum-subspace-expansion": quantumSubspaceExpansion,
  "variational-quantum-simulation": variationalQuantumSimulation,
  "quantum-differential-equation-solvers": quantumDifferentialEquationSolvers,
  "quantum-convolutional-neural-network": quantumConvolutionalNeuralNetwork,
  "quantum-autoencoder": quantumAutoencoder,
  "quantum-born-machine": quantumBornMachine,
  "data-reuploading-classifier": dataReuploadingClassifier,
  "quantum-reservoir-computing": quantumReservoirComputing,
  "quantum-recommendation-systems": quantumRecommendationSystems,
  "variational-quantum-classifier": variationalQuantumClassifier,
  "quantum-hamiltonian-learning": quantumHamiltonianLearning,
  "classical-shadows": classicalShadows,
  "shadow-tomography": shadowTomography,
  "superdense-coding": superdenseCoding,
  "entanglement-swapping": entanglementSwapping,
  "entanglement-purification": entanglementPurification,
  "b92-protocol": b92Protocol,
  "mdi-qkd": mdiQkd,
  "twin-field-qkd": twinFieldQkd,
  "continuous-variable-qkd": continuousVariableQkd,
  "wiesner-quantum-money": wiesnerQuantumMoney,
  "quantum-coin-flipping": quantumCoinFlipping,
  "blind-quantum-computation": blindQuantumComputation,
  "hadamard-test": hadamardTest,
  "dqc1-trace-estimation": dqc1TraceEstimation,
  "solovay-kitaev-algorithm": solovayKitaevAlgorithm,
  "quantum-state-preparation": quantumStatePreparation,
  "quantum-arithmetic-adders": quantumArithmeticAdders,
  "quantum-circuit-cutting": quantumCircuitCutting,
  "measurement-based-quantum-computation": measurementBasedQuantumComputation,
  "magic-state-distillation": magicStateDistillation,
  "lattice-surgery": latticeSurgery,
  "randomized-benchmarking": randomizedBenchmarking,
  "grover-adaptive-search": groverAdaptiveSearch,
  "decoded-quantum-interferometry": decodedQuantumInterferometry,
  "recursive-qaoa": recursiveQaoa,
  "warm-start-qaoa": warmStartQaoa,
  "certified-randomness": certifiedRandomness,
  "yamakawa-zhandry-advantage": yamakawaZhandryAdvantage,
  "bravyi-gosset-koenig-shallow-circuits": bravyiGossetKoenigShallowCircuits,
  "jones-polynomial-approximation": jonesPolynomialApproximation,
  "quantum-matrix-product-verification": quantumMatrixProductVerification,
  "quantum-fingerprinting": quantumFingerprinting,
  "quantum-repeater-protocols": quantumRepeaterProtocols,
  "probabilistic-error-cancellation": probabilisticErrorCancellation,
  "zero-noise-extrapolation": zeroNoiseExtrapolation,
  "quantum-oblivious-transfer": quantumObliviousTransfer,
  "quantum-position-verification": quantumPositionVerification,
  "surface-code-decoding": surfaceCodeDecoding,
  "iqp-sampling": iqpSampling,
};
