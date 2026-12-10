// New dictionary terms (dictionary to 400; the list and batch status are in docs/DICTIONARY_400.md).
// Each file exports one complete DictionaryTerm. Add the import and one entry in the array below.
import type { DictionaryTerm } from "../dictionary";

// Batch 14: maths foundations
import { complexNumber } from "./complexNumber";
import { innerProduct } from "./innerProduct";
import { outerProduct } from "./outerProduct";
import { orthonormalBasis } from "./orthonormalBasis";
import { computationalBasis } from "./computationalBasis";
import { hermitianOperator } from "./hermitianOperator";
import { projector } from "./projector";
import { commutator } from "./commutator";
import { spectralTheorem } from "./spectralTheorem";
import { matrixExponential } from "./matrixExponential";

// Batch 15: states, entropy and channels
import { pureState } from "./pureState";
import { mixedState } from "./mixedState";
import { purity } from "./purity";
import { vonNeumannEntropy } from "./vonNeumannEntropy";
import { schmidtDecomposition } from "./schmidtDecomposition";
import { purification } from "./purification";
import { traceDistance } from "./traceDistance";
import { krausOperators } from "./krausOperators";
import { quantumChannel } from "./quantumChannel";
import { cptpMap } from "./cptpMap";

// Batch 16: measurement, Pauli tools and channel representations
import { povm } from "./povm";
import { blochVector } from "./blochVector";
import { pauliGroup } from "./pauliGroup";
import { pauliTransferMatrix } from "./pauliTransferMatrix";
import { choiMatrix } from "./choiMatrix";
import { stinespringDilation } from "./stinespringDilation";
import { waveFunction } from "./waveFunction";
import { weakMeasurement } from "./weakMeasurement";
import { quantumNonDemolitionMeasurement } from "./quantumNonDemolitionMeasurement";
import { quantumZenoEffect } from "./quantumZenoEffect";

// Batch 17: spin, statistics and quantum correlations
import { spin } from "./spin";
import { pauliExclusionPrinciple } from "./pauliExclusionPrinciple";
import { fermion } from "./fermion";
import { boson } from "./boson";
import { quantumContextuality } from "./quantumContextuality";
import { kochenSpeckerTheorem } from "./kochenSpeckerTheorem";
import { eprParadox } from "./eprParadox";
import { localHiddenVariables } from "./localHiddenVariables";
import { quantumNonlocality } from "./quantumNonlocality";
import { quantumSteering } from "./quantumSteering";

// Batch 18: entanglement measures, no-go theorems and noise
import { entanglementWitness } from "./entanglementWitness";
import { concurrence } from "./concurrence";
import { entanglementEntropy } from "./entanglementEntropy";
import { monogamyOfEntanglement } from "./monogamyOfEntanglement";
import { quantumDiscord } from "./quantumDiscord";
import { noDeletingTheorem } from "./noDeletingTheorem";
import { noSignallingTheorem } from "./noSignallingTheorem";
import { quantumCoherence } from "./quantumCoherence";
import { dephasing } from "./dephasing";
import { amplitudeDamping } from "./amplitudeDamping";

// Batch 19: oscillators, light states, noise and qubit control
import { depolarizingChannel } from "./depolarizingChannel";
import { thermalState } from "./thermalState";
import { groundState } from "./groundState";
import { quantumHarmonicOscillator } from "./quantumHarmonicOscillator";
import { coherentState } from "./coherentState";
import { squeezedState } from "./squeezedState";
import { fockState } from "./fockState";
import { rabiOscillation } from "./rabiOscillation";
import { ramseyInterferometry } from "./ramseyInterferometry";
import { spinEcho } from "./spinEcho";

// Batch 20: dynamics, open systems and more gates
import { adiabaticTheorem } from "./adiabaticTheorem";
import { berryPhase } from "./berryPhase";
import { heisenbergPicture } from "./heisenbergPicture";
import { rotatingWaveApproximation } from "./rotatingWaveApproximation";
import { lindbladMasterEquation } from "./lindbladMasterEquation";
import { timeEvolutionOperator } from "./timeEvolutionOperator";
import { sGate } from "./sGate";
import { controlledZGate } from "./controlledZGate";
import { iswapGate } from "./iswapGate";
import { fredkinGate } from "./fredkinGate";

