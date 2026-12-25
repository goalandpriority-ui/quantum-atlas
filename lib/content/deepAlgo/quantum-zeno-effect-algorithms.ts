import type { DeepProfile } from "../deepTypes";

export const quantumZenoEffectAlgorithms: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Misra and Sudarshan proved in 1977, and what the 1990 ions added",
      body: [
        "Misra and Sudarshan’s paper in the Journal of Mathematical Physics (volume 18, pages 756–763, 1977) starts from a practical question: what is the quantum formula for the probability that an unstable particle, prepared in a definite state, decays during a given time interval while it is being watched? They argue that probabilities for continuous monitoring have an operational meaning, for instance when the track of a particle is recorded, and then show that the straightforward formula gives zero. A continuously observed unstable system is never found to have decayed. The authors present this as a structure theorem about semigroups, proved in general form, and note that a known no-go theorem on the semigroup law for reduced evolution follows as a corollary.",
        "The physics behind the theorem is the short-time behaviour of the survival amplitude. Writing A(t) = ⟨ψ|e^(−iHt)|ψ⟩ with ħ = 1, the expansion is A(t) = 1 − i⟨H⟩t − ⟨H²⟩t²/2 + …, so |A(t)|² = 1 − (ΔH)²t² + O(t⁴), where (ΔH)² = ⟨H²⟩ − ⟨H⟩² is the energy variance. The linear term is a pure phase and drops out. If the system is checked after each interval t/N and reset to |ψ⟩ when found there, the survival after total time t is about [1 − (ΔH t/N)²]ᴺ, which tends to 1 as N → ∞. An exponential decay law, by contrast, has no quadratic region and gives the same total decay however the time is cut up.",
        "Wayne Itano’s 2009 retrospective (Journal of Physics: Conference Series 196, 012018) traces the experimental route. Richard Cook proposed in 1988 a three-level test: a drive moves an atom from level 1 to level 2, and a laser pulse that makes level 1 fluoresce through a third level, which decays only back to level 1, acts as the measurement. Itano, Heinzen, Bollinger and Wineland ran it with about 5,000 beryllium ions in a Penning trap, using a radio-frequency π pulse between two ground-state hyperfine sublevels and n = 1, 2, 4, 8, 16, 32 or 64 laser pulses. The transition probability fell as n rose, and the 2009 review calls this a clear confirmation of the effect for the inhibition of an induced transition. The Schrödinger’s Cat lesson compares the simple formula with the published numbers, so this page does not repeat that table.",
        "Two objections followed, and Itano’s review answers both. One was that the experiment says nothing about wavefunction collapse; the authors’ reply was that any interpretation giving the same predictions is acceptable. The other was that the photons scattered during intermediate checks were not detected; the reply was that it is enough that they could have been. Both points matter for algorithms: what does the work is an interaction that leaves a record, not anyone reading it.",
      ],
    },
    {
      heading: "The Elitzur–Vaidman bomb tester, beam splitter by beam splitter",
      body: [
        "Elitzur and Vaidman’s paper, written as preprints in 1991 and posted to arXiv as hep-th/9305002, sets up a Mach–Zehnder interferometer tuned so that one output detector, D₂, never clicks when both arms are open. A bomb with a photon-sensitive trigger sits in one arm. If the bomb is a dud it is transparent, the interference is undisturbed, and D₂ stays dark. If it is live it acts as a which-path measurement: the photon either hits it or is known to have taken the other arm, the interference is destroyed, and D₂ can now click. A D₂ click therefore certifies a live bomb through a photon that did not touch it.",
        "With an unbalanced first beam splitter that sends amplitude b towards the bomb and a towards the free arm (a² + b² = 1), the paper gives three outcomes for a live bomb: explosion with probability b², a D₂ click with probability a²b², and a D₁ click (no information) with probability a⁴. The fraction of informative runs that end safely is η = a²b²/(a²b² + b²) = a²/(1 + a²). The table evaluates these for four splitting ratios.",
      ],
      table: {
        caption: "Elitzur–Vaidman single-pass outcomes for a live bomb as the beam-splitter ratio changes. Outcome probabilities from the 1993 preprint, η derived from them; values computed by QuantumAtlas in NumPy 2.5.3 on 25 December 2026.",
        headers: ["a² (free arm)", "P(D₁, no information)", "P(D₂, safe detection)", "P(explosion)", "η = a²/(1 + a²)"],
        rows: [
          ["0.50", "0.2500", "0.2500", "0.5000", "0.3333"],
          ["0.80", "0.6400", "0.1600", "0.2000", "0.4444"],
          ["0.90", "0.8100", "0.0900", "0.1000", "0.4737"],
          ["0.99", "0.9801", "0.0099", "0.0100", "0.4975"],
        ],
      },
      after: [
        "Repeating the balanced test until something happens finds a live bomb safely with probability 1/4 + 1/16 + 1/64 + … = 1/3, the figure in the paper. Pushing a² toward 1 raises η toward 1/2 but makes almost every run uninformative, so the paper’s summary is that about half of the live bombs can be certified without being destroyed. That ceiling of one half is what the Zeno version removes.",
      ],
    },
    {
      heading: "Tracing a lossy Zeno bomb tester cycle by cycle",
      body: [
        "The Zeno version replaces one interferometer pass with N passes of a polarisation loop. A photon starts horizontal (H). Each cycle a rotator turns it by π/2N; a polarising beam splitter then sends the vertical part (V) toward the object. With no object, the V parts are recombined and the turns add up: after N cycles the photon is V. With an absorbing object, the V part is removed each cycle, so each cycle is a projective check, and the photon stays H with probability cos²(π/2N) per cycle.",
        "The lessons and the dictionary entry tabulate the lossless survival cos²ᴺ(π/2N). Real loops lose photons on every pass, at mirrors, switches and polarisers. This page therefore adds one loss parameter L, the chance per cycle that the photon is lost without reaching the object, and traces the populations through a short run. The choice N = 6 and L = 1.5% is an illustration: six 15° turns, and a loss figure picked because, as the next section shows, it reproduces the optimum quoted in the 1999 paper.",
        "Order of events in each cycle of the model: loss, then rotation, then the object’s check. The three probabilities in each row add to one.",
      ],
      table: {
        caption: "Trace of a Zeno bomb tester with an absorber present, N = 6 cycles of 15°, loss L = 1.5% per cycle (illustrative values). Per cycle the object removes sin²(15°) = 0.0670 of the remaining photon population. QuantumAtlas calculation in NumPy 2.5.3, 25 December 2026.",
        headers: ["After cycle", "Still circulating, H", "Absorbed by object (cumulative)", "Lost in optics (cumulative)"],
        rows: [
          ["1", "0.9190", "0.0660", "0.0150"],
          ["2", "0.8446", "0.1266", "0.0288"],
          ["3", "0.7762", "0.1823", "0.0415"],
          ["4", "0.7133", "0.2336", "0.0531"],
          ["5", "0.6556", "0.2806", "0.0638"],
          ["6", "0.6025", "0.3239", "0.0736"],
        ],
      },
      after: [
        "After six cycles the photon exits H, signalling the object, with probability 0.6025. The object took it with probability 0.3239 and the optics lost 0.0736. The efficiency used in the literature counts only the first two: η = 0.6025/(0.6025 + 0.3239) = 0.650. Without loss the same six cycles would give 0.6597, so 1.5% per cycle costs little at small N. When no object is present the turns add to exactly 90°, and the photon exits V with probability (1 − L)⁶ = 0.913.",
        "The cost of loss grows with N because a photon that ends up reporting the object has to survive every cycle, while one that is absorbed early has seen only a few. That asymmetry gives η a maximum at finite N, which the next table and code locate.",
      ],
    },
    {
      heading: "Where the optimum number of cycles lies",
      body: [
        "Summing the per-cycle trace in closed form gives P_QI = kᴺ and P_abs = (1 − L)sin²(π/2N)(1 − kᴺ)/(1 − k), with k = (1 − L)cos²(π/2N). The listing below evaluates both and searches N from 1 to 2,000 for the largest η. It was saved as zeno_bomb.py in this page’s work folder and run exactly as shown.",
      ],
      code: {
        caption: "Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output pasted below the code as comments.",
        lines: [
          "import numpy as np",
          "def zeno_bomb(N, loss):",
          "    th = np.pi / (2 * N)",
          "    keep = (1 - loss) * np.cos(th) ** 2",
          "    p_qi = keep ** N",
          "    p_abs = (1 - loss) * np.sin(th) ** 2 * (1 - keep ** N) / (1 - keep)",
          "    return p_qi, p_abs, p_qi / (p_qi + p_abs)",
          "for loss in (0.0, 0.005, 0.015):",
          "    best = max(range(1, 2001), key=lambda n: zeno_bomb(n, loss)[2])",
          "    for N in (25, 100, best):",
          "        q, a, eta = zeno_bomb(N, loss)",
          "        print(f\"loss={loss:.3f} N={N:4d} P_QI={q:.4f} P_abs={a:.4f} eta={eta:.4f}\")",
          "# loss=0.000 N=  25 P_QI=0.9060 P_abs=0.0940 eta=0.9060",
          "# loss=0.000 N= 100 P_QI=0.9756 P_abs=0.0244 eta=0.9756",
          "# loss=0.000 N=2000 P_QI=0.9988 P_abs=0.0012 eta=0.9988",
          "# loss=0.005 N=  25 P_QI=0.7993 P_abs=0.0883 eta=0.9006",
          "# loss=0.005 N= 100 P_QI=0.5910 P_abs=0.0191 eta=0.9686",
          "# loss=0.005 N= 319 P_QI=0.2005 P_abs=0.0038 eta=0.9812",
          "# loss=0.015 N=  25 P_QI=0.6209 P_abs=0.0780 eta=0.8884",
          "# loss=0.015 N= 100 P_QI=0.2152 P_abs=0.0125 eta=0.9451",
          "# loss=0.015 N= 107 P_QI=0.1939 P_abs=0.0112 eta=0.9452",
        ],
      },
      after: [
        "The N = 6, L = 1.5% values are the last row of the trace table above. Without loss the search simply stops at its upper end, N = 2,000, because η keeps rising. With loss the optimum is sharp in N but flat in η: at L = 1.5%, N = 100 and N = 107 differ only in the fourth decimal.",
        "Two patterns hold across the runs. First, the optimal N scales roughly as 1/L: 319 cycles at 0.5% and 107 at 1.5%. Second, at the optimum only about a fifth of the photons give any answer (P_QI ≈ 0.19 to 0.20 in both lossy cases), so a high η there comes with many repeated trials.",
      ],
    },
    {
      heading: "The 1999 high-efficiency experiment against the model",
      body: [
        "Kwiat, White, Mitchell, Nairz, Weihs, Weinfurter and Zeilinger’s paper (arXiv quant-ph/9909083, submitted to Physical Review Letters on 11 June 1999) built the loop in free space. Single photons from a 670 nm pulsed laser, attenuated to a mean of 0.1 to 0.3 photons per pulse, were switched into a recycling system between a mirror and a polarisation Michelson interferometer by Pockels cells, rotated by waveplates on each pass, and switched out after N cycles. A helium–neon laser stabilised the interferometer. They define η = P(QI)/[P(QI) + P(abs)], the same ratio used above.",
        "The reported results, as the authors give them: efficiencies up to 73% in the abstract and up to 74.4 ± 1.2% in the body text; 72.3 ± 1.1% with a 10 nm filter removed; an adjusted 53.1 ± 1.6% after correcting for 65% detector efficiency and 60% filter transmission. The abstract also states that efficiencies up to 85% were shown to be feasible, which the body describes as an inference for a hypothetically lossless version of the set-up. Their loss-modified predictions match the measured curves in their Figure 3.",
        "A footnote gives a projection for better optics: a maximum intrinsic efficiency of 94.5% at N = 107, or 93.2% with 80% detector efficiency, assuming 99.5% single-pass Pockels-cell transmission, 99.9% mirror reflectivity and 0.05% waveplate and beam-splitter reflection losses. The one-parameter model on this page puts its optimum at exactly N = 107 with η = 0.945 when L = 1.5% per cycle. This page did not check how the authors combined their loss figures into a per-cycle total, so the match is a consistency check on the shape of the trade-off, not a reconstruction of their calculation.",
        "What the experiment does not show is also worth stating. It used attenuated laser pulses rather than a heralded single-photon source, and its efficiencies are ratios that exclude lost photons.",
      ],
    },
    {
      heading: "Counterfactual computation with a chained Zeno loop",
      body: [
        "Hosten, Rakher, Barreiro and colleagues’ 2006 Nature paper (volume 439, pages 949–952) applies the bomb-tester logic to a computer. The computer, which here runs Grover’s search, is placed in a superposition of running and not running, and the two histories are made to interfere. The answer can then sometimes be inferred from runs in which, in the usual description, the computer did not run. The paper’s abstract states that it had been thought such inference could not do better than random guessing, and that a chained version of the Zeno effect lifts the counterfactual inference probability to one in the limit of many cycles. The implementation was all-optical.",
        "The abstract also argues that the methods carry over to other physical systems such as trapped ions, and that counterfactual computation can in some cases remove errors caused by decoherence. The abstract page gives no efficiency figures, and this page did not open the full text, so it quotes none. Read the result as a demonstration that the interferometric logic works for a small computation, not as a way to get answers without paying for the hardware: the computer must be present and able to run, and the probability of the counterfactual outcome is below one for any finite chain.",
      ],
    },
    {
      heading: "Measuring along the adiabatic path: a 4- to 12-qubit search",
      body: [
        "Childs, Deotto, Farhi, Goldstone, Gutmann and Landahl’s 2002 paper uses the interpolation H(s) = (1 − s)H_B + sH_P from adiabatic computing, with H_B = Σⱼ(1 − σₓ⁽ʲ⁾)/2, whose ground state is the uniform superposition, and a problem Hamiltonian H_P diagonal in the computational basis. Instead of evolving slowly, the algorithm measures H(δ), H(2δ), …, H(1) with δ = 1/M. Each measurement is von Neumann’s pointer coupling, which the paper identifies with phase estimation. Their bound is that the ground-state probability after M measurements is at least exp(−Γ²/(Mg²)) plus O(M⁻²), so success needs M ≫ Γ²/g², where g is the minimum gap and Γ² the largest variance of dH/ds in the instantaneous ground state. Each measurement takes time τ ≥ O(1)/g.",
        "For unstructured search H_P = 1 − |w⟩⟨w|. Because H_B and H_P are both symmetric under permutations of the qubits when w = 00…0, the dynamics stays in an (n + 1)-dimensional subspace, and exact numbers are cheap. The table below gives, for ideal projective measurements at equally spaced s, the probability that every one of M measurements returns the ground state, and the smallest M that gives at least 0.9. The paper’s sufficient count Γ²/g² is shown alongside.",
      ],
      table: {
        caption: "Zeno-style search by measurement for N = 2ⁿ items: probability that all M equally spaced ideal measurements of H(s) find the ground state. QuantumAtlas calculation in NumPy 2.5.3 and SciPy 1.18.1, 25 December 2026; Γ² is the maximum over 2,001 values of s.",
        headers: ["n (N = 2ⁿ)", "M = 10", "M = 100", "M = 1,000", "Smallest M for ≥ 0.9", "Γ²/g² (paper’s sufficient scale)"],
        rows: [
          ["4 (16)", "0.7187", "0.9673", "0.9967", "32", "25"],
          ["6 (64)", "0.4971", "0.9283", "0.9926", "71", "138"],
          ["8 (256)", "0.2198", "0.8460", "0.9834", "159", "710"],
          ["10 (1,024)", "0.1166", "0.6834", "0.9623", "365", "3,563"],
          ["12 (4,096)", "0.0076", "0.4171", "0.9154", "839", "17,607"],
        ],
      },
      after: [
        "The required M grows by a factor of about 2.2 to 2.3 for every two qubits. That is faster than 1/g, which grows by about 1.85 per two qubits (the product M·g rises from about 9 at n = 4 to about 20 at n = 12), and much slower than the sufficient scale Γ²/g², which grows by about 5. Even so, with at least of order 1/g measurements each costing time of order 1/g, the total time grows at least like 1/g², and since g ≈ 2/√N here, that is proportional to N. Dragging the ground state along the whole path with equally spaced measurements gives no advantage over checking items one by one. The paper’s bound gives the weaker statement T = O(2^(3n/2)), which it notes is worse than classical search.",
      ],
    },
    {
      heading: "The two-measurement shortcut and its √N cost",
      body: [
        "The paper’s way out uses a fact about this particular H(s): the minimum gap sits at s* = 1 − 2/n + O(n⁻²), with g(s*) = 2^(1 − n/2)[1 + O(1/n)], and neither depends on which item is marked. So the algorithm measures H(s*) once and then H(1). Near s* the two lowest eigenstates are close to equal-weight superpositions of the uniform state and |w⟩, so whichever one the first measurement lands in, the second finds w with probability close to 1/2. With a single-qubit pointer the paper gives a success probability of about ½ sin²(g(s*)t/4), largest at t = 2π/g; since g ≈ 2/√N, that is t ≈ π√N, the Θ(√N) scaling of Grover’s algorithm. The table checks these statements numerically.",
      ],
      table: {
        caption: "Exact gap location and two-measurement success for the search Hamiltonian, ideal projective measurements. QuantumAtlas calculation (NumPy 2.5.3, SciPy 1.18.1), 25 December 2026. t = 2π/g is the pointer time that maximises ½ sin²(gt/4).",
        headers: ["n", "s* (exact)", "1 − 2/n", "g(s*)", "2^(1 − n/2)", "P(find w), H(s*) then H(1)", "t = 2π/g", "√N"],
        rows: [
          ["4", "0.6331", "0.5000", "0.2848", "0.5000", "0.4467", "22.1", "4"],
          ["8", "0.7717", "0.7500", "0.0846", "0.1250", "0.3869", "74.3", "16"],
          ["12", "0.8432", "0.8333", "0.0242", "0.0313", "0.4201", "260.2", "64"],
          ["16", "0.8811", "0.8750", "0.0065", "0.0078", "0.4493", "962.9", "256"],
          ["20", "0.9042", "0.9000", "0.0017", "0.0020", "0.4646", "3,691.0", "1,024"],
        ],
      },
      after: [
        "The asymptotic formulas are reached slowly: at n = 20 the exact gap is still 13% below 2^(1 − n/2), and the success probability is 0.46 rather than 0.5. The ratio t/√N falls from 5.5 at n = 4 to 3.6 at n = 20, heading for π. The paper notes two conditions for this result: the oracle must be available as evolution under H_w ⊗ p, coupled to the pointer, and s* must be known in advance. Under those conditions the measurement algorithm matches Grover’s scaling and the known lower bound; it does not beat it, and the authors state that measurement offers no computational advantage over adiabatic evolution.",
      ],
    },
    {
      heading: "Zeno dragging on a transmon, and how to schedule it",
      body: [
        "Hacohen-Gourgy, García-Pintos, Martin, Dressel and Siddiqi (arXiv 1706.08577, Physical Review Letters 120, 020505) dragged a superconducting qubit with measurement alone. Their transmon, at 4.262 GHz with reported T₁ = 60 μs and T₂* = 30 μs, sat in a 3D aluminium cavity. A resonant Rabi drive of 40 MHz created an effective qubit, and two sideband tones made the cavity measure an observable σ_δ whose axis was set by the relative sideband phase δ(t). Rotating δ slowly turned the measured axis, and the state followed. The reported measurement-induced dephasing rate was Γ_D/2π = 0.13 MHz with quantum efficiency 0.49, and axis speeds ran from 10 to 180 kHz.",
        "The paper states the Zeno regime as Γ_D ≥ 2|Ω|, with Ω = 2πv for axis speed v; with Γ_D/2π = 0.13 MHz that means v ≤ 65 kHz, which is why the 20 and 40 kHz runs are described as Zeno-regime runs and faster runs show more jumps. The continuous record shows when the state jumped off the axis, and post-selecting on records without jumps raised the fidelity, which the authors describe as arbitrarily high at the cost of discarded runs. Their ensemble tomography agreed with theory, with small differences put down to drifts in the measurement rate and leakage tones.",
        "Lewalle, Zhang and Whaley (arXiv 2311.01631, PRX Quantum volume 5) treat dragging as a control problem. They give a shortcut to Zeno, modelled on counterdiabatic driving, and an optimisation of the schedule using the Chantasri–Dressel–Jordan stochastic action. For one qubit both methods give the same answer: the best control is a unitary that tracks the motion of the monitored eigenstate, which the authors report can be more robust than a unitary-only operation.",
        "Greenfield, Kamal, Dressel and Levenson-Falk’s tutorial (arXiv 2506.12679) gives the rate at which a qubit under a Rabi drive Ω_R is mixed by pulsed measurement at rate γ: Γ_mix = γ ln sec(Ω_R/γ), which tends to Ω_R²/(2γ) for γ ≫ Ω_R, with the crossover between anti-Zeno and Zeno behaviour at γ = Ω_R for zero detuning. It follows from the per-interval factor cos(Ω_R/γ) that the lesson formula already contains.",
      ],
      table: {
        caption: "Mixing rate under pulsed measurement, Γ_mix = γ ln sec(Ω_R/γ), in units of the Rabi frequency Ω_R (formula from Greenfield et al.; values computed by QuantumAtlas in NumPy 2.5.3, 25 December 2026).",
        headers: ["γ/Ω_R", "Γ_mix/Ω_R (exact)", "Ω_R/(2γ) (large-γ limit)"],
        rows: [
          ["1", "0.6156", "0.5000"],
          ["2", "0.2612", "0.2500"],
          ["5", "0.1007", "0.1000"],
          ["10", "0.0501", "0.0500"],
          ["100", "0.0050", "0.0050"],
        ],
      },
      after: [
        "Above the crossover, doubling the measurement rate roughly halves the mixing; the 1/γ law is within 1% from γ = 5Ω_R. This is the rate-language version of the 1/N law for pulsed checks.",
      ],
    },
    {
      heading: "Zeno subspaces, error detection and what is still open",
      body: [
        "Facchi and Pascazio’s 2002 Physical Review Letters paper (volume 89, 080401) recast the effect as an adiabatic theorem by modelling the apparatus as a quantum system coupled strongly to the one being watched. The strong coupling splits the Hilbert space into Zeno subspaces, and evolution continues inside each but not between them; the paper discusses decoherence-free subspaces as the main application. Itano’s 2009 review lists proposals in the same spirit: Beige and colleagues’ atoms in an optical cavity performing logic inside a decoherence-free subspace, Franson and colleagues’ two-photon absorber in an optical fibre suppressing errors in linear-optics quantum computing, and Dhar and colleagues’ super-Zeno effect with unequally spaced pulses.",
        "The 2025 tutorial ties this to present-day error correction: frequent syndrome checks convert slow analogue drifts into rare, detectable jumps, and so passively suppress non-Markovian errors, but they do nothing against Markovian loss. That limitation is the same one the 1977 analysis points to, since an exponential process has no quadratic region to exploit.",
      ],
      bullets: [
        "Proved: survival under N ideal checks tends to one (Misra and Sudarshan 1977); measurement-driven search reaches Θ(√N) under the stated oracle model, and measurement along the whole path is slower than adiabatic evolution by about 1/g (Childs et al. 2002).",
        "Demonstrated: inhibition of an induced transition in trapped ions (1990); interaction-free detection with reported efficiencies up to 74.4% (1999); counterfactual inference for a small optical Grover search (2006); Zeno dragging of a transmon with post-selection (2017).",
        "Not shown in any of the papers checked for this page: any computational speedup from measurement beyond what the unitary algorithm gives; a lossy interaction-free scheme in which most probe photons give an answer at high efficiency; Zeno dragging as a gate competitive with ordinary microwave gates on fidelity and speed.",
        "Open: how far dragging schedules of the Lewalle–Zhang–Whaley type extend to many qubits, and how Zeno-style protection should be budgeted against the measurement errors it introduces.",
      ],
    },
    {
      heading: "How to read a claim about a Zeno or counterfactual protocol",
      body: [
        "Most headlines in this area come from interaction-free imaging, counterfactual communication or measurement-driven control. Four questions sort a careful result from an overstated one.",
      ],
      bullets: [
        "Which efficiency? η = P_QI/(P_QI + P_abs) ignores lost probes. Ask for the fraction of probes that gave an answer as well; in the lossy example above it is about 20% at the optimum.",
        "How many cycles and at what loss per cycle? The optimum N scales roughly as 1/L, so a claimed efficiency implies a loss budget that can be checked.",
        "Is the result post-selected? Zeno dragging reaches high fidelity by discarding runs with jumps; the discard rate is part of the cost.",
        "Is a speedup claimed? The known measurement algorithms match, and do not beat, the scaling of their unitary counterparts.",
      ],
    },
  ],
  refs: [
    { title: "The Zeno’s paradox in quantum theory", url: "https://repository.ias.ac.in/51139", publisher: "B. Misra and E. C. G. Sudarshan, Journal of Mathematical Physics 18, 756–763 (1977); Indian Academy of Sciences repository record", note: "Opened 25 December 2026. Checked authors, journal, volume, pages, year and the abstract: the decay probability of an unstable particle under continuous observation, the conclusion that it would never be found to decay, and the framing as a structure theorem about semigroups." },
    { title: "Perspectives on the quantum Zeno paradox", url: "https://tf.nist.gov/general/pdf/2203.pdf", publisher: "W. M. Itano, NIST; Journal of Physics: Conference Series 196, 012018 (2009)", note: "Opened 25 December 2026. Read the full PDF; checked Cook’s 1988 three-level proposal, the 1990 Be⁺ experiment (about 5,000 ions, Penning trap, hyperfine sublevels, n = 1 to 64 pulses), the replies to the collapse and undetected-photon objections, the Fischer et al. anti-Zeno observation, and the listed proposals by Beige et al., Franson et al. and Dhar et al." },
    { title: "Quantum mechanical interaction-free measurements", url: "https://arxiv.org/pdf/hep-th/9305002", publisher: "A. C. Elitzur and L. Vaidman, arXiv:hep-th/9305002 (Foundations of Physics)", note: "Opened 25 December 2026. Read the full PDF; checked the Mach–Zehnder set-up, the balanced-case probabilities 1/4, 1/2, 1/4, the 1/3 total for repeated tests, the unbalanced outcomes a⁴, a²b², b², the statement that about one half of good bombs can be tested, and the note that preprints date from 1991." },
    { title: "High-efficiency quantum interrogation measurements via the quantum Zeno effect", url: "https://arxiv.org/pdf/quant-ph/9909083", publisher: "P. G. Kwiat, A. G. White, J. R. Mitchell, O. Nairz, G. Weihs, H. Weinfurter, A. Zeilinger, arXiv:quant-ph/9909083 (Physical Review Letters, 1999)", note: "Opened 25 December 2026. Read the full PDF; checked the free-space loop with Pockels cells, 670 nm source with 0.1 to 0.3 mean photons, the definition of η, the reported 73% (abstract) and 74.4 ± 1.2% (text), the 72.3%, 53.1% and 85% figures, the footnote projection of 94.5% at N = 107 with its loss assumptions, about 1% polariser crosstalk, and the citation of the 1995 PRL 74, 4763 proposal." },
    { title: "Counterfactual quantum computation through quantum interrogation", url: "https://link.springer.com/article/10.1038/nature04523", publisher: "O. Hosten, M. Rakher, J. Barreiro et al., Nature 439, 949–952 (2006)", note: "Opened 25 December 2026. Read the article page with abstract; checked journal details and the abstract: running and not-running histories interfered, an all-optical Grover search, inference beyond random guessing, and a chained Zeno scheme raising the inference probability to unity. No efficiency numbers were taken from this page." },
    { title: "Quantum search by measurement", url: "https://arxiv.org/pdf/quant-ph/0204013", publisher: "A. M. Childs, E. Deotto, E. Farhi, J. Goldstone, S. Gutmann, A. J. Landahl, arXiv:quant-ph/0204013 (2002)", note: "Opened 25 December 2026. Read the full PDF; checked H(s), the measurement schedule, the bound exp(−Γ²/(Mg²)), M ≫ Γ²/g², τ ≥ O(1)/g, T ≫ Γ²/g³ against T ≫ Γ/g² adiabatic, the Grover case with s* = 1 − 2/n and g(s*) = 2^(1 − n/2), success 1/2 from two measurements, ½ sin²(gt/4) for a one-qubit pointer, and the statement of no advantage over adiabatic computation." },
    { title: "Quantum Zeno subspaces", url: "https://arxiv.org/abs/quant-ph/0201115", publisher: "P. Facchi and S. Pascazio, arXiv:quant-ph/0201115; Physical Review Letters 89, 080401 (2002)", note: "Opened 25 December 2026. Read the abstract page; checked that the effect is recast as an adiabatic theorem with the apparatus modelled as a coupled quantum system, the focus on decoherence-free subspaces, and the submission date of 25 January 2002." },
    { title: "Incoherent qubit control using the quantum Zeno effect", url: "https://arxiv.org/pdf/1706.08577", publisher: "S. Hacohen-Gourgy, L. P. García-Pintos, L. S. Martin, J. Dressel, I. Siddiqi, arXiv:1706.08577; Physical Review Letters 120, 020505", note: "Opened 25 December 2026. Read the full PDF and abstract page; checked the transmon parameters (4.262 GHz, T₁ = 60 μs, T₂* = 30 μs), the 40 MHz Rabi-dressed qubit, Γ_D/2π = 0.13 MHz, η = 0.49, axis speeds 10 to 180 kHz, the Zeno-regime condition Γ_D ≥ 2|Ω|, post-selection on jump-free records, and the June 2017 posting date." },
    { title: "Optimal Zeno dragging for quantum control: a shortcut to Zeno with action-based scheduling optimization", url: "https://arxiv.org/abs/2311.01631v1", publisher: "P. Lewalle, Y. Zhang, K. B. Whaley, arXiv:2311.01631; PRX Quantum 5, 020366", note: "Opened 25 December 2026. Read the abstract page; checked the two methods (shortcut to Zeno modelled on counterdiabatic driving, and Pontryagin-style optimisation with the Chantasri–Dressel–Jordan action), the single-qubit result that the optimal control is a unitary tracking the monitored eigenstate, and the November 2023 posting date." },
    { title: "Tutorial: Understanding quantum Zeno and anti-Zeno regimes", url: "https://arxiv.org/pdf/2506.12679", publisher: "S. Greenfield, A. Kamal, J. Dressel, E. Levenson-Falk, arXiv:2506.12679", note: "Opened 25 December 2026. Read the full PDF, first 100,000 characters; checked the pulsed mixing rate Γ_mix = γ ln sec(Ω_R/γ) with large-γ limit Ω_R²/(2γ), the crossover γ_crit = Ω_R at zero detuning, and the discussion of Zeno subspaces, Zeno dragging and syndrome detection suppressing non-Markovian errors but not Markovian loss." },
  ],
};
