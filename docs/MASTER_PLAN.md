# QuantumAtlas Master Plan: from learning site to quantum encyclopedia

Source: "QuantumAtlas Master Plan" PDF (4 Dec 2026). Rules for writing are in `/CLAUDE.md`.

**Decision (8 Dec 2026):** finish this whole plan first, then re-apply for AdSense
(rejected earlier for thin content and copied content). Work one step at a time.

## Progress tracker

Update this table in the same commit as the work. "Today" counts were from the PDF
(4 Dec 2026) unless a later date is shown.

| # | Step | Status |
|---|------|--------|
| 0 | Wire all labs into nav, sitemap, search; fix broken lab pages | ✅ Done (PR #1, 8 Dec) |
| 1 | Content audit: word count of every page, list thin (<1,000) and copy-risk pages | ✅ Done (8 Dec), see Audit below |
| 1b | Delete 20 dead `/research/*` folders that render 404, fix the 5 links to them | ✅ Done 8 Dec: 20 folders removed; links repointed to /migration-timeline-lab (3), Havlíček kernel paper + /quantum-kernel-lab (1), Fowler surface codes paper (1) |
| 1c | Technical SEO after the 11 Dec AdSense "low value content" rejection: root layout no longer sets `canonical: "/"` for every page (only the homepage does), removed the doubled " \| QuantumAtlas" title suffix from 117 page files, added `vercel.json` so only `[deploy]` commits and merged PRs deploy | ✅ Done (PR #39, 11 Dec); 59 more titles that added the suffix through `${SITE_NAME}` fixed in the noindex PR |
| 1d | Noindex and drop from the sitemap (pages stay for visitors): 16 app/game pages (badges, daily challenge, search, quiz, games, roadmap, /tracks index, certification hub/exam/certificate, quiz hub and the three visual pages), /news and its topic and country pages, job country and role pages, interview subpages. List in `lib/seo/noindex.ts`; a page leaves it once it has enough original text | ✅ Done (PR #40, 11 Dec) |
| 1e | Merge thin series, batch 1: the 17 one-gate pages and 13 one-example pages under /circuit-builder are now two full pages (/circuit-builder/gates and /circuit-builder/examples) with an anchor per item; old URLs 301 there (`next.config.mjs`), links across the site point to the anchors, sitemap drops the 30 URLs. Gate sections link to the matching dictionary entry. Per the owner's 11 Dec rule, each merged page is over 5,000 words with a guide and a references list of sources opened on 11 Dec (nothing cited from memory) | ✅ Done (PR #41, 11 Dec) |
| 1f | Merge thin series, batch 2: the 23 /hype-cycle/[slug] pages are now full sections on /hype-cycle with an anchor each; old URLs 301 there, site links point to the anchors, sitemap drops the 23 URLs. Every entry's sources were replaced with opened URLs (the unsourced "read the current version" lines are gone), claims that could not be sourced were reworded or removed, the unsourced "earlier technology booms" box was removed, a sourced guide (case studies on how advantage claims are tested, hardware numbers, kinds of dates, corrections) and a references list were added, and the phase counts were removed. Fixed: Pan and Zhang author names, NIST IR 8547 final wording. Page is over 5,000 words | ✅ Done (PR #42, 11 Dec) |
| 1g | Merge thin series, batch 3: the 24 /industry-readiness/[slug] pages are now full sector assessments on /industry-readiness with an anchor each; old URLs 301 there, the explorer links to the anchors, sitemap drops the 24 URLs. Every sector now lists opened sources, unsourced claims were reworded to what those sources say, a sourced guide (security first, where computing fits, hardware today, sensing, running a pilot, reading vendor claims, public programmes) and a references list were added, and the industry counts were removed from the title, intro, stage cards and explorer. Page is over 5,000 words | ✅ Done (PR #44, 11 Dec) |
| 1h | Merge thin series, batch 4: the 20 /pop-culture/[slug] pages are now one fact-check page on /pop-culture with an anchor each; old URLs 301 there and the sitemap drops them. Every plot detail and expert comment is tied to a source that was opened (the old "written from memory" notes are gone), claims we could not source were removed or reworded, a sourced guide (how to read the checks, the word quantum, superposition and decoherence, entanglement, many-worlds, real machines, checking a film yourself) and a references list were added, and the count boxes were removed. Page is over 5,000 words | ✅ Done (PR #45, 11 Dec) |
| 1i | Merge thin series, batch 5: the 7 /frameworks/compare/[pair] pages are now one comparison page on /frameworks/compare with an anchor per pair; old URLs 301 there, the frameworks pages link to the anchors, and the page is added to the sitemap. Every pair cites the frameworks' own documentation, a sourced guide (moving circuits, compilation, simulation memory, hardware access, resource estimation, licences, installing) was added, all seven Bell-state examples were run on 11 Dec with the versions listed on the page (the Q# example was broken and is fixed), and a bit-order test was added. Page is over 5,000 words | ✅ Done (PR #46, 11 Dec) |
| 1j | Dictionary references, batch 1 (11 Dec): owner rule "reference irukanum, cited from memory iruka koodadhu" (no 5,000-word rule for dictionary entries). 30 core entries (qubit to Bell inequality) now cite only papers and pages opened on 11 Dec; claims the sources do not support were reworded, and QuantumAtlas calculations are labelled as such. About 200 more entry files still carry "cited from memory" lines | ✅ Done (PR #47, 12 Dec) |
| 1k | Dictionary references, batch 2 (12 Dec): same owner rule. 30 more entries (amplitude to fault tolerance: notation, phase, fidelity, GHZ and W states, oracle algorithms, Grover, Shor, QFT, phase estimation, BQP, speedup and supremacy claims, Pauli errors and the basic error-correction terms) now cite only papers and pages opened on 12 Dec. Claims the sources did not support were reworded or cut (for example the Mermin naming, the 'named after Dür' line and the unsourced platform list for large GHZ states). About 63 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory' sources. | ✅ Done (PR #48, 12 Dec) |
| 1l | Dictionary references, batch 3 (12 Dec): same owner rule. 20 more entries (algorithmic qubits to lattice-based cryptography: benchmarks, ansätze and barren plateaus, BB84, cat and GKP qubits, circuit depth, classical shadows, coherence, XEB, crosstalk, cryo-CMOS, decoders, dilution refrigerators, entanglement swapping, gate fidelity, harvest-now-decrypt-later, hybrid computing, lattice cryptography) now cite only papers and pages opened on 12 Dec. Unsupported lines were reworded or cut (for example the coherence-time ranges, the Gooseberry line and the cooling-power figures, now taken from one measured system). About 43 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory' sources. Note: Vercel disabled the site on 12 Dec (Hobby usage limit); the owner chose to wait about 30 days, so merged work goes live when Vercel reopens. | ✅ Done (PR #49, 12 Dec) |
| 1m | Dictionary references, batch 4 (12 Dec): same owner rule. 10 more entries (lattice surgery to QAOA: Litinski's surface-code papers, leakage benchmarking and DRAG, erasure conversion, Rydberg C₆, NV-centre constants, optical tweezers, fibre loss, post-quantum key and signature sizes, the end of Qiskit Pulse, QAOA ratios). Each from-memory source replaced with an opened paper, standard or official page; unsupported figures reworded. About 33 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory'. The site stays offline until Vercel lifts the Hobby limit (about 11 Jan). | ✅ Done (PR #50, 12 Dec) |
| 1n | Dictionary references, batch 5 (12 Dec): same owner rule. 10 more entries (QCCD to quantum random number generators: QCCD ion species, 2D code bounds and hypergraph-style qLDPC codes, annealing benchmarks, chemical accuracy, cloud providers, virtual distillation, satellite entanglement and network teleportation, BB84 and the PLOB bound, detector blinding, the NCSC position on QKD, learning from experiments, certified randomness and min-entropy). One unsupported sentence about smartphone QRNG chips removed. About 23 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory'. | ✅ Done (PR #51, 12 Dec) |
| 1o | Dictionary references, batch 6 (12 Dec): same owner rule. 7 more entries (quantum repeater, SDK, sensing, simulator, state tomography, tunnelling, quantum walk): repeater generations, Qiskit bit ordering, OpenQASM 3, sensing definitions and LIGO squeezing, maximum-likelihood tomography, the 2016 annealing study and the 2025 Nobel Prize, and the quantum-walk algorithm papers. The Ambegaokar–Baratoff example was replaced by the E_J relation from Krantz et al. About 16 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory'. | ✅ Done (PR #52, 12 Dec) |
| 1p | Dictionary references, batch 7 (12 Dec): same owner rule. 5 more entries (qubit connectivity, qudit, random circuit sampling, randomized benchmarking, readout error): the heavy-hex rationale, NP-hardness of qubit routing on a line, SABRE, the trapped-ion qudit processor and the qutrit-assisted Toffoli, the Zuchongzhi and 67-qubit RCS runs, the RB decay model and interleaved formula, gates per Clifford, and measured Sycamore readout errors. About 11 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory'. | ✅ Done (PR #53, 12 Dec) |
| 1q | Dictionary references, batch 8 (12 Dec): same owner rule. 4 more entries (spin qubit, superconducting qubit, transmon, transpilation): Kane's donor proposal, ²⁹Si enrichment and the Veldhorst coherence times, silicon qubits at 1.5 K, two-qubit gate times and the coherence history from the Kjaergaard review, tantalum transmons above 0.3 ms, DRAG, and Qiskit's transpiler stages and optimisation levels. About 7 dictionaryDeep files and 110 dictionaryNew files still carry 'cited from memory'. | ✅ Done (PR #54, 12 Dec) |
| 1r | Dictionary references, batch 9 (12 Dec): same owner rule. The last 7 deep entries (Rydberg state, topological qubit, trapped-ion qubit, trusted node, uncertainty principle, variational quantum algorithm, variational quantum eigensolver): the measured rubidium quantum defect, Rydberg scaling laws and lifetimes, ion-qubit splittings and coherence times, China's trusted-relay network and the 2024 joint agency position on QKD, entropic and error–disturbance relations with the neutron test, parameter-shift gradients, the 2021 Majorana retraction, the 2025 Microsoft claim and simulated non-Abelian anyons. Every dictionaryDeep entry now has opened sources only. | ✅ Done (PR #55, 12 Dec) |
| 1s | Dictionary references, second set, batch 1 (12 Dec): same owner rule for the 110 entries in lib/content/dictionaryNew. 10 entries (Pauli group, projector, pure state, Bloch vector, commutator, inner product, outer product, Hermitian operator, spectral theorem, matrix exponential): opened sources replace textbook and paper citations given from memory, including the Childs et al. Trotter error theory, the open-access Axler text and the SciPy expm notes. | 🔶 PR open (12 Dec) |
| 2 | Fix thin pages: expand, merge or remove, in batches of 8–10 | ⬜ |
| 3 | Upload the 5 built calculators (QAOA depth, phase estimation precision, readout correction, Trotter error, photon energy and bandgap) | ✅ Already live (`calculatorsExtra.ts`), found 8 Dec |
| 3b | **Dictionary full entries** (decided 8 Dec: build full detailed pages section by section, no Search Console step). Format: `lib/content/dictionaryDeep/<slug>.ts`. Batch 1 done (PR): qubit, superposition, entanglement, bloch-sphere, measurement-collapse, quantum-gate, hadamard-gate, cnot-gate, decoherence, t1-t2-times (1,879–3,332 words each). Batch 2 done: pauli-gates, t-gate, rotation-gate, toffoli-gate, swap-gate, bell-state, no-cloning-theorem, quantum-interference, density-matrix, born-rule (1,691–2,087 words each). Batch 3 done: hilbert-space, tensor-product, unitary-operator, eigenstate, hamiltonian, quantum-circuit, universal-gate-set, clifford-group, quantum-teleportation, bell-inequality (1,601–2,136 words each). Batch 4 done (error correction): quantum-error-correction, bit-flip-code, stabilizer-code, surface-code, logical-qubit, code-distance, threshold-theorem, syndrome-measurement, fault-tolerance, decoder (1,502–1,795 words each). Batch 5 done (algorithm building blocks and states): phase-kickback, quantum-oracle, amplitude-amplification, relative-phase, global-phase, dirac-notation, ghz-state, w-state, bqp, quantum-speedup (1,501–1,735 words each). Note: shors-algorithm, grovers-algorithm, quantum-fourier-transform, quantum-phase-estimation, deutsch-jozsa-algorithm, variational-quantum-eigensolver and qaoa already have deep /algorithms pages; their dictionary entries should become short definitions linking there, not duplicates . Batch 6 done (hardware): superconducting-qubit, transmon, trapped-ion-qubit, neutral-atom-qubit, photonic-qubit, spin-qubit, nitrogen-vacancy-center, dilution-refrigerator, gate-fidelity, readout-error (1,520–1,731 words each; modality-level physics, no device-specific specs). Batch 7 done (crypto/communication/sensing): quantum-key-distribution, post-quantum-cryptography, harvest-now-decrypt-later, lattice-based-cryptography, quantum-repeater, entanglement-swapping, quantum-internet, trusted-node, quantum-random-number-generator, quantum-sensing (1,545–1,771 words each; bb84-protocol skipped because /algorithms/bb84-protocol covers it; NIST pages unreachable from the build environment, so PQC sizes are labelled from memory). Batch 8 done (benchmarks and error metrics): coherence-time, crosstalk, leakage-error, randomized-benchmarking, cross-entropy-benchmarking, quantum-volume, algorithmic-qubits, logical-error-rate, qubit-connectivity, circuit-depth (1,552–1,773 words each; angles kept distinct from the RB/QV/RCS lab guides and from the decoherence, code-distance and quantum-circuit entries; algorithmic-qubits labelled as a vendor-defined metric). Batch 9 done (NISQ and near-term methods): nisq, quantum-supremacy, quantum-advantage, variational-quantum-algorithm, ansatz, barren-plateau, hybrid-quantum-classical, classical-shadow, transpilation, pulse-level-control (1,535–1,661 words each; quantum-error-mitigation and random-circuit-sampling held back because /algorithms/quantum-error-mitigation and the RCS lab guides already cover them; worked examples kept distinct from the variational guides). Batch 10 done (hardware and fault tolerance): rydberg-state, optical-tweezers, qccd-architecture, cat-qubit, gkp-qubit, topological-qubit, cryo-cmos, ancilla-qubit, magic-state-distillation, qldpc-code (1,526–1,795 words each; worked examples kept distinct from the neutral-atom, trapped-ion and T-gate entries; Microsoft Majorana and AWS Ocelot statements labelled as company claims, cited from memory). Batch 11 done (physics basics and applications): schrodinger-equation, uncertainty-principle, quantum-tunneling, quantum-annealing, quantum-simulator, quantum-chemistry-simulation, quantum-machine-learning, quantum-walk, quantum-cloud-computing, quantum-sdk (1,510–1,748 words each; examples kept distinct from the matching lessons and lab guides; cloud prices are placeholders, not real prices) Batch 12 done (maths, measurement and error terms): amplitude, observable, eigenvalue, partial-trace, pauli-errors, lattice-surgery, quantum-state-fidelity, quantum-state-tomography, qudit, quantum-error-mitigation (1,523–1,906 words each; examples kept distinct from the eigenstate, Hamiltonian, density-matrix and error-correction entries and from the /algorithms error-mitigation page; lattice-surgery CNOT protocol checked by simulation). Recount 8 Dec: the dictionary has 129 terms, not 130. Left: random-circuit-sampling, bb84-protocol and the 7 algorithm terms (shors-algorithm, grovers-algorithm, quantum-fourier-transform, quantum-phase-estimation, deutsch-jozsa-algorithm, variational-quantum-eigensolver, qaoa), which need angles that do not repeat their /algorithms pages Batch 13 done (algorithms and protocols, completes the dictionary): random-circuit-sampling, bb84-protocol, shors-algorithm, grovers-algorithm, quantum-fourier-transform, quantum-phase-estimation, deutsch-jozsa-algorithm, variational-quantum-eigensolver, qaoa (1,602–1,864 words each; each links to its /algorithms page and uses different examples: N = 91 for Shor, N = 32 for Grover, φ = 0.7 for phase estimation, the parity function for Deutsch–Jozsa, a one-qubit toy model for VQE, exact one-layer QAOA on 5- and 6-node rings, key-rate and decoy-state numbers for BB84, and a fidelity budget for RCS). All 129 dictionary terms now have full entries | ✅ Done, 129/129 |
| 3c | **Dictionary to 400 terms** (decided 9 Dec: dictionary first, then other sections). 271 new complete entries in `lib/content/dictionaryNew/`, list and batches in `docs/DICTIONARY_400.md`. Batch 14 (Math Foundations, 10 terms, all 1,500+ words, NumPy-checked examples) done 9 Dec. Batch 15 (pure/mixed states, purity, entropy, Schmidt, purification, trace distance, Kraus, channels, CPTP) done 9 Dec. Batch 16 (POVM, Bloch vector, Pauli group, PTM, Choi, Stinespring, wave function, weak/QND measurement, Zeno) done 9 Dec. Batch 17 (spin, Pauli exclusion, fermion, boson, contextuality, Kochen–Specker, EPR, local hidden variables, nonlocality, steering) done 9 Dec. Batch 18 (entanglement witness, concurrence, entanglement entropy, monogamy, discord, no-deleting, no-signalling, coherence, dephasing, amplitude damping) done 9 Dec. Batch 19 (depolarizing channel, thermal state, ground state, harmonic oscillator, coherent, squeezed and Fock states, Rabi, Ramsey, spin echo) done 9 Dec. Batch 20 (adiabatic theorem, Berry phase, Heisenberg picture, RWA, Lindblad equation, time-evolution operator, S, CZ, iSWAP, Fredkin) done 9 Dec. Batch 21 (Mølmer–Sørensen, cross-resonance, Euler angles, KAK, Solovay–Kitaev, T-count, MBQC, cluster state, graph state, mid-circuit measurement) done 9 Dec. Batch 22 (classical feed-forward, qubit reset, controlled-U, multi-controlled gates, reversible computing, uncomputation, gate teleportation, magic state, stabilizer state, Gottesman–Knill) done 9 Dec. Batch 23 (Pauli frame, dynamical decoupling, composite pulse, DRAG, virtual Z, native gate set, circuit cutting, qubit routing, optimal control, phase-flip code) done 9 Dec. Batch 24 (Shor, Steane, five-qubit, CSS, colour, toric, repetition, Bacon–Shor, bosonic, concatenated codes) done 9 Dec. Batch 25 (logical operator, stabilizer generator, MWPM, union-find decoder, erasure error, erasure conversion, biased noise, transversal gate, Eastin–Knill, flag qubit) done 9 Dec; from this batch every cited source is opened and linked, no new "cited from memory" labels (see DICTIONARY_400.md). Batch 26 (measurement error, correlated errors, error budget, pseudo-threshold, memory break-even, magic-state cultivation, circuit-level noise, Knill–Laflamme conditions, quantum Hamming bound, subsystem code) done 9 Dec; all 16 sources opened on arXiv; simulations with Stim + PyMatching labelled as QuantumAtlas simulations. Batch 27 (floquet code, real-time decoding, leakage-reduction unit, fluxonium, flux qubit, charge qubit, Josephson junction, SQUID, tunable coupler, readout resonator) done 9 Dec: every source opened (arXiv abstracts, plus PDFs of Hastings–Haah, Battistel et al., Yan et al. 2018, Krantz et al., Koch et al., Blais et al. RMP and CODATA 2022), no 'cited from memory'; illustrative parameters labelled; PyMatching timing labelled as QuantumAtlas timing. Batch 28 (9 Dec 2026, PR #28): dispersive readout, Purcell filter, JPA, quasiparticle poisoning, TLS defects, anharmonicity, frequency collision, flux noise, charge noise, Paul trap; every source opened and linked, QuantumAtlas simulations (readout window, collision Monte Carlo, filter-function dephasing, Mathieu Floquet) labelled. Batch 29 (9 Dec, PR #29): ion shuttling, laser cooling, sideband cooling, MOT, hyperfine qubit, Rydberg blockade, atom rearrangement, single-photon source, single-photon detector, beam splitter; every source an opened arXiv paper (Bowler, Pino, Tarbutt, Wineland, Barry, Olmschenk, Harty, Wang, Saffman, Urban, Gaëtan, Ebadi, Evered, Barredo, Endres, Manetsch, Somaschi, Ding, Tomm, Marsili, Korzh, You, Kok, Clements, KLM); QuantumAtlas calculations and illustrative parameters labelled. Batch 30 (9 Dec, PR #30): LOQC, fusion-based QC, Hong-Ou-Mandel effect, SPDC, quantum dot, singlet-triplet qubit, Majorana zero mode, nuclear spin qubit, NMR quantum computing, cryogenic wiring; every source an opened arXiv paper (KLM, Kok, Browne-Rudolph, Bartolucci, Bouchard, Couteau, Zhong, Loss-DiVincenzo, Burkard, Xue, Noiri, Foletti, Kitaev, Mourik, Nayak, Pla, Muhonen, Mądzik, Vandersypen, Cory, Krinner); QuantumAtlas derivations and illustrative values labelled. Batch 31 (9 Dec, PR #31): qubit-calibration, spam-errors, coherent-error, non-markovian-noise, noise-spectroscopy, modular-quantum-computer, microwave-to-optical-transduction, heavy-hex-lattice, gate-set-tomography, quantum-process-tomography; 1,933–2,455 words each (rendered page); every source an arXiv page and PDF opened 9 Dec (Kelly, Klimov, Bravyi, Magesan, Kueng, Sanders, Wallman–Emerson, Breuer, Rivas, Bylander, Monroe, Main, Lauk, Mirhosseini, Chamberland, Nielsen, Blume-Kohout, Chuang–Nielsen, Mohseni, O'Brien); NumPy worked examples; QuantumAtlas derivations and illustrative values labelled. Batch 32 (9 Dec, PR #32): cycle-benchmarking, layer-fidelity, clops, mirror-circuits, interleaved-randomized-benchmarking, diamond-norm, process-fidelity, quantum-utility, resource-estimation, bpp; every source an arXiv page and PDF opened 9 Dec, worked examples recomputed with NumPy, IBM Nature 2023 paper only described as cited by opened arXiv papers. Batch 33 (9 Dec, PR #33): np-complete, qma, postbqp, query-complexity, hidden-subgroup-problem, period-finding, discrete-logarithm-problem, integer-factorization, oracle-separation, sampling-complexity; every source an arXiv page and PDF opened 9 Dec; Raz–Tal (ECCC, blocked) described only as summarised by Wu arXiv:2007.02431. Batch 34 part 1 (9 Dec, PR #34): dequantization, quantum-inspired-algorithm, hamiltonian-simulation, block-encoding, qubitization; every source an arXiv page and PDF opened 9 Dec. The five cryptography terms of batch 34 are held until NIST, IETF and IACR primary pages can be opened. Batch 35 part 1 (9 Dec, PR #34): decoy-state, mdi-qkd, cv-qkd, twin-field-qkd, satellite-qkd, cryptographically-relevant-quantum-computer; arXiv sources only; the four standards terms of batch 35 are held for the same reason. Batch 36 (9 Dec, PR #34): all 10 terms, quantum money and blind QC, memory, distillation, heralded entanglement, frequency conversion, distribution, atomic clocks, magnetometers and gravimeters, every number from opened arXiv papers or a labelled NumPy calculation. Batch 37 (9 Dec 2026): sensing/metrology (illumination, Heisenberg limit, SQL, imaging, shot noise, QFI, Mach–Zehnder) and toolchains (OpenQASM, QIR, Stim); tool examples were run with Stim 1.16.0, openqasm3 1.0.2 and pyqir 0.12.9 and labelled as QuantumAtlas runs. Batch 38 (10 Dec 2026): simulators (state-vector, tensor-network, stabilizer, MPS), compiler and circuit optimisation, noise model, shots, expectation value, parameter-shift rule; examples run with Qiskit 2.6.3, Qiskit Aer 0.18.4, Stim 1.16.0 and opt_einsum 3.4.0. Batch 39 (10 Dec): qubo, quantum-optimization, ising-model, hubbard-model, heisenberg-model, spin-glass, quantum-phase-transition, time-crystal, quantum-scrambling, eigenstate-thermalization; sources are 19 arXiv papers opened 10 Dec; worked examples are QuantumAtlas NumPy/SciPy calculations and simulations, labelled as such. Batch 40 (11 terms: lattice gauge theory simulation, amplitude/angle encoding, feature map, data re-uploading, quantum neural network, quantum reservoir computing, fault-tolerant quantum computer, early fault tolerance, quantum roadmap, logical gate): every source opened 10 Dec 2026 (arXiv papers; IBM, IonQ and Quantinuum official roadmap pages, company figures labelled as plans/claims; Google's roadmap page did not load its content, so it is not cited). Worked examples recomputed with NumPy and labelled as QuantumAtlas calculations.  Batch 41 (9 crypto terms held back from batches 34–35: rsa, elliptic-curve-cryptography, diffie-hellman, ml-kem, ml-dsa, slh-dsa, fn-dsa, crypto-agility, hybrid-key-exchange): sources opened 10 Dec 2026 after the owner allowed NIST, RFC Editor and IACR hosts — FIPS 203/204/205, NIST IR 8547 (final, Oct 2026), CSWP 39, NIST PQC pages, Falcon round-3 specification from csrc.nist.gov, RFCs 7748/7919/8017/9370, the RSA and Diffie–Hellman papers, X-Wing ePrint abstract and arXiv resource estimates. FN-DSA is described as not yet final, per IR 8547. | ✅ 400/400 |
| 4 | Phase 1: tune the 10 top-impression queries; dictionary batches of 40; tools batches 1–2 | ⬜ |
| 5 | Phase 2: lessons Levels 0–2 (51); tools batch 3; first two data pages | 🔶 In progress. Rule from 10 Dec: every new lesson 5,000+ words, only opened sources, no "cited from memory". Batch 42 (10 Dec), Level 0, 8 lessons, all 5,006–6,094 words by the page's own count, numbers checked in NumPy/SciPy: complex-numbers-and-the-unit-circle, eulers-formula-and-phase, probability-and-random-variables-for-quantum-computing, vectors-and-inner-products, matrices-as-operators, eigenvalues-and-eigenvectors, dirac-notation, unitary-and-hermitian-matrices. Level 0 now 11 lessons. Batch 43 (10 Dec), Level 0, 9 lessons, 5,005–5,112 words each by the page's own count, every reference opened 10 Dec (IBM Quantum Learning course pages, Qiskit API docs, NumPy and Python docs, NIST DLMF, NIST SP 330, arXiv papers), no 'cited from memory': change-of-basis, kronecker-products-by-hand, trigonometry-for-rotations, binary-numbers-and-boolean-logic, reversible-computation, big-o-and-complexity-basics, modular-arithmetic, fourier-series-introduction, numpy-for-quantum-computing. Level 0 list reordered into a learning path. **Level 0 complete: 20/20.** Same PR: opened references added to 7 older lessons that had 0–1 (practice sets, simulator problems, how-a-quantum-computer-works, simons-algorithm-explained). Batch 44 (11 Dec), Level 1, 17 new lessons, 5,010–5,253 words each by the page's own count, every reference opened (10–11 Dec), no 'cited from memory': no-cloning-theorem, quantum-vs-probabilistic-computing, measurement-basics, the-computational-basis, the-bloch-sphere, circuit-model-overview, kinds-of-quantum-speedup, the-nisq-era, quantum-advantage-vs-supremacy, what-quantum-computers-are-bad-at, qubit-types-at-a-glance, units-scales-and-numbers (rewritten), quantum-applications-map, reading-a-quantum-computing-paper-abstract, a-short-history-of-quantum-computing, classical-gates-and-circuits-recap, a-tour-of-the-dictionary-and-glossary. References in what-is-quantum-computing, what-is-a-qubit and bit-vs-qubit re-opened 11 Dec and notes rewritten. Level 1 list reordered into a learning path. **Level 1 complete: 20/20.** Batch 45 (12 Dec), Level 2 part 1, 9 new lessons, 5,128–5,687 words each by the page's own count, every reference opened 12 Dec (Qiskit API docs, IBM Quantum Learning course pages, arXiv papers, Preskill's notes, Nobel press release), no 'cited from memory', numbers checked in NumPy 2.5.3: pauli-gates, the-hadamard-gate, phase-gates-s-and-t, rotation-gates, measurement-in-other-bases, cnot-and-controlled-gates, toffoli-and-fredkin-gates, the-clifford-group, bell-states-and-the-chsh-test. Level 2 list reordered into a learning path. Level 2 then 12/20. Batch 46 (13 Dec), Level 2 part 2, 8 new lessons, 5,056–5,690 words each by the page's own count, every reference opened 12–13 Dec (Qiskit and IBM Quantum docs, Cirq docs, arXiv papers), numbers checked in NumPy 2.5.3: ghz-and-w-states, interference-in-circuits, phase-kickback, swap-and-iswap, universal-gate-sets, circuit-identities-and-simplification, gate-decomposition, the-solovay-kitaev-idea. References in superposition, entanglement and quantum-gates re-opened 13 Dec and their notes rewritten; unsupported details removed. Level 2 now 20/20 (done). Next: Level 3. |
| 6 | Phase 3: lessons Levels 3–5 (39); tools 4–8; calculators to 50; hardware to 100; people and companies to 100; algorithms and papers | 🔶 In progress. Batch 47 (15–16 Dec), Level 3 part 1, 6 new lessons, 5,588–6,666 words each by the page's own count, every reference opened 15–16 Dec (IBM Quantum Learning course pages, Qiskit API docs, arXiv full texts and abstracts, lecture notes), no 'cited from memory', numbers and circuit widgets checked in NumPy 2.5.3: deutsch-jozsa-algorithm, bernstein-vazirani-algorithm, quantum-fourier-transform, amplitude-amplification, quantum-counting, fixed-point-quantum-search. Level 3 list reordered into a learning path. Level 3 then 14/20. Batch 48 (16–17 Dec), Level 3 part 2a, 3 new lessons, 5,687–5,697 words each by the page's own count, every reference opened 16 Dec, numbers checked in NumPy 2.5.3: hidden-subgroup-problem, discrete-logarithms-on-a-quantum-computer, quantum-monte-carlo-speedups. Level 3 then 17/20. Batch 49 (17–18 Dec), Level 3 part 2b, 3 new lessons, 5,734–5,836 words each by the page's own count, every reference opened 17–18 Dec (arXiv full texts and abstracts, PennyLane demos and source docs, pyqsp README), numbers and circuit widgets checked in NumPy 2.5.3: linear-combination-of-unitaries, qubitization-and-hamiltonian-simulation, quantum-singular-value-transformation. **Level 3 now 20/20.** Batch 50 (18–19 Dec), the 8 older Level 3 lessons reworked: every reference re-opened 18–19 Dec and notes rewritten, unsupported claims removed or sourced, no 'not opened' or 'title checked' wording left, numbers and circuit widgets re-checked in NumPy 2.5.3, each now 6,031–6,679 words with 8–10 references: quantum-algorithms, shors-algorithm, grovers-algorithm, simons-algorithm-explained, quantum-walks-explained, quantum-amplitude-estimation-explained, hhl-algorithm-explained, quantum-phase-estimation. All 20 Level 3 lessons are now 5,588+ words with 8+ opened references. Batch 51 (21 Dec), **Level 4 20/20 in one PR**: 17 new lessons, 6,103–6,199 words each by the page's own count, 9–10 references each, every reference opened 21 Dec 2026 (arXiv full texts and abstracts, IBM Quantum and Qiskit docs, Quantinuum, IonQ, Intel, Bluefors, Zurich Instruments, Quantum Machines and Qblox pages labelled as company figures, NIST CODATA, nobelprize.org), every number and circuit widget checked in NumPy 2.5.3: superconducting-qubits, the-transmon-qubit, trapped-ion-qubits, neutral-atom-qubits, photonic-qubits, spin-qubits-in-silicon, nv-centres-and-other-defect-qubits, topological-qubits-claims-and-status, cryogenics-and-dilution-refrigerators, control-electronics-for-qubits, t1-t2-and-decoherence, gate-fidelity-and-benchmarking, readout-and-measurement-errors, the-stabilizer-formalism, repetition-code-and-steane-code, the-surface-code, magic-states-and-decoders. The 3 older Level 4 lessons (quantum-hardware, quantum-error-correction, superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom) reworked the same day into overviews that point to the new lessons: every reference re-opened, all 'not reopened' / 'background knowledge' wording and unsupported claims removed, 6,064–6,169 words, 10 references each. Level 4 list reordered into a learning path (platforms, then the comparison, then cryogenics, control, decoherence, benchmarking, readout, then error correction). Batch 52 (22 Dec), **Level 5 20/20 in one PR**: 10 new lessons, 6,147–6,204 words each by the page's own count, 10 references each, every reference opened 22 Dec 2026 (arXiv full texts and abstracts, Preskill's notes, IBM Quantum Learning and Qiskit docs, D-Wave docs labelled as company figures, Azure Quantum and Qualtran docs, IBM's roadmap labelled as company claims), every number and circuit widget checked in NumPy 2.5.3: quantum-channels-and-kraus-operators, entropy-and-entanglement-measures, tensor-networks, measurement-based-quantum-computing, annealing-versus-gate-models, error-mitigation-methods, resource-estimation, qram-and-data-loading, variational-circuit-expressivity, qldpc-codes. The 10 older Level 5 lessons (VQE, QAOA, chemistry, QML, complexity, density matrices, simulation, adiabatic, networking, path to fault tolerance) reworked the same day: every reference re-opened, all 'not opened' / 'opened earlier' / 'general knowledge' wording and unsupported claims removed, numbers recomputed (several corrected), deep passages shortened to point at the new lessons, 5,496–6,191 words, 10 references each. Level 5 list reordered into a learning path (states and channels, entropy, tensor networks, complexity and models, variational methods, data loading, mitigation, then fault tolerance and networking). Next: Level 6. |
| 7 | Phase 4: lessons Levels 6–9 (41); remaining data pages; books page; review of old pages | 🔶 In progress. Batch 53 (22 Dec), **Level 6 20/20 in one PR**: 9 new hands-on lessons, 6,130–6,192 words each by the page's own count, 10 references each, every reference opened 22 Dec 2026 (IBM Quantum docs and Qiskit, Aer, qiskit-ibm-runtime, Cirq and PennyLane documentation, AWS Braket and Azure Quantum pages, arXiv papers), every code listing run on 22 Dec with Qiskit 2.6.3, Qiskit Aer 0.18.4, qiskit-ibm-runtime 0.53.0 (fake backends labelled as stored snapshots), cirq-core 1.8.0 and PennyLane 0.45.1, account-only code labelled not run: the-qiskit-transpiler, sampler-and-estimator-primitives, noise-models-in-simulation, reading-backend-calibration-data, error-mitigation-in-practice, testing-quantum-code, other-sdks-and-cloud-services, project-bell-test-on-real-hardware, project-grover-end-to-end. The 11 older Level 6 lessons reworked the same day: every reference re-opened, all old 'not run' code now actually run, 'from memory' / 'background knowledge' wording and unsupported claims removed (the editorial salary table replaced by US BLS figures; India facts from PIB and PSA pages), 6,097–6,198 words, 9–10 references each. Level 6 list reordered into a learning path. Batch 54 (22 Dec), **Level 7 20/20 in one PR**: 10 new capstone lessons, 6,081–6,197 words each by the page's own count, 8–10 references each, every reference opened 22 Dec 2026, every listing run (Qiskit 2.6.3, Aer 0.18.4, qiskit-ibm-runtime 0.53.0, Stim 1.16.0, PyMatching 2.4.0, PySCF 2.15.1, NumPy 2.5.3): project-factor-15-and-21-with-shor, project-phase-estimation-from-scratch, project-vqe-for-h2, project-max-cut-with-qaoa, project-state-vector-simulator-in-numpy, project-small-surface-code-simulation, project-bb84-simulation-with-noise, how-to-read-a-research-paper, judging-quantum-advantage-claims, fault-tolerant-resource-estimate-worked. The 10 older Level 7 lessons (teleportation, cryptography, design patterns, the four practice sets, PQC standards, Bitcoin, simulator problems) reworked the same day: every reference re-opened, all code run, 'from memory' / 'background knowledge' / 'not run' wording and unsupported claims removed, several answers corrected, 5,672–6,181 words, 9–10 references each. Level 7 list reordered into a learning path. Batch 55 (23 Dec), **Level 8 20/20 in one PR**: 12 new physics-foundations lessons (Schrödinger equation, wavefunction and Born rule, particle in a box, harmonic oscillator, hydrogen atom, angular momentum, identical particles, perturbation theory, Bell’s theorem, decoherence, blackbody and photoelectric effect, atomic spectra), 6,067–6,188 words each by the page’s own count, 9–10 references each, every reference opened 22–23 Dec 2026 (NIST CODATA and ASD pages, MIT OCW notes, Nobel pages, arXiv papers), every number checked in NumPy and every listing run with output quoted; 8 older Level 8 lessons reworked to 6,026–6,174 words with 9–10 opened references each, unsupported claims removed and overlaps with the new lessons turned into links. Batch 56 (23 Dec), **Level 9 20/20 in one PR**: 10 new plain-English explainers (why quantum computers must be so cold, the quantum internet, quantum sensing, post-quantum cryptography, finance, medicine and chemistry, the US/China/India race, startups, quantum computers versus GPUs, common myths), 5,986–6,183 words each by the page’s own count, 10 references each opened 23 Dec 2026 (government and NIST pages, company releases labelled as claims, arXiv papers), no investment advice, neutral on companies and countries; 10 older Level 9 lessons reworked to 5,889–6,183 words with 9–10 opened references each, unsupported claims removed (including second-hand cost and funding figures) and overlaps turned into links. All 200 Learning Centre lessons (Levels 0–9) are now live in learning.ts. |
| 7b | **Algorithm pages upgrade** (decided 23 Dec 2026: bring the 63 existing /algorithms pages up to the lesson standard before adding new ones; new algorithms toward ~130 wait until after the AdSense re-apply). Each entry now has its own file in `lib/content/algos/`; deep sections can carry tables and run code; pages link to the matching lessons and dictionary entries. Standard: 5,300–6,600 words on the page, 8–10 references each opened on the day written, worked examples different from the lessons and dictionary, every number checked in NumPy/SciPy and every listing run. Batch 1 (23 Dec), 10 pages, 5,945–6,588 words, 10 opened references each: shors-algorithm, grovers-algorithm, quantum-fourier-transform, quantum-phase-estimation, vqe, qaoa, hhl-algorithm, deutsch-jozsa, bernstein-vazirani, simons-algorithm (PR #141, merged 23 Dec). Batch 2 (23 Dec), 10 pages, 6,182–6,595 words, 10 opened references each: quantum-amplitude-amplification, quantum-amplitude-estimation, quantum-counting, quantum-walk-search, quantum-error-correction-codes, quantum-error-mitigation, bb84-protocol, e91-protocol, quantum-teleportation-protocol, adiabatic-quantum-computation (PR #142, merged 23 Dec). Batch 3 (24 Dec), 10 pages, 6,184–6,585 words, 9–10 opened references each: quantum-annealing, boson-sampling, quantum-supremacy-sampling, iterative-phase-estimation, linear-combination-of-unitaries, quantum-signal-processing, quantum-singular-value-transformation, trotter-suzuki-decomposition, quantum-imaginary-time-evolution, swap-test (PR #143). Batch 4 (24 Dec), 10 pages, 6,307–6,596 words, 9–10 opened references each: quantum-kernel-estimation, quantum-support-vector-machine, quantum-pca, quantum-k-means, quantum-boltzmann-machine, quantum-generative-adversarial-network, quantum-natural-gradient, quantum-gradient-descent, variational-quantum-linear-solver, quantum-max-cut (now about the Heisenberg-type quantum Max-Cut problem; classical Max-Cut stays on the QAOA page) (PR #144). Batch 5 (25 Dec), 10 pages, 5,904–6,592 words, 9–10 opened references each: quantum-monte-carlo-integration, quantum-mean-estimation, quantum-approximate-counting, quantum-minimum-finding, quantum-collision-finding, quantum-rejection-sampling, quantum-gibbs-sampling, quantum-metropolis-sampling, quantum-pagerank, quantum-walk-graph-isomorphism (PR #145). Batch 6 (25 Dec), 10 pages, 5,695–6,572 words, 10 opened references each: device-independent-qkd, kitaev-six-state-protocol (now credited to Bruß and to Bechmann-Pasquinucci and Gisin; slug kept), quantum-digital-signatures, quantum-secret-sharing, quantum-random-access-coding, quantum-counterfeit-coin, quantum-zeno-effect-algorithms, qram-architecture, quantum-belief-propagation, quantum-anomaly-detection (PR #146). Batch 7 (25 Dec), 3 pages, 6,561–6,593 words, 10 opened references each: quantum-optimal-transport, quantum-semidefinite-programming, quantum-approximate-tsp. All 63 pages pass the validator. New algorithm pages (target ~130) wait until after the Jan 11 AdSense re-apply. | ✅ Done (63/63) |
| 8 | New sections (priority 1 first) | ⬜ |
| 9 | Final review, then AdSense re-apply | ⬜ |

After each batch: deploy, check the build, resubmit the sitemap, check Search Console.

## Audit, 8 Dec 2026

Main-content words per page from a production build (`scripts/audit-word-counts.py`,
full list in `docs/audit/2026-12-08-word-counts.csv`). 1,324 HTML pages:
**571 under 1,000 words**, 421 at 1,000–1,499, 241 at 1,500–4,999, 91 at 5,000+.

| Section | Pages | Median words | Under 1,000 | Note |
|---|---|---|---|---|
| Dictionary | 130 | 750 | 128 | Biggest thin block, target 1,500–2,500 |
| Lab guide pages (51 labs) | ~400 | ~600–1,300 | ~300 | Guides are short; expand or merge per lab |
| Research | 121 | 1,190 | 20 | The 20 are dead routes rendering 404 |
| People | 22 | 441 | 21 | Target 1,500–2,500 |
| Circuit builder gate pages | 33 | 283 | 32 | Merge into gate pages or expand |
| Courses, hype cycle, industry readiness, pop culture, news, jobs, frameworks | ~150 | — | ~145 | Thin and templated |
| Myths, future | 102 | ~1,350 | 0 | Above 1,000 but below target |
| Algorithms, companies, hardware, industries, calculators | ~160 | 1,500–1,950 | 1 | OK for now, deepen later |
| Learn | 74 | 5,524 | 4 | Good; the 4 are visual/quiz hubs |

Repeated text (`scripts/audit-duplicate-text.py`, 10-word phrases shared with other
pages): 148 pages share over 30%. Worst: interview-questions subpages (~70%, they repeat
the index), industry-readiness (~70%, template text), courses (27 pages), frameworks
compare, news. Index pages repeating child summaries are normal.

## Targets by section

| Section | Today (PDF) | Target | Standard for every page |
|---|---|---|---|
| Learning Centre lessons | 200 live in learning.ts (Level 0 20/20, 10 Dec; Level 1 20/20, 11 Dec; Level 2 20/20, 13 Dec; Level 3 20/20, 18 Dec; Level 4 20/20, 21 Dec; Level 5 20/20, 22 Dec; Level 6 20/20, 22 Dec; Level 7 20/20, 22 Dec; Level 8 20/20, 23 Dec; Level 9 20/20, 23 Dec) | 200 (20 per level, 10 levels) | ~5,000 words: worked numbers, a widget, checked sources, practice questions |
| Dictionary terms | ~130 | 400 | Two-line definition, formula or diagram, one worked example, links to lessons and papers |
| Algorithms | ~64 | ~130 (arXiv:2407.05178 typology as checklist) | Problem, best classical method, speed-up and assumptions, circuit sketch, what it does NOT give, papers |
| Research paper summaries | ~101 | 300, landmark first | What it showed, what it did not, numbers, link. Only papers that can be opened |
| People | 100 live (all batches merged by 19 Dec); all 21 older profiles rewritten to the new standard (8 in upgrade-1, last 13 in people/upgrade-2) | 100 | Role, main contribution, key papers, sources. Official biographies only. New rule: 5,000+ words, only opened sources (shown as "Sources we checked") |
| Companies | ~21 | 100 (best 100, not all 2,300) | Modality, products, public facts, dated sources, no investment advice |
| Hardware / processors | ~21 | 100 | Qubit count, fidelities, topology, date, source; no number without a source |
| Interactive labs and tools | 51 labs (8 Dec) | 50 | Runs in browser, same numbers as lessons, labelled as simulation, tested on a phone |
| Calculators | 26 live + 5 built | 50 | Formula shown, worked example, limits stated |
| Data pages | 0 | 6 | Table, as-of date, source per row |
| Jobs and courses | — | Deepen, do not multiply | Honest comparisons; affiliate links only after approval, with disclosure |
| News | — | Curate weekly | Short context pieces linking to lessons, not a news race |

Cleanup during growth: fix 404 and duplicate-canonical lists in Search Console, one
canonical URL per page, remove or merge pages under ~1,000 words.

## Learning Centre: 131 new lessons (existing lessons stay)

Levels today: L0 3, L1 3, L2 3, L3 8, L4 3, L5 10, L6 11, L7 10, L8 8, L9 10. Check the
order against existing lessons before writing.

**Level 0, Math Foundations (17):** complex numbers and the unit circle; Euler's formula
and phase; probability and random variables; vectors and inner products; matrices as
operators; eigenvalues and eigenvectors; Dirac notation; unitary and Hermitian matrices;
change of basis; Kronecker products by hand; trigonometry for rotations; binary numbers
and Boolean logic; reversible computation; Big-O and complexity basics; modular
arithmetic; Fourier series, an introduction; NumPy for quantum computing.

**Level 1, Foundations (17):** a short history, from Feynman to today; classical gates and
circuits, a recap; the Bloch sphere; measurement basics; the computational basis; the
no-cloning theorem; quantum versus probabilistic classical computing; the circuit model
overview; kinds of quantum speed-up; the NISQ era; quantum advantage versus supremacy;
what quantum computers are bad at; qubit types at a glance; applications map; reading a
quantum computing paper abstract; units, scales and numbers (qubits, fidelity, shots); a
tour of the dictionary and glossary.

**Level 2, Core Principles (17):** Pauli gates; the Hadamard gate; phase gates S and T;
rotation gates; CNOT and controlled gates; Toffoli and Fredkin gates; SWAP and iSWAP;
universal gate sets; the Clifford group; measurement in other bases; Bell states and the
CHSH test; GHZ and W states; interference in circuits; phase kickback; gate
decomposition; the Solovay-Kitaev idea; circuit identities and simplification.

**Level 3, Algorithms (12):** Deutsch-Jozsa; Bernstein-Vazirani; the quantum Fourier
transform; quantum counting; amplitude amplification; the hidden subgroup problem;
discrete logarithms; quantum Monte Carlo speed-ups; linear combination of unitaries;
qubitization and Hamiltonian simulation; quantum singular value transformation;
fixed-point search variants.

**Level 4, Hardware and Error Correction (17):** superconducting qubits; the transmon;
trapped ions; neutral atoms; photonic qubits; spin qubits in silicon; topological qubits,
claims and status; NV centres and other defects; cryogenics and dilution refrigerators;
control electronics; T1, T2 and decoherence; gate fidelity and benchmarking; readout and
its errors; the stabilizer formalism; the repetition code and Steane code; the surface
code; magic states and decoders.

**Level 5, Advanced Topics (10):** quantum channels and Kraus operators; entropy and
entanglement measures; tensor networks; measurement-based quantum computing; annealing
versus gate models; error mitigation methods; resource estimation; QRAM and data loading;
variational circuit expressivity; qLDPC codes.

**Level 6, Practitioner's Corner (9):** the Qiskit transpiler; Sampler and Estimator
primitives; noise models in simulation; reading backend calibration data; error
mitigation in practice; testing quantum code; other SDKs and cloud services; project: a
Bell test on real hardware; project: Grover end to end.

**Level 7, Capstone Topics (10):** project: factor 15 and 21 with Shor; project: phase
estimation from scratch; project: VQE for H2; project: Max-Cut with QAOA; project: a
state-vector simulator in NumPy; project: a small surface code simulation; project: a
BB84 simulation with noise; how to read a research paper; judging quantum advantage
claims; a fault-tolerant resource estimate, worked.

**Level 8, Quantum Physics Foundations (12):** the Schrödinger equation; the wavefunction
and the Born rule; particle in a box; the harmonic oscillator; the hydrogen atom; angular
momentum; identical particles and spin-statistics; perturbation theory; Bell's theorem;
decoherence; blackbody radiation and the photoelectric effect; atomic spectra.

**Level 9, Plain-English Explainers (10):** why quantum computers must be so cold; the
quantum internet, explained simply; quantum sensing, explained simply; post-quantum
cryptography, explained simply; quantum computing in finance; quantum computing in
medicine and chemistry; the US, China and India in the race; quantum startups, explained;
quantum computers versus GPUs; common quantum myths, one by one.

Check: 17+17+17+12+17+10+9+10+12+10 = 131.

## Interactive tools (PDF batches)

The site already has 51 labs (8 Dec 2026), above the 50 target. Before building any
tool below, check whether an existing lab already covers it; build only real gaps.

1. State-vector stepper; surface code decoder game; Shor step-by-step (N = 15, 21, 35);
   density matrix and noise channel explorer — serves levels 1, 3, 4, 5
2. Gate zoo explorer (matrix, Bloch effect, inverse, code); measurement basis lab; complex
   number and phase visualizer; matrix and tensor product calculator — levels 0, 2
3. QFT visualizer; Deutsch-Jozsa and Bernstein-Vazirani lab; amplitude amplification
   visual; quantum walk simulator — level 3
4. Stabilizer and Pauli frame tracker; randomized benchmarking fitter; hardware comparison
   builder; resource estimator for RSA and ECC — levels 4, 7
5. Hamiltonian simulation sandbox; Max-Cut and QAOA graph playground; double-slit and
   Stern-Gerlach simulators; tunnelling and particle in a box — levels 5, 8
6. CHSH game; superdense coding lab; E91 key distribution; entanglement swapping lab;
   teleportation chain and repeater
7. Mach-Zehnder interferometer; Rabi oscillation simulator; Ramsey and T2 experiment;
   quantum Zeno demo; wavepacket in a potential; spin chain dynamics
8. Zero-noise extrapolation lab; qubit routing and SWAP game; circuit cost counter (depth,
   T-count); Clifford+T decomposition viewer; variational classifier playground; quantum
   kernel visualizer; tiny quantum annealer (Ising); quantum random number generator demo

Tool rules: numbers match a hand calculation or a verified simulation; framework code is
labelled "not run"; the page says what the tool does not show; tested on a phone.

## Calculators: 24 more to reach 50

5 built, awaiting upload: QAOA depth, phase estimation precision, readout correction,
Trotter error, photon energy and bandgap. 19 to design (check against the existing list
first): gate fidelity to maximum circuit depth; CHSH value from correlations; Bloch
coordinates and amplitudes converter; fidelity between two states; entanglement entropy of
a two-qubit state; surface code distance to physical qubits and logical error rate; magic
state factory overhead; optimal Grover iteration count; RSA key size to estimated qubits
(assumptions shown); QFT gate count; amplitude estimation sample cost; Pauli term counter
for a Hamiltonian; VQE measurement shot estimate; quantum volume to qubits and depth;
cryogenic cooling power budget; BB84 key rate against distance; SWAP overhead for limited
connectivity; randomized benchmarking decay to error per Clifford; Hilbert-space dimension
and memory for n qubits (check against the existing classical simulation memory
calculator first).

## Hardware: 100 entries

Superconducting 30; trapped ion 15; neutral atom 15; photonic 10; spin qubits 8;
annealers 5; topological and other 5; historic devices 12. Every number (qubit count,
fidelity, coherence, date) needs an opened source; disputed or claimed figures are
labelled.

## Data pages (start with two)

| Page | Contents | Update rhythm |
|---|---|---|
| State of the art: processors | Qubits, two-qubit fidelity, coherence, modality, year, source | Monthly |
| Error-correction milestones | Code, distance, logical error rate, device, paper | When a paper appears |
| Factoring and RSA resource estimates | Qubits and runtime by paper, with assumptions | Quarterly |
| National programmes | Country, budget, targets, official source (India included) | Quarterly |
| Cloud access and pricing | Provider, systems, published prices | Monthly |
| Standards and policy | NIST PQC standards and migration dates | When official sources change |

## New sections (about 383 pages)

One data file + one dynamic route + one index page per section. Joins sitemap/menus at
10+ live pages. Directories carry a "last checked" date.

| # | Section | Pages | Priority |
|---|---|---|---|
| 1 | Universities and research labs (by country) | 60 | 1 (partly exists: `/institutions`) |
| 2 | Government programmes and funding (USA, China, India, Singapore; then UK, EU, Japan, Canada, Australia, Korea) | 25 | 1 (partly exists: `/programmes`) |
| 3 | Benchmarks and metrics hub (QV, algorithmic qubits, EPLG, XEB, RB) | 15 | 1 |
| 4 | Standards and post-quantum cryptography (ML-KEM, ML-DSA, SLH-DSA, ISO, ETSI, crypto-agility) | 20 | 1 |
| 5 | Quantum networking and communication | 20 | 2 |
| 6 | Quantum sensing and metrology | 18 | 2 |
| 7 | Error correction and mitigation hub | 25 | 2 |
| 8 | Software and cloud platforms | 25 | 2 |
| 9 | Open-source projects directory | 40 | 3 |
| 10 | Conferences and events | 20 | 3 |
| 11 | Books, courses and video reading list | 40 | 3 |
| 12 | Famous experiments | 20 | 3 |
| 13 | Quantum machine learning hub | 15 | 3 |
| 14 | Policy, ethics and society | 15 | 3 |
| 15 | Case studies | 25 | 3 |

Yearly review task for sections 1, 9 and 10 (directories go stale).

Cross-links: benchmarks hub ↔ hardware entries and QV calculator; error correction hub ↔
error correction lab, surface code calculator and lessons; standards ↔ crypto path and RSA
calculator; universities ↔ people and countries; networking ↔ BB84 lab, teleportation lab
and repeater research.

## Country focus

USA, China, India, Singapore get full hubs (programme, funding, universities, labs,
companies, people, timeline, jobs, salary). Then UK, Canada, Australia, Germany.
- USA: top priority for traffic quality and ad income (NQI Act, DOE centres, DARPA, NIST).
- India: home audience and differentiator (National Quantum Mission, institutions,
  startups, careers).
- China: strictly factual and sourced.
- Singapore: build for its real programme; GA4 Singapore traffic looked like bots — judge
  by Search Console, not total users.

## Risks

| Risk | What to do |
|---|---|
| Rapid growth looks mass-produced | Batches of 8–10 pages, a few days apart |
| Errors in many entries | Source each fact; spot-check every batch |
| Thin pages dilute good ones | Merge or remove pages under ~1,000 words |
| Bot traffic distorts analytics | Judge by Search Console clicks and organic sessions |
| Too many paths and index pages | Update learning paths and sitemap with each batch |
| One-person capacity | Tools and data pages first, bulk lists second |

Success measures: Search Console impressions and clicks (4 Dec baseline: 2.01K
impressions, 13 clicks, average position 14.3 in 24 hours), page-1 queries, links from
other sites.
