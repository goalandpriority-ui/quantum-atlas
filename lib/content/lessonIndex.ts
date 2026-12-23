import { realOrHypeLesson } from "./lessons/is-quantum-computing-real-or-hype";
import { replaceClassicalLesson } from "./lessons/will-quantum-computers-replace-classical-computers";
import { noPhysicsLesson } from "./lessons/can-you-learn-quantum-computing-without-physics";
import { indiaNqmLesson } from "./lessons/india-national-quantum-mission-explained";
import { cirqPennylaneLesson } from "./lessons/cirq-and-pennylane-introduction";
import { simulatorProblemsLesson } from "./lessons/quantum-circuit-simulator-problems";
import { hardwareCompareLesson } from "./lessons/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom";
import { careerRoadmapLesson } from "./lessons/how-to-start-a-quantum-computing-career";
import { careersSalaryLesson } from "./lessons/quantum-computing-careers-and-salary";
import { bitcoinQuantumLesson } from "./lessons/will-quantum-computers-break-bitcoin";
import { pqcLesson } from "./lessons/post-quantum-cryptography-nist-standards";
import { hhlLesson } from "./lessons/hhl-algorithm-explained";
import { qaeLesson } from "./lessons/quantum-amplitude-estimation-explained";
import { walksLesson } from "./lessons/quantum-walks-explained";
import { simonLesson } from "./lessons/simons-algorithm-explained";
import { practiceFoundationsLesson } from "./lessons/practice-set-foundations-math-qubits-gates";
import { practiceAlgorithmsLesson } from "./lessons/practice-set-algorithms";
import { practiceHardwareLesson } from "./lessons/practice-set-hardware-physics-qiskit";
import { qmlLesson } from "./lessons/quantum-machine-learning-introduction";
import { chemistryLesson } from "./lessons/quantum-chemistry-introduction";
import { qaoaLesson } from "./lessons/qaoa-quantum-approximate-optimization";
import { vqeLesson } from "./lessons/variational-quantum-eigensolver";
import { qpeLesson } from "./lessons/quantum-phase-estimation";
import { pauliGatesLesson } from "./lessons/pauli-gates";
import { hadamardGateLesson } from "./lessons/the-hadamard-gate";
import { phaseGatesLesson } from "./lessons/phase-gates-s-and-t";
import { rotationGatesLesson } from "./lessons/rotation-gates";
import { otherBasesLesson } from "./lessons/measurement-in-other-bases";
import { cnotControlledLesson } from "./lessons/cnot-and-controlled-gates";
import { toffoliFredkinLesson } from "./lessons/toffoli-and-fredkin-gates";
import { cliffordGroupLesson } from "./lessons/the-clifford-group";
import { bellChshLesson } from "./lessons/bell-states-and-the-chsh-test";
import { swapIswapLesson } from "./lessons/swap-and-iswap";
import { universalGateSetsLesson } from "./lessons/universal-gate-sets";
import { ghzWLesson } from "./lessons/ghz-and-w-states";
import { interferenceCircuitsLesson } from "./lessons/interference-in-circuits";
import { phaseKickbackLesson } from "./lessons/phase-kickback";
import { circuitIdentitiesLesson } from "./lessons/circuit-identities-and-simplification";
import { gateDecompositionLesson } from "./lessons/gate-decomposition";
import { solovayKitaevLesson } from "./lessons/the-solovay-kitaev-idea";
import type { Metadata } from "next";
import type { Lesson } from "./lessonTypes";
import { complexNumbersLesson } from "./lessons/complex-numbers-and-the-unit-circle";
import { eulerPhaseLesson } from "./lessons/eulers-formula-and-phase";
import { probabilityLesson } from "./lessons/probability-and-random-variables-for-quantum-computing";
import { vectorsLesson } from "./lessons/vectors-and-inner-products";
import { matricesLesson } from "./lessons/matrices-as-operators";
import { eigenLesson } from "./lessons/eigenvalues-and-eigenvectors";
import { diracLesson } from "./lessons/dirac-notation";
import { unitaryHermitianLesson } from "./lessons/unitary-and-hermitian-matrices";
import { changeOfBasisLesson } from "./lessons/change-of-basis";
import { kroneckerLesson } from "./lessons/kronecker-products-by-hand";
import { trigRotationsLesson } from "./lessons/trigonometry-for-rotations";
import { binaryBooleanLesson } from "./lessons/binary-numbers-and-boolean-logic";
import { reversibleLesson } from "./lessons/reversible-computation";
import { bigOLesson } from "./lessons/big-o-and-complexity-basics";
import { modularLesson } from "./lessons/modular-arithmetic";
import { fourierSeriesLesson } from "./lessons/fourier-series-introduction";
import { numpyQuantumLesson } from "./lessons/numpy-for-quantum-computing";
import { noCloningLesson } from "./lessons/no-cloning-theorem";
import { quantumVsProbabilisticLesson } from "./lessons/quantum-vs-probabilistic-computing";
import { measurementBasicsLesson } from "./lessons/measurement-basics";
import { computationalBasisLesson } from "./lessons/the-computational-basis";
import { blochSphereLesson } from "./lessons/the-bloch-sphere";
import { circuitModelLesson } from "./lessons/circuit-model-overview";
import { kindsOfSpeedupLesson } from "./lessons/kinds-of-quantum-speedup";
import { nisqEraLesson } from "./lessons/the-nisq-era";
import { advantageVsSupremacyLesson } from "./lessons/quantum-advantage-vs-supremacy";
import { badAtLesson } from "./lessons/what-quantum-computers-are-bad-at";
import { qubitTypesLesson } from "./lessons/qubit-types-at-a-glance";
import { dictionaryTourLesson } from "./lessons/a-tour-of-the-dictionary-and-glossary";
import { classicalGatesRecapLesson } from "./lessons/classical-gates-and-circuits-recap";
import { historyLesson } from "./lessons/a-short-history-of-quantum-computing";
import { readingAbstractLesson } from "./lessons/reading-a-quantum-computing-paper-abstract";
import { applicationsMapLesson } from "./lessons/quantum-applications-map";
import { unitsScalesLesson } from "./lessons/units-scales-and-numbers";
import { linearAlgebraLesson } from "./lessons/linear-algebra-for-quantum-computing";
import { mathOfAQubitLesson } from "./lessons/the-math-of-a-qubit";
import { tensorLesson } from "./lessons/multi-qubit-systems-tensor-products";
import { whatIsQcLesson } from "./lessons/what-is-quantum-computing";
import { whatIsQubitLesson } from "./lessons/what-is-a-qubit";
import { bitVsQubitLesson } from "./lessons/bit-vs-qubit";
import { superpositionLesson } from "./lessons/superposition";
import { entanglementLesson } from "./lessons/entanglement";
import { gatesLesson } from "./lessons/quantum-gates";
import { algorithmsLesson } from "./lessons/quantum-algorithms";
import { shorLesson } from "./lessons/shors-algorithm";
import { groverLesson } from "./lessons/grovers-algorithm";
import { qecLesson } from "./lessons/quantum-error-correction";
import { hardwareLesson } from "./lessons/quantum-hardware";
import { complexityLesson } from "./lessons/quantum-complexity-theory";
import { densityLesson } from "./lessons/density-matrices-mixed-states";
import { simulationLesson } from "./lessons/quantum-simulation-deep-dive";
import { adiabaticLesson } from "./lessons/adiabatic-quantum-computing";
import { networkingLesson } from "./lessons/quantum-networking-fundamentals";
import { pathLesson } from "./lessons/path-to-fault-tolerance";
import { firstQiskitLesson } from "./lessons/your-first-qiskit-circuit";
import { readingCircuitsLesson } from "./lessons/reading-a-quantum-circuit-diagram";
import { mistakesLesson } from "./lessons/common-beginner-mistakes";
import { frameworkLesson } from "./lessons/choosing-your-first-quantum-framework";
import { simToHardwareLesson } from "./lessons/from-simulator-to-real-hardware";
import { teleportLesson } from "./lessons/quantum-teleportation-lesson";
import { cryptoLesson } from "./lessons/quantum-cryptography-lesson";
import { patternsLesson } from "./lessons/quantum-algorithm-design-patterns";
import { practiceLesson } from "./lessons/practice-problem-set";
import { whatIsQmLesson } from "./lessons/what-is-quantum-mechanics";
import { duplexLesson } from "./lessons/wave-particle-duality-double-slit";
import { catLesson } from "./lessons/schrodingers-cat-and-measurement";
import { uncertaintyLesson } from "./lessons/uncertainty-principle";
import { tunnelLesson } from "./lessons/quantum-tunnelling";
import { spinLesson } from "./lessons/spin-and-stern-gerlach";
import { interpLesson } from "./lessons/quantum-interpretations";
import { dailyLifeLesson } from "./lessons/quantum-physics-in-daily-life";
import { simplyLesson } from "./lessons/quantum-computing-explained-simply";
import { stocksLesson } from "./lessons/quantum-computing-stocks-explained";
import { booksLesson } from "./lessons/quantum-books-and-resources";
import { qiskitGroverLesson } from "./lessons/qiskit-grovers-algorithm";
import { qiskitDjBvLesson } from "./lessons/qiskit-deutsch-jozsa-bernstein-vazirani";
import { qiskitQftLesson } from "./lessons/qiskit-quantum-fourier-transform";
import { costQcLesson } from "./lessons/cost-of-a-quantum-computer";
import { whyNeedQcLesson } from "./lessons/why-we-need-quantum-computers";
import { howQcWorksLesson } from "./lessons/how-a-quantum-computer-works";
import { deutschJozsaAlgorithmLesson } from "./lessons/deutsch-jozsa-algorithm";
import { bernsteinVaziraniAlgorithmLesson } from "./lessons/bernstein-vazirani-algorithm";
import { quantumFourierTransformLesson } from "./lessons/quantum-fourier-transform";
import { amplitudeAmplificationLesson } from "./lessons/amplitude-amplification";
import { quantumCountingLesson } from "./lessons/quantum-counting";
import { fixedPointQuantumSearchLesson } from "./lessons/fixed-point-quantum-search";
import { hiddenSubgroupProblemLesson } from "./lessons/hidden-subgroup-problem";
import { discreteLogarithmsLesson } from "./lessons/discrete-logarithms-on-a-quantum-computer";
import { quantumMonteCarloSpeedupsLesson } from "./lessons/quantum-monte-carlo-speedups";
import { linearCombinationOfUnitariesLesson } from "./lessons/linear-combination-of-unitaries";
import { qubitizationLesson } from "./lessons/qubitization-and-hamiltonian-simulation";
import { quantumSingularValueTransformationLesson } from "./lessons/quantum-singular-value-transformation";
import { superconductingQubitsLesson } from "./lessons/superconducting-qubits";
import { theTransmonQubitLesson } from "./lessons/the-transmon-qubit";
import { trappedIonQubitsLesson } from "./lessons/trapped-ion-qubits";
import { neutralAtomQubitsLesson } from "./lessons/neutral-atom-qubits";
import { photonicQubitsLesson } from "./lessons/photonic-qubits";
import { spinQubitsInSiliconLesson } from "./lessons/spin-qubits-in-silicon";
import { nvCentresAndOtherDefectQubitsLesson } from "./lessons/nv-centres-and-other-defect-qubits";
import { topologicalQubitsClaimsAndStatusLesson } from "./lessons/topological-qubits-claims-and-status";
import { cryogenicsAndDilutionRefrigeratorsLesson } from "./lessons/cryogenics-and-dilution-refrigerators";
import { controlElectronicsForQubitsLesson } from "./lessons/control-electronics-for-qubits";
import { t1T2AndDecoherenceLesson } from "./lessons/t1-t2-and-decoherence";
import { gateFidelityAndBenchmarkingLesson } from "./lessons/gate-fidelity-and-benchmarking";
import { readoutAndMeasurementErrorsLesson } from "./lessons/readout-and-measurement-errors";
import { theStabilizerFormalismLesson } from "./lessons/the-stabilizer-formalism";
import { repetitionCodeAndSteaneCodeLesson } from "./lessons/repetition-code-and-steane-code";
import { theSurfaceCodeLesson } from "./lessons/the-surface-code";
import { quantumChannelsAndKrausOperatorsLesson } from "./lessons/quantum-channels-and-kraus-operators";
import { entropyAndEntanglementMeasuresLesson } from "./lessons/entropy-and-entanglement-measures";
import { tensorNetworksLesson } from "./lessons/tensor-networks";
import { measurementBasedQuantumComputingLesson } from "./lessons/measurement-based-quantum-computing";
import { annealingVersusGateModelsLesson } from "./lessons/annealing-versus-gate-models";
import { errorMitigationMethodsLesson } from "./lessons/error-mitigation-methods";
import { resourceEstimationLesson } from "./lessons/resource-estimation";
import { qramAndDataLoadingLesson } from "./lessons/qram-and-data-loading";
import { variationalCircuitExpressivityLesson } from "./lessons/variational-circuit-expressivity";
import { qldpcCodesLesson } from "./lessons/qldpc-codes";
import { magicStatesAndDecodersLesson } from "./lessons/magic-states-and-decoders";
import { theQiskitTranspilerLesson } from "./lessons/the-qiskit-transpiler";
import { samplerAndEstimatorPrimitivesLesson } from "./lessons/sampler-and-estimator-primitives";
import { noiseModelsInSimulationLesson } from "./lessons/noise-models-in-simulation";
import { readingBackendCalibrationDataLesson } from "./lessons/reading-backend-calibration-data";
import { errorMitigationInPracticeLesson } from "./lessons/error-mitigation-in-practice";
import { testingQuantumCodeLesson } from "./lessons/testing-quantum-code";
import { otherSdksAndCloudServicesLesson } from "./lessons/other-sdks-and-cloud-services";
import { projectBellTestOnRealHardwareLesson } from "./lessons/project-bell-test-on-real-hardware";
import { projectGroverEndToEndLesson } from "./lessons/project-grover-end-to-end";
import { projectFactor15And21WithShorLesson } from "./lessons/project-factor-15-and-21-with-shor";
import { projectPhaseEstimationFromScratchLesson } from "./lessons/project-phase-estimation-from-scratch";
import { projectVqeForH2Lesson } from "./lessons/project-vqe-for-h2";
import { projectMaxCutWithQaoaLesson } from "./lessons/project-max-cut-with-qaoa";
import { projectStateVectorSimulatorInNumpyLesson } from "./lessons/project-state-vector-simulator-in-numpy";
import { projectSmallSurfaceCodeSimulationLesson } from "./lessons/project-small-surface-code-simulation";
import { projectBb84SimulationWithNoiseLesson } from "./lessons/project-bb84-simulation-with-noise";
import { howToReadAResearchPaperLesson } from "./lessons/how-to-read-a-research-paper";
import { judgingQuantumAdvantageClaimsLesson } from "./lessons/judging-quantum-advantage-claims";
import { faultTolerantResourceEstimateWorkedLesson } from "./lessons/fault-tolerant-resource-estimate-worked";
import { theSchrodingerEquationLesson } from "./lessons/the-schrodinger-equation";
import { theWavefunctionAndTheBornRuleLesson } from "./lessons/the-wavefunction-and-the-born-rule";
import { particleInABoxLesson } from "./lessons/particle-in-a-box";
import { theQuantumHarmonicOscillatorLesson } from "./lessons/the-quantum-harmonic-oscillator";
import { theHydrogenAtomLesson } from "./lessons/the-hydrogen-atom";
import { angularMomentumInQuantumMechanicsLesson } from "./lessons/angular-momentum-in-quantum-mechanics";
import { identicalParticlesAndSpinStatisticsLesson } from "./lessons/identical-particles-and-spin-statistics";
import { perturbationTheoryLesson } from "./lessons/perturbation-theory";
import { bellsTheoremLesson } from "./lessons/bells-theorem";
import { decoherenceAndTheQuantumToClassicalTransitionLesson } from "./lessons/decoherence-and-the-quantum-to-classical-transition";
import { blackbodyRadiationAndThePhotoelectricEffectLesson } from "./lessons/blackbody-radiation-and-the-photoelectric-effect";
import { atomicSpectraLesson } from "./lessons/atomic-spectra";
import { whyQuantumComputersMustBeSoColdLesson } from "./lessons/why-quantum-computers-must-be-so-cold";
import { theQuantumInternetExplainedSimplyLesson } from "./lessons/the-quantum-internet-explained-simply";
import { quantumSensingExplainedSimplyLesson } from "./lessons/quantum-sensing-explained-simply";
import { postQuantumCryptographyExplainedSimplyLesson } from "./lessons/post-quantum-cryptography-explained-simply";
import { quantumComputingInFinanceLesson } from "./lessons/quantum-computing-in-finance";
import { quantumComputingInMedicineAndChemistryLesson } from "./lessons/quantum-computing-in-medicine-and-chemistry";
import { theGlobalQuantumRaceUsChinaIndiaLesson } from "./lessons/the-global-quantum-race-us-china-india";
import { quantumStartupsExplainedLesson } from "./lessons/quantum-startups-explained";
import { quantumComputersVersusGpusLesson } from "./lessons/quantum-computers-versus-gpus";
import { commonQuantumMythsExplainedLesson } from "./lessons/common-quantum-myths-explained";