// Batch 21: native gates, compilation and measurement-based computing
import { molmerSorensenGate } from "./molmerSorensenGate";
import { crossResonanceGate } from "./crossResonanceGate";
import { eulerAngleDecomposition } from "./eulerAngleDecomposition";
import { kakDecomposition } from "./kakDecomposition";
import { solovayKitaevTheorem } from "./solovayKitaevTheorem";
import { tCount } from "./tCount";
import { measurementBasedQuantumComputing } from "./measurementBasedQuantumComputing";
import { clusterState } from "./clusterState";
import { graphState } from "./graphState";
import { midCircuitMeasurement } from "./midCircuitMeasurement";

// Batch 22: dynamic circuits, reversible logic and the stabilizer world
import { classicalFeedforward } from "./classicalFeedforward";
import { qubitReset } from "./qubitReset";
import { controlledUnitary } from "./controlledUnitary";
import { multiControlledGate } from "./multiControlledGate";
import { reversibleComputing } from "./reversibleComputing";
import { uncomputation } from "./uncomputation";
import { gateTeleportation } from "./gateTeleportation";
import { magicState } from "./magicState";
import { stabilizerState } from "./stabilizerState";
import { gottesmanKnillTheorem } from "./gottesmanKnillTheorem";

// Batch 23: control, compilation and the phase-flip code
import { pauliFrame } from "./pauliFrame";
import { dynamicalDecoupling } from "./dynamicalDecoupling";
import { compositePulse } from "./compositePulse";
import { dragPulse } from "./dragPulse";
import { virtualZGate } from "./virtualZGate";
import { nativeGateSet } from "./nativeGateSet";
import { circuitCutting } from "./circuitCutting";
import { qubitRouting } from "./qubitRouting";
import { optimalControl } from "./optimalControl";
import { phaseFlipCode } from "./phaseFlipCode";

// Batch 24: Error-correction codes
import { shorCode } from "./shorCode";
import { steaneCode } from "./steaneCode";
import { fiveQubitCode } from "./fiveQubitCode";
import { cssCode } from "./cssCode";
import { colorCode } from "./colorCode";
import { toricCode } from "./toricCode";
import { repetitionCode } from "./repetitionCode";
import { baconShorCode } from "./baconShorCode";
import { bosonicCode } from "./bosonicCode";
import { concatenatedCode } from "./concatenatedCode";

// Batch 25: Error-correction concepts
import { logicalOperator } from "./logicalOperator";
import { stabilizerGenerator } from "./stabilizerGenerator";
import { minimumWeightPerfectMatching } from "./minimumWeightPerfectMatching";
import { unionFindDecoder } from "./unionFindDecoder";
import { erasureError } from "./erasureError";
import { erasureConversion } from "./erasureConversion";
import { biasedNoise } from "./biasedNoise";
import { transversalGate } from "./transversalGate";
import { eastinKnillTheorem } from "./eastinKnillTheorem";
import { flagQubit } from "./flagQubit";

// Batch 26: Error-correction performance and theory
import { measurementError } from "./measurementError";
import { correlatedErrors } from "./correlatedErrors";
import { errorBudget } from "./errorBudget";
import { pseudoThreshold } from "./pseudoThreshold";
import { quantumMemoryBreakEven } from "./quantumMemoryBreakEven";
import { magicStateCultivation } from "./magicStateCultivation";
import { circuitLevelNoise } from "./circuitLevelNoise";
import { knillLaflammeConditions } from "./knillLaflammeConditions";
import { quantumHammingBound } from "./quantumHammingBound";
import { subsystemCode } from "./subsystemCode";

// Batch 27: superconducting hardware and real-time error correction
import { floquetCode } from "./floquetCode";
import { realTimeDecoding } from "./realTimeDecoding";
import { leakageReductionUnit } from "./leakageReductionUnit";
import { fluxonium } from "./fluxonium";
import { fluxQubit } from "./fluxQubit";
import { chargeQubit } from "./chargeQubit";
import { josephsonJunction } from "./josephsonJunction";
import { squid } from "./squid";
import { tunableCoupler } from "./tunableCoupler";
import { readoutResonator } from "./readoutResonator";
// Batch 28: superconducting readout, noise sources and ion traps
import { dispersiveReadout } from "./dispersiveReadout";
import { purcellFilter } from "./purcellFilter";
import { josephsonParametricAmplifier } from "./josephsonParametricAmplifier";
import { quasiparticlePoisoning } from "./quasiparticlePoisoning";
import { twoLevelSystemDefects } from "./twoLevelSystemDefects";
import { anharmonicity } from "./anharmonicity";
import { frequencyCollision } from "./frequencyCollision";
import { fluxNoise } from "./fluxNoise";
import { chargeNoise } from "./chargeNoise";
import { paulTrap } from "./paulTrap";

