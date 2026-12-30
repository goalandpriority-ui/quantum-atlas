import type { DeepProfile } from "../deepTypes";

export const bruzewiczTrappedIonProgressChallenges2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The review’s claim: the criteria are met, the scale is missing",
      body: [
        "A review makes judgements rather than measurements, so it helps to separate what Bruzewicz and colleagues report from what they conclude. What they report are other groups’ numbers: gate fidelities and durations, coherence times, readout fidelities, heating trends and register sizes, each with a citation. What they conclude has three parts.",
        "The first is that trapped ions satisfied all five DiVincenzo criteria by about 2004. That is a judgement about earlier experiments, and the numbers they give support it: gates of microseconds to 100 µs, coherence from 0.2 s to 600 s, and preparation and readout above 99.9% in under a millisecond. The second is that the criteria are not enough. The authors add conditions that only matter at scale: errors well below the roughly 1% thresholds of the best codes, overheads that blow up near threshold, connectivity that costs time, ions that are lost and must be replaced, and control hardware that must shrink onto chips.",
        "The third is a programme. The review ties each obstacle to techniques that could address it, and its outlook discusses open design choices (which species, which qubit type and gate method, and what operating temperature) before a subsection on future experiments that would inform them. It also sets a near-term target of devices with 50 to 100 ions doing useful work without error correction.",
        "Their statement that trapped ions are among the most promising platforms is an opinion, offered alongside the numbers. This page treats it as the authors’ view and checks the concrete items against results published after April 2019.",
      ],
    },
    {
      heading: "The 2019 gate scorecard behind Table I",
      body: [
        "Table I of the review lists selected gate demonstrations by method. The rows below are taken from that table; where the text repeats a value, the two agree. Reading the table needs care because it spreads over several columns. Each row is a separate experiment, usually on one or two ions.",
      ],
      table: {
        caption: "Selected gate records as reported in Bruzewicz et al. (2019), Table I and Sections III B 2–3",
        headers: ["Gate", "Drive method", "Reported fidelity", "Duration", "Ion species"],
        rows: [
          ["Single-qubit", "Microwave, on-chip antenna", "99.9999%", "12 µs", "⁴³Ca⁺"],
          ["Single-qubit", "Raman beams", "about 99.993%", "7.5 µs", "⁴³Ca⁺"],
          ["Single-qubit", "Optical (narrow laser)", "up to 99.995%", "a few µs", "⁴⁰Ca⁺"],
          ["Single-qubit", "Ultrafast Raman pulses", "99%", "under 50 ps", "¹⁷¹Yb⁺"],
          ["Two-qubit", "Raman", "99.91(6)%", "30 µs", "⁹Be⁺"],
          ["Two-qubit", "Raman", "99.9%", "100 µs", "⁴³Ca⁺"],
          ["Two-qubit", "Raman, fast geometric phase", "99.8%", "1.6 µs", "⁴³Ca⁺"],
          ["Two-qubit", "Raman, fastest", "60%", "under 0.5 µs", "⁴³Ca⁺"],
          ["Two-qubit", "Optical", "99.6%", "not given", "⁴⁰Ca⁺"],
          ["Two-qubit", "Microwave, oscillating gradient", "99.7%", "3,250 µs", "⁴³Ca⁺"],
          ["Two-qubit", "Microwave, static gradient", "98.5%", "2,700 µs", "¹⁷¹Yb⁺"],
          ["Two-qubit, two species", "Raman", "99.8(6)%", "27.4 µs", "⁴⁰Ca⁺ and ⁴³Ca⁺"],
        ],
      },
      after: [
        "Three patterns stand out, and the review states two of them. Two-qubit errors are at least ten times single-qubit errors: the best two-qubit error here is 9 × 10⁻⁴ and the best single-qubit error 1 × 10⁻⁶, a ratio of 900 (computed for this page). Speed and fidelity trade against each other: going from 1.6 µs to under 0.5 µs dropped fidelity from 99.8% to 60%, and the review adds that ultrafast-pulse gates in 2–20 µs reached no more than 76%. The third pattern is computed here: the microwave-gradient gates, which need no laser beams for the entangling step, were about 90 to 110 times slower than the 30 µs Raman gate (2,700 and 3,250 µs against 30 µs). That slowdown is the price, in these 2019 results, of removing laser beams from the entangling step.",
      ],
    },
    {
      heading: "Eleven obstacles named in the review, and where it discusses them",
      body: [
        "The review spreads its challenges across sections. Collected in one list, with the section where each is treated, they read as follows. The wording is a paraphrase for this page.",
      ],
      bullets: [
        "Gate speed: two-qubit gates of 10–100 µs, about 10⁴ times slower than a 10 GHz classical clock, and no high-fidelity gate below about 1.6 µs (Sections I D, III B 3).",
        "Register size and addressing: a 20-ion fully controlled register, with tightly focused beams limited by lens size and deflector resolution (Sections I C, III B 5).",
        "Anomalous motional heating, about d⁻⁴ with distance to the electrodes, called the practical limit on multi-qubit gate fidelity (Section II C 2).",
        "Motional decoherence from slow drifts in trap frequency of 10⁻⁶ to 10⁻⁵ over tens to hundreds of seconds (Section II C 1).",
        "Light delivery: bulk optics, extremely narrow lasers for optical qubits, and blue and ultraviolet wavelengths that are hard to integrate (Sections I E, II B).",
        "Crosstalk between neighbouring ions, handled by shelving, composite pulses, spectral separation or moving ions apart at a cost in heating and time (Section III B 5).",
        "Leakage to levels outside the qubit, off-resonant light shifts and photon scattering, which need repump lasers (Section I D).",
        "Ion loss and reloading: with lifetimes over a day, arrays of tens of thousands of ions would lose one every few seconds, and loading by electron bombardment leaves isotopic defects and charges dielectrics, while photoionization cuts defect loading by orders of magnitude (Sections I E, II A 4).",
        "Connectivity: moving ions and multi-mode gates slow operations and lower fidelity, and mode-engineered entangling gates had not been shown on chains of more than five ions (Section I E).",
        "Error-correction overhead, which grows steeply as gate errors approach the roughly 1% threshold (Section I E).",
        "Verification: full tomography grows exponentially, and cheaper methods each miss some error types (Section III B 4).",
      ],
      after: [
        "Sorted by kind, three items are about time (speed, connectivity, verification), four about the physical environment of the ion (heating, frequency drift, leakage, loss) and four about control and overhead (addressing, light delivery, crosstalk, error-correction overhead). The later sections of this page check items from each group against results published after 2019.",
      ],
    },
    {
      heading: "Worked example: when ion loss becomes an error to correct",
      body: [
        "The review makes a short quantitative remark that is easy to pass over: even if each ion stays trapped for more than 24 hours, an array of tens of thousands of ions would lose one every few seconds or faster. Tracing that number shows why the authors list loss as an error-correction problem and not just a maintenance problem. The calculation below was done for this page; the 24-hour lifetime is the review’s figure and the 55 ms layer time is Quantinuum’s reported Helios average, used here only as an illustration.",
        "Step 1, the loss rate. If each ion is lost independently at a constant rate, with mean lifetime τ, then N ions lose ions at a rate N/τ. With τ = 24 h = 86,400 s: 10,000 ions lose one every 8.6 s, 20,000 ions one every 4.3 s and 50,000 ions one every 1.7 s. That matches the review’s “every few seconds or faster”. For the 98 ions of Helios the same lifetime gives one loss every 882 s, about 14.7 minutes.",
        "Step 2, how long one run lasts. A circuit with D layers at 55 ms per layer takes 55·D ms: 5.5 s for D = 100 and 55 s for D = 1000. This ignores any speed-up from parallel operations in a larger machine; it is the right order for today’s QCCD systems, not a forecast.",
        "Step 3, the chance of a clean run. The number of losses during one run of length T is then Poisson-distributed with mean m = N·T/τ, so the probability of no loss is e^(−m). The short script below computes it for five cases.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Ion lifetime and layer time are illustrations taken from the sources named in the text.",
        lines: [
          "import numpy as np",
          "",
          "tau = 24 * 3600.0          # mean trapping lifetime per ion, s (illustration)",
          "layer = 0.055              # time per circuit layer, s (Helios average)",
          "cases = [(98, 100), (98, 1000), (1000, 1000), (20000, 100), (20000, 1000)]",
          "",
          "for n_ions, depth in cases:",
          "    shot = depth * layer                   # seconds per shot",
          "    mean_loss = n_ions * shot / tau        # Poisson mean",
          "    p_clean = np.exp(-mean_loss)           # chance of no loss",
          "    print(f\"{n_ions:>6} ions, depth {depth:>4}: \"",
          "          f\"shot {shot:5.1f} s, mean losses {mean_loss:7.4f}, \"",
          "          f\"P(no loss) {p_clean:.4f}\")",
          "",
          "# Output:",
          "#     98 ions, depth  100: shot   5.5 s, mean losses  0.0062, P(no loss) 0.9938",
          "#     98 ions, depth 1000: shot  55.0 s, mean losses  0.0624, P(no loss) 0.9395",
          "#   1000 ions, depth 1000: shot  55.0 s, mean losses  0.6366, P(no loss) 0.5291",
          "#  20000 ions, depth  100: shot   5.5 s, mean losses  1.2731, P(no loss) 0.2799",
          "#  20000 ions, depth 1000: shot  55.0 s, mean losses 12.7315, P(no loss) 0.0000",
        ],
      },
      after: [
        "Step 4, reading the result. At 98 ions, a lost ion spoils about 0.6% of 100-layer runs and about 6% of 1000-layer runs, a nuisance that rerunning absorbs. At 1,000 ions and depth 1000 only about half of runs are clean. At 20,000 ions and depth 1000 the expected number of losses per run is about 13, so essentially every run loses ions partway through. At that point loss has to be detected while the circuit runs, treated as a located error by the code, and repaired by loading a new ion without heating its neighbours. This is the review’s point about rapid reloading, now with numbers attached.",
        "Two caveats keep the example honest. Real loss need not be independent of what the circuit does: if transport or heating raises the loss rate, the constant-rate model is too kind. And a lifetime of a day is a round figure; the review notes ions can stay trapped for hours, days and in some cases months, so the true τ for a given machine could be longer or shorter.",
      ],
    },
    {
      heading: "Why a 10⁶ coherence-to-gate ratio does not mean 10⁶ circuit layers",
      body: [
        "The review gives trapped ions a coherence-to-gate-time ratio of about 10⁶, against about 1000 for superconducting qubits and about 200 for Rydberg atoms. The figure is coherence time divided by gate time, for example 50 s divided by 50 µs. Strohm and colleagues, in their 2024 end-user survey, give the more cautious figure of more than about 10³. The gap between the two is mostly about what counts as the time per step.",
        "In a QCCD machine a circuit layer includes moving ions into gate zones, splitting and merging crystals, rotating storage rings and recooling, not just the gate. The Helios paper reports a two-qubit gate of about 70 µs but an average of 55 ms per circuit layer: 55 ms divided by 70 µs is about 786 (computed for this page). Its appendix breaks down the transport per layer for a profiled 98-qubit program, shown below.",
      ],
      table: {
        caption: "Transport time per layer in a profiled 98-qubit Helios program (values as reported by Ransford et al., 2025; shares computed for this page)",
        headers: ["Operation", "Time per layer", "Share of the listed 41.0 ms"],
        rows: [
          ["Ring rotation", "18.2 ms", "44.4%"],
          ["Global shift", "7.9 ms", "19.3%"],
          ["Junction transport", "4.5 ms", "11.0%"],
          ["Other shifts", "4.3 ms", "10.5%"],
          ["Split and combine", "4.1 ms", "10.0%"],
          ["Four-ion shift", "1.7 ms", "4.1%"],
          ["Static", "0.3 ms", "0.7%"],
          ["Sum of listed items", "41.0 ms", "100%"],
        ],
      },
      after: [
        "Take the review’s 50 s hyperfine coherence as an illustration. At one gate per 70 µs it would allow about 714,000 gate times; at one layer per 55 ms it allows about 909 layers. The useful depth is set by the layer time, and in this machine the layer time is set by moving ions, not by the gate. Pino and colleagues made the same point in 2021 in a different form, naming cooling as the runtime bottleneck of their first QCCD machine.",
        "This is why the review’s speed concern and its connectivity concern are really one concern. Faster gates alone would barely change the 55 ms figure; faster and fewer transport steps would. Idle qubits also wait through every rotation and shift, so memory errors build up per layer rather than per gate.",
      ],
    },
    {
      heading: "Checking the photonic-link numbers from the two-module experiment",
      body: [
        "Photonic interconnects, the review’s second route to scale, link separate traps by entangling an ion in each through emitted photons. Main and colleagues reported in 2025 a distributed computation of this kind between two modules about 2 m apart: a controlled-Z gate teleported between them with 86.1(9)% average fidelity, from a remote Bell pair of 97.15(9)% fidelity, using ⁸⁸Sr⁺ network qubits and ⁴³Ca⁺ circuit qubits. Their rate numbers can be checked against each other.",
        "Step 1. The paper gives a success probability per attempt of 1.41 × 10⁻⁴, so the mean number of attempts per success is 1/(1.41 × 10⁻⁴) ≈ 7,092. Step 2. Each attempt takes 1,168 ns, so back-to-back attempts would need about 8.3 ms per success. Step 3. Attempts are interleaved with cooling: 200 µs of attempts in each 2.254 ms cycle, a duty cycle of 8.87%. Dividing 8.3 ms by 0.0887 gives about 93 ms. Step 4. The paper reports a mean of 103 ms per success and an average rate of 9.7 per second; 1/0.103 s is 9.71 per second, so those two agree, and the 93 ms estimate accounts for about 90% of the reported time. The remaining 10 ms is not broken down in the text read for this page.",
        "Step 5, the comparison. A remote Bell pair every 103 ms is about 1,470 times slower than a 70 µs local gate on Helios. The link works, but a modular machine built this way would spend most of its time waiting for entanglement unless the success probability or the attempt rate rises by orders of magnitude. All the arithmetic in this section was done for this page from the paper’s reported values.",
      ],
    },
    {
      heading: "The review’s 2019 values next to later reported results",
      body: [
        "The table pairs items from the review with results that appeared later. It is a set of snapshots from different groups and methods, not a ranking, and company papers are labelled as such.",
      ],
      table: {
        caption: "Review values (Bruzewicz et al., 2019) and later reported results from sources opened for this page",
        headers: ["Item", "Review (2019)", "Later result", "Source"],
        rows: [
          ["Fully controlled register", "20 ions", "98 qubits, ¹³⁷Ba⁺, all-to-all through a storage ring and junction", "Ransford et al., Helios, 2025 (Quantinuum)"],
          ["Two-qubit error", "9 × 10⁻⁴ best (99.91(6)%, two ions)", "7.9(2) × 10⁻⁴ averaged over all zones", "Ransford et al., 2025 (Quantinuum)"],
          ["Two-qubit error on QCCD machines", "separate two-ion records only", "7.9(4) × 10⁻³ (2021); 1.84(5) × 10⁻³ on 32 qubits (2023)", "Pino et al., 2021 (Honeywell); Moses et al., 2023 (Quantinuum)"],
          ["Two-ion entangled state", "99.9% (hyperfine)", "99.97(1)% with all-electronic control, trap near 5 K", "Löschnauer et al., 2024 (Oxford Ionics)"],
          ["Single-qubit error", "1 × 10⁻⁶", "1.5(4) × 10⁻⁷ per Clifford, ion 40 µm above a room-temperature chip", "Smith et al., 2025"],
          ["Preparation and readout error", "7 × 10⁻⁴ (99.93%)", "4.8(6) × 10⁻⁴ averaged over zones", "Ransford et al., 2025 (Quantinuum)"],
          ["Cold operation", "about 100× less heating near 4 K", "QCCD machine run at 12.6 K", "Pino et al., 2021 (Honeywell)"],
          ["Two species", "99.8(6)% mixed-isotope gate", "¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ coolant ions in a 32-qubit trap", "Moses et al., 2023 (Quantinuum)"],
          ["On-chip light delivery", "listed as needed", "all wavelengths for Sr⁺ control through trap waveguides", "Niffenegger et al., 2020"],
          ["Link between traps", "listed as a scaling route", "teleported CZ at 86.1(9)%, 9.7 Bell pairs per second", "Main et al., 2025"],
          ["Error correction", "threshold about 1%", "fault-tolerant universal gates on two colour-code logical qubits", "Postler et al., 2022"],
        ],
      },
      after: [
        "Some simple ratios, computed for this page, put the changes in proportion. The fully controlled register grew from 20 to 98 in about 6.6 years, about 2.3 doublings, or one doubling every 2.9 years; the review’s own benchmark of transistor counts doubling every 18 months would have given about 21 times in the same period. The best single-qubit error fell by about 6.7 times. The two-qubit error of a whole 98-qubit machine is now slightly below the best two-ion record the review could cite, which is the more meaningful change. Against a 1% threshold, that error leaves a margin of about 12.7 times, compared with about 5.4 times for the 2023 race-track figure.",
      ],
    },
    {
      heading: "The cost of checking a large register",
      body: [
        "One of the less quoted parts of the review is its warning that measuring the quality of a large ion register is itself hard. Full process tomography, which reconstructs everything a quantum operation does, needs 4ᴺ input states and has 16ᴺ − 4ᴺ free parameters for N qubits. The formula reproduces the review’s numbers: 12 for one qubit, 240 for two and 4,032 for three. Continued for this page, it gives about 1.0 × 10⁶ parameters for five qubits, 1.1 × 10¹² for ten and 1.2 × 10²⁴ for twenty, with 1,048,576 input states needed already at ten qubits.",
        "The review describes the cheaper options and what each gives up. Randomized benchmarking averages over random gate sequences, so it is not distorted by preparation and measurement errors, but it reports one number and says little about correlated errors. Gate set tomography can bound the worst-case error but needs many measurements and assumes the noise has no memory. Robust phase estimation calibrated a gate to 10⁻⁴ with 176 measurements, about a hundredth of what gate set tomography needed in the cited comparison, but it does not see random errors.",
        "Later system papers settled on averages. The Helios figures quoted on this page are averages over every operating zone, and the race-track paper reports averages too. That is a practical answer to the review’s concern, not a full one: an average can hide a weak zone or an error that only appears when many ions move at once. The review’s call for efficient characterisation methods for larger ion numbers is still a live topic.",
      ],
    },
    {
      heading: "Common misreadings, and questions the review left open",
      body: [
        "Because the review is often cited for single numbers, a few misreadings recur.",
      ],
      bullets: [
        "“Ion computers have 99.9999% gates.” That is one single-qubit record on one ion with microwaves. The review’s two-qubit records were near 99.9%, and even the 2025 Helios single-qubit average is an error of 2.5 × 10⁻⁵, twenty-five times the record.",
        "“The review says ions cannot scale.” It says the opposite: it lists the obstacles and the routes past them, and calls ions one of the most promising platforms.",
        "“Ions can factor RSA-2048 in 100 days.” The review cites that projection from another paper under parameters it calls optimistic but achievable, to show how gate speed limits ions. It is not a result. As a side check done for this page, the cited times grow tenfold when the number size doubles, close to the factor of 8 that a cost growing as the cube of the number’s length would give.",
        "“Heating falls as d⁻⁴, so it is understood.” The scaling is empirical. The review stresses that the cause of anomalous heating is not settled.",
        "“A coherence ratio of 10⁶ means a million operations.” As the layer-time section above shows, transport sets the useful depth in a QCCD machine.",
      ],
      after: [
        "Several questions in the review were still open in the sources opened for this page. None of them reports a trapped-ion register in the thousands, so the loss and reloading problem has not yet been tested at the scale where the worked example above says it bites. None reports a sub-microsecond two-qubit gate at error-correction quality. Photonic links work but run at about ten Bell pairs per second between two modules. And no source here claims to have found the mechanism of anomalous heating; the cryogenic and microwave results sidestep it rather than explain it.",
      ],
    },
  ],
  refs: [
    { title: "Trapped-Ion Quantum Computing: Progress and Challenges (Bruzewicz, Chiaverini, McConnell and Sage)", url: "https://arxiv.org/abs/1904.04178", publisher: "arXiv:1904.04178; Applied Physics Reviews 6, 021314 (2019)", note: "Opened 30 December 2026. Abstract page: checked the title, the four authors, the single version submitted on 8 April 2019, the DOI 10.1063/1.5088164, and the abstract’s scope (ions as qubits, scaling while limiting decoherence and control errors, outlook on near-term uses and design choices)." },
    { title: "Trapped-Ion Quantum Computing: Progress and Challenges, full text", url: "https://arxiv.org/pdf/1904.04178", publisher: "arXiv:1904.04178 (2019)", note: "Opened 30 December 2026. Full text, read from the start through Section III C (state detection) together with the table of contents for Sections IV to VI: checked the Lincoln Laboratory affiliation, the DiVincenzo discussion, the 20-ion register, coherence and readout figures, the pros and cons and scaling conditions, the qubit-type comparison, the d⁻⁴ heating trend and 4 K result, Table I gate records, the characterisation counts (12, 240, 4032) and robust phase estimation figures, crosstalk and the 7-photon readout threshold example." },
    { title: "Trapped-ion quantum computing: Progress and challenges (journal record)", url: "https://doi.org/10.1063/1.5088164", publisher: "AIP Publishing, Applied Physics Reviews", note: "Opened 30 December 2026. The DOI resolved to the AIP article page: checked the journal (Applied Physics Reviews), volume 6, article number 021314 and the publication date of 29 May 2019. The body text is not shown there." },
    { title: "Demonstration of the trapped-ion quantum-CCD computer architecture (Pino et al.)", url: "https://arxiv.org/pdf/2003.01293", publisher: "arXiv:2003.01293; Nature, DOI 10.1038/s41586-021-03318-4", note: "Opened 30 December 2026. Full text (and the abstract page for dates and DOI): checked the Honeywell Quantum Solutions affiliation, ¹⁷¹Yb⁺ qubits paired with ¹³⁸Ba⁺ coolants, 4 and 6 qubits, sixteen zones with two gate zones, the 12.6 K trap, the two-qubit error of 7.9(4) × 10⁻³, transport steps of 50–300 µs, cooling named as the runtime bottleneck, and quantum volume 64." },
    { title: "A Race Track Trapped-Ion Quantum Processor (Moses et al.)", url: "https://arxiv.org/abs/2305.03828", publisher: "arXiv:2305.03828; Physical Review X, DOI 10.1103/PhysRevX.13.041052", note: "Opened 30 December 2026. Abstract page: checked 32 qubits, average SPAM error 1.6(1) × 10⁻³, single-qubit infidelity 2.5(3) × 10⁻⁵, two-qubit infidelity 1.84(5) × 10⁻³, quantum volume 2¹⁶ and a 32-qubit GHZ state. Also opened the full text for the Quantinuum and Honeywell Aerospace affiliations and the use of ¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ coolant ions. Company-affiliated work." },
    { title: "Helios: A 98-qubit trapped-ion quantum computer (Ransford et al.)", url: "https://arxiv.org/pdf/2511.05465", publisher: "arXiv:2511.05465 (2025), Quantinuum", note: "Opened 30 December 2026. Full text (and the abstract page for authors and date): checked 98 ¹³⁷Ba⁺ hyperfine qubits, zone-averaged single-qubit infidelity 2.5(1) × 10⁻⁵, two-qubit infidelity 7.9(2) × 10⁻⁴ and SPAM 4.8(6) × 10⁻⁴, the ring and junction layout, eight operation zones with two-qubit gates in four, 515 nm Raman beams, a two-qubit gate of about 70 µs, 55 ms average per layer, the appendix transport breakdown, and leakage rates. Company figures, reported by the company’s authors." },
    { title: "Scalable, high-fidelity all-electronic control of trapped-ion qubits (Löschnauer et al.)", url: "https://arxiv.org/abs/2407.07694", publisher: "arXiv:2407.07694; DOI 10.1103/h4wk-v31j", note: "Opened 30 December 2026. Abstract page: checked the 13 authors, single-qubit fidelity 99.99916(7)%, two-qubit entangled-state fidelity 99.97(1)%, and a seven-zone trap controlling up to 10 qubits. Also opened the HTML full text for the Oxford Ionics affiliation and the trap temperature of about 5 K. Company-affiliated work." },
    { title: "Single-qubit gates with errors at the 10⁻⁷ level (Smith et al.)", url: "https://arxiv.org/abs/2412.04421", publisher: "arXiv:2412.04421; DOI 10.1103/42w2-6ccy", note: "Opened 30 December 2026. Abstract page: checked a minimum error per Clifford gate of 1.5(4) × 10⁻⁷ on a ⁴³Ca⁺ hyperfine clock qubit, gate times of 4.4–35 µs, T₂ of about 70 s, microwave control from a chip-integrated resonator, room temperature and no magnetic shielding. Also opened the HTML full text for the University of Oxford affiliation and the 40 µm ion height above the chip." },
    { title: "Distributed Quantum Computing across an Optical Network Link (Main et al.)", url: "https://arxiv.org/html/2407.00835v1", publisher: "arXiv:2407.00835; Nature, DOI 10.1038/s41586-024-08404-x", note: "Opened 30 December 2026. HTML full text (and the abstract page for authors, date and DOI): checked modules about 2 m apart, ⁸⁸Sr⁺ network and ⁴³Ca⁺ circuit qubits, Bell-pair fidelity 97.15(9)%, teleported CZ fidelity 86.1(9)%, Grover success 71%, success probability 1.41 × 10⁻⁴ per attempt, 1,168 ns per attempt, 200 µs of attempts per 2.254 ms cycle, 103 ms mean time and 9.7 per second rate." },
    { title: "Integrated multi-wavelength control of an ion qubit (Niffenegger et al.)", url: "https://arxiv.org/abs/2001.05052", publisher: "arXiv:2001.05052; Nature, DOI 10.1038/s41586-020-2811-x", note: "Opened 30 December 2026. Abstract page: checked the 13 authors, including C. D. Bruzewicz, R. McConnell, J. M. Sage and J. Chiaverini, the submission in January 2020, and the claim of integrated waveguides delivering light from violet to infrared for ionization, cooling, coherent operations, preparation and detection of Sr⁺ qubits." },
    { title: "Demonstration of fault-tolerant universal quantum gate operations (Postler et al.)", url: "https://arxiv.org/abs/2111.12654v2", publisher: "arXiv:2111.12654; Nature, DOI 10.1038/s41586-022-04721-1", note: "Opened 30 December 2026. Abstract page: checked the 13 authors, two seven-qubit colour-code logical qubits, flag fault tolerance, a logical CNOT, fault-tolerant magic-state preparation, a teleported logical T gate, and the claim of better performance than a non-fault-tolerant version." },
    { title: "Ion-Based Quantum Computing Hardware: Performance and End-User Perspective (Strohm et al.)", url: "https://arxiv.org/html/2405.11450v1", publisher: "arXiv:2405.11450 (2024)", note: "Opened 30 December 2026. Abstract page and HTML text: checked the nine authors, the scope (physical foundations, qubit numbers, gate times and errors, native gates, stability, scalability, trap architectures, wall-clock times) and the statement that coherence-to-gate-time ratios exceed about 10³." },
  ],
};
