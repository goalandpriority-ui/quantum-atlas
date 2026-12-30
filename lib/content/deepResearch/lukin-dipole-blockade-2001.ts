import type { DeepProfile } from "../deepTypes";

export const lukinDipoleBlockade2001Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in plain words: one excitation per cloud",
      body: [
        "The paper’s central statement is conditional. If every pair of atoms in a cloud interacts strongly enough when both are in a Rydberg state, then a laser that is resonant for one Rydberg excitation cannot create a second one anywhere in the cloud. The cloud then has only two states that the laser can reach from the ground state: nobody excited, and one excitation shared symmetrically by all N atoms. That pair of states is a qubit, and it is driven at a Rabi frequency √N times the single-atom value.",
        "Two inequalities carry the whole argument. The first, written in the paper, is that the smallest splitting of the doubly excited states, κ̄, must be much larger than the Rydberg linewidth γ_r, so that the shifted states are really out of reach and not just broadened. The second is implicit in the error formula: κ̄ must also be large compared with the inverse pulse time 1/T, which for a π pulse is the same as saying it must exceed the collective Rabi frequency √N Ω. A strong collective drive is power-broadened and can push through a weak blockade.",
        "The letter never uses the phrase blockade radius. It speaks of a volume V and the coupling scale κ̄ = ℘²/(ħV). The radius language came later, mostly with van der Waals interactions and single atoms in tweezers. The next section translates the paper’s volume picture into a radius, because that is the quantity a reader meets on every later page.",
      ],
      bullets: [
        "Atoms are frozen during a pulse; motion enters only through Doppler shifts, removed by a two-photon scheme.",
        "The interaction is a resonant Förster exchange r + r → p′ + p″, tuned with electric fields, scaling as 1/r³.",
        "Only symmetric collective states are addressed, because the light illuminates all atoms equally.",
        "Ground-state atoms do not interact at the densities considered, so storage is quiet.",
      ],
    },
    {
      heading: "From a pair coupling to a blockade radius: a worked example at n = 50",
      body: [
        "This example uses the paper’s own ingredients: an inverse-cube Förster coupling, principal quantum number n ≈ 50, about 10⁴ atoms in a 10 µm cube and a 100 ns pulse. The one number the paper does not give is the dipole matrix element ℘. The Saffman, Walker and Mølmer review states that Rydberg dipole moments are of order n²ea₀ and that the largest matrix elements are about 0.5 to 1.5 times n²a₀ (in units of e). This page takes ℘ = n²ea₀ as an illustration, not a value for any specific pair of states.",
        "Step 1, the coupling constant. With e and a₀ from SciPy’s CODATA constants, ℘ = 2,500 × e × a₀ = 2.12 × 10⁻²⁶ C·m. In SI units the pair coupling is ℘²/(4πε₀r³), so C₃ = ℘²/(4πε₀) and, divided by Planck’s constant, C₃/h = 6,094 MHz·µm³. For comparison, Gaëtan and colleagues (2009) quote C₃ ≈ h × 3,200 MHz·µm³ for their rubidium 58d pair, the same order of magnitude.",
        "Step 2, the paper’s κ̄. For V = (10 µm)³ = 1,000 µm³, κ̄/2π = 6,094/1,000 = 6.1 MHz. With the upper matrix element, 1.5n²ea₀, it is 13.7 MHz, and shrinking the cube to 5 µm gives 49 to 110 MHz. The paper’s 10–100 MHz range therefore corresponds to clouds a few micrometres across, or to strong matrix elements, not to a full 10 µm cube with an average dipole.",
        "Step 3, the drive. A collective π pulse needs √N Ω T = 2π. With N = 10⁴ and T = 100 ns, √N = 100, so the single-atom Rabi frequency is only Ω/2π = 100 kHz, and the collective frequency is √N Ω/2π = 10 MHz. The √N factor means a weak laser suffices, but it also means the blockade must beat 10 MHz, not 100 kHz.",
        "Step 4, the radius. Set the pair coupling equal to the collective drive: C₃/R_b³ = √N Ω. Then R_b = (6,094/10)^(1/3) = 8.48 µm. Had we wrongly compared with the single-atom 100 kHz, we would get 39 µm and conclude that any cloud is safe.",
        "Step 5, check the cloud. Across one 10 µm edge the coupling is 6.1 MHz, already below 10 MHz. Between opposite corners, 17.3 µm apart, it is 1.17 MHz, a factor 5.2 weaker than across an edge. A uniformly filled 10 µm cube is therefore not fully blockaded at this drive; the computation in the next section shows that about a quarter of its pairs lie outside R_b.",
      ],
      table: {
        caption: "Illustrative κ̄/2π = C₃/(hV) for cubic clouds at n = 50, with ℘ = f × n²ea₀ (f range from the Saffman, Walker and Mølmer review). Computed for this page with SciPy constants; not values from the 2001 paper.",
        headers: ["Cube side", "Volume", "κ̄/2π, f = 0.5", "κ̄/2π, f = 1.0", "κ̄/2π, f = 1.5"],
        rows: [
          ["10 µm", "1,000 µm³", "1.5 MHz", "6.1 MHz", "13.7 MHz"],
          ["7 µm", "343 µm³", "4.4 MHz", "17.8 MHz", "40.0 MHz"],
          ["5 µm", "125 µm³", "12.2 MHz", "48.8 MHz", "109.7 MHz"],
        ],
      },
      after: [
        "Two scalings fall out of the example. Because the collective drive grows as √N, the inverse-cube blockade radius shrinks as N^(−1/6): from 1 to 10⁴ atoms at fixed single-atom Ω it falls to 0.215 of its single-atom value. For a van der Waals coupling the same argument gives N^(−1/12), a factor 0.464 over the same range. The 2024 superatom review by Shao and colleagues writes the van der Waals form, R_b = [C₆/(ħ√N Ω₀)]^(1/6), explicitly. The site’s neutral-atom lesson and dictionary entries work through the van der Waals radius for single atoms; this example is the inverse-cube, many-atom case the 2001 paper actually treats.",
      ],
    },
    {
      heading: "Why the weakest pairs set the error",
      body: [
        "Eq. (4) of the paper writes the double-excitation probability as an average over pairs, p_doub ∼ (1/N²) Σ_ij 1/(κ_ij T)². Each term is the leakage through one pair, and it grows as the sixth power of the pair’s separation, because κ_ij ∝ 1/r_ij³. The sum is therefore dominated by the most distant pairs, which is the opposite of what intuition about “strong interactions” suggests.",
        "The paper then approximates the sum by 1/[4π(κ̄T)²]. Writing κ_ij = C₃/r_ij³ and κ̄ = C₃/V, the ratio of the two is a pure geometric number, ⟨r⁶⟩/V², averaged over pairs of points in the cloud. For a cube it has an exact value: the coordinate differences of two random points in a unit interval have ⟨d²⟩ = 1/6, ⟨d⁴⟩ = 1/15 and ⟨d⁶⟩ = 1/28, which combine to 3/28 + 1/5 + 1/36 = 0.3349. The listing below checks it by sampling and adds two numbers the paper does not give.",
      ],
      code: {
        caption: "Monte Carlo of the pair average in Eq. (4) for a uniformly filled 10 µm cube, using this page’s illustrative C₃/h = 6,094 MHz·µm³. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(7)",
          "M, L, C3 = 2_000_000, 10.0, 6094.0",
          "a, b = rng.random((M, 3)) * L, rng.random((M, 3)) * L",
          "r = np.linalg.norm(a - b, axis=1)",
          "kappa = C3 / r**3",
          "kbar = C3 / L**3",
          "geo = np.mean((kbar / kappa) ** 2)",
          "Rb = (C3 / 10.0) ** (1 / 3)",
          "far = r > Rb",
          "# printed output:",
          "# kappa_bar/2pi = 6.09 MHz",
          "# geometric factor = 0.3356 (paper: 1/(4 pi) = 0.0796)",
          "# R_b = 8.48 um; pairs beyond R_b = 0.243",
          "# share of error sum from those pairs = 0.818",
          "# median pair coupling = 21.0 MHz",
        ],
      },
      after: [
        "Three things follow. First, read literally for a cube, the pair sum is about 4.2 times the paper’s 1/(4π) approximation; for a sphere of the same volume the sampled factor is 0.243, about 3.1 times larger. The paper writes ∼ and ≈, and an order-of-magnitude estimate is all it claims, so this is not an error in the paper, but it means its 1% figure carries a factor of a few either way. Second, 24% of pairs sit beyond the 8.48 µm blockade radius, and they contribute 82% of the error sum. Third, the median pair coupling is 21 MHz, more than three times κ̄: quoting a typical interaction hides the tail that actually causes errors. The Saffman review makes the same point in general form, defining the blockade shift B by an average of 1/Δ² over pairs so that the weakest pairs dominate.",
      ],
      table: {
        caption: "Geometric factor ⟨r⁶⟩/V² that converts the paper’s pair sum into units of 1/(κ̄T)². Computed for this page (exact value for the cube; 2 × 10⁶ sampled pairs for both shapes).",
        headers: ["Cloud shape", "⟨r⁶⟩/V²", "Ratio to the paper’s 1/(4π) = 0.0796"],
        rows: [
          ["Cube, exact", "0.3349", "4.21"],
          ["Cube, sampled", "0.3356", "4.22"],
          ["Sphere, sampled", "0.2431", "3.05"],
        ],
      },
    },
    {
      heading: "The authors’ error budget, recomputed",
      body: [
        "With the paper’s formulas and its own ranges, the two error terms can be evaluated directly. One convention has to be chosen: the paper does not say whether κ̄ and γ_r are angular frequencies or ordinary frequencies. This page treats a value quoted as “10 MHz” as κ̄ = 2π × 10 MHz, the usual convention in atomic physics, and shows γ_r both ways.",
        "For T = 100 ns, κ̄/2π = 10 MHz gives κ̄T = 6.28 and p_doub = 1/(4π × 6.28²) = 0.20%. At 100 MHz it is 0.002%. The illustrative 6.1 MHz from the worked example gives 0.54%. The decay term is p_deph = γ_r T: 0.10% if γ_r = 10⁴ s⁻¹ and 0.63% if γ_r = 2π × 10 kHz. Every entry is below 1%, which is the authors’ conclusion, but the margin depends on the factor of 3 to 4 from cloud geometry found above.",
      ],
      table: {
        caption: "Error terms of Eq. (4) for a 100 ns collective π pulse. Formulas from Lukin et al. (2001); inputs from the paper’s stated ranges or this page’s example; arithmetic computed for this page.",
        headers: ["Input", "κ̄T", "p_doub = 1/[4π(κ̄T)²]", "p_doub with cube factor 0.335", "Note"],
        rows: [
          ["κ̄/2π = 6.1 MHz", "3.83", "0.54%", "2.3%", "This page’s 10 µm cube, ℘ = n²ea₀"],
          ["κ̄/2π = 10 MHz", "6.28", "0.20%", "0.85%", "Low end of the paper’s range"],
          ["κ̄/2π = 100 MHz", "62.8", "0.002%", "0.0085%", "High end of the paper’s range"],
          ["γ_r = 10⁴ s⁻¹", "not used", "p_deph = 0.10%", "not used", "Decay, ordinary-rate reading"],
          ["γ_r = 2π × 10 kHz", "not used", "p_deph = 0.63%", "not used", "Decay, angular reading"],
        ],
      },
      after: [
        "The cube-factor column is the pair sum taken literally for a uniform cube, κ̄ unchanged. It shows the one case where the budget passes 1%: a full 10 µm cube with an average dipole. That is consistent with the paper’s own hedge that the volume should be smaller than (10 µm)³.",
        "A second check is on the ensemble itself. The paper requires the mean spacing to be below the reduced wavelength, N/V ≤ (2π/λ)³, so that collective decay rates equal single-atom ones. For 10⁴ atoms in (10 µm)³ the density is 10¹³ cm⁻³; for the rubidium D2 line at 780 nm, (2π/λ)³ = 5.2 × 10¹⁴ cm⁻³, 52 times larger, so the condition holds. The same density is where footnote 17 puts ground-Rydberg shifts at a few hundred kilohertz.",
      ],
    },
    {
      heading: "Building number states one atom at a time",
      body: [
        "The protocol in the paper’s Figure 2b adds atoms to the storage level q one at a time. Each round has two pulses. A blockaded Rydberg pulse of area π/√(N − n) lifts exactly one more atom to r, because the blockade forbids two. A storage pulse of area π/√(n + 1) then moves that atom from r into q. The √(n + 1) factor is the bosonic enhancement of adding a quantum to a mode that already holds n.",
        "The interesting feature is how different the two pulse trains are. Relative to the first pulse, the Rydberg pulses barely change: with N = 10⁴, the fourth one is only 1.00015 times the first. The storage pulses change a lot: they fall as 1/√(n + 1), from π to π/2 by the fourth round. An experiment that forgot the bosonic factor would put the wrong amount of population into q from the second round on.",
      ],
      table: {
        caption: "Pulse areas for the first four rounds of the number-state ladder, from the conditions √(N − n)∫Ω dτ = π and √(n + 1)∫Ω_q dτ = π given in the paper. N = 10⁴; computed for this page.",
        headers: ["Round (n before → after)", "Storage pulse area", "Rydberg pulse area relative to round 1", "State after the round"],
        rows: [
          ["0 → 1", "π", "1.00000", "|q¹⟩, one atom in q"],
          ["1 → 2", "π/√2 = 0.707π", "1.00005", "|q²⟩"],
          ["2 → 3", "π/√3 = 0.577π", "1.00010", "|q³⟩"],
          ["3 → 4", "π/2 = 0.500π", "1.00015", "|q⁴⟩"],
        ],
      },
      after: [
        "Running the ladder backwards empties the state, and reversing that sequence of 2n pulses builds any superposition of number states. The authors point to two uses: atomic clocks and interferometers that beat the standard quantum limit, and an “atom gun” that releases a chosen number of atoms. The Shao review notes that the repeated blockaded excitation shown by Ebert and colleagues for 1 to 15 atoms can be used to prepare atomic Fock states in this way.",
      ],
    },
    {
      heading: "The ensemble phase gate, traced state by state",
      body: [
        "In the second gate scheme, qubit 1 is stored as one atom in sublevel q₊ and qubit 2 as one atom in q₋, both inside a single ensemble. The four basis states are |g⟩ (both qubits 0), |q₊⟩, |q₋⟩ and |q₊, q₋⟩. The gate is three pulses, and it is easiest to follow each basis state through them.",
      ],
      bullets: [
        "|g⟩: no atom is in q₊ or q₋, so none of the pulses does anything. Result: |g⟩.",
        "|q₊⟩: pulse 1 finds no q₋ atom. Pulse 2, a 2π rotation on q₊ ↔ r₊, returns the atom with a sign −1, a property of any two-level system rotated by 2π. Pulse 3 finds nothing. Result: −|q₊⟩.",
        "|q₋⟩: pulse 1, a π pulse, lifts the q₋ atom to r₋. Pulse 2 finds no q₊ atom. Pulse 3, another π pulse, returns it; two π pulses make a 2π rotation and a sign −1. Result: −|q₋⟩.",
        "|q₊, q₋⟩: pulse 1 lifts the q₋ atom to r₋. Pulse 2 tries to excite the q₊ atom, but the r₋ atom blocks it, so it acquires no phase. Pulse 3 returns r₋ with the sign −1. Result: −|q₊, q₋⟩.",
      ],
      after: [
        "This reproduces the paper’s Eq. (5): the gate is diag(1, −1, −1, −1) in the basis above. Multiplying by a Z gate on each qubit, which gives diag(1, −1, −1, 1), turns it into diag(1, 1, 1, −1), the standard controlled-Z, so the two differ only by single-qubit phases (checked for this page with NumPy). The blockade does the essential work in the last line: without it, the q₊ atom would also pick up −1 and the gate would factor into two independent sign flips.",
        "The same three-pulse pattern is the gate Jaksch and colleagues proposed for single atoms in 2000. What the ensemble version adds is a cost the trace hides: before and after the gate the qubits must be mapped between their home ensembles and the shared one, and each mapping is another collective operation with its own errors.",
      ],
    },
    {
      heading: "How experiments tested each prediction",
      body: [
        "The paper makes several separable predictions: a blockade in a mesoscopic gas, a √N collective Rabi frequency, blockade between two separated atoms, single-photon generation, ensemble qubits, and gates. They were tested over about fifteen years by different groups, usually not in the Förster regime the paper assumed. The table lists the experiments opened for this page with the numbers their authors reported.",
      ],
      table: {
        caption: "Experimental tests of the 2001 predictions. Values are the authors’ reported numbers from the pages listed in the references (Dudin and Kuzmich as summarised by Physics Today).",
        headers: ["Year", "Group (first author)", "System", "What was reported", "Prediction tested"],
        rows: [
          ["2004", "Tong et al., Connecticut", "Ultracold atomic gas", "Excitation suppressed by up to a factor of 6.4, attributed to van der Waals interactions", "Blockade in a gas"],
          ["2007", "Heidemann et al., Stuttgart", "Ultracold gas", "One excitation among several thousand atoms per blockade volume; Rabi frequency scaling as √N", "√N collective drive"],
          ["2009", "Urban et al., Wisconsin", "Two ⁸⁷Rb atoms 11 µm apart, 79d₅/₂", "Double-excitation probability about 0.3 at Ω/2π = 0.51 MHz", "Blockade between separated atoms"],
          ["2009", "Gaëtan et al., Palaiseau", "Two ⁸⁷Rb atoms 3.6 µm apart, 58d₃/₂", "Collective Rabi frequency 9.7 MHz against 7.0 MHz single-atom, ratio 1.38 ± 0.03", "N = 2 case of √N"],
          ["2012", "Dudin and Kuzmich, Georgia Tech", "Several hundred ⁸⁷Rb atoms in a 15 µm cloud", "Single photons with g⁽²⁾(0) = 0.040; two-photon suppression about 25 near n = 100", "Blockade photon source"],
          ["2014", "Ravets et al., Palaiseau", "Two single Rydberg atoms, field-tuned", "Coherent exchange scaling as 1/R³ at a Förster resonance, at distances up to 15 µm", "The paper’s interaction type"],
          ["2015", "Ebert et al., Wisconsin", "Ensembles averaging 7.6 Rb atoms", "Blockade fidelity 0.89(1) between two ensemble qubits; T₂ = 2.6 ms, falling about as 1/N", "Ensemble qubits"],
        ],
      },
      after: [
        "Two of these deserve a closer look against the worked example. For Gaëtan’s pair, C₃/h ≈ 3,200 MHz·µm³ gives 68.6 MHz at their 3.6 µm spacing, about seven times their collective Rabi frequency, and an inverse-cube blockade radius of (3,200/9.7)^(1/3) = 6.9 µm at that drive (computed for this page). Their atoms sat well inside it. Urban’s atoms were 11 µm apart, and the blockade was partial, which their own model reproduced. The pattern matches the lesson of the corner-pair calculation: blockade fails first at the largest separations.",
        "Ebert’s result tests a weakness rather than a strength: the ensemble qubit’s coherence time falls roughly as one over the atom number, because each extra atom is one more way for the shared excitation to dephase. The 2001 paper argued that collective dephasing equals single-atom dephasing when single-particle processes dominate; the measured 1/N scaling is the experimental form of that caveat, since a collective state with N atoms is exposed to the dephasing of all of them.",
      ],
    },
    {
      heading: "What the paper is often misquoted as saying",
      body: [
        "Several things are attributed to the paper that it does not say.",
      ],
      bullets: [
        "It is not the first proposal of a Rydberg blockade. The two-atom mechanism is in Jaksch et al. (2000), which the 2001 paper cites as its Ref. 15. The 2001 contribution is the extension to ensembles, the name dipole blockade, and the collective protocols.",
        "It does not use the van der Waals C₆/R⁶ interaction. Its coupling is a resonant Förster exchange that scales as 1/R³, tuned with electric fields. Saffman, Walker and Mølmer describe both regimes and the crossover distance R_c between them, about 9.5 µm for rubidium 100s states.",
        "It does not define a blockade radius. It uses a volume and the scale κ̄ = ℘²/(ħV). The formula R_b = (C₆/ħΩ)^(1/6) seen on many pages is later and refers to the van der Waals case.",
        "It does not claim a gate fidelity. The 1% figure is an order-of-magnitude bound on two error terms for one collective pulse, under the assumptions listed in the first section.",
        "It is not a proposal for one atom per tweezer. Today’s neutral-atom processors use that layout, and they owe their gate to the same blockade, but the 2001 paper’s qubit is a whole cloud.",
      ],
      table: {
        caption: "Scaling with principal quantum number n, from the Saffman, Walker and Mølmer review, and the implied change in an inverse-cube blockade radius at fixed drive (computed for this page).",
        headers: ["Quantity", "Scaling (review)", "Factor from n = 50 to n = 70", "Factor from n = 50 to n = 100"],
        rows: [
          ["Resonant dipole-dipole coupling (Förster)", "n⁴", "3.84", "16"],
          ["Inverse-cube blockade radius, (C₃)^(1/3)", "n^(4/3)", "1.57", "2.52"],
          ["Radiative lifetime", "about n³", "2.74", "8"],
          ["Van der Waals coefficient C₆", "typically n¹¹", "40.5", "2,048"],
        ],
      },
    },
    {
      heading: "Open questions the ensemble picture leaves",
      body: [
        "The first is size. A blockaded ensemble is limited by its farthest pair, and the weakest-pair calculation above shows how sharply the error grows with cloud size for an inverse-cube interaction. Making the cloud smaller makes the blockade better but reduces the optical depth that made ensembles attractive for coupling to light. Where the best compromise lies depends on the state, the geometry and the drive, and the superatom literature reviewed by Shao and colleagues in 2024 still treats it case by case.",
        "The second is dephasing of the shared excitation. Atomic motion writes a position-dependent phase onto the collective state, and the Shao review gives a motional coherence time of about 6 µs for a 1.25 µm spin wave at 10 µK. Ebert and colleagues’ 1/N scaling of T₂ is a related effect. Neither was part of the 2001 error budget, which treated pulses only.",
        "The third is scale. The paper proposed linking ensembles through low-loss fibres or low-Q cavities but did not estimate the losses, and how many ensembles could be linked before those losses dominate remains open.",
        "For gates, the status is clearer. Evered and colleagues reported in 2023 a CZ fidelity of 99.52(4)% between rubidium atoms 2 µm apart in the 53S state, with an interaction of about 450 MHz against a 4.6 MHz Rabi frequency, and global benchmarking on up to 60 atoms at once. The ratio of interaction to drive there is close to 100, far beyond what a 10 µm ensemble could offer, which is part of why single atoms, not clouds, carry today’s blockade gates.",
      ],
    },
  ],
  refs: [
    {
      title: "Dipole blockade and quantum information processing in mesoscopic atomic ensembles (arXiv:quant-ph/0011028)",
      url: "https://arxiv.org/abs/quant-ph/0011028",
      publisher: "arXiv (Physical Review Letters 87, 037901, 2001)",
      note: "Opened 30 December 2026. Abstract page: title, seven authors, submission on 7 November 2000 and DOI 10.1103/PhysRevLett.87.037901. Also opened the full text at arxiv.org/pdf/quant-ph/0011028 for Eq. (1) to Eq. (5), the definition of κ̄, the numerical estimates (10⁴ atoms, (10 µm)³, n ≈ 50, γ_r below 10 kHz, κ̄ of 10–100 MHz, T below 100 ns, errors below 1%), footnote 17, the figures and the affiliations.",
    },
    {
      title: "Fast quantum gates for neutral atoms (arXiv:quant-ph/0004038)",
      url: "https://arxiv.org/abs/quant-ph/0004038",
      publisher: "arXiv (Physical Review Letters 85, 2208, 2000)",
      note: "Opened 30 December 2026. Checked authors (Jaksch, Cirac, Zoller, Rolston, Côté, Lukin), DOI 10.1103/PhysRevLett.85.2208, submission in April 2000, and the abstract’s statement that the gate uses dipole-dipole interactions of Rydberg atoms in constant electric fields.",
    },
    {
      title: "Quantum information with Rydberg atoms (arXiv:0909.4777)",
      url: "https://arxiv.org/pdf/0909.4777",
      publisher: "arXiv (Reviews of Modern Physics 82, 2313, 2010)",
      note: "Opened 30 December 2026. Full text read for: Förster coupling scaling as n⁴, van der Waals typically n¹¹, lifetimes about n³, dipole moments of order n²ea₀ with largest matrix elements 0.5–1.5 n²a₀, the ensemble encoding with √N enhancement, the weighted blockade shift B, and the crossover distance R_c ≈ 9.5 µm for rubidium 100s states. DOI 10.1103/RevModPhys.82.2313 checked on the abstract page arxiv.org/abs/0909.4777v2.",
    },
    {
      title: "Local blockade of Rydberg excitation in an ultracold gas (arXiv:physics/0402113)",
      url: "https://arxiv.org/abs/physics/0402113",
      publisher: "arXiv (Physical Review Letters 93, 063001, 2004)",
      note: "Opened 30 December 2026. Checked authors (Tong, Farooqi, Stanojevic, Krishnan, Zhang, Côté, Eyler, Gould), DOI 10.1103/PhysRevLett.93.063001, and the abstract’s suppression by up to a factor of 6.4 attributed to van der Waals interactions.",
    },
    {
      title: "Evidence for coherent collective Rydberg excitation in the strong blockade regime (arXiv:quant-ph/0701120)",
      url: "https://www.arxiv.org/abs/quant-ph/0701120",
      publisher: "arXiv (Physical Review Letters 99, 163601, 2007)",
      note: "Opened 30 December 2026. Checked authors (Heidemann, Raitzsch, Bendkowsky, Butscher, Löw, Santos, Pfau), journal reference, and the abstract’s statements that one atom out of several thousand in a blockade volume is excited and that the collective Rabi frequency scales with the square root of system size.",
    },
    {
      title: "Observation of Rydberg blockade between two atoms (arXiv:0805.0758)",
      url: "https://arxiv.org/pdf/0805.0758",
      publisher: "arXiv (Urban et al., 2009)",
      note: "Opened 30 December 2026. Full text read for: ⁸⁷Rb atoms in traps 11 µm apart, the 79d₅/₂ Rydberg state, measured Rabi frequency Ω/2π = 0.51 MHz, and a measured double-excitation probability of about 0.3 consistent with the authors’ model.",
    },
    {
      title: "Observation of collective excitation of two individual atoms in the Rydberg blockade regime (arXiv:0810.2960)",
      url: "https://www.arxiv.org/pdf/0810.2960",
      publisher: "arXiv (Nature Physics 5, 115, 2009)",
      note: "Opened 30 December 2026. Full text read for: 58d₃/₂ state of ⁸⁷Rb, atoms 3.6 µm apart, single-atom Rabi frequency 7.0 MHz, two-atom collective frequency 9.7 MHz, ratio 1.38 ± 0.03 against √2, and C₃ ≈ h × 3,200 MHz·µm³ giving about 50 MHz at 4 µm. Journal reference and DOI 10.1038/nphys1183 checked on the abstract page.",
    },
    {
      title: "Rydberg excitations power a new single-photon source",
      url: "https://physicstoday.aip.org/news/rydberg-excitations-power-a-new-single-photon-source",
      publisher: "Physics Today (2012)",
      note: "Opened 30 December 2026. Article on Dudin and Kuzmich, Science 336, 887 (2012): several hundred ⁸⁷Rb atoms in a 15 µm cloud, best g⁽²⁾(0) of 0.040, two-photon suppression of about 25 near n ≈ 100, and its citation of Lukin et al. (2001) as the theoretical study that started wide research on the blockade.",
    },
    {
      title: "Coherent dipole-dipole coupling between two single atoms at a Förster resonance (arXiv:1405.7804)",
      url: "https://arxiv.org/abs/1405.7804v1",
      publisher: "arXiv (Nature Physics, DOI 10.1038/NPHYS3119)",
      note: "Opened 30 December 2026. Checked authors (Ravets, Labuhn, Barredo, Béguin, Lahaye, Browaeys), DOI 10.1038/NPHYS3119, electric-field tuning to a Förster resonance, distances up to 15 µm and the 1/R³ scaling of the exchange frequency.",
    },
    {
      title: "Coherence and Rydberg blockade of atomic ensemble qubits (arXiv:1501.04083)",
      url: "https://www.arxiv.org/abs/1501.04083",
      publisher: "arXiv (Physical Review Letters 115, 093601, 2015)",
      note: "Opened 30 December 2026. Checked authors (Ebert, Kwon, Walker, Saffman), journal reference, W-state encoding of ensemble qubits, mean atom number 7.6, T₂ = 2.6(3) ms scaling roughly inversely with atom number, and blockade fidelity 0.89(1).",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral atom quantum computer (arXiv:2304.05420)",
      url: "https://arxiv.org/pdf/2304.05420",
      publisher: "arXiv (Nature 622, 268–272, 2023)",
      note: "Opened 30 December 2026. Full text read for: CZ fidelity 99.52(4)%, global benchmarking on 20 and 60 atoms, the 53S₁/₂ state, interaction about 2π × 450 MHz at 2 µm and Rabi frequency 2π × 4.6 MHz. Journal citation (Nature 622, 268–272) checked on the IDEAS/RePEc record.",
    },
    {
      title: "Rydberg superatoms: An artificial quantum system for quantum information processing and quantum optics (arXiv:2404.05330)",
      url: "https://arxiv.org/pdf/2404.05330",
      publisher: "arXiv (review, 2024)",
      note: "Opened 30 December 2026. Review by Shao, Su, Li, Nath, Wu and Li. Read for: the superatom definition, the N-dependent blockade radius R_b = [C₆/(ħ√N Ω₀)]^(1/6), the √N enhancement, the list of experiments (Dudin 2012, Ebert 2014 many-body Rabi oscillations for 1 to 15 atoms, Zeiher 2015), and the motional coherence time of about 6 µs for a 1.25 µm spin wave at 10 µK.",
    },
  ],
};