// Batch 29: trapped ions, neutral atoms and photonic hardware
import { ionShuttling } from "./ionShuttling";
import { laserCooling } from "./laserCooling";
import { sidebandCooling } from "./sidebandCooling";
import { magnetoOpticalTrap } from "./magnetoOpticalTrap";
import { hyperfineQubit } from "./hyperfineQubit";
import { rydbergBlockade } from "./rydbergBlockade";
import { atomRearrangement } from "./atomRearrangement";
import { singlePhotonSource } from "./singlePhotonSource";
import { singlePhotonDetector } from "./singlePhotonDetector";
import { beamSplitter } from "./beamSplitter";

// Batch 30: photonic computing, semiconductor, topological and NMR hardware
import { linearOpticalQuantumComputing } from "./linearOpticalQuantumComputing";
import { fusionBasedQuantumComputing } from "./fusionBasedQuantumComputing";
import { hongOuMandelEffect } from "./hongOuMandelEffect";
import { spontaneousParametricDownConversion } from "./spontaneousParametricDownConversion";
import { quantumDot } from "./quantumDot";
import { singletTripletQubit } from "./singletTripletQubit";
import { majoranaZeroMode } from "./majoranaZeroMode";
import { nuclearSpinQubit } from "./nuclearSpinQubit";
import { nmrQuantumComputing } from "./nmrQuantumComputing";
import { cryogenicWiring } from "./cryogenicWiring";

// Batch 31: calibration, SPAM, coherent and non-Markovian noise, noise spectroscopy, modular QC, transduction, heavy-hex, GST, QPT
import { qubitCalibration } from "./qubitCalibration";
import { spamErrors } from "./spamErrors";
import { coherentError } from "./coherentError";
import { nonMarkovianNoise } from "./nonMarkovianNoise";
import { noiseSpectroscopy } from "./noiseSpectroscopy";
import { modularQuantumComputer } from "./modularQuantumComputer";
import { microwaveToOpticalTransduction } from "./microwaveToOpticalTransduction";
import { heavyHexLattice } from "./heavyHexLattice";
import { gateSetTomography } from "./gateSetTomography";
import { quantumProcessTomography } from "./quantumProcessTomography";

// Batch 32: benchmarks, metrics and complexity
import { cycleBenchmarking } from "./cycleBenchmarking";
import { layerFidelity } from "./layerFidelity";
import { clops } from "./clops";
import { mirrorCircuits } from "./mirrorCircuits";
import { interleavedRandomizedBenchmarking } from "./interleavedRandomizedBenchmarking";
import { diamondNorm } from "./diamondNorm";
import { processFidelity } from "./processFidelity";
import { quantumUtility } from "./quantumUtility";
import { resourceEstimation } from "./resourceEstimation";
import { bpp } from "./bpp";

// Batch 33: complexity and theory
import { npComplete } from "./npComplete";
import { qma } from "./qma";
import { postbqp } from "./postbqp";
import { queryComplexity } from "./queryComplexity";
import { hiddenSubgroupProblem } from "./hiddenSubgroupProblem";
import { periodFinding } from "./periodFinding";
import { discreteLogarithmProblem } from "./discreteLogarithmProblem";
import { integerFactorization } from "./integerFactorization";
import { oracleSeparation } from "./oracleSeparation";
import { samplingComplexity } from "./samplingComplexity";

// Batch 34: complexity and theory (part 1)
import { dequantization } from "./dequantization";
import { quantumInspiredAlgorithm } from "./quantumInspiredAlgorithm";
import { hamiltonianSimulation } from "./hamiltonianSimulation";
import { blockEncoding } from "./blockEncoding";
import { qubitization } from "./qubitization";

// Batch 35: quantum communication (part 1)
import { decoyState } from "./decoyState";
import { mdiQkd } from "./mdiQkd";
import { twinFieldQkd } from "./twinFieldQkd";
import { cvQkd } from "./cvQkd";
import { satelliteQkd } from "./satelliteQkd";
import { cryptographicallyRelevantQuantumComputer } from "./cryptographicallyRelevantQuantumComputer";

// Batch 36: quantum communication (part 2) and sensing
import { quantumMoney } from "./quantumMoney";
import { blindQuantumComputing } from "./blindQuantumComputing";
import { quantumMemory } from "./quantumMemory";
import { entanglementDistillation } from "./entanglementDistillation";
import { heraldedEntanglement } from "./heraldedEntanglement";
import { quantumFrequencyConversion } from "./quantumFrequencyConversion";
import { entanglementDistribution } from "./entanglementDistribution";
import { atomicClock } from "./atomicClock";
import { quantumMagnetometer } from "./quantumMagnetometer";
import { quantumGravimeter } from "./quantumGravimeter";

