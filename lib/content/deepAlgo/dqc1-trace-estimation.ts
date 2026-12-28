import type { DeepProfile } from "../deepTypes";

export const dqc1TraceEstimation: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "The 1998 model: a question about NMR made precise",
      body: [
        "In the late 1990s the most advanced quantum processors were molecules in a liquid at room temperature, read out by nuclear magnetic resonance. Each nuclear spin is almost completely random: the thermal bias towards the lower energy state is tiny, and the signal is an average over an enormous number of molecules. Making such a sample behave like a pure register costs a signal loss that grows exponentially with the number of qubits, which Knill and Laflamme describe as an exponential loss of intensity.",
        "Knill and Laflamme turned this around. Instead of trying to purify the sample, they asked what can be computed if the input really is almost maximally mixed and the only output is the average of σz on one qubit, read with bounded sensitivity. In the model they define, one qubit starts with the deviation σz (one bit in a pure state) and the rest start completely random. The answer is an estimate of ⟨σz⟩ on the first qubit with bounded variance, and the paper gives O(log(1/p)/ε²) repetitions for error ε with failure probability p.",
        "The paper makes three claims that are still the core of the subject. First, a controlled version of any efficiently implementable U lets the model estimate the coefficients (1/2ⁿ)tr(σ_b U) of U in the Pauli basis; the coefficient for the identity string is the normalised trace. Second, this gives a physics application: by estimating such traces for the time evolution of a Hamiltonian made of two-qubit terms at many times and Fourier transforming, one gets a broadened energy spectrum, and the authors state that no known classical algorithm simulates an arbitrary sum of two-qubit Hamiltonians. Third, relative to oracles the model is strictly weaker than deterministic computation with pure inputs: their example needs exponentially many experiments to read the sign of a quantity that an oracle call can change by at most 4r/2ⁿ after r calls.",
        "The paper also flags a weakness that still governs experiments: the model is not robust against depolarising errors, because every error pushes the clean qubit towards the maximally mixed state from which no signal can be recovered.",
      ],
    },
    {
      heading: "From the final state to tr(U)/2ⁿ in four lines",
      body: [
        "Write the clean qubit with polarisation α, so its starting density matrix is ½(I + αZ), and the register as I/2ⁿ. The algebra is short enough to check by hand.",
      ],
      bullets: [
        "Start: ρ₀ = ½(I + αZ) ⊗ I/2ⁿ.",
        "After the Hadamard on the clean qubit: ½(I + αX) ⊗ I/2ⁿ, because H maps Z to X.",
        "After controlled-U, in block form with the clean qubit’s basis outermost: ρ = (1/2ⁿ⁺¹) [[I, αU†], [αU, I]]. This is the final state Datta, Shaji and Caves write as their equation 9.",
        "Tracing out the register: ρ_c = ½ [[1, ατ*], [ατ, 1]] with τ = tr(U)/2ⁿ, so ⟨X⟩ = α Re τ, ⟨Y⟩ = α Im τ and ⟨Z⟩ = 0.",
      ],
      after: [
        "Two consequences are visible at once. The clean qubit’s Bloch vector has length α|τ|, so a small trace and a weakly polarised clean qubit both shrink the signal in the same way. And the register’s reduced state stays exactly I/2ⁿ throughout, because U and I both preserve it; the register carries no information on its own.",
        "The same result follows from the random-input picture. A maximally mixed register is indistinguishable from a register prepared in a uniformly random basis state |b⟩. For each b the Hadamard test gives P(+1 in the X basis) = (1 + Re⟨b|U|b⟩)/2. Averaging over the 2ⁿ values of b gives (1 + Re τ)/2. For the worked example below, NumPy gives 0.526674 both ways, to every printed digit.",
        "The Pauli-coefficient version in the 1998 paper is the same circuit with U replaced by σ_b U, since tr(σ_b U)/2ⁿ is the normalised trace of the product. This is why the model can read any single Pauli coefficient of a circuit, but only one coefficient per experiment, and only to additive precision.",
      ],
    },
    {
      heading: "Worked example: tracing a 16-gate Clifford+T circuit on four qubits",
      body: [
        "The lessons on phase kickback and density matrices use one- and two-qubit examples, and the Emanuel Knill profile on this site counts runs for a generic precision. This example is new: a four-qubit circuit chosen for this page, with enough T gates that its trace has a non-trivial phase. Qubit 0 is the leftmost tensor factor. The gates, in order, are H(0), T(0), CNOT(0→1), H(2), T(1), CNOT(2→3), S(3), T(2), CNOT(1→2), H(1), T(3), CNOT(3→0), T(0), H(3), CNOT(0→2), T(2).",
        "Multiplying the 16 × 16 matrices gives a unitary U whose diagonal has only five non-zero entries. The table lists them with the probability that the clean qubit reads +1 in the X basis and in the Y basis when the register happens to hold that basis state.",
      ],
      table: {
        caption: "Diagonal of the example U and the clean-qubit statistics per register basis state. QuantumAtlas calculation in NumPy 2.5.3, cross-checked with Qiskit 2.6.3 Operator; values rounded to 4 decimals.",
        headers: ["Register state |b⟩", "⟨b|U|b⟩", "P(+1), X basis", "P(+1), Y basis"],
        rows: [
          ["|0000⟩", "0.25 − 0.25i", "0.625", "0.375"],
          ["|0101⟩", "0.25 − 0.25i", "0.625", "0.375"],
          ["|1000⟩", "−0.3536i", "0.5", "0.3232"],
          ["|1101⟩", "−0.3536i", "0.5", "0.3232"],
          ["|1110⟩", "0.3536 − 0.3536i", "0.6768", "0.3232"],
          ["The other 11 states", "0", "0.5", "0.5"],
          ["Average over all 16", "τ = 0.0533 − 0.0975i", "0.5267", "0.4512"],
        ],
      },
      code: {
        caption: "Estimating tr(U)/16 by simulating DQC1 runs as random basis-state inputs. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3; the three output lines are shown as comments.",
        lines: [
          "import numpy as np",
          "H=np.array([[1,1],[1,-1]])/np.sqrt(2); T=np.diag([1,np.exp(1j*np.pi/4)])",
          "S=np.diag([1,1j]); X=np.array([[0,1],[1,0]]); n=4; d=2**n",
          "def one(g,q):  # gate g on qubit q (qubit 0 = leftmost factor)",
          "    return np.kron(np.kron(np.eye(2**q),g),np.eye(2**(n-q-1)))",
          "def cx(c,t):",
          "    P0,P1=np.diag([1,0]),np.diag([0,1])",
          "    return one(P0,c)+one(P1,c)@one(X,t)",
          "U=np.eye(d)",
          "for g in ['H0','T0','C01','H2','T1','C23','S3','T2','C12','H1','T3','C30','T0','H3','C02','T2']:",
          "    U=(cx(int(g[1]),int(g[2])) if g[0]=='C' else one({'H':H,'T':T,'S':S}[g[0]],int(g[1])))@U",
          "rng=np.random.default_rng(28122026); N=20000",
          "b=rng.integers(0,d,size=2*N)           # maximally mixed register = random basis state per run",
          "amp=U[b,b]                             # <b|U|b>",
          "p_x=(1+amp[:N].real)/2                 # P(+1) when the clean qubit is read in the X basis",
          "p_y=(1+amp[N:].imag)/2                 # P(+1) when it is read in the Y basis",
          "sx=np.where(rng.random(N)<p_x,1,-1); sy=np.where(rng.random(N)<p_y,1,-1)",
          "est=sx.mean()+1j*sy.mean()",
          "print('exact  tr(U)/16 =',np.round(np.trace(U)/d,4))",
          "print('DQC1 estimate   =',np.round(est,4),f'from {N} runs per quadrature')",
          "print('standard error  ≈',round(1/np.sqrt(N),4),'per part')",
          "# exact  tr(U)/16 = (0.0533-0.0975j)",
          "# DQC1 estimate   = (0.0451-0.1044j) from 20000 runs per quadrature",
          "# standard error  ≈ 0.0071 per part",
        ],
      },
      after: [
        "The exact trace has a closed form: tr U = (2 + √2)/4 − i(2 + 3√2)/4, so τ = (2 + √2)/64 − i(2 + 3√2)/64 = 0.05335 − 0.09754i, with |τ| = 0.1112 and phase −61.3°. A density-matrix simulation of the full five-qubit circuit in Qiskit (controlled gate built with Qiskit’s control method) gives the same clean-qubit Bloch vector, (0.0533, −0.0975, 0).",
        "The listing’s estimate is off by −0.0082 in the real part and −0.0069 in the imaginary part, about one standard error each. Most of the 40,000 simulated runs landed on one of the 11 basis states whose diagonal entry is zero, which is why the signal needs so many runs even though the circuit is tiny.",
        "The listing uses the random-input picture, so it never builds the controlled gate. A real device must. Transpiling controlled-U to CNOTs and single-qubit gates in Qiskit 2.6.3 at optimisation level 1 gave 48 CNOTs and 68 single-qubit gates at depth 90, against 5 CNOTs and 9 single-qubit gates for U alone. That almost tenfold growth in two-qubit gates is the practical cost hidden in the model’s description.",
      ],
    },
    {
      heading: "Run budgets: precision, confidence and an impure clean qubit",
      body: [
        "Each run produces ±1 with mean α Re τ (or α Im τ). Hoeffding’s inequality for variables in a range of width 2 gives P(|estimate − mean| ≥ ε) ≤ 2 exp(−Nε²/2), so N = ⌈2 ln(2/δ)/ε²⌉ runs per quadrature guarantee error below ε with probability at least 1 − δ, for any U and any n. At N = 2,952 and ε = 0.05 the bound evaluates to 0.0499. For the example’s real part, 20,000 simulated batches of 2,952 runs exceeded the error 0.05 only 0.59 percent of the time, which shows how conservative the bound is when the bias is near ½.",
        "Lanyon and coauthors quote the same scaling as L ∼ ln(1/P_e)/ε² runs. The normal approximation, 1.96²/ε² runs for a 95 percent interval, is the figure most experiments use in practice; it is about half the Hoeffding count.",
      ],
      table: {
        caption: "Runs per quadrature for additive error ε, pure clean qubit (α = 1), independent of n. Hoeffding bound ⌈2 ln(2/δ)/ε²⌉ and normal approximation ⌈1.96²/ε²⌉. QuantumAtlas calculation.",
        headers: ["ε", "δ = 0.05", "δ = 0.01", "δ = 0.001", "Normal approx., 95%"],
        rows: [
          ["0.1", "738", "1,060", "1,521", "385"],
          ["0.05", "2,952", "4,239", "6,081", "1,537"],
          ["0.02", "18,445", "26,492", "38,005", "9,604"],
          ["0.01", "73,778", "105,967", "152,019", "38,416"],
        ],
      },
      after: [
        "Sampling the example with a fixed seed (20261228) shows the table in action. With 100 runs per quadrature the counts of +1 were 62 and 42, estimates 0.24 and −0.16. With 1,000 runs: 514 and 467, estimates 0.028 and −0.066. With 10,000 runs: 5,302 and 4,511, estimates 0.0604 and −0.0978. With 100,000 runs: 52,747 and 45,441, estimates 0.0549 and −0.0912. The standard errors at those sizes are about 0.10, 0.032, 0.010 and 0.0032, and every estimate falls within about two of them.",
        "An impure clean qubit multiplies every count by 1/α². Lanyon and coauthors state this as L′ ∼ L/α². For ε = 0.05 and δ = 0.05: α = 0.997 (their nearly pure setting) needs 2,969 runs; α = 0.58 (their deliberately mixed setting) needs 8,773; α = 0.1 needs 295,111. At the thermal bias of about 1.4 × 10⁻⁵ that Passante and coauthors quote for carbon-13 at room temperature, the factor is 5.1 × 10⁹, about 1.5 × 10¹³ single-molecule runs. NMR copes because one measurement averages over a macroscopic number of molecules, which is the ensemble readout Knill and Laflamme had in mind.",
      ],
    },
    {
      heading: "When the trace is exponentially small",
      body: [
        "The run count does not grow with n, but the quantity being estimated usually shrinks with n. For a Haar-random unitary on d = 2ⁿ dimensions the average of |tr U|² is exactly 1, so |τ| is typically about 1/2ⁿ. Sampling confirms it: the table lists the root-mean-square |τ| over random unitaries drawn with SciPy’s unitary_group.",
      ],
      table: {
        caption: "Typical size of the normalised trace for Haar-random unitaries, and runs needed to resolve it. RMS over 400 samples for n ≤ 6 and 60 samples for n = 8 and 10. Last column: Hoeffding runs for ε = 2⁻⁽ⁿ⁺¹⁾, δ = 0.05. QuantumAtlas calculation with SciPy 1.18.1.",
        headers: ["n", "RMS |τ| sampled", "2⁻ⁿ", "Runs to resolve |τ| ≈ 2⁻ⁿ"],
        rows: [
          ["1", "0.501", "0.5", "119"],
          ["2", "0.260", "0.25", "473"],
          ["3", "0.127", "0.125", "1,889"],
          ["4", "0.0629", "0.0625", "7,555"],
          ["6", "0.0152", "0.0156", "120,878"],
          ["8", "0.00385", "0.00391", "1,934,036"],
          ["10", "0.000988", "0.000977", "30,944,564"],
        ],
      },
      after: [
        "Two readings follow. For a typical random circuit, the trivial classical answer τ ≈ 0 is already correct to within any fixed additive ε once n is moderate, so random circuits are not where DQC1 is interesting. The DQC1-complete problems are those where the trace is a sum with structure, such as the Jones polynomial evaluations of Shor and Jordan, whose additive error is scaled to the size of the quantity being estimated.",
        "The example’s |τ| = 0.1112 is almost twice the Haar-typical 0.0625 at n = 4, partly because its diagonal is concentrated on five basis states. Its diagonal is concentrated on five basis states; structure of that kind is what makes a trace worth estimating, and also what classical methods try to exploit.",
      ],
    },
    {
      heading: "Completeness and hardness: what has been proven",
      body: [
        "DQC1 as a complexity class is the set of decision problems that a one-clean-qubit machine, with circuits generated by a classical computer, solves in polynomial time with success probability at least 2/3; Shor and Jordan stress that measurements happen only at the end. They show that estimating the normalised trace of a circuit to ±1/poly(n) is complete for this class, as is approximating the Jones polynomial of a braid’s trace closure at the fifth root of unity t = e^(2πi/5), with additive error of order |D|^(n−1)/poly(n, m) where D = 2cos(6π/5), n is the number of strands and m the number of crossings.",
        "Shor and Jordan also record two robustness facts. Even one partially polarised qubit gives the full class, and having k clean qubits gives the same class for any constant k and even for k growing logarithmically in n. They write that it is generally believed that DQC1 is not contained in P and does not contain all of BQP; neither statement is proven.",
      ],
      table: {
        caption: "Main complexity results about the one-clean-qubit model, as stated in the papers listed in the references.",
        headers: ["Year", "Authors", "Result", "Error notion and assumption"],
        rows: [
          ["1998", "Knill, Laflamme", "With oracles, the model is strictly weaker than deterministic computation with pure inputs", "Oracle separation only"],
          ["2007–2008", "Shor, Jordan", "Normalised trace estimation and Jones polynomial at a fifth root of unity are DQC1-complete", "Additive error ±1/poly(n) on the normalised trace"],
          ["2013–2014", "Morimae, Fujii, Fitzsimons", "Classical sampling of DQC1 with 3 or more measured qubits would collapse the polynomial hierarchy to the third level", "Multiplicative error c with 1 ≤ c < √2"],
          ["2018", "Fujii, Kobayashi, Morimae, Nishimura, Tamate, Tani", "Same with only 1 measured qubit, and collapse to the second level", "Constant multiplicative error; additive case not covered"],
        ],
      },
      after: [
        "The gap between multiplicative and additive error is the whole story here. In the construction of Fujii and coauthors, the one-qubit output has probability 4p(1 − p)/2ⁿ of being 1, where p is an acceptance probability of an arbitrary quantum circuit. That number is exponentially small, but it is zero exactly when p is 0 or 1, and a sampler accurate to a constant factor would have to tell zero from non-zero. A real device only reaches additive accuracy of about 1/√N, which cannot see a 2⁻ⁿ difference. So the theorem rules out a classical sampler of the idealised output distribution; it does not say that the additive trace estimate is classically hard. The authors also note that an earlier additive-error hardness result for the model, which concerns measuring all the output qubits, rests on an unproven mathematical conjecture.",
        "Fujii and coauthors point out that their sample space has only two outcomes, unlike boson sampling and random circuit sampling, which output exponentially many bit strings. Those two pages on this site discuss the additive-error conjectures for those models.",
      ],
    },
    {
      heading: "Entanglement and discord in the one-clean-qubit state",
      body: [
        "Because the clean qubit is never entangled with the register, DQC1 became the test case for whether a quantum speed-up needs entanglement at all. Datta, Flammia and Caves (2005) looked at every other split of the qubits. They proved that the multiplicative negativity, which is 1 for a separable state, never exceeds √(1 + α²) for any unitary and any split, a constant that does not grow with n; a family of unitaries they built reaches (2α + 3)/4, which is 5/4 at α = 1, and for random circuits with 5 to 10 qubits they report averages near 1.16. For the worked example on this page, scanning every split of the five qubits gave a maximum of 1.2071, which equals (1 + √2)/2, and exactly 1 for the clean qubit against the rest.",
        "Datta, Shaji and Caves then measured quantum discord, the part of the mutual information that a measurement on the clean qubit cannot capture. For Haar-random U and large n they give D = 2 − H₂((1 − α)/2) − log₂(1 + √(1 − α²)) − (1 − √(1 − α²)) log₂e, which is 0.557 bits at α = 1 and 0.131 bits at α = 0.58. They checked it against 500 random unitaries with n = 5 mixed qubits. The table repeats the calculation for n = 4 by direct numerical minimisation over projective measurements on the clean qubit.",
      ],
      table: {
        caption: "Discord D (bits, measurement on the clean qubit) for the DQC1 final state with n = 4. QuantumAtlas calculation in NumPy 2.5.3 and SciPy 1.18.1 (Nelder–Mead over the Bloch sphere from six starting points). Haar mean over 30 seeds.",
        headers: ["Unitary U", "τ", "D at α = 1", "D at α = 0.58"],
        rows: [
          ["Identity", "1", "0", "0"],
          ["Z on one qubit", "0", "0", "0"],
          ["Example circuit with T gates removed (Clifford U)", "−0.0625", "0.5249", "0.1232"],
          ["Example circuit (with T gates)", "0.0533 − 0.0975i", "0.4983", "0.1165"],
          ["One Haar-random U (seed 7)", "0.0221 − 0.0814i", "0.5355", "0.1250"],
          ["Haar mean, 30 samples", "about 0", "0.511 ± 0.023", "0.120 ± 0.006"],
          ["Large-n formula of Datta, Shaji and Caves", "about 0", "0.557", "0.131"],
        ],
      },
      after: [
        "For Haar-random U at α = 1, the mean discord over 20 samples grows from 0.088 bits at n = 1 to 0.412 at n = 2, 0.464 at n = 3 and 0.537 at n = 5, approaching the formula’s 0.557. The zeros in the table come from Hermitian unitaries: when U = U†, the final state can be written as a classical mixture over a basis of the clean qubit. Passante and coauthors used a related test: write the state’s correlation matrix in a Pauli basis; a rank above 2 proves non-zero discord. For the example circuit that rank is 3, for Z on one qubit it is 2.",
        "The Clifford row deserves a comment. Lanyon and coauthors note that a DQC1 implementation built entirely from Clifford gates gives zero discord and is efficiently simulable. A Clifford U is not enough for that, because its controlled version need not be Clifford: conjugating X on the target by controlled-S does not give a Pauli operator, whereas controlled-Z does. That is why the Clifford-only U above still carries 0.52 bits of discord.",
        "For the two-qubit family Lanyon and coauthors ran, U = diag(1, e^(iθ)), the clean qubit reads ⟨X⟩ = (1 + cos θ)/2 and ⟨Y⟩ = (sin θ)/2. The computed discord is 0 at θ = 0 and π, 0.125 bits at θ = π/4 and 3π/4, and 0.202 bits at θ = π/2, while the concurrence is 0 for every θ. Datta, Shaji and Caves call discord a possible better figure of merit and present its role in the speed-up as a conjecture; it has not been shown to be the resource.",
      ],
    },
    {
      heading: "What has been run on hardware, and what it showed",
      body: [
        "Every DQC1 experiment so far has been small enough to compute exactly on a laptop. Their value is in testing the model’s ingredients: whether a nearly random register and a weakly polarised probe really give the predicted signal, and whether the predicted correlations are there. Values below are the authors’ reported values.",
      ],
      table: {
        caption: "DQC1 experiments with opened sources. Years are arXiv posting years.",
        headers: ["Year", "Group", "Platform", "Qubits", "What was measured"],
        rows: [
          ["2005", "Ryan, Emerson, Poulin, Negrevergne, Laflamme", "Liquid-state NMR, trans-crotonic acid, 700 MHz spectrometer", "4 carbon register + 1 methyl probe", "Average fidelity decay under pseudorandom maps, averaged over 20 maps, versus regular evolution"],
          ["2008", "Lanyon, Barbieri, Almeida, White", "Photon polarisation, linear optics", "2 (n = 1)", "Traces of diag(1, e^(iθ)) for θ from −π to π at α = 0.997 and 0.58; tomography showed zero tangle within error and non-zero discord"],
          ["2011", "Passante, Moussa, Trottier, Laflamme", "Liquid-state NMR, carbon-13 of trans-crotonic acid, 700 MHz", "4", "Non-zero discord witnessed after a DQC1 circuit for a Jones-polynomial-related U, with probe bias about 1.4 × 10⁻⁵"],
          ["2019", "Göktaş, Tham, Bonsma-Fisher, Brodutch", "IBM Q 16 Rüschlikon and IBM Q 14 Melbourne", "3 to 8 in total", "Traces of 1- and 3-qubit unitaries against circuit depth; Jones polynomials of three-strand braids"],
        ],
      },
      after: [
        "Lanyon and coauthors report that their optical CNOT succeeds with probability 1/12 and that two-photon coincidences arrived at roughly 100 per second. Agreement with theory is given as reduced χ² values of order 1 to 2 rather than error bars on the trace. The experiment has n = 1, so it says nothing about scaling.",
        "Passante and coauthors did not need full tomography: they checked the rank of the correlation matrix, which was 1 before the circuit and at least 3 after it. Their simulations put the discord in the final state at about 5.4 × 10⁻¹¹ for perfect gates, a tiny amount because of the tiny polarisation, but non-zero is all the witness tests.",
        "Göktaş and coauthors used DQC1 as a benchmark. They report statistical uncertainty below 0.01 for the trace experiments, fitted decay constants between 24.5 and 30.8 under a depolarising model, and a measured distance between two knots’ Jones polynomials of 0.66 ± 0.05 where theory gives 1. They found systematic errors that drifted between calibrations and, at similar gate counts, better results from wider circuits, which they attribute to coherent errors being randomised.",
      ],
    },
    {
      heading: "How to read claims about one-clean-qubit computation",
      body: [
        "DQC1 appears in news about NMR, about quantum machine learning with one clean qubit, and about the role of discord. A few questions sort the solid claims from the loose ones.",
      ],
      bullets: [
        "Is the quantity additive or relative? A trace reported to ±0.01 is meaningful only if the true value is well above 0.01; for a random circuit on 10 qubits it is typically about 0.001.",
        "How many runs, and with what clean-qubit polarisation? The count scales as 1/(αε)², so a weak probe or a tight error bar can make an experiment far longer than the circuit suggests.",
        "Was controlled-U run, or only U? The controlled version is several times deeper; in the example on this page it needed 48 CNOTs instead of 5.",
        "Is the instance classically easy? Small n, Hermitian unitaries, or circuits whose controlled version stays within the Clifford group are all simulable.",
        "Which hardness theorem is cited? The polynomial-hierarchy results concern multiplicative-error sampling; they do not by themselves make an additive trace estimate hard.",
        "Is discord presented as the proven cause of the speed-up? The papers that introduced the idea treat it as a hypothesis.",
      ],
    },
  ],
  refs: [
    { title: "On the Power of One Bit of Quantum Information", url: "https://arxiv.org/pdf/quant-ph/9802037", publisher: "E. Knill and R. Laflamme, arXiv quant-ph/9802037 (Physical Review Letters 81, 5672)", note: "Opened 28 December 2026. Read the full text: definition of the model with one pure qubit and the rest random, the controlled-U circuit for Pauli coefficients tr(σ_b U)/2ⁿ, the O(log(1/p)/ε²) repetition count, the spectrum-measurement application, the oracle separation with the 4r/2ⁿ bound and the remark on depolarising errors. Also opened the abstract page for the 12 February 1998 submission date and DOI." },
    { title: "Estimating Jones polynomials is a complete problem for one clean qubit", url: "https://arxiv.org/pdf/0707.2831", publisher: "P. W. Shor and S. P. Jordan, arXiv 0707.2831", note: "Opened 28 December 2026. Read the full text: DQC1 definition with success probability 2/3, DQC1-completeness of the Jones polynomial at t = e^(2πi/5) and of normalised trace estimation to ±1/poly(n), the partially polarised qubit and logarithmically many clean qubits, and the belief that DQC1 is neither in P nor contains BQP. Abstract page checked for the July 2007 to February 2008 version dates." },
    { title: "Entanglement and the power of one qubit", url: "https://www.arxiv.org/pdf/quant-ph/0505213", publisher: "A. Datta, S. T. Flammia and C. M. Caves, arXiv quant-ph/0505213 (Physical Review A 72, 042316)", note: "Opened 28 December 2026. Read the full text: separability of the clean qubit from the register, the bound √(1 + α²) on multiplicative negativity, the family reaching (2α + 3)/4, and average negativities near 1.16 for 5 to 10 qubits. Journal reference taken from the abstract page." },
    { title: "Quantum discord and the power of one qubit", url: "https://arxiv.org/pdf/0709.0548", publisher: "A. Datta, A. Shaji and C. M. Caves, arXiv 0709.0548 (Physical Review Letters 100, 050502)", note: "Opened 28 December 2026. Read the full text: final-state block form (their equation 9), discord measured on the clean qubit, the large-n formula (their equation 23) giving 2 − log₂e at α = 1, the check with 500 random unitaries at n = 5, and the statement that no entanglement exists between the clean qubit and the rest. DOI from the abstract page." },
    { title: "Experimental quantum computing without entanglement", url: "https://arxiv.org/pdf/0807.0668", publisher: "B. P. Lanyon, M. Barbieri, M. P. Almeida and A. G. White, arXiv 0807.0668 (Physical Review Letters 101, 200501)", note: "Opened 28 December 2026. Read the full text: two-qubit photonic DQC1 with controlled diag(1, e^(iθ)), α = 0.997 and 0.58, success probability 1/12, about 100 coincidences per second, runs L ∼ ln(1/P_e)/ε² and L′ ∼ L/α², zero tangle and non-zero discord, and the remark on all-Clifford implementations. DOI and 4 July 2008 date from the abstract page." },
    { title: "Experimental detection of non-classical correlations in mixed state quantum computation", url: "https://arxiv.org/pdf/1105.2262", publisher: "G. Passante, O. Moussa, D. A. Trottier and R. Laflamme, arXiv 1105.2262", note: "Opened 28 December 2026. Read the full text: four carbon-13 qubits of trans-crotonic acid on a 700 MHz spectrometer, bias about 1.4 × 10⁻⁵, the correlation-matrix rank witness (rank 1 before, at least 3 after), and simulated discord of 5.4 × 10⁻¹¹. Abstract page checked for authors and the May 2011 date." },
    { title: "Characterization of complex quantum dynamics with a scalable NMR information processor", url: "https://www.arxiv.org/pdf/quant-ph/0506085", publisher: "C. A. Ryan, J. Emerson, D. Poulin, C. Negrevergne and R. Laflamme, arXiv quant-ph/0506085", note: "Opened 28 December 2026. Read the full text: trans-crotonic acid with four carbon qubits as the mixed register and the methyl group as probe, DQC1 measurement of average fidelity decay, pseudorandom maps averaged over twenty instances, and the comparison with regular evolution." },
    { title: "On the hardness of classically simulating the one clean qubit model", url: "https://arxiv.org/pdf/1312.2496", publisher: "T. Morimae, K. Fujii and J. F. Fitzsimons, arXiv 1312.2496", note: "Opened 28 December 2026. Read the full text: the DQC1_k model with k measured qubits, collapse of the polynomial hierarchy to the third level for k = 3 under multiplicative error 1 ≤ c < √2, the conjecture for a single measured qubit and the open additive-error question. Abstract page checked for the December 2013 and April 2014 versions." },
    { title: "Impossibility of Classically Simulating One-Clean-Qubit Model with Multiplicative Error", url: "https://link.aps.org/accepted/10.1103/PhysRevLett.120.200502", publisher: "K. Fujii, H. Kobayashi, T. Morimae, H. Nishimura, S. Tamate and S. Tani, Physical Review Letters 120, 200502 (2018), accepted manuscript", note: "Opened 28 December 2026. Checked the single-measured-qubit result with collapse to the second level, the output probability 4p(1 − p)/2ⁿ in their construction, the NQP argument, the remark that an earlier additive-error result relies on an unproven conjecture, and the comparison with IQP and boson sampling." },
    { title: "Benchmarking quantum processors with a single qubit", url: "https://arxiv.org/pdf/1905.05775", publisher: "O. Göktaş, W. K. Tham, K. Bonsma-Fisher and A. Brodutch, arXiv 1905.05775", note: "Opened 28 December 2026. Read the full text: DQC1 trace estimation and Jones polynomial experiments on IBM Q 16 Rüschlikon and IBM Q 14 Melbourne with 3 to 8 qubits, statistical uncertainty below 0.01, decay constants 24.5 to 30.8, the knot distance 0.66 ± 0.05 against 1, and the reduction of a controlled braid generator from about 50 to 5 CNOTs per block." },
  ],
};