// Full lessons for the Learning Center, keyed by slug. Add each new lesson here.
export const lessons: Record<string, Lesson> = {
  "is-quantum-computing-real-or-hype": realOrHypeLesson,
  "will-quantum-computers-replace-classical-computers": replaceClassicalLesson,
  "can-you-learn-quantum-computing-without-physics": noPhysicsLesson,
  "india-national-quantum-mission-explained": indiaNqmLesson,
  "cirq-and-pennylane-introduction": cirqPennylaneLesson,
  "quantum-circuit-simulator-problems": simulatorProblemsLesson,
  "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom": hardwareCompareLesson,
  "how-to-start-a-quantum-computing-career": careerRoadmapLesson,
  "quantum-computing-careers-and-salary": careersSalaryLesson,
  "will-quantum-computers-break-bitcoin": bitcoinQuantumLesson,
  "post-quantum-cryptography-nist-standards": pqcLesson,
  "quantum-phase-estimation": qpeLesson,
  "simons-algorithm-explained": simonLesson,
  "hhl-algorithm-explained": hhlLesson,
  "quantum-amplitude-estimation-explained": qaeLesson,
  "quantum-walks-explained": walksLesson,
  "practice-set-foundations-math-qubits-gates": practiceFoundationsLesson,
  "practice-set-algorithms": practiceAlgorithmsLesson,
  "practice-set-hardware-physics-qiskit": practiceHardwareLesson,
  "variational-quantum-eigensolver": vqeLesson,
  "quantum-machine-learning-introduction": qmlLesson,
  "quantum-chemistry-introduction": chemistryLesson,
  "qaoa-quantum-approximate-optimization": qaoaLesson,
  "linear-algebra-for-quantum-computing": linearAlgebraLesson,
  "the-math-of-a-qubit": mathOfAQubitLesson,
  "multi-qubit-systems-tensor-products": tensorLesson,
  "qubit-types-at-a-glance": qubitTypesLesson,
  "a-tour-of-the-dictionary-and-glossary": dictionaryTourLesson,
  "classical-gates-and-circuits-recap": classicalGatesRecapLesson,
  "a-short-history-of-quantum-computing": historyLesson,
  "reading-a-quantum-computing-paper-abstract": readingAbstractLesson,
  "quantum-applications-map": applicationsMapLesson,
  "units-scales-and-numbers": unitsScalesLesson,
  "what-quantum-computers-are-bad-at": badAtLesson,
  "quantum-advantage-vs-supremacy": advantageVsSupremacyLesson,
  "the-nisq-era": nisqEraLesson,
  "kinds-of-quantum-speedup": kindsOfSpeedupLesson,
  "circuit-model-overview": circuitModelLesson,
  "the-bloch-sphere": blochSphereLesson,
  "the-computational-basis": computationalBasisLesson,
  "measurement-basics": measurementBasicsLesson,
  "quantum-vs-probabilistic-computing": quantumVsProbabilisticLesson,
  "no-cloning-theorem": noCloningLesson,
  "numpy-for-quantum-computing": numpyQuantumLesson,
  "fourier-series-introduction": fourierSeriesLesson,
  "modular-arithmetic": modularLesson,
  "big-o-and-complexity-basics": bigOLesson,
  "reversible-computation": reversibleLesson,
  "binary-numbers-and-boolean-logic": binaryBooleanLesson,
  "trigonometry-for-rotations": trigRotationsLesson,
  "kronecker-products-by-hand": kroneckerLesson,
  "change-of-basis": changeOfBasisLesson,
  "unitary-and-hermitian-matrices": unitaryHermitianLesson,
  "dirac-notation": diracLesson,
  "eigenvalues-and-eigenvectors": eigenLesson,
  "matrices-as-operators": matricesLesson,
  "vectors-and-inner-products": vectorsLesson,
  "probability-and-random-variables-for-quantum-computing": probabilityLesson,
  "eulers-formula-and-phase": eulerPhaseLesson,
  "complex-numbers-and-the-unit-circle": complexNumbersLesson,
  "what-is-quantum-computing": whatIsQcLesson,
  "what-is-a-qubit": whatIsQubitLesson,
  "bit-vs-qubit": bitVsQubitLesson,
  "superposition": superpositionLesson,
  "entanglement": entanglementLesson,
  "quantum-gates": gatesLesson,
  "quantum-algorithms": algorithmsLesson,
  "shors-algorithm": shorLesson,
  "grovers-algorithm": groverLesson,
  "quantum-error-correction": qecLesson,
  "quantum-hardware": hardwareLesson,
  "quantum-complexity-theory": complexityLesson,
  "density-matrices-mixed-states": densityLesson,
  "quantum-simulation-deep-dive": simulationLesson,
  "adiabatic-quantum-computing": adiabaticLesson,
  "quantum-networking-fundamentals": networkingLesson,
  "path-to-fault-tolerance": pathLesson,
  "your-first-qiskit-circuit": firstQiskitLesson,
  "reading-a-quantum-circuit-diagram": readingCircuitsLesson,
  "common-beginner-mistakes": mistakesLesson,
  "choosing-your-first-quantum-framework": frameworkLesson,
  "from-simulator-to-real-hardware": simToHardwareLesson,
  "quantum-teleportation-lesson": teleportLesson,
  "quantum-cryptography-lesson": cryptoLesson,
  "quantum-algorithm-design-patterns": patternsLesson,
  "practice-problem-set": practiceLesson,
  "what-is-quantum-mechanics": whatIsQmLesson,
  "wave-particle-duality-double-slit": duplexLesson,
  "schrodingers-cat-and-measurement": catLesson,
  "uncertainty-principle": uncertaintyLesson,
  "quantum-tunnelling": tunnelLesson,
  "spin-and-stern-gerlach": spinLesson,
  "quantum-interpretations": interpLesson,
  "quantum-physics-in-daily-life": dailyLifeLesson,
  "quantum-computing-explained-simply": simplyLesson,
  "quantum-computing-stocks-explained": stocksLesson,
  "quantum-books-and-resources": booksLesson,
  "qiskit-grovers-algorithm": qiskitGroverLesson,
  "qiskit-deutsch-jozsa-bernstein-vazirani": qiskitDjBvLesson,
  "qiskit-quantum-fourier-transform": qiskitQftLesson,
  "cost-of-a-quantum-computer": costQcLesson,
  "why-we-need-quantum-computers": whyNeedQcLesson,
  "how-a-quantum-computer-works": howQcWorksLesson,
  "pauli-gates": pauliGatesLesson,
  "the-hadamard-gate": hadamardGateLesson,
  "phase-gates-s-and-t": phaseGatesLesson,
  "rotation-gates": rotationGatesLesson,
  "measurement-in-other-bases": otherBasesLesson,
  "cnot-and-controlled-gates": cnotControlledLesson,
  "toffoli-and-fredkin-gates": toffoliFredkinLesson,
  "the-clifford-group": cliffordGroupLesson,
  "bell-states-and-the-chsh-test": bellChshLesson,
  "swap-and-iswap": swapIswapLesson,
  "universal-gate-sets": universalGateSetsLesson,
  "ghz-and-w-states": ghzWLesson,
  "interference-in-circuits": interferenceCircuitsLesson,
  "phase-kickback": phaseKickbackLesson,
  "circuit-identities-and-simplification": circuitIdentitiesLesson,
  "gate-decomposition": gateDecompositionLesson,
  "the-solovay-kitaev-idea": solovayKitaevLesson,
  "deutsch-jozsa-algorithm": deutschJozsaAlgorithmLesson,
  "bernstein-vazirani-algorithm": bernsteinVaziraniAlgorithmLesson,
  "quantum-fourier-transform": quantumFourierTransformLesson,
  "amplitude-amplification": amplitudeAmplificationLesson,
  "quantum-counting": quantumCountingLesson,
  "fixed-point-quantum-search": fixedPointQuantumSearchLesson,
  "hidden-subgroup-problem": hiddenSubgroupProblemLesson,
  "discrete-logarithms-on-a-quantum-computer": discreteLogarithmsLesson,
  "quantum-monte-carlo-speedups": quantumMonteCarloSpeedupsLesson,
  "linear-combination-of-unitaries": linearCombinationOfUnitariesLesson,
  "qubitization-and-hamiltonian-simulation": qubitizationLesson,
  "quantum-singular-value-transformation": quantumSingularValueTransformationLesson,
  "superconducting-qubits": superconductingQubitsLesson,
  "the-transmon-qubit": theTransmonQubitLesson,
  "trapped-ion-qubits": trappedIonQubitsLesson,
  "neutral-atom-qubits": neutralAtomQubitsLesson,
  "photonic-qubits": photonicQubitsLesson,
  "spin-qubits-in-silicon": spinQubitsInSiliconLesson,
  "nv-centres-and-other-defect-qubits": nvCentresAndOtherDefectQubitsLesson,
  "topological-qubits-claims-and-status": topologicalQubitsClaimsAndStatusLesson,
  "cryogenics-and-dilution-refrigerators": cryogenicsAndDilutionRefrigeratorsLesson,
  "control-electronics-for-qubits": controlElectronicsForQubitsLesson,
  "t1-t2-and-decoherence": t1T2AndDecoherenceLesson,
  "gate-fidelity-and-benchmarking": gateFidelityAndBenchmarkingLesson,
  "readout-and-measurement-errors": readoutAndMeasurementErrorsLesson,
  "the-stabilizer-formalism": theStabilizerFormalismLesson,
  "repetition-code-and-steane-code": repetitionCodeAndSteaneCodeLesson,
  "the-surface-code": theSurfaceCodeLesson,
  "quantum-channels-and-kraus-operators": quantumChannelsAndKrausOperatorsLesson,
  "entropy-and-entanglement-measures": entropyAndEntanglementMeasuresLesson,
  "tensor-networks": tensorNetworksLesson,
  "measurement-based-quantum-computing": measurementBasedQuantumComputingLesson,
  "annealing-versus-gate-models": annealingVersusGateModelsLesson,
  "error-mitigation-methods": errorMitigationMethodsLesson,
  "resource-estimation": resourceEstimationLesson,
  "qram-and-data-loading": qramAndDataLoadingLesson,
  "variational-circuit-expressivity": variationalCircuitExpressivityLesson,
  "qldpc-codes": qldpcCodesLesson,
  "magic-states-and-decoders": magicStatesAndDecodersLesson,
  "the-qiskit-transpiler": theQiskitTranspilerLesson,
  "sampler-and-estimator-primitives": samplerAndEstimatorPrimitivesLesson,
  "noise-models-in-simulation": noiseModelsInSimulationLesson,
  "reading-backend-calibration-data": readingBackendCalibrationDataLesson,
  "error-mitigation-in-practice": errorMitigationInPracticeLesson,
  "testing-quantum-code": testingQuantumCodeLesson,
  "other-sdks-and-cloud-services": otherSdksAndCloudServicesLesson,
  "project-bell-test-on-real-hardware": projectBellTestOnRealHardwareLesson,
  "project-grover-end-to-end": projectGroverEndToEndLesson,
  "project-factor-15-and-21-with-shor": projectFactor15And21WithShorLesson,
  "project-phase-estimation-from-scratch": projectPhaseEstimationFromScratchLesson,
  "project-vqe-for-h2": projectVqeForH2Lesson,
  "project-max-cut-with-qaoa": projectMaxCutWithQaoaLesson,
  "project-state-vector-simulator-in-numpy": projectStateVectorSimulatorInNumpyLesson,
  "project-small-surface-code-simulation": projectSmallSurfaceCodeSimulationLesson,
  "project-bb84-simulation-with-noise": projectBb84SimulationWithNoiseLesson,
  "how-to-read-a-research-paper": howToReadAResearchPaperLesson,
  "judging-quantum-advantage-claims": judgingQuantumAdvantageClaimsLesson,
  "fault-tolerant-resource-estimate-worked": faultTolerantResourceEstimateWorkedLesson,
  "the-schrodinger-equation": theSchrodingerEquationLesson,
  "the-wavefunction-and-the-born-rule": theWavefunctionAndTheBornRuleLesson,
  "particle-in-a-box": particleInABoxLesson,
  "the-quantum-harmonic-oscillator": theQuantumHarmonicOscillatorLesson,
  "the-hydrogen-atom": theHydrogenAtomLesson,
  "angular-momentum-in-quantum-mechanics": angularMomentumInQuantumMechanicsLesson,
  "identical-particles-and-spin-statistics": identicalParticlesAndSpinStatisticsLesson,
  "perturbation-theory": perturbationTheoryLesson,
  "bells-theorem": bellsTheoremLesson,
  "decoherence-and-the-quantum-to-classical-transition": decoherenceAndTheQuantumToClassicalTransitionLesson,
  "blackbody-radiation-and-the-photoelectric-effect": blackbodyRadiationAndThePhotoelectricEffectLesson,
  "atomic-spectra": atomicSpectraLesson,
  "why-quantum-computers-must-be-so-cold": whyQuantumComputersMustBeSoColdLesson,
  "the-quantum-internet-explained-simply": theQuantumInternetExplainedSimplyLesson,
  "quantum-sensing-explained-simply": quantumSensingExplainedSimplyLesson,
  "post-quantum-cryptography-explained-simply": postQuantumCryptographyExplainedSimplyLesson,
  "quantum-computing-in-finance": quantumComputingInFinanceLesson,
  "quantum-computing-in-medicine-and-chemistry": quantumComputingInMedicineAndChemistryLesson,
  "the-global-quantum-race-us-china-india": theGlobalQuantumRaceUsChinaIndiaLesson,
  "quantum-startups-explained": quantumStartupsExplainedLesson,
  "quantum-computers-versus-gpus": quantumComputersVersusGpusLesson,
  "common-quantum-myths-explained": commonQuantumMythsExplainedLesson,
};

function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

// The root layout adds " | QuantumAtlas" through its title template, so the title here must not.
export function lessonMetadata(slug: string): Metadata {
  const l = lessons[slug];
  if (!l) return {};
  return {
    title: l.seoTitle,
    description: clip(l.description),
    alternates: { canonical: `/learn/${l.slug}` },
  };
}
