// Full encyclopedia entries, one file per term. Add the import and one line below.
import type { DictionaryTerm } from "../dictionary";
import { qubit } from "./qubit";
import { superposition } from "./superposition";
import { entanglement } from "./entanglement";
import { blochSphere } from "./blochSphere";
import { measurementCollapse } from "./measurementCollapse";
import { quantumGate } from "./quantumGate";
import { hadamardGate } from "./hadamardGate";
import { cnotGate } from "./cnotGate";
import { decoherence } from "./decoherence";
import { t1T2Times } from "./t1T2Times";

import { pauliGates } from "./pauliGates"; import { tGate } from "./tGate"; import { rotationGate } from "./rotationGate";
import { toffoliGate } from "./toffoliGate"; import { swapGate } from "./swapGate"; import { bellState } from "./bellState";
import { noCloningTheorem } from "./noCloningTheorem"; import { quantumInterference } from "./quantumInterference";
import { densityMatrix } from "./densityMatrix"; import { bornRule } from "./bornRule";
import { hilbertSpace } from "./hilbertSpace";
import { tensorProduct } from "./tensorProduct";
import { unitaryOperator } from "./unitaryOperator";
import { eigenstate } from "./eigenstate";
import { hamiltonian } from "./hamiltonian";
import { quantumCircuit } from "./quantumCircuit";
import { universalGateSet } from "./universalGateSet";
import { cliffordGroup } from "./cliffordGroup";
import { quantumTeleportation } from "./quantumTeleportation";
import { bellInequality } from "./bellInequality";
import { quantumErrorCorrection } from "./quantumErrorCorrection";
import { bitFlipCode } from "./bitFlipCode";
import { stabilizerCode } from "./stabilizerCode";
import { surfaceCode } from "./surfaceCode";
import { logicalQubit } from "./logicalQubit";
import { codeDistance } from "./codeDistance";
import { thresholdTheorem } from "./thresholdTheorem";
import { syndromeMeasurement } from "./syndromeMeasurement";
import { faultTolerance } from "./faultTolerance";
import { decoder } from "./decoder";
import { phaseKickback } from "./phaseKickback";
import { quantumOracle } from "./quantumOracle";
import { amplitudeAmplification } from "./amplitudeAmplification";
import { relativePhase } from "./relativePhase";
import { globalPhase } from "./globalPhase";
import { diracNotation } from "./diracNotation";
import { ghzState } from "./ghzState";
import { wState } from "./wState";
import { bqp } from "./bqp";
import { quantumSpeedup } from "./quantumSpeedup";
import { superconductingQubit } from "./superconductingQubit";
import { transmon } from "./transmon";
import { trappedIonQubit } from "./trappedIonQubit";
import { neutralAtomQubit } from "./neutralAtomQubit";
import { photonicQubit } from "./photonicQubit";
import { spinQubit } from "./spinQubit";
import { nitrogenVacancyCenter } from "./nitrogenVacancyCenter";
import { dilutionRefrigerator } from "./dilutionRefrigerator";
import { gateFidelity } from "./gateFidelity";
import { readoutError } from "./readoutError";
import { quantumKeyDistribution } from "./quantumKeyDistribution";
import { postQuantumCryptography } from "./postQuantumCryptography";
import { harvestNowDecryptLater } from "./harvestNowDecryptLater";
import { latticeBasedCryptography } from "./latticeBasedCryptography";
import { quantumRepeater } from "./quantumRepeater";
import { entanglementSwapping } from "./entanglementSwapping";
import { quantumInternet } from "./quantumInternet";
import { trustedNode } from "./trustedNode";
import { quantumRandomNumberGenerator } from "./quantumRandomNumberGenerator";
import { quantumSensing } from "./quantumSensing";
import { coherenceTime } from "./coherenceTime";
import { crosstalk } from "./crosstalk";
import { leakageError } from "./leakageError";
import { randomizedBenchmarking } from "./randomizedBenchmarking";
import { crossEntropyBenchmarking } from "./crossEntropyBenchmarking";
import { quantumVolume } from "./quantumVolume";
import { algorithmicQubits } from "./algorithmicQubits";
import { logicalErrorRate } from "./logicalErrorRate";
import { qubitConnectivity } from "./qubitConnectivity";
import { circuitDepth } from "./circuitDepth";
import { nisq } from "./nisq";
import { quantumSupremacy } from "./quantumSupremacy";
import { quantumAdvantage } from "./quantumAdvantage";
import { variationalQuantumAlgorithm } from "./variationalQuantumAlgorithm";
import { ansatz } from "./ansatz";
import { barrenPlateau } from "./barrenPlateau";
import { hybridQuantumClassical } from "./hybridQuantumClassical";
import { classicalShadow } from "./classicalShadow";
import { transpilation } from "./transpilation";
import { pulseLevelControl } from "./pulseLevelControl";
import { rydbergState } from "./rydbergState";
import { opticalTweezers } from "./opticalTweezers";
import { qccdArchitecture } from "./qccdArchitecture";
import { catQubit } from "./catQubit";
import { gkpQubit } from "./gkpQubit";
import { topologicalQubit } from "./topologicalQubit";
import { cryoCmos } from "./cryoCmos";
import { ancillaQubit } from "./ancillaQubit";
import { magicStateDistillation } from "./magicStateDistillation";
import { qldpcCode } from "./qldpcCode";
import { schrodingerEquation } from "./schrodingerEquation";
import { uncertaintyPrinciple } from "./uncertaintyPrinciple";
import { quantumTunneling } from "./quantumTunneling";
import { quantumAnnealing } from "./quantumAnnealing";
import { quantumSimulator } from "./quantumSimulator";
import { quantumChemistrySimulation } from "./quantumChemistrySimulation";
import { quantumMachineLearning } from "./quantumMachineLearning";
import { quantumWalk } from "./quantumWalk";
import { quantumCloudComputing } from "./quantumCloudComputing";
import { quantumSdk } from "./quantumSdk";
import { amplitude } from "./amplitude";
import { observable } from "./observable";
import { eigenvalue } from "./eigenvalue";
import { partialTrace } from "./partialTrace";
import { pauliErrors } from "./pauliErrors";
import { latticeSurgery } from "./latticeSurgery";
import { quantumStateFidelity } from "./quantumStateFidelity";
import { quantumStateTomography } from "./quantumStateTomography";
import { qudit } from "./qudit";
import { quantumErrorMitigation } from "./quantumErrorMitigation";
import { randomCircuitSampling } from "./randomCircuitSampling";
import { bb84Protocol } from "./bb84Protocol";
import { shorsAlgorithm } from "./shorsAlgorithm";
import { groversAlgorithm } from "./groversAlgorithm";
import { quantumFourierTransform } from "./quantumFourierTransform";
import { quantumPhaseEstimation } from "./quantumPhaseEstimation";
import { deutschJozsaAlgorithm } from "./deutschJozsaAlgorithm";
import { variationalQuantumEigensolver } from "./variationalQuantumEigensolver";
import { qaoa } from "./qaoa";

