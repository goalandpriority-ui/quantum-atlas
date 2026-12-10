# Dictionary to 400 terms: the 271 new terms

Goal from `docs/MASTER_PLAN.md` (Targets table): 400 dictionary terms. On 9 Dec 2026 the dictionary had 129 terms,
all with full entries, so 271 new terms are needed. This file is the working list.

Rules for every new term are in `/CLAUDE.md`: 1,500–2,500 words, worked examples with checked numbers,
no copied text, and no repeat of an existing lesson, lab guide or /algorithms page. Batches of about 10,
a few days apart.

Sources (owner decision, 9 Dec 2026, from batch 25 on): every cited paper or page is opened before it is cited
(arXiv is reachable through the `quantum-atlas` cloud environment) and linked with "opened <date>". No new
"cited from memory" labels: a claim whose source cannot be opened is left out. Batches 1–24 still carry
about 993 "cited from memory" labels in 271 files; the owner will have them verified or removed after the
dictionary reaches 400.

How the list was made: 319 candidates were drafted, checked against the 129 existing terms and the 63
/algorithms pages (no clashes), and 48 were dropped because an existing page already covers them
(for example Qiskit, Cirq and PennyLane have /frameworks pages; double-slit, interpretations and the India
mission have lessons), or because they could not honestly reach 1,500 words on their own (trace, energy level).

Code: each new term is one file in `lib/content/dictionaryNew/`, listed in `lib/content/dictionaryNew/index.ts`.

