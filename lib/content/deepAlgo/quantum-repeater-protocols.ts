import type { DeepProfile } from "../deepTypes";

export const quantumRepeaterProtocols: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The 1998 nested-purification proposal and the numbers it assumed",
      body: [
        "The arXiv preprint of Briegel, Dür, Cirac and Zoller (quant-ph/9803056, 20 March 1998) frames the problem as noise, not only loss: over a noisy channel the error probability of a transmitted state grows exponentially with length, so sending a qubit, or one half of a pair, all the way and purifying at the ends fails once the arriving fidelity is too low for any purification protocol to work. Their answer has three ingredients that every later first-generation design keeps: short elementary pairs, connection by entanglement swapping at intermediate checkpoints, and purification repeated at every scale.",
        "The paper organises the chain as N = Lⁿ segments, where L is the number of pairs joined at each level and n the number of levels. At level 1, groups of L neighbouring pairs are connected into pairs L segments long, which are purified using M copies; at level 2 groups of L of those are connected and purified again, and so on. The total number of elementary pairs is (LM)ⁿ, which the authors rewrite as N^(log_L M + 1): polynomial in the number of segments as long as M stays bounded, which it does when the working fidelity after each level is held fixed. The fidelity of a connected pair falls with every imperfect swap, through the connection formula discussed on the Entanglement Swapping page, and purification restores it before the next level.",
        "The abstract claims tolerance of general errors at the percent level. The body says a working fidelity can be held with about five pairs per nesting level for errors around 1% using the purification step of Deutsch and colleagues, and that the method still works up to about 3% error at higher cost. A third variant uses a single auxiliary pair per connection point, so that memory per node grows only logarithmically while time grows polynomially.",
      ],
      table: {
        caption: "Resources (elementary pairs) and times from Table I of Briegel, Dür, Cirac and Zoller (1998) for a final fidelity of 96% with η = p₁ = p₂ = 0.995. Authors’ estimates under their assumptions: stations every 10 km, 10⁻⁵ s per local operation and about 3 × 10⁻⁴ s to create an elementary pair.",
        headers: ["Purification method", "128 segments (1,280 km): pairs", "Time (s)", "1,024 segments (10,240 km): pairs", "Time (s)"],
        rows: [
          ["A: Bennett et al. recurrence", "1.58 × 10⁹", "3.88 × 10⁻²", "9.01 × 10¹²", "0.298"],
          ["B: Deutsch et al. recurrence", "329", "1.34 × 10⁻²", "4,118", "0.103"],
          ["C: one auxiliary pair per node", "7", "0.241", "10", "3.275"],
        ],
      },
      after: [
        "The choice of purification step changes the pair count by six orders of magnitude at the same final fidelity; the Entanglement Purification page compares the two recurrences. The times are short because the model assumes 10 km segments and fast elementary pairs; they set the scale of the idea, not a target for today’s memories.",
      ],
    },
    {
      heading: "DLCZ, the waiting-time formula and a Monte Carlo check of the 3/2 factor",
      body: [
        "Duan, Lukin, Cirac and Zoller (Nature 414, 413–418, 2001) moved the repeater to ensembles of many atoms. A weak off-resonant pulse drives a Raman transition in each of two ensembles; a forward-scattered photon that reaches a beam splitter between them and clicks a detector heralds one shared excitation, an entangled state of the two ensembles. Connection between neighbouring segments is again a measurement on two ensembles whose success is announced by a single detector click; without a click the step is simply repeated. The authors claim polynomial scaling of communication efficiency with channel length, say each step has built-in entanglement purification and is resilient to realistic noise, and note that a confirmed click removes part of the vacuum noise added by loss.",
        "The review by Sangouard, Simon, de Riedmatten and Gisin (Reviews of Modern Physics 83, 33, 2011) gives the bookkeeping used to compare such schemes. The average time to distribute one pair over L = 2ⁿL₀ is the elementary waiting time L₀/c divided by the success probabilities at every level, multiplied by factors f₀ to fₙ between 1 and 2 that account for having to produce two neighbouring links before each swap. For a small link probability, waiting for the first of two independent links takes half the mean time and the second then needs a full mean time, giving 3/2; the review says setting every factor to 3/2 is a good approximation. With c = 2 × 10⁵ km/s and 0.2 dB/km fibre, the authors find the DLCZ protocol overtakes a 10 GHz single-photon source only at about 630 km, with four links and one pair every 340 s, and needs 4,100 s at 1,000 km, against about 10¹⁰ s for direct transmission.",
        "This page’s model replaces the ensemble physics with two numbers (overall photon efficiency 0.5 per memory and swap success 1/2), so the 3/2 rule was checked directly. A Monte Carlo simulation drew geometric waiting times for each elementary link, took the later of two neighbours, applied a swap that fails half the time and, on failure, regenerated both halves from scratch. The table gives the mean time in units of one link’s mean time divided by the swap probabilities, so the 3/2 rule predicts (3/2)ⁿ.",
      ],
      table: {
        caption: "Waiting-time factor for n nesting levels: Monte Carlo mean rounds × P₀ × (1/2)ⁿ with P₀ = 10⁻³ and 40,000 trials per row, against the (3/2)ⁿ approximation. QuantumAtlas calculation, NumPy 2.5.3, 29 December 2026.",
        headers: ["Nesting levels n", "Segments 2ⁿ", "Monte Carlo factor", "(3/2)ⁿ", "Approximation error"],
        rows: [
          ["0", "1", "1.000", "1.000", "0%"],
          ["1", "2", "1.498", "1.500", "+0.1%"],
          ["2", "4", "2.175", "2.250", "+3.4%"],
          ["3", "8", "3.088", "3.375", "+9.3%"],
        ],
      },
      after: [
        "The approximation is exact at one level and slightly pessimistic above it, because a link at level 1 or higher has a waiting time that is less spread out than an exponential, so the maximum of two such times exceeds the mean by less than half. The rates below use the Monte Carlo values, not the approximation.",
      ],
    },
    {
      heading: "The repeaterless line: −log₂(1 − η) per use and per second",
      body: [
        "Pirandola, Laurenza, Ottaviani and Banchi (Nature Communications 8, 15043, 2017) proved that the two-way assisted quantum capacity, entanglement-distribution capacity and secret-key capacity of a pure-loss channel of transmissivity η are all equal to −log₂(1 − η) per channel use (their Eq. 19). Expanding for small η gives η/ln 2 ≈ 1.44η. The paper calls this a fundamental bound that only quantum repeaters may surpass, and its comparison figure uses 0.2 dB per km, the loss used throughout this page.",
        "The bound counts channel uses, meaning optical modes sent into the fibre. A rate per second therefore depends on the clock. Sangouard and colleagues compare repeaters with a 10 GHz single-photon source; this page shows 1 GHz and 10 GHz, both illustrative, and notes that a faster source moves the crossover distance out but cannot change the exponential slope. At 0.2 dB/km every 50 km costs a factor of 10, so the bound falls by 10² per 100 km.",
      ],
      bullets: [
        "100 km: η = 10⁻², bound 1.450 × 10⁻² per use (the exact formula; 1.44η would give 1.440 × 10⁻²).",
        "200 km: η = 10⁻⁴, bound 1.443 × 10⁻⁴ per use, 1.44 × 10⁵ per second at 1 GHz.",
        "500 km: η = 10⁻¹⁰, bound 1.443 × 10⁻¹⁰ per use, 0.144 per second at 1 GHz.",
        "1,000 km: η = 10⁻²⁰, bound 1.443 × 10⁻²⁰ per use, one ebit every 2.2 thousand years at 1 GHz.",
      ],
      after: [
        "The last figure: 1/(1.443 × 10⁻¹¹ per second) = 6.9 × 10¹⁰ s, about 2,200 years. Computed in NumPy with log1p, because at η = 10⁻¹⁸ and below the naive −log₂(1 − η) rounds to zero in double precision.",
      ],
    },
    {
      heading: "Worked example, part 1: an eight-segment chain from 100 to 1,000 km",
      body: [
        "The model, chosen for illustration and computed for this page: two memories per segment emit photons towards a midpoint station; each photon is emitted, collected and detected with overall probability 0.5 apart from fibre loss; the midpoint Bell measurement succeeds half the time; so an elementary attempt succeeds with P₀ = 0.5 × 0.5² × 10^(−0.02 L₀). An attempt lasts L₀/c with c = 2 × 10⁵ km/s. Swaps succeed with probability 1/2 and a failure destroys both input links. Memories are perfect, no cut-off is applied, classical messages above the first level take no time, and fidelity is ignored here and treated in part 2.",
        "These assumptions favour the repeater (no memory decay, multiphoton errors or dead time), so read the result as an upper estimate for this architecture, not a forecast.",
      ],
      table: {
        caption: "Delivery rate of four- and eight-segment chains (Monte Carlo, 100,000 trials per entry, NumPy 2.5.3, 29 December 2026) against the repeaterless bound at an illustrative 1 GHz clock. QuantumAtlas calculation; sampling spread about 1%.",
        headers: ["Distance", "η", "Bound per use", "Bound at 1 GHz (per s)", "4 segments (pairs/s)", "8 segments (pairs/s)"],
        rows: [
          ["100 km", "10⁻²", "1.45 × 10⁻²", "1.45 × 10⁷", "36.7", "46.2"],
          ["200 km", "10⁻⁴", "1.44 × 10⁻⁴", "1.44 × 10⁵", "5.78", "12.9"],
          ["300 km", "10⁻⁶", "1.44 × 10⁻⁶", "1,440", "1.22", "4.79"],
          ["400 km", "10⁻⁸", "1.44 × 10⁻⁸", "14.4", "0.289", "2.03"],
          ["500 km", "10⁻¹⁰", "1.44 × 10⁻¹⁰", "0.144", "0.0729", "0.908"],
          ["600 km", "10⁻¹²", "1.44 × 10⁻¹²", "1.44 × 10⁻³", "0.0194", "0.426"],
          ["700 km", "10⁻¹⁴", "1.44 × 10⁻¹⁴", "1.44 × 10⁻⁵", "5.21 × 10⁻³", "0.205"],
          ["800 km", "10⁻¹⁶", "1.44 × 10⁻¹⁶", "1.44 × 10⁻⁷", "1.44 × 10⁻³", "0.101"],
          ["900 km", "10⁻¹⁸", "1.44 × 10⁻¹⁸", "1.44 × 10⁻⁹", "4.07 × 10⁻⁴", "0.0504"],
          ["1,000 km", "10⁻²⁰", "1.44 × 10⁻²⁰", "1.44 × 10⁻¹¹", "1.14 × 10⁻⁴", "0.0255"],
        ],
      },
      after: [
        "Three readings. First, beyond 500 km the repeater rate falls by roughly a factor of 2 per 100 km in the eight-segment column, while the bound falls by a factor of 100; that is the change from exponential to slow decay that the 1998 and 2001 papers promised. Second, below about 450 km the bound at 1 GHz is far above the chain: at 300 km it allows 1,440 per second against 4.8. A scan in 1 km steps with 200,000 trials put the crossover at about 452 km for a 1 GHz clock and about 512 km for 10 GHz. Third, four segments are never better than eight in this model, because nothing here penalises extra nodes; part 2 adds that penalty through fidelity.",
        "At 1,000 km the eight-segment chain delivers 0.0255 pairs per second, about 1.8 × 10⁹ times the 1 GHz bound. Sangouard et al.’s DLCZ estimate at the same distance is one pair per 4,100 s; the gap shows how much the 0.5 efficiency and ideal two-photon heralding assumed here flatter the repeater compared with an ensemble protocol carrying realistic multiphoton errors.",
      ],
    },
    {
      heading: "Tracing the 600 km case level by level",
      body: [
        "At 600 km the eight segments are 75 km long. Each photon crosses 37.5 km to the midpoint, losing 7.5 dB, so the two photons together lose 15 dB and P₀ = 0.125 × 10^(−1.5) = 3.95 × 10⁻³. One attempt lasts 75/200,000 s = 0.375 ms, so a single segment needs on average 1/P₀ ≈ 253 attempts, or 0.095 s.",
        "Each later row waits for the slower of two links of the row above and then pays for a swap that fails half the time.",
      ],
      table: {
        caption: "Mean waiting time at each nesting level for the 600 km, eight-segment chain (Monte Carlo, 40,000 trials per row, NumPy 2.5.3, 29 December 2026). QuantumAtlas calculation, illustrative parameters as in part 1.",
        headers: ["Level", "Span of one link", "Mean attempts (0.375 ms each)", "Mean time", "Ratio to previous level"],
        rows: [
          ["0 (elementary)", "75 km", "252", "0.094 s", "—"],
          ["1", "150 km", "764", "0.286 s", "3.03"],
          ["2", "300 km", "2,210", "0.829 s", "2.89"],
          ["3 (end to end)", "600 km", "6,215", "2.33 s", "2.81"],
        ],
      },
      code: {
        caption: "The rate model in 20 lines. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3 (saved as listing.py in this page’s work folder). Output: 300 km: PLOB x 1 GHz = 1.44e+03/s, 8-segment chain = 4.80e+00/s; 600 km: 1.44e-03/s and 4.23e-01/s; 1000 km: 1.44e-11/s and 2.51e-02/s.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(29122026)",
          "alpha, c, pm, ps = 0.2, 2e5, 0.5, 0.5   # dB/km, km/s, photon efficiency, swap success",
          "",
          "def rounds(level, p, n):                 # attempts until one link of this level exists",
          "    if level == 0:",
          "        return rng.geometric(p, n).astype(float)",
          "    out, todo = np.zeros(n), np.arange(n)",
          "    while todo.size:                     # both halves, then a swap that may fail",
          "        out[todo] += np.maximum(rounds(level-1, p, todo.size), rounds(level-1, p, todo.size))",
          "        todo = todo[rng.random(todo.size) >= ps]",
          "    return out",
          "",
          "for L in (300, 600, 1000):",
          "    eta = 10**(-alpha*L/10)",
          "    plob = -np.log1p(-eta)/np.log(2)     # ebits per channel use, repeaterless bound",
          "    L0 = L/8                             # 8 segments, 3 nesting levels",
          "    p0 = 0.5*pm**2*10**(-alpha*L0/10)    # two-photon midpoint herald",
          "    T = rounds(3, p0, 20000).mean()*L0/c",
          "    print(f'{L} km: PLOB x 1 GHz = {plob*1e9:.2e}/s, 8-segment chain = {1/T:.2e}/s')",
        ],
      },
      after: [
        "The end-to-end pair takes about 2.3 s, so a pair that finished early must survive in memory for a large part of that time. Pompili and colleagues report an intrinsic dephasing time of 11.6 ms for their carbon-13 memory and a decay constant of about 1,843 entanglement attempts under network activity; Knaut and colleagues report entanglement preserved for up to 500 ms with dynamical decoupling and up to 1 s with error detection. Both are short of seconds, which is why practical first-generation designs add multiplexing or a cut-off, at a cost in rate.",
      ],
    },
    {
      heading: "Worked example, part 2: how fast eight Werner links lose fidelity",
      body: [
        "Now give each elementary link a fidelity. A Werner pair has fidelity F with Φ⁺ and the rest spread evenly over the other three Bell states; write w = (4F − 1)/3. With ideal swaps the white-noise weights multiply, so m links joined by m − 1 swaps give F_m = 1/4 + (3/4)wᵐ. For entanglement-based key distribution in the BB84 or BBM92 style, the bit error rate in either basis of a Werner pair is 2(1 − F)/3. The 11% line in the table is the threshold for secure key that Langenfeld and colleagues test against; it corresponds to F ≥ 0.835.",
        "Three illustrative link fidelities are compared, chosen to differ from the 0.97 chain on the Entanglement Swapping page and the F = 0.75 starting point on the Entanglement Purification page.",
      ],
      table: {
        caption: "End-to-end Werner fidelity and bit error rate after m links joined by ideal swaps, and the largest m that stays above three thresholds. QuantumAtlas calculation, NumPy 2.5.3, 29 December 2026; link fidelities are illustrative.",
        headers: ["Link F", "w", "2 links: F (error)", "4 links: F (error)", "8 links: F (error)", "16 links: F (error)", "Max links: error ≤ 11% / F > 2/3 / F > 1/2"],
        rows: [
          ["0.95", "0.9333", "0.903 (6.4%)", "0.819 (12.1%)", "0.682 (21.2%)", "0.499 (33.4%)", "3 / 8 / 15"],
          ["0.98", "0.9733", "0.961 (2.6%)", "0.923 (5.1%)", "0.854 (9.7%)", "0.737 (17.6%)", "9 / 21 / 40"],
          ["0.99", "0.9867", "0.980 (1.3%)", "0.961 (2.6%)", "0.924 (5.1%)", "0.855 (9.7%)", "18 / 43 / 81"],
        ],
      },
      after: [
        "The thresholds mean different things. F > 1/2 is where a Werner pair stops being entangled at all; F > 2/3 is where teleportation through the pair beats the best classical strategy, which the Quantum Teleportation Protocol page derives; the 11% line is where key distribution stops. Even with links of 0.99, a plain chain supports only 18 links for key distribution. At the 75 km segments of part 1 that is 1,350 km; at 10 km spacing it would be 180 km. Purification, or encoding, is therefore not an optional extra.",
      ],
    },
    {
      heading: "Where to purify: four schedules for the same eight links",
      body: [
        "Take the F = 0.95 links and ask how one round of purification is best spent. The DEJMPS protocol of Deutsch and colleagues acts on two Bell-diagonal pairs with coefficients (A, B, C, D) for (Φ⁺, Ψ⁻, Ψ⁺, Φ⁻) and, on success, returns A′ = (A² + B²)/N, B′ = 2CD/N, C′ = (C² + D²)/N, D′ = 2AB/N with success probability N = (A + B)² + (C + D)². BBPSSW is the same step followed by twirling back to a Werner state. For a Werner input the two give the same first-round fidelity. Both maps, and the composition rule for swapping Bell-diagonal pairs, were checked against 16 × 16 density-matrix calculations in this page’s check script.",
        "Cost is counted as the expected number of elementary links consumed per delivered pair, assuming every operation is ideal and a failed purification is simply retried: each purification multiplies the cost by 2/N, each swap by 2.",
      ],
      table: {
        caption: "Eight links of Werner F = 0.95, four schedules. Z and X columns are the bit error rates in the two key bases. QuantumAtlas calculation, NumPy 2.5.3, 29 December 2026; ideal gates and memories.",
        headers: ["Schedule", "End fidelity", "Z-basis error", "X-basis error", "Elementary links per pair"],
        rows: [
          ["Swap only", "0.682", "21.2%", "21.2%", "8"],
          ["Two chains, one DEJMPS round at the end (success 0.666)", "0.715", "6.8%", "25.1%", "24.0"],
          ["DEJMPS once on every link (success 0.936), then swap", "0.778", "0.9%", "21.8%", "17.1"],
          ["Same with BBPSSW (twirled links)", "0.7615", "15.9%", "15.9%", "17.1"],
          ["Nested DEJMPS: purify, then after each of 3 swap levels", "0.9996", "0.0003%", "0.04%", "161"],
          ["Nested BBPSSW, same schedule", "0.900", "6.7%", "6.7%", "202"],
        ],
      },
      after: [
        "The nested trace for DEJMPS: link purification takes F from 0.950 to 0.9650 (success 0.936); the first swap gives 0.9323 and repurification 0.9924 (success 0.876); the second swap gives 0.9849 and repurification 0.99902 (success 0.971); the last swap gives 0.99803 and the final round 0.99960 (success 0.996). The running cost doubles at every swap and grows by 2/N at every purification, ending at 161.4 links.",
        "Two lessons follow. Purifying once, at either end of the schedule, barely helps, because DEJMPS pushes the remaining error into one Bell component (Φ⁻, a phase error) that the next swaps then accumulate; the X-basis error stays above 20%. Repurifying at every level, as Briegel and colleagues proposed, is what keeps the error from building up, and the price here is a factor of 20 in elementary links. With noisy gates both the reachable fidelity and the cost get worse, which is the regime the 1998 paper’s Table I and Muralidharan et al.’s thresholds describe.",
      ],
    },
    {
      heading: "Three generations and the all-photonic alternative",
      body: [
        "Muralidharan, Li, Kim, Lütkenhaus, Lukin and Jiang (arXiv 2015, Scientific Reports) classify repeaters by what removes loss errors and what removes operation errors. Their cost function is the number of qubits in the whole chain divided by the secret-key rate, per kilometre, so a design that is fast but needs many qubits per node can still lose.",
      ],
      bullets: [
        "First generation: heralded entanglement generation against loss, heralded purification against operation errors, two-way classical signalling between distant stations, rate falling polynomially with distance; tolerates operation errors of about 3%.",
        "Second generation: heralded entanglement generation against loss, quantum error correction on encoded pairs against operation errors, two-way signalling only between neighbours; tolerates about 1%. The authors find it favoured below about 0.8% gate error for 1,000 km (0.6% for 10,000 km), and for gate times above about 10 µs.",
        "Third generation: error-correcting codes of roughly 200 qubits against both loss and operation errors, one-way signalling, rate set by local gate speed. A code can correct at most 50% loss deterministically, and the design is favoured only for coupling efficiency above about 90% and gate times below about 1 µs.",
        "All-photonic (Azuma, Tamaki and Lo, Nature Communications 6, 6787, 2015): no matter memory. Each node holds a photonic repeater graph state; Bell measurements are made before the entanglement they join is known to exist, the time-reversed order of a conventional repeater, so heralds stay inside each node. The scheme uses single-photon sources, linear optics, detectors and switches with feed-forward under 150 ns, needs first-leaf qubit loss below 50%, and in the authors’ example spaces nodes 4 km apart.",
      ],
      after: [
        "The generations are not a timeline in which later replaces earlier. They are regions of a parameter space of coupling efficiency, gate error and gate time, and every experiment opened for this page sits in the first-generation region: heralded links and, at most, one swap.",
      ],
    },
    {
      heading: "Node and link experiments from 2020 to 2024: what each did and did not show",
      body: [
        "The authors’ reported values from the four experiments opened for this page. None is a multi-node chain over long fibre, and two emulate distance by attenuation.",
      ],
      table: {
        caption: "Reported values from the papers in the references (authors’ figures, not QuantumAtlas measurements).",
        headers: ["Experiment", "Platform", "Reported result", "What it did not show"],
        rows: [
          ["Bhaskar et al., Nature 2020", "One silicon-vacancy centre in a diamond nanophotonic cavity, dilution refrigerator", "Memory-assisted MDI-QKD: secret key rate up to 4.1 ± 0.5 times ideal direct-transmission MDI-QKD at about 69 dB channel loss; 1.43 times the 1.44η bound per channel use (unbiased bases)", "Loss simulated by attenuation, no fibre laid; 0.71 of the bound per channel occupancy; one memory, not a chain"],
          ["Langenfeld et al., MPQ Garching, PRL 2021", "Two rubidium-87 atoms in one optical cavity", "Raw yield scaling as exp(−L/2L_att) instead of exp(−L/L_att); bit error rate below 11%; Bell measurement efficiency 5.07%; raw key 0.57 bit/s", "Distance emulated with L_att = 1.1 km at 780 nm; absolute rate below direct transmission"],
          ["Pompili et al., Science 2021", "Three nitrogen-vacancy nodes, carbon-13 memory in the middle node, fibres of 30 m and 2 m", "Links of fidelity about 0.81 at 9 Hz and 7 Hz; swapped outer pair 0.551 averaged over outcomes, about one every 40 s; three-node GHZ state 0.538", "Lab distances; outer pair fidelity well below the links; no rate advantage claimed"],
          ["Knaut et al., Nature 2024", "Two silicon-vacancy nodes with silicon-29 memories, frequency conversion to 1,350 nm", "Electron–electron fidelity 0.86 for one Bell state (0.74 for the other) at up to about 1 Hz; nuclear–nuclear 0.69 over a 35 km deployed loop with error detection", "Two nodes, no swapping; weak coherent photons; 5.4% conversion efficiency"],
        ],
      },
      after: [
        "Read together, these results cover the pieces of a first-generation repeater: a memory that improves the rate scaling (Langenfeld), a memory that beats the repeaterless bound in one accounting (Bhaskar), a swap through a memory node (Pompili) and memory–memory entanglement over deployed metropolitan fibre (Knaut). None closes the loop of several nodes, long fibre, purification and a rate above the bound at the same time.",
      ],
    },
    {
      heading: "Multiplexing, open questions and how to read a repeater headline",
      body: [
        "Multiplexing is the most direct cure for the memory problem in part 1. If each segment makes M independent attempts per time slot, in time bins, frequencies or spatial modes, P₀ grows by about M while M P₀ ≪ 1. Sangouard et al. report that temporal multimode memories raise the distribution rate by the number of modes. In this page’s model at 1,000 km with eight segments, M = 10 raises the rate from 0.0255 to 0.254 pairs per second and M = 100 to 2.57 (Monte Carlo), close to linear because M P₀ is still only 0.04 at M = 100. Bhaskar and colleagues used a related idea, with 124 photonic qubits per memory initialisation in their main data set and up to 504 in others.",
      ],
      bullets: [
        "Open: a chain of two or more repeater nodes over long deployed fibre whose end-to-end rate beats the repeaterless bound, with the clock and accounting stated.",
        "Open: memories that hold entanglement for seconds while optically active, or multiplexing deep enough that they need not.",
        "Open: purification or encoded links with gate errors well below 1%, where Muralidharan et al. place second-generation designs.",
        "Open: efficient, low-noise conversion to telecom wavelengths; Knaut et al. report 5.4% bidirectional efficiency.",
        "Check a headline: is the distance laid fibre, a spool, or attenuation that emulates loss?",
        "Check: is the comparison with direct transmission, with the 1.44η bound per channel use, or per second at a stated clock, and is the bound beaten in every accounting the paper reports?",
        "Check: how many nodes held entanglement at once, and was the end-to-end pair delivered in real time or found by post-selection afterwards?",
        "Check: what fidelity did the delivered pair have, and is it high enough for the claimed use (above about 0.835 for key distribution at 11% error, above 2/3 for useful teleportation)?",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum repeaters for communication",
      url: "https://arxiv.org/abs/quant-ph/9803056",
      publisher: "H.-J. Briegel, W. Dür, J. I. Cirac, P. Zoller, arXiv:quant-ph/9803056 (1998)",
      note: "Opened 29 December 2026. Read the abstract page, and the full text via the ar5iv rendering of the same arXiv paper. Checked: submission date 20 March 1998; nested purification connecting a chain of imperfect pairs; errors tolerated at the percent level; N = Lⁿ nesting with M copies and (LM)ⁿ elementary pairs; about 3% upper error level; Table I resources and times at 96% fidelity with η = p₁ = p₂ = 0.995, 10 km spacing, 10⁻⁵ s operations and 3 × 10⁻⁴ s per elementary pair.",
    },
    {
      title: "Long-distance quantum communication with atomic ensembles and linear optics",
      url: "https://arxiv.org/abs/quant-ph/0105105",
      publisher: "L.-M. Duan, M. D. Lukin, J. I. Cirac, P. Zoller, Nature 414, 413–418 (2001), arXiv:quant-ph/0105105",
      note: "Opened 29 December 2026. Read the abstract page, and the full text via its ar5iv rendering. Checked: journal reference; atomic ensembles, Raman transitions, beam splitters and moderate-efficiency single-photon detectors; polynomial scaling of communication efficiency with channel length; built-in purification claim; time formula T_n = T₀ ∏ 1/p_i.",
    },
    {
      title: "Quantum repeaters based on atomic ensembles and linear optics",
      url: "https://arxiv.org/pdf/0906.2699",
      publisher: "N. Sangouard, C. Simon, H. de Riedmatten, N. Gisin, Reviews of Modern Physics 83, 33 (2011), arXiv:0906.2699",
      note: "Opened 29 December 2026. Read the full text PDF; journal reference from the arXiv abstract page. Checked: the distribution-time formula with factors f₀ to fₙ between 1 and 2, f₀ = 3/2 for small P₀ and fᵢ = 3/2 as a good approximation; c = 2 × 10⁸ m/s and 0.2 dB/km; 10 GHz direct-transmission reference; DLCZ crossover at 630 km with 4 links and 340 s; 4,100 s at 1,000 km; rate gain from temporal multimode memories.",
    },
    {
      title: "Fundamental limits of repeaterless quantum communications",
      url: "https://arxiv.org/pdf/1510.08863",
      publisher: "S. Pirandola, R. Laurenza, C. Ottaviani, L. Banchi, Nature Communications 8, 15043 (2017), arXiv:1510.08863",
      note: "Opened 29 December 2026. Read the full text PDF; journal details from the open-access journal version. Checked: Eq. 19, two-way capacities of the lossy channel equal to −log₂(1 − η); high-loss form ≈ 1.44η bits per use; described as a bound only quantum repeaters may surpass; Fig. 6 uses 0.2 dB per km.",
    },
    {
      title: "Efficient long distance quantum communication",
      url: "https://arxiv.org/abs/1509.08435",
      publisher: "S. Muralidharan, L. Li, J. Kim, N. Lütkenhaus, M. D. Lukin, L. Jiang, Scientific Reports (DOI 10.1038/srep20463), arXiv:1509.08435",
      note: "Opened 29 December 2026. Read the abstract page and full text via its ar5iv rendering. Checked: the three generations and how each handles loss and operation errors; thresholds of about 3% and 1%; third generation with roughly 200-qubit codes, at most 50% loss correctable, favoured above about 90% coupling efficiency and below about 1 µs gate time; second generation favoured below about 0.8% gate error at 1,000 km; cost function in qubits × seconds per secret bit per km.",
    },
    {
      title: "All-photonic quantum repeaters",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4410623",
      publisher: "K. Azuma, K. Tamaki, H.-K. Lo, Nature Communications 6, 6787 (2015)",
      note: "Opened 29 December 2026. Read the open-access full text. Checked: repeater without matter memories using single-photon sources, linear optics, detectors, switches and feed-forward under 150 ns; time-reversed order with swapping before generation; heralds kept inside nodes; polynomial scaling; first-leaf loss below 50%; example parameters with 4 km node spacing.",
    },
    {
      title: "Experimental demonstration of memory-enhanced quantum communication",
      url: "https://arxiv.org/pdf/1909.01323",
      publisher: "M. K. Bhaskar et al., Nature (2020), DOI 10.1038/s41586-020-2103-5, arXiv:1909.01323",
      note: "Opened 29 December 2026. Read the full text PDF with supplement. Checked: single silicon-vacancy colour centre in a nanophotonic diamond resonator in a dilution refrigerator; asynchronous Bell measurements for MDI-QKD; key rate up to 4.1 ± 0.5 times ideal direct transmission; operating point about 69 dB; loss simulated, not laid fibre; Table S4 ratios to 1.44η of 1.43 per channel use and 0.71 per channel occupancy (unbiased bases); N = 124 photonic qubits per memory time; about 20 µs per initialisation.",
    },
    {
      title: "A Quantum Repeater Node Demonstrating Unconditionally Secure Key Distribution",
      url: "https://arxiv.org/pdf/2105.08691",
      publisher: "S. Langenfeld, P. Thomas, O. Morin, G. Rempe, Physical Review Letters 126, 230506 (2021), arXiv:2105.08691",
      note: "Opened 29 December 2026. Read the full text PDF; DOI from the arXiv abstract page. Checked: two rubidium-87 atoms in one cavity; distance emulated in units of L_att = 1.1 km at 780 nm; raw yield scaling exp(−L/2L_att) against exp(−L/L_att); error rate below 11% in both bases; Bell measurement efficiency 5.07%; raw key yield 0.57 bit/s; coherence above 20 ms; absolute rate not yet above direct transmission.",
    },
    {
      title: "Realization of a multinode quantum network of remote solid-state qubits",
      url: "https://arxiv.org/pdf/2102.04471",
      publisher: "M. Pompili et al., Science (2021), DOI 10.1126/science.abg1919, arXiv:2102.04471",
      note: "Opened 29 December 2026. Read the full text PDF; DOI from the arXiv abstract page. Checked: three NV nodes with a carbon-13 memory at the middle node; fibres of 30 m and 2 m; link fidelities 0.808 to 0.820 at 9 Hz and 7 Hz; attempt durations 3.8 µs and 5.0 µs; swapped pair 0.551 averaged over outcomes at about 1/(40 s); GHZ fidelity 0.538; memory decay constant 1,843 attempts and intrinsic dephasing time 11.6 ms.",
    },
    {
      title: "Entanglement of nanophotonic quantum memory nodes in a telecom network",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11096112/",
      publisher: "C. M. Knaut et al., Nature 629, 573–578 (2024)",
      note: "Opened 29 December 2026. Read the open-access full text. Checked: two silicon-vacancy nodes with silicon-29 nuclear memories in separate labs; 35 km deployed fibre loop in the Boston area; conversion to 1,350 nm at 5.4% bidirectional efficiency; electron–electron fidelities 0.86 and 0.74 for two Bell states at up to about 1 Hz; nuclear–nuclear 0.69 over the deployed loop with error detection; entanglement kept up to 500 ms, 1 s with error detection; no swapping, two nodes only.",
    },
  ],
};
