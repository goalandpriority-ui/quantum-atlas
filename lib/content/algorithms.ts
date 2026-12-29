export type { Algorithm, AlgorithmFaq } from "./algorithmTypes";
import type { Algorithm } from "./algorithmTypes";
import { shorsAlgorithmAlgorithm } from "./algos/shors-algorithm";
import { groversAlgorithmAlgorithm } from "./algos/grovers-algorithm";
import { deutschJozsaAlgorithm } from "./algos/deutsch-jozsa";
import { simonsAlgorithmAlgorithm } from "./algos/simons-algorithm";
import { quantumFourierTransformAlgorithm } from "./algos/quantum-fourier-transform";
import { quantumPhaseEstimationAlgorithm } from "./algos/quantum-phase-estimation";
import { vqeAlgorithm } from "./algos/vqe";
import { qaoaAlgorithm } from "./algos/qaoa";
import { hhlAlgorithmAlgorithm } from "./algos/hhl-algorithm";
import { quantumWalkSearchAlgorithm } from "./algos/quantum-walk-search";
import { quantumCountingAlgorithm } from "./algos/quantum-counting";
import { quantumAmplitudeEstimationAlgorithm } from "./algos/quantum-amplitude-estimation";
import { quantumTeleportationProtocolAlgorithm } from "./algos/quantum-teleportation-protocol";
import { bb84ProtocolAlgorithm } from "./algos/bb84-protocol";
import { e91ProtocolAlgorithm } from "./algos/e91-protocol";
import { quantumSupremacySamplingAlgorithm } from "./algos/quantum-supremacy-sampling";
import { quantumErrorCorrectionCodesAlgorithm } from "./algos/quantum-error-correction-codes";
import { quantumPcaAlgorithm } from "./algos/quantum-pca";
import { quantumAnnealingAlgorithm } from "./algos/quantum-annealing";
import { bosonSamplingAlgorithm } from "./algos/boson-sampling";
import { bernsteinVaziraniAlgorithm } from "./algos/bernstein-vazirani";
import { quantumCounterfeitCoinAlgorithm } from "./algos/quantum-counterfeit-coin";
import { quantumCollisionFindingAlgorithm } from "./algos/quantum-collision-finding";
import { quantumGradientDescentAlgorithm } from "./algos/quantum-gradient-descent";
import { quantumSupportVectorMachineAlgorithm } from "./algos/quantum-support-vector-machine";
import { quantumAnomalyDetectionAlgorithm } from "./algos/quantum-anomaly-detection";
import { qramArchitectureAlgorithm } from "./algos/qram-architecture";
import { swapTestAlgorithm } from "./algos/swap-test";
import { quantumKMeansAlgorithm } from "./algos/quantum-k-means";
import { linearCombinationOfUnitariesAlgorithm } from "./algos/linear-combination-of-unitaries";
import { quantumSignalProcessingAlgorithm } from "./algos/quantum-signal-processing";
import { trotterSuzukiDecompositionAlgorithm } from "./algos/trotter-suzuki-decomposition";
import { quantumApproximateCountingAlgorithm } from "./algos/quantum-approximate-counting";
import { quantumPagerankAlgorithm } from "./algos/quantum-pagerank";
import { adiabaticQuantumComputationAlgorithm } from "./algos/adiabatic-quantum-computation";
import { quantumZenoEffectAlgorithmsAlgorithm } from "./algos/quantum-zeno-effect-algorithms";
import { kitaevSixStateProtocolAlgorithm } from "./algos/kitaev-six-state-protocol";
import { deviceIndependentQkdAlgorithm } from "./algos/device-independent-qkd";
import { quantumDigitalSignaturesAlgorithm } from "./algos/quantum-digital-signatures";
import { quantumSecretSharingAlgorithm } from "./algos/quantum-secret-sharing";
import { quantumWalkGraphIsomorphismAlgorithm } from "./algos/quantum-walk-graph-isomorphism";
import { quantumApproximateTspAlgorithm } from "./algos/quantum-approximate-tsp";
import { quantumMaxCutAlgorithm } from "./algos/quantum-max-cut";
import { quantumBeliefPropagationAlgorithm } from "./algos/quantum-belief-propagation";
import { quantumOptimalTransportAlgorithm } from "./algos/quantum-optimal-transport";
import { quantumMonteCarloIntegrationAlgorithm } from "./algos/quantum-monte-carlo-integration";
import { quantumSemidefiniteProgrammingAlgorithm } from "./algos/quantum-semidefinite-programming";
import { iterativePhaseEstimationAlgorithm } from "./algos/iterative-phase-estimation";
import { quantumErrorMitigationAlgorithm } from "./algos/quantum-error-mitigation";
import { quantumNaturalGradientAlgorithm } from "./algos/quantum-natural-gradient";
import { quantumImaginaryTimeEvolutionAlgorithm } from "./algos/quantum-imaginary-time-evolution";
import { quantumAmplitudeAmplificationAlgorithm } from "./algos/quantum-amplitude-amplification";
import { quantumMinimumFindingAlgorithm } from "./algos/quantum-minimum-finding";
import { quantumSingularValueTransformationAlgorithm } from "./algos/quantum-singular-value-transformation";
import { variationalQuantumLinearSolverAlgorithm } from "./algos/variational-quantum-linear-solver";
import { quantumKernelEstimationAlgorithm } from "./algos/quantum-kernel-estimation";
import { quantumGenerativeAdversarialNetworkAlgorithm } from "./algos/quantum-generative-adversarial-network";
import { quantumMeanEstimationAlgorithm } from "./algos/quantum-mean-estimation";
import { quantumBoltzmannMachineAlgorithm } from "./algos/quantum-boltzmann-machine";
import { quantumRejectionSamplingAlgorithm } from "./algos/quantum-rejection-sampling";
import { quantumGibbsSamplingAlgorithm } from "./algos/quantum-gibbs-sampling";
import { quantumRandomAccessCodingAlgorithm } from "./algos/quantum-random-access-coding";
import { quantumMetropolisSamplingAlgorithm } from "./algos/quantum-metropolis-sampling";
import { hiddenSubgroupProblemAlgorithm } from "./algos/hidden-subgroup-problem";
import { shorsDiscreteLogarithmAlgorithm } from "./algos/shors-discrete-logarithm";
import { regevFactoringAlgorithm } from "./algos/regev-factoring";
import { kuperbergDihedralHspAlgorithm } from "./algos/kuperberg-dihedral-hsp";
import { hallgrenPellsEquationAlgorithm } from "./algos/hallgren-pells-equation";
import { quantumElementDistinctnessAlgorithm } from "./algos/quantum-element-distinctness";
import { quantumTriangleFindingAlgorithm } from "./algos/quantum-triangle-finding";
import { quantumBacktrackingAlgorithm } from "./algos/quantum-backtracking";
import { gluedTreesQuantumWalkAlgorithm } from "./algos/glued-trees-quantum-walk";
import { nandTreeEvaluationAlgorithm } from "./algos/nand-tree-evaluation";
import { qubitizationAlgorithm } from "./algos/qubitization";
import { qdriftAlgorithm } from "./algos/qdrift";
import { quantumKrylovMethodsAlgorithm } from "./algos/quantum-krylov-methods";
import { robustPhaseEstimationAlgorithm } from "./algos/robust-phase-estimation";
import { adaptVqeAlgorithm } from "./algos/adapt-vqe";
import { unitaryCoupledClusterAlgorithm } from "./algos/unitary-coupled-cluster";
import { variationalQuantumDeflationAlgorithm } from "./algos/variational-quantum-deflation";
import { quantumSubspaceExpansionAlgorithm } from "./algos/quantum-subspace-expansion";
import { variationalQuantumSimulationAlgorithm } from "./algos/variational-quantum-simulation";
import { quantumDifferentialEquationSolversAlgorithm } from "./algos/quantum-differential-equation-solvers";
import { quantumConvolutionalNeuralNetworkAlgorithm } from "./algos/quantum-convolutional-neural-network";
import { quantumAutoencoderAlgorithm } from "./algos/quantum-autoencoder";
import { quantumBornMachineAlgorithm } from "./algos/quantum-born-machine";
import { dataReuploadingClassifierAlgorithm } from "./algos/data-reuploading-classifier";
import { quantumReservoirComputingAlgorithm } from "./algos/quantum-reservoir-computing";
import { quantumRecommendationSystemsAlgorithm } from "./algos/quantum-recommendation-systems";
import { variationalQuantumClassifierAlgorithm } from "./algos/variational-quantum-classifier";
import { quantumHamiltonianLearningAlgorithm } from "./algos/quantum-hamiltonian-learning";
import { classicalShadowsAlgorithm } from "./algos/classical-shadows";
import { shadowTomographyAlgorithm } from "./algos/shadow-tomography";
import { superdenseCodingAlgorithm } from "./algos/superdense-coding";
import { entanglementSwappingAlgorithm } from "./algos/entanglement-swapping";
import { entanglementPurificationAlgorithm } from "./algos/entanglement-purification";
import { b92ProtocolAlgorithm } from "./algos/b92-protocol";
import { mdiQkdAlgorithm } from "./algos/mdi-qkd";
import { twinFieldQkdAlgorithm } from "./algos/twin-field-qkd";
import { continuousVariableQkdAlgorithm } from "./algos/continuous-variable-qkd";
import { wiesnerQuantumMoneyAlgorithm } from "./algos/wiesner-quantum-money";
import { quantumCoinFlippingAlgorithm } from "./algos/quantum-coin-flipping";
import { blindQuantumComputationAlgorithm } from "./algos/blind-quantum-computation";
import { hadamardTestAlgorithm } from "./algos/hadamard-test";
import { dqc1TraceEstimationAlgorithm } from "./algos/dqc1-trace-estimation";
import { solovayKitaevAlgorithmAlgorithm } from "./algos/solovay-kitaev-algorithm";
import { quantumStatePreparationAlgorithm } from "./algos/quantum-state-preparation";
import { quantumArithmeticAddersAlgorithm } from "./algos/quantum-arithmetic-adders";
import { quantumCircuitCuttingAlgorithm } from "./algos/quantum-circuit-cutting";
import { measurementBasedQuantumComputationAlgorithm } from "./algos/measurement-based-quantum-computation";
import { magicStateDistillationAlgorithm } from "./algos/magic-state-distillation";
import { latticeSurgeryAlgorithm } from "./algos/lattice-surgery";
import { randomizedBenchmarkingAlgorithm } from "./algos/randomized-benchmarking";
import { groverAdaptiveSearchAlgorithm } from "./algos/grover-adaptive-search";
import { decodedQuantumInterferometryAlgorithm } from "./algos/decoded-quantum-interferometry";
import { recursiveQaoaAlgorithm } from "./algos/recursive-qaoa";
import { warmStartQaoaAlgorithm } from "./algos/warm-start-qaoa";
import { certifiedRandomnessAlgorithm } from "./algos/certified-randomness";
import { yamakawaZhandryAdvantageAlgorithm } from "./algos/yamakawa-zhandry-advantage";
import { bravyiGossetKoenigShallowCircuitsAlgorithm } from "./algos/bravyi-gosset-koenig-shallow-circuits";
import { jonesPolynomialApproximationAlgorithm } from "./algos/jones-polynomial-approximation";
import { quantumMatrixProductVerificationAlgorithm } from "./algos/quantum-matrix-product-verification";
import { quantumFingerprintingAlgorithm } from "./algos/quantum-fingerprinting";
import { quantumRepeaterProtocolsAlgorithm } from "./algos/quantum-repeater-protocols";
import { probabilisticErrorCancellationAlgorithm } from "./algos/probabilistic-error-cancellation";
import { zeroNoiseExtrapolationAlgorithm } from "./algos/zero-noise-extrapolation";
import { quantumObliviousTransferAlgorithm } from "./algos/quantum-oblivious-transfer";
import { quantumPositionVerificationAlgorithm } from "./algos/quantum-position-verification";
import { surfaceCodeDecodingAlgorithm } from "./algos/surface-code-decoding";
import { iqpSamplingAlgorithm } from "./algos/iqp-sampling";

