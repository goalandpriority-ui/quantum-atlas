import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy/SciPy on 10 Dec 2026.
export const eigenstateThermalization: DictionaryTerm = {
  slug: "eigenstate-thermalization",
  term: "Eigenstate Thermalization Hypothesis (ETH)",
  shortDefinition: "The hypothesis that, in a chaotic many-body quantum system, every individual energy eigenstate already looks thermal for few-body observables: the expectation value in one eigenstate equals the microcanonical average at that energy, and off-diagonal matrix elements are exponentially small and random-looking. It explains how an isolated quantum system, evolving unitarily, can still relax to the predictions of statistical mechanics.",
  category: "Core Principles",
  definition: "An isolated quantum system evolves unitarily and never forgets its initial state, yet experiments and simulations show local observables settling to thermal values. The eigenstate thermalization hypothesis explains this. Srednicki's 1994 paper showed that a many-particle system approaches thermal equilibrium if its energy eigenfunctions behave like Gaussian random functions (Berry's conjecture, expected for classically chaotic systems), and named the phenomenon eigenstate thermalization. D'Alessio, Kafri, Polkovnikov and Rigol's review states the modern form as an ansatz for matrix elements of an observable O in the energy eigenbasis: O_mn = O(Ē)δ_mn + e^{−S(Ē)/2} f_O(Ē, ω) R_mn, where O(Ē) is the smooth microcanonical value, S is the thermodynamic entropy, f_O is a smooth function and R_mn are random numbers of zero mean and unit variance. The diagonal part means each eigenstate gives the thermal answer; the tiny off-diagonal part means fluctuations around it dephase and vanish. Rigol, Dunjko and Olshanii showed numerically in 2008 that a system of only 5 hard-core bosons on 21 lattice sites thermalises in this way. ETH is expected to hold for few-body observables in non-integrable systems; integrable and many-body-localised systems violate it, which is why time crystals and other non-thermal phases need such systems.",
  technicalDefinition: "ETH ansatz (D'Alessio et al., Eq. 62): O_mn = O(Ē)δ_mn + e^{−S(Ē)/2} f_O(Ē, ω) R_mn, with Ē = (E_m + E_n)/2, ω = E_n − E_m. Consequences: (i) the diagonal ensemble Σ|c_m|²O_mm equals the microcanonical value up to corrections of order the energy variance and e^{−S/2}; (ii) eigenstate-to-eigenstate fluctuations of O_mm shrink as e^{−S/2}, exponentially in system size; (iii) temporal fluctuations of ⟨O(t)⟩ about the long-time average are exponentially small. Companion signature: energy-level statistics follow random-matrix (Wigner–Dyson) behaviour, e.g. the GOE Wigner surmise P(ω) = (πω/2)e^{−πω²/4}, instead of Poisson P(ω) = e^{−ω} seen in integrable systems (Berry–Tabor). ETH is not expected to hold for projectors onto eigenstates themselves, which D'Alessio et al. note explicitly.",
  analogy: "Imagine a huge library where every book, opened to any page, reads like an average sample of the whole library's language. You cannot tell which book you picked from a few random sentences. ETH says that in a chaotic system each energy eigenstate is like that: any small, local look at it gives the same 'average' answer as the whole thermal ensemble.",
  useCases: [
    "Explaining thermalisation of isolated quantum systems, including quantum simulators",
    "Diagnosing chaos versus integrability or localisation in many-body models",
    "Understanding when quantum processors running many-body dynamics will lose memory of initial states",
    "Background for non-thermal phases (many-body localisation, time crystals) that evade ETH",
  ],
  relatedTerms: [
    { slug: "quantum-scrambling", term: "Quantum Scrambling" },
    { slug: "time-crystal", term: "Time Crystal" },
    { slug: "ising-model", term: "Ising Model" },
    { slug: "expectation-value", term: "Expectation Value" },
    { slug: "hamiltonian-simulation", term: "Hamiltonian Simulation" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "quantum-phase-transition", term: "Quantum Phase Transition" },
  ],
  misconceptions: [
    "ETH does not say the whole system ends up in a mixed state. The global state stays pure; only few-body observables (and small subsystems) look thermal.",
    "ETH is a hypothesis, not a theorem. D'Alessio et al. note there is no rigorous understanding of which observables satisfy it; support comes from numerics on many lattice models.",
    "Integrable systems do not thermalise in the usual way. They have many conserved quantities, and their eigenstate expectation values fluctuate strongly even at the same energy.",
    "ETH does not apply to every operator. Projectors onto individual eigenstates violate it by construction.",
  ],
  comparison: [
    "ETH vs classical ergodicity: classical thermalisation comes from chaotic trajectories exploring phase space; quantum ETH puts the thermal behaviour inside each eigenstate, since linear quantum evolution has no trajectory chaos.",
    "Chaotic vs integrable systems: chaotic systems show Wigner–Dyson level statistics and small eigenstate-to-eigenstate fluctuations; integrable ones show Poisson statistics and large fluctuations.",
    "Diagonal ensemble vs microcanonical ensemble: the first uses the actual overlaps |c_m|² of the initial state; ETH makes it agree with the second for few-body observables.",
    "ETH vs many-body localisation: MBL systems have local conserved quantities, retain memory of initial states and violate ETH; this is the mechanism behind MBL time crystals.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Ansatz", value: "O_mn = O(Ē)δ_mn + e^{−S(Ē)/2} f_O(Ē, ω) R_mn" },
    { label: "Named", value: "Srednicki, 1994 ('eigenstate thermalization')" },
    { label: "Early numerics", value: "5 hard-core bosons on 21 sites thermalise (Rigol, Dunjko, Olshanii)" },
    { label: "Level statistics", value: "Wigner–Dyson for chaotic, Poisson for integrable" },
    { label: "Our check (N = 12)", value: "Mean gap ratio 0.529 (chaotic) vs 0.420 (integrable)" },
  ],
  article: [
    {
      h: "Level statistics: telling chaos from integrability",
      p: [
        "D'Alessio et al. open with random-matrix theory: in chaotic systems neighbouring energy levels repel, so small spacings are rare (Wigner–Dyson statistics), while in integrable systems levels are uncorrelated (Poisson statistics). For normalised spacings the GOE Wigner surmise P(ω) = (πω/2)e^{−πω²/4} gives only 0.8% of spacings below 0.1, while the Poisson law e^{−ω} gives 9.5%.",
        "We checked this on spin chains of 8, 10 and 12 sites with H = Σ ZᵢZᵢ₊₁ + gΣXᵢ + hΣZᵢ (open ends, plus a 0.1 field on the first site to break reflection symmetry). With g = 0.9, h = 0.8 the model is non-integrable; with h = 0 it is the transverse-field Ising chain, which is integrable. As a statistic we used the mean ratio r of consecutive level spacings (smaller over larger) in the middle half of the spectrum, and calibrated it on our own samples: a 2000 × 2000 random GOE matrix gave 0.537 and uncorrelated Poisson levels gave 0.379.",
        "The chaotic chain gave r = 0.537, 0.553 and 0.529 for N = 8, 10 and 12, matching the GOE value. The integrable chain gave 0.342, 0.357 and 0.420, near the Poisson side. (The integrable value drifts because we did not separate the chain's remaining parity symmetry; mixing symmetry sectors also produces Poisson-like statistics.)",
      ],
      table: {
        head: ["N", "Mean r, chaotic (g = 0.9, h = 0.8)", "Mean r, integrable (g = 0.9, h = 0)", "Mean |Δ⟨X_c⟩| chaotic", "Mean |Δ⟨X_c⟩| integrable"],
        rows: [
          ["8", "0.537", "0.342", "0.195", "0.285"],
          ["10", "0.553", "0.357", "0.111", "0.243"],
          ["12", "0.529", "0.420", "0.071", "0.240"],
        ],
        caption: "QuantumAtlas exact diagonalisation with NumPy, 10 December 2026. Reference values from our own samples: GOE 0.537, Poisson 0.379. Δ⟨X_c⟩ is the difference in ⟨X⟩ on the centre site between neighbouring eigenstates in the middle half of the spectrum.",
      },
    },
    {
      h: "Eigenstate-to-eigenstate fluctuations shrink in chaotic systems",
      p: [
        "The diagonal part of the ETH ansatz says O_mm should be a smooth function of energy, with fluctuations of order e^{−S/2}. We computed ⟨m|X_c|m⟩, the x-magnetisation of the centre spin, in every eigenstate and measured the average difference between neighbouring eigenstates in the middle half of the spectrum.",
        "In the chaotic chain this difference fell from 0.195 (N = 8) to 0.111 (N = 10) to 0.071 (N = 12): each two extra spins cut it by roughly a factor 1.6–1.8, the kind of steady shrinkage expected from e^{−S/2} with S growing linearly in N. In the integrable chain it stayed at 0.24–0.29: neighbouring eigenstates at almost the same energy give very different answers, because they carry different values of the many conserved quantities.",
        "This is the practical content of ETH: in a chaotic system, knowing the energy is enough to predict local observables, eigenstate by eigenstate.",
      ],
    },
    {
      h: "A quench that thermalises",
      p: [
        "To see thermalisation in time, we prepared the 12-spin chaotic chain in a product state with every spin tilted by 0.4π from +z toward −x, then evolved it exactly. Its energy was −6.22, inside the spectrum from −14.97 to 22.58, and it overlapped with about 64 eigenstates in the participation-ratio sense.",
        "The centre spin's ⟨X⟩ started at −0.951 and settled within a few time units: −0.228 at t = 1, −0.255 at t = 5, −0.259 at t = 20 and −0.270 at t = 100. The diagonal-ensemble prediction Σ|c_m|²X_mm was −0.259, and a canonical ensemble with the same mean energy (β = 0.269) gave −0.226. The ⟨Z⟩ of the same spin went from 0.309 to about −0.1, with diagonal value −0.094 and canonical value −0.125.",
        "The remaining 0.03 differences between the diagonal and canonical predictions are finite-size effects at N = 12. Rigol, Dunjko and Olshanii made the same comparison with 5 bosons on 21 sites and found that the long-time state matched the microcanonical prediction, and that the reason was ETH rather than averaging over many eigenstates.",
      ],
      table: {
        head: ["Quantity", "t = 0", "t = 5", "t = 20", "t = 100", "Diagonal ensemble", "Canonical (β = 0.269)"],
        rows: [
          ["⟨X_c⟩", "−0.951", "−0.255", "−0.259", "−0.270", "−0.259", "−0.226"],
          ["⟨Z_c⟩", "0.309", "−0.116", "−0.062", "−0.096", "−0.094", "−0.125"],
        ],
        caption: "QuantumAtlas exact time evolution with NumPy and SciPy, N = 12, g = 0.9, h = 0.8, 10 December 2026. Simulation.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How small are the off-diagonal elements?",
      setup: "For a chain of 20 spins at infinite temperature, S ≈ 20 ln 2. Estimate e^{−S/2}.",
      steps: [
        "S = 20 × 0.693 = 13.86.",
        "S/2 = 6.93.",
        "e^{−6.93} ≈ 9.8 × 10⁻⁴ = 2^{−10}.",
      ],
      result: "About 10⁻³ times the smooth function f_O. With 50 spins it would be 2^{−25} ≈ 3 × 10⁻⁸: exponentially small, which is why temporal fluctuations around the thermal value are invisible in large systems.",
    },
    {
      title: "Using the Wigner surmise",
      setup: "In a chaotic spectrum with unit mean spacing, what fraction of spacings is smaller than 0.5? Compare with Poisson.",
      steps: [
        "GOE: ∫₀^0.5 (πω/2)e^{−πω²/4}dω = 1 − e^{−π(0.25)/4} = 1 − e^{−0.196} = 0.178.",
        "Poisson: 1 − e^{−0.5} = 0.393.",
        "Level repulsion more than halves the number of close pairs.",
      ],
      result: "17.8% vs 39.3%. Counting close level pairs is a quick test for chaos.",
    },
    {
      title: "Long-time average from the diagonal ensemble",
      setup: "An initial state overlaps two eigenstates with |c₁|² = 0.7 and |c₂|² = 0.3, where ⟨1|O|1⟩ = 0.2 and ⟨2|O|2⟩ = 0.4 (illustrative). What is the long-time average of ⟨O(t)⟩?",
      steps: [
        "Cross terms oscillate as e^{−i(E₁−E₂)t} and average to zero (non-degenerate levels).",
        "Average = 0.7 × 0.2 + 0.3 × 0.4.",
        "= 0.14 + 0.12 = 0.26.",
      ],
      result: "0.26. ETH says that in a large chaotic system all relevant O_mm are nearly equal, so this average does not depend on the details of the |c_m|².",
    },
  ],
  practice: [
    { q: "What does the diagonal term O(Ē) in the ETH ansatz equal?", a: "The microcanonical expectation value of O at energy Ē." },
    { q: "How do off-diagonal matrix elements scale with system size?", a: "As e^{−S/2}, exponentially small in the number of particles or spins." },
    { q: "Which level statistics indicate a chaotic system?", a: "Wigner–Dyson (level repulsion), as opposed to Poisson for integrable systems." },
    { q: "Name a class of systems that violates ETH.", a: "Integrable systems, and many-body-localised systems." },
    { q: "What system did Rigol, Dunjko and Olshanii study?", a: "5 hard-core bosons on 21 lattice sites." },
  ],
  tryIt: [
    { label: "Quantum scrambling", href: "/dictionary/quantum-scrambling" },
    { label: "Time crystals: phases that avoid thermalisation", href: "/dictionary/time-crystal" },
    { label: "Density matrix", href: "/dictionary/density-matrix" },
  ],
  sources: [
    {
      label: "Srednicki, Chaos and Quantum Thermalization, arXiv:cond-mat/9403051",
      note: "arXiv abstract page and PDF opened 10 December 2026. Berry's conjecture, hard-sphere gas example, the name 'eigenstate thermalization'.",
      href: "https://arxiv.org/abs/cond-mat/9403051",
    },
    {
      label: "D'Alessio, Kafri, Polkovnikov and Rigol, From Quantum Chaos and Eigenstate Thermalization to Statistical Mechanics and Thermodynamics, arXiv:1509.06411",
      note: "arXiv abstract page and PDF opened 10 December 2026. ETH ansatz (Eq. 62), Wigner surmise and Poisson spacing laws, Berry–Tabor conjecture, statements on which observables obey ETH, summary of Rigol et al.'s 5-bosons-on-21-sites result.",
      href: "https://arxiv.org/abs/1509.06411",
    },
    {
      label: "Rigol, Dunjko and Olshanii, Thermalization and its mechanism for generic isolated quantum systems, arXiv:0708.1324",
      note: "arXiv abstract page and PDF opened 10 December 2026. Numerical demonstration of thermalisation and the eigenstate mechanism.",
      href: "https://arxiv.org/abs/0708.1324",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Level-spacing ratios (N = 8–12, plus GOE and Poisson calibration samples), eigenstate expectation fluctuations, and a 12-spin quench compared with diagonal and canonical ensembles, computed with NumPy and SciPy on 10 December 2026. Simulations.",
    },
  ],
};