// Batch 37: sensing and metrology, toolchains
import { quantumIllumination } from "./quantumIllumination";
import { heisenbergLimit } from "./heisenbergLimit";
import { standardQuantumLimit } from "./standardQuantumLimit";
import { quantumImaging } from "./quantumImaging";
import { shotNoise } from "./shotNoise";
import { quantumFisherInformation } from "./quantumFisherInformation";
import { machZehnderInterferometer } from "./machZehnderInterferometer";
import { openqasm } from "./openqasm";
import { qir } from "./qir";
import { stim } from "./stim";

// Batch 38: simulators, compilers and measurement
import { stateVectorSimulator } from "./stateVectorSimulator";
import { tensorNetworkSimulator } from "./tensorNetworkSimulator";
import { stabilizerSimulator } from "./stabilizerSimulator";
import { matrixProductState } from "./matrixProductState";
import { quantumCompiler } from "./quantumCompiler";
import { circuitOptimization } from "./circuitOptimization";
import { noiseModel } from "./noiseModel";
import { shots } from "./shots";
import { expectationValue } from "./expectationValue";
import { parameterShiftRule } from "./parameterShiftRule";

// Batch 39: optimization and many-body physics
import { qubo } from "./qubo";
import { quantumOptimization } from "./quantumOptimization";
import { isingModel } from "./isingModel";
import { hubbardModel } from "./hubbardModel";
import { heisenbergModel } from "./heisenbergModel";
import { spinGlass } from "./spinGlass";
import { quantumPhaseTransition } from "./quantumPhaseTransition";
import { timeCrystal } from "./timeCrystal";
import { quantumScrambling } from "./quantumScrambling";
import { eigenstateThermalization } from "./eigenstateThermalization";

// Batch 40: ML encodings, fault tolerance and lattice gauge simulation
import { latticeGaugeTheorySimulation } from "./latticeGaugeTheorySimulation";
import { amplitudeEncoding } from "./amplitudeEncoding";
import { angleEncoding } from "./angleEncoding";
import { featureMap } from "./featureMap";
import { dataReUploading } from "./dataReUploading";
import { quantumNeuralNetwork } from "./quantumNeuralNetwork";
import { quantumReservoirComputing } from "./quantumReservoirComputing";
import { faultTolerantQuantumComputer } from "./faultTolerantQuantumComputer";
import { earlyFaultTolerance } from "./earlyFaultTolerance";
import { quantumRoadmap } from "./quantumRoadmap";
import { logicalGate } from "./logicalGate";

// Batch 41: classical public-key cryptography and NIST post-quantum standards
import { rsa } from "./rsa";
import { ellipticCurveCryptography } from "./ellipticCurveCryptography";
import { diffieHellman } from "./diffieHellman";
import { mlKem } from "./mlKem";
import { mlDsa } from "./mlDsa";
import { slhDsa } from "./slhDsa";
import { fnDsa } from "./fnDsa";
import { cryptoAgility } from "./cryptoAgility";
import { hybridKeyExchange } from "./hybridKeyExchange";