| Batch | Terms | Status |
|---|---|---|
| 14 | complex-number, inner-product, outer-product, orthonormal-basis, computational-basis, hermitian-operator, projector, commutator, spectral-theorem, matrix-exponential (Math Foundations) | ✅ Done 9 Dec (PR #14) |
| 15 | pure-state, mixed-state, purity, von-neumann-entropy, schmidt-decomposition, purification, trace-distance, kraus-operators, quantum-channel, cptp-map (Math Foundations) | ✅ Done 9 Dec (PR #15) |
| 16 | povm, bloch-vector, pauli-group, pauli-transfer-matrix, choi-matrix, stinespring-dilation, wave-function, weak-measurement, quantum-non-demolition-measurement, quantum-zeno-effect (Math Foundations / Core Principles) | ✅ Done 9 Dec (PR #16) |
| 17 | spin, pauli-exclusion-principle, fermion, boson, quantum-contextuality, kochen-specker-theorem, epr-paradox, local-hidden-variables, quantum-nonlocality, quantum-steering (Core Principles) | ✅ Done 9 Dec (PR #17) |
| 18 | entanglement-witness, concurrence, entanglement-entropy, monogamy-of-entanglement, quantum-discord, no-deleting-theorem, no-signalling-theorem, quantum-coherence, dephasing, amplitude-damping (Core Principles) | ✅ Done 9 Dec (PR #18) |
| 19 | depolarizing-channel, thermal-state, ground-state, quantum-harmonic-oscillator, coherent-state, squeezed-state, fock-state, rabi-oscillation, ramsey-interferometry, spin-echo (Core Principles) | ✅ Done 9 Dec (PR #19) |
| 20 | adiabatic-theorem, berry-phase, heisenberg-picture, rotating-wave-approximation, lindblad-master-equation, time-evolution-operator, s-gate, controlled-z-gate, iswap-gate, fredkin-gate (Core Principles / Gates & Circuits) | ✅ Done 9 Dec (PR #20) |
| 21 | molmer-sorensen-gate, cross-resonance-gate, euler-angle-decomposition, kak-decomposition, solovay-kitaev-theorem, t-count, measurement-based-quantum-computing, cluster-state, graph-state, mid-circuit-measurement (Gates & Circuits) | ✅ Done 9 Dec (PR #21) |
| 22 | classical-feedforward, qubit-reset, controlled-unitary, multi-controlled-gate, reversible-computing, uncomputation, gate-teleportation, magic-state, stabilizer-state, gottesman-knill-theorem (Gates & Circuits) | ✅ Done 9 Dec (PR #22) |
| 23 | pauli-frame, dynamical-decoupling, composite-pulse, drag-pulse, virtual-z-gate, native-gate-set, circuit-cutting, qubit-routing, optimal-control, phase-flip-code (Gates & Circuits / Error Correction) | ✅ Done 9 Dec (PR #23) |
| 24 | shor-code, steane-code, five-qubit-code, css-code, color-code, toric-code, repetition-code, bacon-shor-code, bosonic-code, concatenated-code (Error Correction) | ✅ Done 9 Dec (PR #24) |
| 25 | logical-operator, stabilizer-generator, minimum-weight-perfect-matching, union-find-decoder, erasure-error, erasure-conversion, biased-noise, transversal-gate, eastin-knill-theorem, flag-qubit (Error Correction) | ✅ Done 9 Dec (PR #25) |
| 26 | measurement-error, correlated-errors, error-budget, pseudo-threshold, quantum-memory-break-even, magic-state-cultivation, circuit-level-noise, knill-laflamme-conditions, quantum-hamming-bound, subsystem-code (Error Correction) | ✅ Done 9 Dec (PR #26) |
| 27 | floquet-code, real-time-decoding, leakage-reduction-unit, fluxonium, flux-qubit, charge-qubit, josephson-junction, squid, tunable-coupler, readout-resonator (Error Correction / Hardware & Errors) | ✅ Done 9 Dec (PR #27) |
| 28 | dispersive-readout, purcell-filter, josephson-parametric-amplifier, quasiparticle-poisoning, two-level-system-defects, anharmonicity, frequency-collision, flux-noise, charge-noise, paul-trap (Hardware & Errors) | ✅ Done 9 Dec (PR #28) |
| 29 | ion-shuttling, laser-cooling, sideband-cooling, magneto-optical-trap, hyperfine-qubit, rydberg-blockade, atom-rearrangement, single-photon-source, single-photon-detector, beam-splitter (Hardware & Errors) | ✅ Done 9 Dec (PR #29) |
| 30 | linear-optical-quantum-computing, fusion-based-quantum-computing, hong-ou-mandel-effect, spontaneous-parametric-down-conversion, quantum-dot, singlet-triplet-qubit, majorana-zero-mode, nuclear-spin-qubit, nmr-quantum-computing, cryogenic-wiring (Hardware & Errors) | ✅ Done 9 Dec (PR #30) |
| 31 | qubit-calibration, spam-errors, coherent-error, non-markovian-noise, noise-spectroscopy, modular-quantum-computer, microwave-to-optical-transduction, heavy-hex-lattice, gate-set-tomography, quantum-process-tomography (Hardware & Errors / Benchmarks & Metrics) | ✅ Done 9 Dec (PR #31) |
| 32 | cycle-benchmarking, layer-fidelity, clops, mirror-circuits, interleaved-randomized-benchmarking, diamond-norm, process-fidelity, quantum-utility, resource-estimation, bpp (Benchmarks & Metrics / Complexity & Theory) | ✅ Done 9 Dec (PR #32) |
| 33 | np-complete, qma, postbqp, query-complexity, hidden-subgroup-problem, period-finding, discrete-logarithm-problem, integer-factorization, oracle-separation, sampling-complexity (Complexity & Theory) | ✅ Done 9 Dec (PR #33) |
| 34 | dequantization, quantum-inspired-algorithm, hamiltonian-simulation, block-encoding, qubitization, rsa, elliptic-curve-cryptography, diffie-hellman, ml-kem, ml-dsa (Complexity & Theory / Cryptography & Communication) | ✅ done: dequantization, quantum-inspired-algorithm, hamiltonian-simulation, block-encoding, qubitization 9 Dec (PR #34); rsa, elliptic-curve-cryptography, diffie-hellman, ml-kem, ml-dsa 10 Dec (batch 41, PR #35) from NIST FIPS/IR/CSWP, RFCs and original papers |
| 35 | slh-dsa, fn-dsa, crypto-agility, hybrid-key-exchange, cryptographically-relevant-quantum-computer, decoy-state, mdi-qkd, cv-qkd, twin-field-qkd, satellite-qkd (Cryptography & Communication) | ✅ done: decoy-state, mdi-qkd, cv-qkd, twin-field-qkd, satellite-qkd, cryptographically-relevant-quantum-computer 9 Dec (PR #34); slh-dsa, fn-dsa, crypto-agility, hybrid-key-exchange 10 Dec (batch 41, PR #35) |
| 36 | quantum-money, blind-quantum-computing, quantum-memory, entanglement-distillation, heralded-entanglement, quantum-frequency-conversion, entanglement-distribution, atomic-clock, quantum-magnetometer, quantum-gravimeter (Cryptography & Communication / Sensing & Metrology) | ✅ done 9 Dec (PR #34); sensing terms filed under Applications, matching quantum-sensing |
| 37 | quantum-imaging, quantum-illumination, heisenberg-limit, standard-quantum-limit, shot-noise, quantum-fisher-information, mach-zehnder-interferometer, openqasm, qir, stim (Sensing & Metrology / Software & Tools) | ✅ done 9 Dec (PR #34): sources are arXiv papers, GitHub/PyPI pages opened 9 Dec; Stim, openqasm3 and pyqir actually run |
| 38 | state-vector-simulator, tensor-network-simulator, stabilizer-simulator, matrix-product-state, quantum-compiler, circuit-optimization, noise-model, shots, expectation-value, parameter-shift-rule (Software & Tools) | ✅ done 10 Dec (PR #34): arXiv papers opened 9 Dec; Qiskit, Qiskit Aer, Stim and opt_einsum examples actually run |
| 39 | quantum-optimization, qubo, ising-model, hubbard-model, heisenberg-model, spin-glass, quantum-phase-transition, time-crystal, quantum-scrambling, eigenstate-thermalization (Applications) | ✅ done 10 Dec: 19 arXiv papers opened 10 Dec; QAOA, exact-diagonalisation, Rydberg-sweep, Floquet and OTOC examples run as QuantumAtlas NumPy/SciPy simulations |
| 40 | lattice-gauge-theory-simulation, amplitude-encoding, angle-encoding, feature-map, data-re-uploading, quantum-neural-network, quantum-reservoir-computing, fault-tolerant-quantum-computer, early-fault-tolerance, quantum-roadmap, logical-gate (Applications / Industry & Era) | ✅ |