export const algorithms: Algorithm[] = [
  shorsAlgorithmAlgorithm,
  groversAlgorithmAlgorithm,
  deutschJozsaAlgorithm,
  simonsAlgorithmAlgorithm,
  quantumFourierTransformAlgorithm,
  quantumPhaseEstimationAlgorithm,
  vqeAlgorithm,
  qaoaAlgorithm,
  hhlAlgorithmAlgorithm,
  quantumWalkSearchAlgorithm,
  quantumCountingAlgorithm,
  quantumAmplitudeEstimationAlgorithm,
  quantumTeleportationProtocolAlgorithm,
  bb84ProtocolAlgorithm,
  e91ProtocolAlgorithm,
  quantumSupremacySamplingAlgorithm,
  quantumErrorCorrectionCodesAlgorithm,
  quantumPcaAlgorithm,
  quantumAnnealingAlgorithm,
  bosonSamplingAlgorithm,
  bernsteinVaziraniAlgorithm,
  quantumCounterfeitCoinAlgorithm,
  quantumCollisionFindingAlgorithm,
  quantumGradientDescentAlgorithm,
  quantumSupportVectorMachineAlgorithm,
  quantumAnomalyDetectionAlgorithm,
  qramArchitectureAlgorithm,
  swapTestAlgorithm,
  quantumKMeansAlgorithm,
  linearCombinationOfUnitariesAlgorithm,
  quantumSignalProcessingAlgorithm,
  trotterSuzukiDecompositionAlgorithm,
  quantumApproximateCountingAlgorithm,
  quantumPagerankAlgorithm,
  adiabaticQuantumComputationAlgorithm,
  quantumZenoEffectAlgorithmsAlgorithm,
  kitaevSixStateProtocolAlgorithm,
  deviceIndependentQkdAlgorithm,
  quantumDigitalSignaturesAlgorithm,
  quantumSecretSharingAlgorithm,
  quantumWalkGraphIsomorphismAlgorithm,
  quantumApproximateTspAlgorithm,
  quantumMaxCutAlgorithm,
  quantumBeliefPropagationAlgorithm,
  quantumOptimalTransportAlgorithm,
  quantumMonteCarloIntegrationAlgorithm,
  quantumSemidefiniteProgrammingAlgorithm,
  iterativePhaseEstimationAlgorithm,
  quantumErrorMitigationAlgorithm,
  quantumNaturalGradientAlgorithm,
  quantumImaginaryTimeEvolutionAlgorithm,
  quantumAmplitudeAmplificationAlgorithm,
  quantumMinimumFindingAlgorithm,
  quantumSingularValueTransformationAlgorithm,
  variationalQuantumLinearSolverAlgorithm,
  quantumKernelEstimationAlgorithm,
  quantumGenerativeAdversarialNetworkAlgorithm,
  quantumMeanEstimationAlgorithm,
  quantumBoltzmannMachineAlgorithm,
  quantumRejectionSamplingAlgorithm,
  quantumGibbsSamplingAlgorithm,
  quantumRandomAccessCodingAlgorithm,
  quantumMetropolisSamplingAlgorithm,
  hiddenSubgroupProblemAlgorithm,
  shorsDiscreteLogarithmAlgorithm,
  regevFactoringAlgorithm,
  kuperbergDihedralHspAlgorithm,
  hallgrenPellsEquationAlgorithm,
  quantumElementDistinctnessAlgorithm,
  quantumTriangleFindingAlgorithm,
  quantumBacktrackingAlgorithm,
  gluedTreesQuantumWalkAlgorithm,
  nandTreeEvaluationAlgorithm,
  qubitizationAlgorithm,
  qdriftAlgorithm,
  quantumKrylovMethodsAlgorithm,
  robustPhaseEstimationAlgorithm,
  adaptVqeAlgorithm,
  unitaryCoupledClusterAlgorithm,
  variationalQuantumDeflationAlgorithm,
  quantumSubspaceExpansionAlgorithm,
  variationalQuantumSimulationAlgorithm,
  quantumDifferentialEquationSolversAlgorithm,
  quantumConvolutionalNeuralNetworkAlgorithm,
  quantumAutoencoderAlgorithm,
  quantumBornMachineAlgorithm,
  dataReuploadingClassifierAlgorithm,
  quantumReservoirComputingAlgorithm,
  quantumRecommendationSystemsAlgorithm,
  variationalQuantumClassifierAlgorithm,
  quantumHamiltonianLearningAlgorithm,
  classicalShadowsAlgorithm,
  shadowTomographyAlgorithm,
  superdenseCodingAlgorithm,
  entanglementSwappingAlgorithm,
  entanglementPurificationAlgorithm,
  b92ProtocolAlgorithm,
  mdiQkdAlgorithm,
  twinFieldQkdAlgorithm,
  continuousVariableQkdAlgorithm,
  wiesnerQuantumMoneyAlgorithm,
  quantumCoinFlippingAlgorithm,
  blindQuantumComputationAlgorithm,
  hadamardTestAlgorithm,
  dqc1TraceEstimationAlgorithm,
  solovayKitaevAlgorithmAlgorithm,
  quantumStatePreparationAlgorithm,
  quantumArithmeticAddersAlgorithm,
  quantumCircuitCuttingAlgorithm,
  measurementBasedQuantumComputationAlgorithm,
  magicStateDistillationAlgorithm,
  latticeSurgeryAlgorithm,
  randomizedBenchmarkingAlgorithm,
  groverAdaptiveSearchAlgorithm,
  decodedQuantumInterferometryAlgorithm,
  recursiveQaoaAlgorithm,
  warmStartQaoaAlgorithm,
  certifiedRandomnessAlgorithm,
  yamakawaZhandryAdvantageAlgorithm,
  bravyiGossetKoenigShallowCircuitsAlgorithm,
  jonesPolynomialApproximationAlgorithm,
  quantumMatrixProductVerificationAlgorithm,
  quantumFingerprintingAlgorithm,
  quantumRepeaterProtocolsAlgorithm,
  probabilisticErrorCancellationAlgorithm,
  zeroNoiseExtrapolationAlgorithm,
  quantumObliviousTransferAlgorithm,
  quantumPositionVerificationAlgorithm,
  surfaceCodeDecodingAlgorithm,
  iqpSamplingAlgorithm,
];

export function getAlgorithmBySlug(slug: string) {
  return algorithms.find((a) => a.slug === slug);
}