export const addedTerms: DictionaryTerm[] = [
  complexNumber, innerProduct, outerProduct, orthonormalBasis, computationalBasis,
  hermitianOperator, projector, commutator, spectralTheorem, matrixExponential,
  pureState, mixedState, purity, vonNeumannEntropy, schmidtDecomposition,
  purification, traceDistance, krausOperators, quantumChannel, cptpMap,
  povm, blochVector, pauliGroup, pauliTransferMatrix, choiMatrix,
  stinespringDilation, waveFunction, weakMeasurement, quantumNonDemolitionMeasurement, quantumZenoEffect,
  spin, pauliExclusionPrinciple, fermion, boson, quantumContextuality,
  kochenSpeckerTheorem, eprParadox, localHiddenVariables, quantumNonlocality, quantumSteering,
  entanglementWitness, concurrence, entanglementEntropy, monogamyOfEntanglement, quantumDiscord,
  noDeletingTheorem, noSignallingTheorem, quantumCoherence, dephasing, amplitudeDamping,
  depolarizingChannel, thermalState, groundState, quantumHarmonicOscillator, coherentState,
  squeezedState, fockState, rabiOscillation, ramseyInterferometry, spinEcho,
  adiabaticTheorem, berryPhase, heisenbergPicture, rotatingWaveApproximation, lindbladMasterEquation,
  timeEvolutionOperator, sGate, controlledZGate, iswapGate, fredkinGate,
  molmerSorensenGate, crossResonanceGate, eulerAngleDecomposition, kakDecomposition, solovayKitaevTheorem,
  tCount, measurementBasedQuantumComputing, clusterState, graphState, midCircuitMeasurement,
  classicalFeedforward, qubitReset, controlledUnitary, multiControlledGate, reversibleComputing,
  uncomputation, gateTeleportation, magicState, stabilizerState, gottesmanKnillTheorem,
  pauliFrame, dynamicalDecoupling, compositePulse, dragPulse, virtualZGate,
  nativeGateSet, circuitCutting, qubitRouting, optimalControl, phaseFlipCode,
  shorCode, steaneCode, fiveQubitCode, cssCode, colorCode,
  toricCode, repetitionCode, baconShorCode, bosonicCode, concatenatedCode,
  logicalOperator, stabilizerGenerator, minimumWeightPerfectMatching, unionFindDecoder, erasureError,
  erasureConversion, biasedNoise, transversalGate, eastinKnillTheorem, flagQubit,
  measurementError, correlatedErrors, errorBudget, pseudoThreshold, quantumMemoryBreakEven,
  magicStateCultivation, circuitLevelNoise, knillLaflammeConditions, quantumHammingBound, subsystemCode,
  floquetCode, realTimeDecoding, leakageReductionUnit, fluxonium, fluxQubit,
  chargeQubit, josephsonJunction, squid, tunableCoupler, readoutResonator,
  dispersiveReadout, purcellFilter, josephsonParametricAmplifier, quasiparticlePoisoning, twoLevelSystemDefects,
  anharmonicity, frequencyCollision, fluxNoise, chargeNoise, paulTrap,
  ionShuttling, laserCooling, sidebandCooling, magnetoOpticalTrap, hyperfineQubit,
  rydbergBlockade, atomRearrangement, singlePhotonSource, singlePhotonDetector, beamSplitter,
  linearOpticalQuantumComputing, fusionBasedQuantumComputing, hongOuMandelEffect, spontaneousParametricDownConversion, quantumDot,
  singletTripletQubit, majoranaZeroMode, nuclearSpinQubit, nmrQuantumComputing, cryogenicWiring,
  qubitCalibration, spamErrors, coherentError, nonMarkovianNoise, noiseSpectroscopy,
  modularQuantumComputer, microwaveToOpticalTransduction, heavyHexLattice, gateSetTomography, quantumProcessTomography,
  cycleBenchmarking, layerFidelity, clops, mirrorCircuits, interleavedRandomizedBenchmarking,
  diamondNorm, processFidelity, quantumUtility, resourceEstimation, bpp,
  npComplete, qma, postbqp, queryComplexity, hiddenSubgroupProblem,
  periodFinding, discreteLogarithmProblem, integerFactorization, oracleSeparation, samplingComplexity,
  dequantization, quantumInspiredAlgorithm, hamiltonianSimulation, blockEncoding, qubitization,
  decoyState, mdiQkd, twinFieldQkd, cvQkd, satelliteQkd,
  cryptographicallyRelevantQuantumComputer,
  quantumMoney, blindQuantumComputing, quantumMemory, entanglementDistillation,
  heraldedEntanglement, quantumFrequencyConversion, entanglementDistribution,
  atomicClock, quantumMagnetometer, quantumGravimeter,
  quantumIllumination, heisenbergLimit, standardQuantumLimit, quantumImaging, shotNoise,
  quantumFisherInformation, machZehnderInterferometer, openqasm, qir, stim,
  stateVectorSimulator, tensorNetworkSimulator, stabilizerSimulator, matrixProductState,
  quantumCompiler, circuitOptimization, noiseModel, shots, expectationValue, parameterShiftRule,
  qubo, quantumOptimization, isingModel, hubbardModel, heisenbergModel,
  spinGlass, quantumPhaseTransition, timeCrystal, quantumScrambling, eigenstateThermalization,
  latticeGaugeTheorySimulation, amplitudeEncoding, angleEncoding, featureMap, dataReUploading, quantumNeuralNetwork,
  quantumReservoirComputing, faultTolerantQuantumComputer, earlyFaultTolerance, quantumRoadmap, logicalGate,
  rsa, ellipticCurveCryptography, diffieHellman, mlKem, mlDsa, slhDsa, fnDsa, cryptoAgility, hybridKeyExchange,
];
