import type { DeepProfile } from "../deepTypes";

export const bernien51AtomQuantumSimulator2017Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Four claims in the 51-atom paper and the evidence behind each",
      body: [
        "The paper is often remembered as one result, “51 atoms”, but it makes four separate claims, each backed by a different kind of evidence. Sorting them first makes the rest of the page easier to follow, because the strongest claims are about preparation and the most cited one, the quench revivals, was the least understood when it was published.",
        "The table lists each claim as the arXiv full text states it, the evidence the authors give, the condition it depends on, and this page’s reading of how firm it is.",
      ],
      table: {
        caption: "Claims of arXiv:1707.04344v2 (full text read on 30 December 2026). Numbers are the authors’ reported values; the last column is this page’s reading.",
        headers: ["Claim", "Evidence in the paper", "Depends on", "This page’s reading"],
        rows: [
          ["Defect-free chains of more than 50 atoms can be assembled and driven coherently", "Rearrangement in 101 tweezers; 7-atom data matching an exact coherent simulation", "Post-selection on a second image showing a perfect chain", "Firm; the 7-atom match is the strongest coherence check"],
          ["Detuning sweeps produce Z2, Z3 and Z4 crystals", "Single-shot images on 13 atoms at spacings of 5.74, 3.57 and 2.87 μm", "Spacing setting how far the blockade reaches", "Firm; consistent with the period-2 and period-3 orders Fendley, Sengupta and Sachdev predicted for hard-boson chains"],
          ["The 51-atom Z2 state is prepared with high fidelity for its size", "0.11(2)% perfect shots, 0.9(2)% corrected; domain-wall statistics; correlation length", "A detection-correction model and the comparison chosen (earlier ion results)", "Firm as measured; “high” is a judgement relative to 2⁵¹ states"],
          ["After a quench the order oscillates persistently, beyond simple expectations", "Revivals for 9 and 51 atoms with period 1.38(1) × 2π/Ω; numerics on up to 25 spins", "Strong nearest-neighbour blockade with weak 1/R⁶ tails", "Observed clearly; the mechanism was open in 2017"],
        ],
      },
      after: [
        "None of the four is a claim of computational advantage. The authors compare their 51-atom data with tensor-network simulations rather than presenting the data as out of classical reach, and the paper’s outlook looks ahead to two-dimensional arrays of hundreds of atoms rather than claiming the 51-atom chain is beyond simulation.",
      ],
    },
    {
      heading: "The energy ladder that makes the chain a clean spin model",
      body: [
        "Every result in the paper depends on a hierarchy of energy scales. Each atom is treated as a two-level system even though rubidium has many levels, and that works only because the laser is tuned far from the intermediate 6P state and the interactions are either much larger or much smaller than the drive. The table puts the paper’s reported scales in one place, all as frequencies divided by 2π, with three consistency checks computed for this page.",
        "Two of the checks test the 1/R⁶ law against the paper’s own numbers. The Z4 spacing of 2.87 μm is exactly half of 5.74 μm, so a pure van der Waals interaction should be 2⁶ = 64 times stronger, 24 × 64 = 1,536 MHz, which is the value the paper gives. The next-nearest neighbour in the Z2 chain sits at 11.48 μm, twice the spacing, so it should be 64 times weaker, 0.375 MHz, against the paper’s 0.38 MHz.",
      ],
      table: {
        caption: "Energy and rate scales of the experiment as reported in arXiv:1707.04344 (Bernien et al., 2017); rows marked “computed for this page” were checked in Python on 30 December 2026.",
        headers: ["Scale", "Value (divided by 2π)", "Source"],
        rows: [
          ["Detuning from the intermediate 6P₃/₂ state", "560 MHz", "Reported"],
          ["Ratio of that detuning to Ω", "280", "Computed for this page"],
          ["Nearest-neighbour interaction V₁ at 5.74 μm", "24 MHz", "Reported (from a four-photon resonance)"],
          ["V₁ / Ω", "12", "Computed for this page"],
          ["Effective Rabi frequency Ω", "2 MHz", "Reported"],
          ["Next-nearest interaction V₂ at 11.48 μm", "0.38 MHz reported; 0.375 MHz from 24/64", "Reported; check computed for this page"],
          ["Spread of V₁ from atomic position fluctuations", "about 21 to 29 MHz", "Reported"],
          ["Doppler shifts at about 12 μK", "about 0.05 MHz", "Reported"],
        ],
      },
      after: [
        "The ratios explain the physics. With V₁ twelve times Ω, two neighbours essentially never share an excitation, so the chain lives in the blockaded subspace described in the next section. V₂ is only about a fifth of Ω, but it is not negligible over the length of the experiment: a frequency of 0.38 MHz accumulates 2π × 0.38 × 1 ≈ 2.4 radians of phase in one microsecond, enough to scramble a delicate pattern over a few revival periods. That is the effect the authors identify when they report that long-range tails make the oscillations decay faster. Doppler shifts, by the same arithmetic, contribute about 0.3 radians per microsecond and the position spread moves V₁ by up to about a sixth either way, which matters less because V₁ only has to stay large.",
      ],
    },
    {
      heading: "Counting what the blockade leaves: Fibonacci numbers in a chain of atoms",
      body: [
        "The blockade does more than suppress errors; it removes most of the state space. The paper’s Methods note that the number of allowed configurations of the constrained chain grows as the golden ratio φ ≈ 1.618 to the power N rather than 2 to the power N. This worked example shows where that comes from and what it means for 51 atoms.",
        "Call a configuration allowed if no two neighbouring atoms are both excited, and let a(N) be the number of allowed configurations of an open chain of N atoms. One atom has two: g or r, so a(1) = 2. Two atoms have three: gg, gr and rg, so a(2) = 3. For a longer chain, look at the last atom. If it is in g, the first N − 1 atoms can be any allowed configuration, giving a(N − 1) options. If it is in r, its neighbour must be in g, and the first N − 2 atoms are free, giving a(N − 2). So a(N) = a(N − 1) + a(N − 2), the Fibonacci rule.",
        "Running the rule: a(3) = 5, a(4) = 8, a(5) = 13, a(6) = 21, a(7) = 34. A brute-force count over all 128 configurations of 7 atoms in Python finds the same 34, and the same agreement holds for every chain up to 13 atoms. Each step multiplies the count by close to φ, because the ratio of successive Fibonacci numbers approaches the golden ratio.",
      ],
      table: {
        caption: "Allowed configurations under nearest-neighbour blockade for open chains, computed for this page on 30 December 2026 (recurrence checked by brute force up to N = 13).",
        headers: ["Atoms N", "All configurations 2ᴺ", "Allowed a(N)", "Allowed fraction"],
        rows: [
          ["7", "128", "34", "26.6%"],
          ["9", "512", "89", "17.4%"],
          ["13", "8,192", "610", "7.4%"],
          ["25", "33,554,432", "196,418", "0.59%"],
          ["51", "2,251,799,813,685,248", "53,316,291,173", "0.0024%"],
        ],
      },
      after: [
        "Three things follow. First, the perfect Z2 crystal is one of 53 billion allowed configurations, not one of 2.25 × 10¹⁵, which is a fairer reference for the 0.9% preparation probability, though still an enormous space. Second, the constraint lowers the entropy available per atom from ln 2 ≈ 0.693 to ln φ ≈ 0.481 in units of k_B, about 69% of the unconstrained value. The thermal state the authors compare with, at 0.286 k_B per atom, uses about 59% of that constrained maximum. Third, even the constrained space is large for a classical computer: storing one complex amplitude per allowed configuration at 16 bytes each takes about 853 GB for 51 atoms, against about 36 petabytes for the full 2⁵¹ space. This is why the authors used matrix product states, which store only weakly entangled states, rather than exact vectors at 51 atoms.",
      ],
    },
    {
      heading: "Worked example: why the crystal flips with a period near √2 × 2π/Ω",
      body: [
        "The authors offered a first explanation of the revival period in their Methods, a dimer model. It is simple enough to trace by hand, and it shows why blockade makes the oscillation slower than an isolated atom’s.",
        "Take two neighbouring atoms with the left one excited, |rg⟩, the local piece of a Z2 crystal. Under blockade the pair can only visit three states: |rg⟩, |gg⟩ and |gr⟩, because |rr⟩ costs V₁ = 12Ω. The laser couples |rg⟩ to |gg⟩ and |gg⟩ to |gr⟩, each with strength Ω/2. The 3 × 3 Hamiltonian has eigenvalues 0 and ±Ω/√2, which this page confirmed numerically (−0.7071Ω, 0, +0.7071Ω). Solving the motion gives the probability of the swapped state |gr⟩ as [1 − cos(Ωt/√2)]² / 4, which reaches 1 when Ωt/√2 = π.",
        "Now put in the experiment’s Ω = 2π × 2 MHz, so a lone atom completes a Rabi cycle in 2π/Ω = 0.5 μs. The pair, traced step by step with this page’s three-level calculation:",
      ],
      bullets: [
        "t = 0: P(rg) = 1, the starting crystal.",
        "t = 0.25 μs, half a single-atom period: P(rg) = 0.039, P(gg) = 0.317, P(gr) = 0.645. A lone atom would be fully de-excited here; the pair is still on its way.",
        "t = 0.354 μs: P(gr) = 1.000. The excitation has moved to the right atom: the inverted crystal. This is √2π/Ω, the dimer time the paper quotes.",
        "t = 0.5 μs, one single-atom period: P(rg) = 0.135, P(gg) = 0.465, P(gr) = 0.401. A lone atom would be back where it started; the pair is not.",
        "t = 0.707 μs: P(rg) = 1.000. The pair has returned, so the full revival period is √2 × 2π/Ω.",
      ],
      after: [
        "The dimer model therefore predicts a revival period 1.414 times the single-atom period, or 0.707 μs. The paper measured 1.38(1), or 0.69 μs, and its variational matrix-product-state equations gave a frequency of Ω/1.51, a period of about 0.755 μs. In a real chain the dimers overlap, since each atom has two neighbours, so the dimer picture is a cartoon; the authors present it as an intuitive estimate, and the agreement within a few per cent is partly luck. What the cartoon gets right is the reason for the slowdown: blockade forces the excitation to pass through the shared ground state |gg⟩, and that extra step stretches the cycle.",
      ],
    },
    {
      heading: "This page’s simulation of the quench, and why the crystal is special",
      body: [
        "The revivals are remarkable only if most other starting states do not revive. To see that, this page simulated the idealized model that later theory papers call the PXP model: the Hamiltonian H = Σ (Ω/2)σˣᵢ restricted to the blockaded space, with Δ = 0 and no long-range tails. The listing builds it for 16 atoms on a ring, diagonalizes it and computes the return probability, the chance of finding the chain back in its starting configuration, for the Z2 crystal and for the all-ground state.",
      ],
      code: {
        caption: "PXP quench on a 16-atom ring. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: “states kept: 2207 of 65536”, “Z2 first revival at 1.523 Rabi periods, return probability 0.799”, “all-ground state, best return between 1 and 2 periods: 0.059”.",
        lines: [
          "import numpy as np",
          "N = 16                                   # atoms on a ring, Omega = 1",
          "basis = [s for s in range(2**N) if s & (s >> 1) == 0",
          "         and not (s & 1 and s >> (N - 1) & 1)]   # blockade",
          "index = {s: i for i, s in enumerate(basis)}",
          "H = np.zeros((len(basis), len(basis)))",
          "for s in basis:",
          "    for j in range(N):                   # flip atom j if allowed",
          "        t = s ^ (1 << j)",
          "        if t in index:",
          "            H[index[t], index[s]] = 0.5  # Omega/2",
          "energies, vecs = np.linalg.eigh(H)",
          "def return_prob(bits, periods):",
          "    psi0 = np.zeros(len(basis))",
          "    psi0[index[sum(b << j for j, b in enumerate(bits))]] = 1",
          "    weights = np.abs(vecs.T @ psi0) ** 2",
          "    t = 2 * np.pi * np.asarray(periods)  # in single-atom Rabi periods",
          "    return np.abs(np.exp(-1j * np.outer(t, energies)) @ weights) ** 2",
          "z2 = [1 - j % 2 for j in range(N)]",
          "grid = np.linspace(1.0, 2.0, 1001)",
          "F = return_prob(z2, grid)",
          "print(\"states kept:\", len(basis), \"of\", 2**N)",
          "print(\"Z2 first revival at %.3f Rabi periods, return probability %.3f\" % (grid[F.argmax()], F.max()))",
          "print(\"all-ground state, best return between 1 and 2 periods: %.3f\" % return_prob([0]*N, grid).max())",
        ],
      },
      after: [
        "The ring of 16 keeps 2,207 states, the Lucas number that the ring version of the Fibonacci count gives. The Z2 crystal comes back with probability 0.80 after 1.523 single-atom periods; the all-ground state, released into the same dynamics, never returns above 0.06 in the same window. A wider set of runs from this page’s check script is in the table.",
      ],
      table: {
        caption: "Return probability of the starting configuration after a quench to Δ = 0, simulated for this page on 30 December 2026. Times in single-atom Rabi periods 2π/Ω. The last two rows use the full Rydberg Hamiltonian with Ω = 2π × 2 MHz and V₁ = 2π × 24 MHz from the paper. These are idealized simulations, not data.",
        headers: ["Model and chain", "First revival time", "Return probability, 1st / 2nd / 3rd revival"],
        rows: [
          ["PXP, ring of 12", "1.525", "0.85 / 0.76 / 0.71"],
          ["PXP, ring of 16", "1.525", "0.80 / 0.69 / 0.62"],
          ["PXP, ring of 18", "1.525", "0.78 / 0.66 / 0.58"],
          ["PXP, open chain of 16", "1.505", "0.70 / 0.52 / 0.35"],
          ["Full Rydberg model, open chain of 12, nearest neighbour only", "1.502", "0.72 / 0.57 / 0.42"],
          ["Full Rydberg model, open chain of 12, with 1/R⁶ tails", "1.476", "0.44 / 0.25 / 0.18"],
        ],
      },
    },
    {
      heading: "What the simulation agrees with, and the gap it leaves",
      body: [
        "Three features of the table match the paper. The revival time hardly changes with chain length, as the authors found when comparing 9 and 51 atoms. The return probability falls with each revival, more quickly in longer chains. And switching on the weak 1/R⁶ tails, the one change between the last two rows, cuts the first-revival probability from 0.72 to 0.44, the effect the authors report when they say that long-range interactions speed the decay.",
        "One feature does not match. The idealized models revive at about 1.50 to 1.52 single-atom periods, close to the variational Ω/1.51 in the paper’s Methods, while the experiment measured 1.38(1). This page also tracked the excitation density on even sites, the quantity closest to what a camera sees, and its peaks fall at the same 1.523 periods, so the gap is not simply a matter of measuring a different observable. The measured period is about 10% shorter than these simulations, consistent with the authors’ statement that the variational frequency agrees with experiment to within 10%. Plausible contributors include the imperfect initial crystal, with about 5.4 domain walls rather than none, and the spread of interactions, but the paper does not separate them, and this page has not tested them either.",
        "The other warning concerns small rings. The all-ground state shows partial returns of up to 0.29 within five periods on the 16-atom ring, a finite-size effect that shrinks as the ring grows (0.54 for 12 atoms, 0.24 for 18). A 51-atom chain is far less prone to such accidental recurrences, which is part of why the Z2 revivals in the experiment were so striking.",
      ],
    },
    {
      heading: "Reading 0.11% and 0.9%: what detection errors do to a 51-atom snapshot",
      body: [
        "The paper reports two probabilities for the perfect 51-atom crystal, 0.11(2)% as measured and 0.9(2)% corrected for detection fidelity. The correction factor of about 8 is large, and a quick model shows where it comes from. The authors’ own correction method is described in their Methods; the following is a simpler check computed for this page, labelled as an illustration.",
        "A perfect Z2 crystal on an open chain of 51 atoms has 26 excited atoms (positions 1, 3, …, 51) and 25 in the ground state. If each Rydberg atom is read correctly with probability 0.93 and each ground-state atom with 0.99, the figures the paper gives for its 51-atom data, a truly perfect crystal is recorded as perfect with probability 0.93²⁶ × 0.99²⁵. Step by step: 0.93²⁶ = 0.151, 0.99²⁵ = 0.778, and the product is 0.118. A perfect crystal therefore shows up as perfect only about one time in 8.5, and dividing the measured 0.11% by 0.118 gives 0.93%, close to the paper’s 0.9%.",
        "The same model works for the 7-atom data. A 7-atom Z2 crystal has 4 excited and 3 ground-state atoms, and the paper gives 98% ground-state fidelity for that data set, so the survival factor is 0.93⁴ × 0.98³ = 0.704. The paper’s ratio of measured to corrected probability, 54% to 77%, is 0.701. Detection errors, not preparation errors, are the larger share of the gap at 7 atoms, while at 51 atoms both matter.",
        "The quoted uncertainty also checks out. With 18,439 runs and a probability of 0.11%, about 20 runs showed the perfect crystal, and the binomial standard error is √(p(1 − p)/n) ≈ 0.024 percentage points, matching the (2) in 0.11(2)%. The 0.9% headline therefore rests on about twenty snapshots, which is enough to establish the number but a reminder of how rare perfection is at this size.",
      ],
      after: [
        "For the thermal comparison the same caution applies in reverse. The authors match the corrected domain-wall density, about 5.4 walls in 51 atoms or 0.106 per atom, to a thermal state at entropy 0.286 k_B per atom, and find that thermal state would have correlations reaching 4.48(3) sites against the measured 3.03(6). The conclusion that the chain did not thermalize during the sweep depends on that correction model being right; with the uncorrected 9.01 walls (0.177 per atom) the matching thermal state would presumably be hotter, so the comparison is made at the corrected value for a reason.",
      ],
    },
    {
      heading: "From one chain to scars, critical dynamics and 256 atoms",
      body: [
        "The paper’s two halves had different afterlives. The preparation results were a platform milestone that later experiments scaled, while the revival result started a new line of theory. The table collects the follow-ups opened for this page, with the numbers each reports in its abstract.",
      ],
      table: {
        caption: "Selected follow-up work, as stated on the arXiv abstract pages opened on 30 December 2026. Numbers are the authors’ reported values.",
        headers: ["Posted", "Authors", "Type", "What it reports"],
        rows: [
          ["Aug 2017", "Zhang, Pagano, … Monroe", "Trapped-ion experiment", "Dynamical phase transition in a transverse-field Ising model with up to 53 qubits, near 99% detection per qubit"],
          ["Nov 2017", "Turner, Michailidis, Abanin, Serbyn, Papić", "Theory", "Revivals explained by special scarred eigenstates of the constrained (Fibonacci) chain; scar model checked up to 32 atoms"],
          ["Jul 2018", "Ho, Choi, Pichler, Lukin", "Theory", "Revivals as an isolated, unstable periodic orbit of low-bond-dimension matrix product states"],
          ["Sep 2018", "Keesling, Omran, Levine, … Lukin", "Rydberg experiment", "Quantum Kibble–Zurek mechanism and critical dynamics across the chain’s transitions, including chiral clock models"],
          ["Nov 2020", "Serbyn, Abanin, Papić", "Review", "Scars as weak ergodicity breaking, first noticed as revivals in Rydberg simulators"],
          ["Dec 2020", "Ebadi, Wang, Levine, … Lukin", "Rydberg experiment", "Two-dimensional arrays of 64 to 256 atoms; antiferromagnetic order and a (2+1)-dimensional Ising transition"],
          ["Dec 2020", "Bluvstein, Omran, Levine, … Lukin", "Rydberg experiment", "Periodic driving stabilizes scar revivals in 3 to 200 atoms in one and two dimensions, with a subharmonic response"],
        ],
      },
      after: [
        "The scar papers changed how the 2017 result is described. Turner and colleagues traced the revivals to a small set of special, scarred eigenstates of the constrained chain and built a simple hopping model that reproduces those wavefunctions for chains up to 32 atoms. The picture that the Serbyn, Abanin and Papić review later called weak ergodicity breaking follows: a few special states rephase periodically while typical states still thermalize, which fits the contrast in this page’s simulation between the Z2 crystal and the all-ground state. Ho and colleagues, three of whom were 2017 authors, recast the revivals as a periodic orbit in a space of weakly entangled states, using the same kind of variational calculation that gave the Ω/1.51 estimate in the 2017 Methods.",
        "Browaeys and Lahaye’s 2020 Nature Physics review surveys the many-body results obtained on Rydberg arrays up to 2020, which helps place the 51-atom chain as one experiment on a growing platform rather than a single-lab story. The ion result of Zhang and colleagues, with different physics (long-range interactions and a dynamical transition), is the natural counterpart from the same year.",
      ],
    },
    {
      heading: "Common misreadings and what is still open",
      body: [
        "A few statements about the paper circulate that its text does not support. The list sets them against what the paper and its follow-ups say.",
      ],
      bullets: [
        "“A 51-qubit quantum computer.” The device was an analog simulator with one global drive; the paper does not run gates or algorithms.",
        "“It proved quantum advantage.” The authors compared their data with tensor-network and exact simulations and claimed no advantage.",
        "“It discovered quantum many-body scars.” It observed the revivals and left their mechanism open; the scar explanation came from Turner and colleagues months later.",
        "“The states were prepared perfectly.” The perfect 51-atom crystal appeared in 0.11% of raw runs; typical runs had several domain walls.",
        "“The chain never thermalizes.” The revivals decayed over about 0.88 μs, and the paper says nothing about long times; scarred dynamics are a slow, partial departure from thermal behaviour, not its absence.",
      ],
      after: [
        "Several questions the paper raised have since been answered, at least in part: the revival mechanism (scars and periodic orbits), whether the effect survives in two dimensions and larger arrays (Bluvstein and colleagues report scar experiments on 3 to 200 atoms in one and two dimensions), and how defects scale with sweep speed (Keesling and colleagues). Others remain. The roughly 10% gap between the measured period of 1.38 and the idealized 1.51 has not been pinned to a specific cause in the sources opened for this page. Whether scarred dynamics can be put to use, for example in sensing or in protecting quantum information, is listed as a possibility in the Serbyn, Abanin and Papić review rather than an established fact. And the outlook of the 2017 paper itself, hundreds of atoms in two dimensions with individual control, has been met in size by the 256-atom work, while individual addressing in analog mode remains an engineering topic rather than a settled result.",
      ],
    },
  ],
  refs: [
    {
      title: "Probing many-body dynamics on a 51-atom quantum simulator (arXiv:1707.04344)",
      url: "https://arxiv.org/abs/1707.04344",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the twelve authors from Hannes Bernien to Mikhail D. Lukin, submission on 13 July 2017 with v2 dated 30 November 2017, DOI 10.1038/nature24622, and the abstract’s programmable Ising-type model with up to 51 qubits, ordered phases and persistent oscillations after a quench.",
    },
    {
      title: "Probing many-body dynamics on a 51-atom quantum simulator (full text, v2)",
      url: "https://arxiv.org/pdf/1707.04344",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: affiliations; 101 tweezers at 808 nm, loading about 0.6; 5S₁/₂ and 70S₁/₂ states, 420 nm and 1013 nm lasers, 560 MHz intermediate detuning, Ω = 2π × 2 MHz, R_b = 9 μm; V₁ = 2π × 24 MHz, V₂ = 2π × 0.38 MHz; spacings 5.74, 3.57, 2.87 μm on 13 atoms; 54(4)% and 77(6)% for 7 atoms; 0.11(2)% and 0.9(2)% from 18,439 runs; 9.01(2) and 5.4 domain walls; ξ = 3.03(6) vs 4.48(3), s = 0.286(1) k_B; the 1.38(1) period, 0.88 μs decay, dimer model, Ω/1.51, 25-spin numerics; error budget; Figures 1 to 6.",
    },
    {
      title: "Probing many-body dynamics on a 51-atom quantum simulator (CaltechAUTHORS record)",
      url: "https://authors.library.caltech.edu/records/hejg6-57263",
      publisher: "California Institute of Technology Library",
      note: "Opened 30 December 2026. Checked the citation Nature 551(7682), 579–584, DOI 10.1038/nature24622, received 13 July 2017, accepted 6 October 2017, published online 29 November 2017, the full author list and the four affiliations including Caltech for Manuel Endres.",
    },
    {
      title: "Quantum many-body scars (arXiv:1711.03528)",
      url: "https://arxiv.org/abs/1711.03528",
      publisher: "arXiv; DOI 10.1038/s41567-018-0137-5",
      note: "Opened 30 December 2026. Checked the authors Turner, Michailidis, Abanin, Serbyn and Papić, submission on 9 November 2017, the DOI, and the abstract’s study of the constrained Fibonacci chain realized in the 51-atom Rydberg simulator, with a model reproducing scarred wavefunctions up to L = 32.",
    },
    {
      title: "Periodic orbits, entanglement and quantum many-body scars in constrained models: matrix product state approach (arXiv:1807.01815)",
      url: "https://arxiv.org/abs/1807.01815",
      publisher: "arXiv; Physical Review Letters 122, DOI 10.1103/PhysRevLett.122.040603",
      note: "Opened 30 December 2026. Checked the authors Ho, Choi, Pichler and Lukin, submission on 4 July 2018 with v2 on 30 January 2019, the DOI, and the abstract’s time-dependent variational equations for low-bond-dimension matrix product states and isolated, unstable periodic orbits.",
    },
    {
      title: "Quantum Kibble-Zurek mechanism and critical dynamics on a programmable Rydberg simulator (arXiv:1809.05540)",
      url: "https://arxiv.org/abs/1809.05540",
      publisher: "arXiv; DOI 10.1038/s41586-019-1070-1",
      note: "Opened 30 December 2026. Checked the fifteen authors from Alexander Keesling to Mikhail D. Lukin, submission on 14 September 2018 with v2 on 1 April 2019, the DOI, and the abstract’s Ising-type transition and chiral clock models on a Rydberg simulator.",
    },
    {
      title: "Quantum Phases of Matter on a 256-Atom Programmable Quantum Simulator (arXiv:2012.12281)",
      url: "https://arxiv.org/abs/2012.12281",
      publisher: "arXiv; DOI 10.1038/s41586-021-03582-4",
      note: "Opened 30 December 2026. Checked the fifteen authors from Sepehr Ebadi to Mikhail D. Lukin, submission on 22 December 2020, the DOI, and the abstract’s two-dimensional arrays with 64 to 256 qubits, antiferromagnetic order and a (2+1)-dimensional Ising transition.",
    },
    {
      title: "Controlling many-body dynamics with driven quantum scars in Rydberg atom arrays (arXiv:2012.12276)",
      url: "https://arxiv.org/abs/2012.12276",
      publisher: "arXiv; Science, DOI 10.1126/science.abg2530",
      note: "Opened 30 December 2026. Checked the fifteen authors from Dolev Bluvstein to Mikhail D. Lukin, submission on 22 December 2020, the DOI, and the abstract’s 3 to 200 qubits in one and two dimensions, periodic driving that stabilizes scar revivals, and the subharmonic response.",
    },
    {
      title: "Observation of a Many-Body Dynamical Phase Transition with a 53-Qubit Quantum Simulator (arXiv:1708.01044)",
      url: "https://arxiv.org/abs/1708.01044",
      publisher: "arXiv; DOI 10.1038/nature24654",
      note: "Opened 30 December 2026. Checked the nine authors from J. Zhang to C. Monroe, submission on 3 August 2017, the DOI, and the abstract’s trapped-ion simulator with up to 53 qubits, a dynamical transition in a transverse-field Ising model, and near 99% detection efficiency per qubit.",
    },
    {
      title: "Competing density-wave orders in a one-dimensional hard-boson model (arXiv:cond-mat/0309438)",
      url: "https://arxiv.org/abs/cond-mat/0309438",
      publisher: "arXiv; DOI 10.1103/PhysRevB.69.075106",
      note: "Opened 30 December 2026. Checked the authors Fendley, Sengupta and Sachdev, submission on 19 September 2003, the DOI, and the abstract’s hard-exclusion chain with density-wave phases of period 2 and 3, a floating incommensurate phase and critical theories for the transitions.",
    },
    {
      title: "Quantum Many-Body Scars and Weak Breaking of Ergodicity (arXiv:2011.09486)",
      url: "https://arxiv.org/abs/2011.09486",
      publisher: "arXiv; DOI 10.1038/s41567-021-01230-2",
      note: "Opened 30 December 2026. Checked the authors Serbyn, Abanin and Papić, submission on 18 November 2020, the DOI, and the abstract’s statement that scars were first noticed as persistent revivals in Rydberg simulators, plus its links to semiclassical quantization and possible applications.",
    },
    {
      title: "Many-Body Physics with Individually-Controlled Rydberg Atoms (arXiv:2002.07413)",
      url: "https://arxiv.org/abs/2002.07413",
      publisher: "arXiv; Nature Physics 16, 132 (2020), DOI 10.1038/s41567-019-0733-z",
      note: "Opened 30 December 2026. Checked the authors Antoine Browaeys and Thierry Lahaye, submission on 18 February 2020, the journal reference Nature Physics 16, 132 (2020), and the abstract’s scope: tweezer arrays and gas microscopes, mappings of Rydberg interactions to spin models, and a survey of many-body results.",
    },
  ],
};