export const deepTerms: Record<string, Partial<DictionaryTerm>> = {
  qubit,
  superposition,
  entanglement,
  "bloch-sphere": blochSphere,
  "measurement-collapse": measurementCollapse,
  "quantum-gate": quantumGate,
  "hadamard-gate": hadamardGate,
  "cnot-gate": cnotGate,
  decoherence,
  "t1-t2-times": t1T2Times,
  "pauli-gates": pauliGates, "t-gate": tGate, "rotation-gate": rotationGate, "toffoli-gate": toffoliGate, "swap-gate": swapGate,
  "bell-state": bellState, "no-cloning-theorem": noCloningTheorem, "quantum-interference": quantumInterference,
  "density-matrix": densityMatrix, "born-rule": bornRule,
  "hilbert-space": hilbertSpace, "tensor-product": tensorProduct, "unitary-operator": unitaryOperator, "eigenstate": eigenstate, "hamiltonian": hamiltonian, "quantum-circuit": quantumCircuit, "universal-gate-set": universalGateSet, "clifford-group": cliffordGroup, "quantum-teleportation": quantumTeleportation, "bell-inequality": bellInequality,
  "quantum-error-correction": quantumErrorCorrection, "bit-flip-code": bitFlipCode, "stabilizer-code": stabilizerCode, "surface-code": surfaceCode, "logical-qubit": logicalQubit, "code-distance": codeDistance, "threshold-theorem": thresholdTheorem, "syndrome-measurement": syndromeMeasurement, "fault-tolerance": faultTolerance, "decoder": decoder,
  "phase-kickback": phaseKickback, "quantum-oracle": quantumOracle, "amplitude-amplification": amplitudeAmplification, "relative-phase": relativePhase, "global-phase": globalPhase, "dirac-notation": diracNotation, "ghz-state": ghzState, "w-state": wState, "bqp": bqp, "quantum-speedup": quantumSpeedup,
  "superconducting-qubit": superconductingQubit, "transmon": transmon, "trapped-ion-qubit": trappedIonQubit, "neutral-atom-qubit": neutralAtomQubit, "photonic-qubit": photonicQubit, "spin-qubit": spinQubit, "nitrogen-vacancy-center": nitrogenVacancyCenter, "dilution-refrigerator": dilutionRefrigerator, "gate-fidelity": gateFidelity, "readout-error": readoutError,
  "quantum-key-distribution": quantumKeyDistribution, "post-quantum-cryptography": postQuantumCryptography, "harvest-now-decrypt-later": harvestNowDecryptLater, "lattice-based-cryptography": latticeBasedCryptography, "quantum-repeater": quantumRepeater, "entanglement-swapping": entanglementSwapping, "quantum-internet": quantumInternet, "trusted-node": trustedNode, "quantum-random-number-generator": quantumRandomNumberGenerator, "quantum-sensing": quantumSensing,
  "coherence-time": coherenceTime, "crosstalk": crosstalk, "leakage-error": leakageError, "randomized-benchmarking": randomizedBenchmarking, "cross-entropy-benchmarking": crossEntropyBenchmarking, "quantum-volume": quantumVolume, "algorithmic-qubits": algorithmicQubits, "logical-error-rate": logicalErrorRate, "qubit-connectivity": qubitConnectivity, "circuit-depth": circuitDepth,
  "nisq": nisq, "quantum-supremacy": quantumSupremacy, "quantum-advantage": quantumAdvantage, "variational-quantum-algorithm": variationalQuantumAlgorithm, "ansatz": ansatz, "barren-plateau": barrenPlateau, "hybrid-quantum-classical": hybridQuantumClassical, "classical-shadow": classicalShadow, "transpilation": transpilation, "pulse-level-control": pulseLevelControl,
  "rydberg-state": rydbergState, "optical-tweezers": opticalTweezers, "qccd-architecture": qccdArchitecture, "cat-qubit": catQubit, "gkp-qubit": gkpQubit, "topological-qubit": topologicalQubit, "cryo-cmos": cryoCmos, "ancilla-qubit": ancillaQubit, "magic-state-distillation": magicStateDistillation, "qldpc-code": qldpcCode,
  "schrodinger-equation": schrodingerEquation, "uncertainty-principle": uncertaintyPrinciple, "quantum-tunneling": quantumTunneling, "quantum-annealing": quantumAnnealing, "quantum-simulator": quantumSimulator, "quantum-chemistry-simulation": quantumChemistrySimulation, "quantum-machine-learning": quantumMachineLearning, "quantum-walk": quantumWalk, "quantum-cloud-computing": quantumCloudComputing, "quantum-sdk": quantumSdk,
  "amplitude": amplitude, "observable": observable, "eigenvalue": eigenvalue, "partial-trace": partialTrace, "pauli-errors": pauliErrors, "lattice-surgery": latticeSurgery, "quantum-state-fidelity": quantumStateFidelity, "quantum-state-tomography": quantumStateTomography, "qudit": qudit, "quantum-error-mitigation": quantumErrorMitigation,
  "random-circuit-sampling": randomCircuitSampling, "bb84-protocol": bb84Protocol, "shors-algorithm": shorsAlgorithm, "grovers-algorithm": groversAlgorithm, "quantum-fourier-transform": quantumFourierTransform, "quantum-phase-estimation": quantumPhaseEstimation, "deutsch-jozsa-algorithm": deutschJozsaAlgorithm, "variational-quantum-eigensolver": variationalQuantumEigensolver, "qaoa": qaoa,
};
