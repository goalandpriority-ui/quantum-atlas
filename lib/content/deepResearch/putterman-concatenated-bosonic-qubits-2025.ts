import type { DeepProfile } from "../deepTypes";

export const puttermanConcatenatedBosonicQubits2025Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What AWS measured, and what it only projected",
      body: [
        "The paper’s central claim is narrow: on one superconducting chip, a chain of five cat qubits checked by four transmons behaves like a working phase-flip code, and its bit-flip errors fall when the cats are made larger. Everything stronger, such as lower cost per logical qubit or a path to useful machines, is argument or projection. Keeping the two apart matters, because the Amazon announcement that came with the paper mixes them.",
        "The list below sorts the paper’s statements by what they rest on. Every number is AWS’s reported value from the arXiv full text, version 2 dated 25 March 2025.",
      ],
      bullets: [
        "Measured: at |α|² = 2, single-cat bit-flip times above 1 ms and phase-flip times of 27 to 33 µs, with storage T₁ under two-photon dissipation of 57 to 68 µs.",
        "Measured: inside a benchmark cycle with the equivalent of two CX gates, per-cycle errors of (3.5 ± 0.4) × 10⁻³ for bit flips and (9.6 ± 0.4) × 10⁻² for phase flips.",
        "Measured: the distance-5 code’s logical phase-flip error is below that of both distance-3 sections across |α|² from about 1 to 4, which the authors read as below-threshold operation.",
        "Measured: logical bit-flip error per cycle near 2% (distance 3) and 4% (distance 5) at |α|² = 1, below 0.5% and below 1% at |α|² = 4.",
        "Measured: best combined logical error per cycle 1.65% ± 0.03% (distance 5, |α|² = 1.5) and 1.75(2)% averaged over the distance-3 sections.",
        "Projected: about 0.5% per cycle at distance 5 with near-term improvements, limited by transmon errors.",
        "Projected: below 10⁻⁵ per cycle at distance 11 if storage lifetimes reach 300 µs and gates are limited only by coherence.",
        "Company claim, not in the paper: Amazon’s statement that the approach cuts error-correction cost by up to 90%.",
      ],
    },
    {
      heading: "Inside the five-cat chip",
      body: [
        "The chip is built from two dies bonded face to face. The aluminium die carries the parts that need Josephson junctions: the ancilla transmons, the tunable couplers and the buffer circuits. The tantalum die carries the linear parts: the storage resonators that hold the cats, the readout resonators and the filters. Tantalum is used for the storage modes because it gives lower loss, and the storage T₁ is what limits the cat’s phase-flip time.",
        "Each cat needs three things around it: a storage resonator, a buffer mode with an asymmetrically threaded SQUID that turns photon pairs into buffer photons, and a flux pump at 2ω_s − ω_b to drive that conversion. The buffer has to be lossy, about 10 MHz in the paper’s appendix, but that loss must not leak into the storage mode, so each buffer sits behind a four-pole metamaterial bandpass filter about 1 GHz wide.",
      ],
      table: {
        caption: "Parts of the logical memory as reported in the arXiv full text (version of 25 March 2025). Counts and numbers are AWS’s reported values.",
        headers: ["Part", "Count", "Job", "Reported numbers"],
        rows: [
          ["Storage resonator (cat qubit)", "5", "Holds the data as |α⟩ and |−α⟩", "5.24–5.41 GHz; T₁ above 60 µs, T₂ above 80 µs"],
          ["Buffer mode with ATS", "5", "Removes storage photons in pairs", "κ_b/2π about 10 MHz; g₂/2π 300–450 kHz"],
          ["Ancilla transmon", "4", "Measures the X parity of two neighbouring cats", "5.20–5.32 GHz; uses levels |g⟩ and |f⟩"],
          ["Bandpass filter", "One per buffer", "Keeps buffer loss out of the storage mode", "Four poles, about 1 GHz bandwidth"],
          ["CX gate (via tunable coupler)", "8 per syndrome cycle at distance 5", "Entangles each ancilla with its two neighbours", "292–552 ns; cycle 2.8 µs"],
        ],
      },
      after: [
        "Amazon’s announcement counts 14 core components: 5 cat qubits, 5 buffer circuits and 4 error-detecting qubits. That matches the first three rows, 5 + 5 + 4 = 14, and it means the chip has 9 qubits in the usual sense, 5 cats and 4 transmons. The site’s cat qubit entry uses the nine-qubit count, and both counts describe the same device.",
      ],
    },
    {
      heading: "Biased noise, using the paper’s own cat numbers",
      body: [
        "Biased noise means one error type is much more common than the other. Picture the cat’s two states as a pendulum held in one of two dips, left or right. A bit flip means the pendulum crosses the hump between the dips, and the two-photon dissipation keeps pushing it back into whichever dip it is in, so crossings are rare and become rarer the farther apart the dips are. A phase flip is a different kind of damage: losing a single photon leaves the pendulum in its dip but changes the sign of the superposition of left and right. The bigger the cat, the more photons there are to lose, so phase flips get more common as |α|² grows.",
        "AWS’s numbers give the size of the bias directly. In the idle measurement at |α|² = 2, bit-flip times above 1 ms against phase-flip times of 27 to 33 µs give a ratio of at least 1000/33 ≈ 30, which matches the paper’s statement of a bias above 30. Inside the benchmark cycle with two CX gates, the per-cycle errors give 9.6 × 10⁻² divided by 3.5 × 10⁻³ ≈ 27, and taking the error bars at their extremes gives a range of about 24 to 32. That matches the paper’s second statement, a bias above 25. The two statements are from different measurements, idle and with gates, so they should not be read as conflicting. Both ratios were computed for this page from the paper’s values.",
        "The difficult part is keeping the bias during an entangling gate. A repetition code that checks phase flips must measure the X parity of neighbouring cats, which needs a CX gate with each cat as the target. On a cat, X is a rotation of the field by π in phase space, |α⟩ to |−α⟩, so the gate means “rotate the cat by half a turn if the ancilla is in state 1”. In AWS’s design the rotation comes from the dispersive shift: the resonator frequency depends on the transmon level, so the cat turns while the transmon is excited.",
        "The weak point is the transmon. If it decays partway through the gate, the cat could stop turning at some angle between 0 and π, which is a bit flip waiting to happen. AWS stores the ancilla’s 1 in the second excited level |f⟩, not the first level |e⟩, and designs the couplings so that |e⟩ and |f⟩ shift the resonator by nearly the same amount, with a ratio of about 1.1 reported. The main decay path out of |f⟩, down to |e⟩, then barely changes how fast the cat turns, so the cat still ends near ±α. In the paper’s words the gate is first-order insensitive to that decay. The decay still damages the syndrome, flipping it about half the time, but readout can see that the transmon ended in |e⟩, so the event is flagged as an erasure instead of being silently wrong.",
      ],
    },
    {
      heading: "Worked example: the bit-flip bill of a longer cat chain",
      body: [
        "The repetition code corrects phase flips only. Every bit flip that reaches the data, whether from a cat drifting over its hump or from a gate that leaves a cat at the wrong angle, flips the logical bit. Making the code longer therefore makes logical bit flips more likely, not less. This example traces that cost with the paper’s numbers and then asks what a distance-11 chain would demand. The calculation is a simplified illustration made for this page, not a model from the paper.",
        "Step 1, count the places where a bit flip can enter in one cycle. A distance-d chain has d cats idling, and each of its d − 1 ancillas runs a CX with two neighbours, so there are 2(d − 1) CX gates. Distance 3 has 3 cats and 4 CX gates; distance 5 has 5 cats and 8 CX gates, which is the count the paper gives.",
        "Step 2, predict the ratio of logical bit-flip errors. Call the bit-flip probability per cycle a for an idling cat and b for a CX gate, and write r = b/a. To first order the logical bit-flip error is 3a + 4b at distance 3 and 5a + 8b at distance 5, so the ratio is (5 + 8r)/(3 + 4r). With only idle errors, r = 0, the ratio is 5/3 ≈ 1.67. With gate errors dominant, the ratio tends to 2. At r = 1 it is about 1.86.",
        "Step 3, compare with the paper. At |α|² = 1 AWS reports logical bit-flip errors of about 2% for distance 3 and 4% for distance 5, a ratio of about 2. That falls at the gate-dominated end of the range, consistent with the paper’s own error budget, which lists CX-induced bit flips as a separate term next to intrinsic cat bit flips. The reported values are approximate, so this check shows consistency, not a measured r.",
        "Step 4, scale up. The authors’ projection for distance 11 is below 10⁻⁵ total logical error per cycle. Because ε_L averages the two error types, ε_L = (ε_phase + ε_bit)/2, the bit-flip part alone can use up to ε_bit = 2 × 10⁻⁵ if phase flips were negligible. Distance 11 has 11 cats and 20 CX gates, 31 locations. Sharing the budget equally gives about 6.5 × 10⁻⁷ per location per cycle.",
        "Step 5, turn that into a time with the paper’s conversion ε = T_cycle/(2T). With T_cycle = 2.8 µs, a per-cycle probability of 6.5 × 10⁻⁷ corresponds to a bit-flip time of about 2.2 s per location, including the CX gates. That is roughly 2,000 times the above-1 ms bit-flip time AWS measured at |α|² = 2, and within a factor of about 5 of the above-10 s idle bit-flip time Réglade and colleagues reported for a single cat in 2024. The example therefore shows why the AWS route depends on cat bit-flip times rising fast as both coherence and photon number improve, and why bit flips during gates matter as much as idle ones.",
      ],
      code: {
        caption: "Bit-flip budget sketch for this page. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3; the output below is what it printed.",
        lines: [
          "T_CYCLE_US = 2.8          # AWS syndrome cycle, from the paper",
          "def locations(d):",
          "    return d, 2 * (d - 1)  # d idle cats, 2(d-1) CX gates",
          "def per_location_time_s(d, eps_bit_target):",
          "    cats, cx = locations(d)",
          "    p = eps_bit_target / (cats + cx)        # equal share",
          "    return T_CYCLE_US / (2 * p) / 1e6       # eps = T_cycle/(2T)",
          "for d in (3, 5, 11):",
          "    cats, cx = locations(d)",
          "    print(d, cats, cx, round(per_location_time_s(d, 2e-5), 2))",
          "for r in (0.0, 1.0, 10.0):",
          "    print(r, round((5 + 8*r) / (3 + 4*r), 3))",
          "# printed: 3 3 4 0.49 | 5 5 8 0.91 | 11 11 20 2.17",
          "# printed: 0.0 1.667 | 1.0 1.857 | 10.0 1.977",
        ],
      },
    },
    {
      heading: "Reading a per-cycle percentage as a lifetime",
      body: [
        "Per-cycle errors are hard to compare across experiments because cycles differ in length. The paper gives the conversion it uses, ε = T_cycle/(2T), where T is the fitted lifetime of the logical state. It follows from an exponential decay of the measured expectation value: after one cycle the value has fallen by about T_cycle/T, and a fall of the expectation value by x corresponds to an error probability of x/2. The table applies that formula, inverted, to the values reported in the paper and to the authors’ projection.",
      ],
      table: {
        caption: "Per-cycle logical errors from the paper converted to effective lifetimes with T = T_cycle/(2ε), T_cycle = 2.8 µs. Conversions computed for this page on 30 December 2026.",
        headers: ["Quantity (paper value)", "Per-cycle error", "Effective lifetime"],
        rows: [
          ["Distance-5 logical bit flips at |α|² = 1", "about 4%", "about 35 µs"],
          ["Distance-3 logical bit flips at |α|² = 1", "about 2%", "about 70 µs"],
          ["Distance-3 best combined, average of two sections", "1.75%", "80 µs"],
          ["Distance-5 best combined, |α|² = 1.5", "1.65%", "about 85 µs"],
          ["Distance-5 logical bit flips at |α|² = 4", "below 1%", "above 140 µs"],
          ["Distance-3 logical bit flips at |α|² = 4", "below 0.5%", "above 280 µs"],
          ["Authors’ distance-11 projection", "below 10⁻⁵", "above 0.14 s"],
        ],
      },
      after: [
        "Two things stand out. The best combined lifetime, about 85 µs, is of the same order as the storage resonators’ own T₁ of 57 to 68 µs under stabilization, which is why the paper presents scaling behaviour rather than a memory that outlives its parts. And the phase-flip side shows the cost of running close to threshold: AWS fits the logical phase-flip error as growing like (|α|²)^γ, and the ideal exponent for a distance-d repetition code is (d + 1)/2.",
      ],
      bullets: [
        "Distance-3 sections: γ = 1.63 ± 0.04 and 1.86 ± 0.03 against an ideal 2. Going from |α|² = 1 to 4 multiplies the phase-flip error by 4^γ, about 9.6 and 13.2 instead of 16 (computed for this page).",
        "Distance 5: γ = 2.31 ± 0.02 against an ideal 3, a growth of about 24.6 from |α|² = 1 to 4 instead of 64 (computed for this page).",
        "Erasure flags lowered the distance-5 logical phase-flip rate by about 20% at |α|² = 1.5, and lowered the effective syndrome error by more than a factor of 2 at |α|² = 1 (paper values).",
      ],
    },
    {
      heading: "Hardware counts: cat repetition code against the surface code",
      body: [
        "The overhead argument is a counting argument, so it is worth doing the counting. A distance-d cat repetition code as built here needs d cats and d − 1 ancilla transmons, 2d − 1 qubits, plus d buffer modes, 3d − 1 components. A rotated surface code of distance d needs d² data qubits and d² − 1 measure qubits, 2d² − 1 in all. The table compares the two for a few distances.",
      ],
      table: {
        caption: "Qubit and component counts from the layout formulas, computed for this page on 30 December 2026. The comparison is not like for like: the surface code corrects both error types, the cat code only phase flips.",
        headers: ["Distance d", "Cat code qubits (2d − 1)", "Cat code with buffers (3d − 1)", "Rotated surface code (2d² − 1)", "Surface ÷ cat qubits"],
        rows: [
          ["3", "5", "8", "17", "3.4"],
          ["5", "9", "14", "49", "5.4"],
          ["7", "13", "20", "97", "7.5"],
          ["11", "21", "32", "241", "11.5"],
          ["15", "29", "44", "449", "15.5"],
        ],
      },
      after: [
        "The ratio grows roughly in proportion to d, which is the source of the hardware-efficiency claim. Three cautions keep it honest. First, the surface code’s distance protects against both error types, while the cat code’s distance protects only against phase flips; its bit-flip protection depends on the cats, and the worked example above shows that demand grows with d. Second, each cat comes with a buffer, a filter and a flux pump line, so the parts count per cat is higher than per transmon. Third, formulas are lower bounds on real chips: Google Quantum AI reported 101 qubits for its 2024 distance-7 memory, four more than the 97 the formula gives.",
        "Earlier AWS theory put the argument in whole-machine terms. Chamberland and colleagues estimated in 2020 that around 1,000 superconducting components could run circuits beyond classical simulation, and about 18,000 could simulate the Hubbard model beyond classical reach, in an architecture of cats concatenated with a repetition or thin rectangular surface code. Those are estimates under that paper’s assumptions. The Ocelot announcement in 2025 restated the idea as up to 90% lower cost; that is Amazon’s claim. Ruiz, Guillaud and colleagues’ LDPC-cat proposal goes further on paper, reporting 100 logical qubits on 758 cat qubits, about 7.6 cats per logical qubit, with total logical error at most 10⁻⁸ per cycle per logical qubit when the physical phase-flip probability is about 0.1%, from circuit-level simulation.",
      ],
    },
    {
      heading: "Where the AWS memory sits among cat-qubit results",
      body: [
        "The paper is one step in a sequence of proposals and experiments that went from a single protected oscillator to a small code. The table lists the results this page opened, with each group’s own reported numbers. Dates give the preprint year and, where known from the source page, the journal year.",
      ],
      table: {
        caption: "Selected cat-qubit and comparison results, as reported by each source (opened 30 December 2026). Numbers are the authors’ reported or simulated values, not comparisons on a common scale.",
        headers: ["Year", "Group", "Result", "Kind"],
        rows: [
          ["2019", "Guillaud and Mirrahimi", "Repetition code of cats with bias-preserving NOT, CNOT and Toffoli; no magic-state distillation", "Proposal"],
          ["2019", "Puri and colleagues", "Bias-preserving CX with Kerr cats; simulated gate bias about 732 at α = 2", "Proposal"],
          ["2019 (journal 2020)", "Lescanne and colleagues", "Bit-flip time ×4.2 per added photon, levelling near 1 ms", "Experiment, one cat"],
          ["2020 (journal 2022)", "Chamberland and colleagues, AWS", "About 1,000 components for classically hard circuits", "Architecture estimate"],
          ["2023 (journal 2024)", "Réglade and colleagues", "Bit-flip time above 10 s, phase-flip time above 490 ns", "Experiment, one cat"],
          ["2024 (journal 2025)", "Ruiz, Guillaud and colleagues", "100 logical qubits on 758 cats in a 2D LDPC-cat code", "Proposal, simulated"],
          ["2024 (journal 2025)", "Google Quantum AI", "Distance-7 surface code, 0.143% per 1.1 µs cycle, Λ ≈ 2.14", "Experiment, transmons"],
          ["2024 (journal 2025)", "Putterman and colleagues, AWS", "Distance-5 cat repetition code, 1.65% per 2.8 µs cycle", "Experiment, five cats"],
          ["2026", "Liang and Robin", "Proof that the slow bit-flip rate falls exponentially in α²", "Mathematical theory"],
        ],
      },
      after: [
        "Set side by side, the rows show a trade. Réglade and colleagues’ single cat has bit-flip times about 10,000 times longer than the above-1 ms AWS reports at |α|² = 2, but its phase-flip time is far shorter and it runs no code. AWS’s cats are worse at holding their bit but sit inside a working code with repeated measurement. Google’s surface code has a lower per-cycle error, 0.143% against 1.65%, and per microsecond the gap is about 0.13% against 0.59%, a factor of about 4.5, computed for this page; again the codes and error definitions differ, so that factor is a rough scale, not a ranking.",
      ],
    },
    {
      heading: "What the paper is often taken to say",
      body: [
        "The Ocelot announcement and the paper appeared together, and the company’s framing is easy to mix up with the paper’s data. The points below are corrections a careful reader can check against the paper itself.",
      ],
      bullets: [
        "“Ocelot cuts error correction overhead by 90%.” The paper contains no such percentage. It is Amazon’s claim about future machines built on this design.",
        "“AWS built a logical qubit that beats physical qubits.” The paper does not claim break-even. Its best logical lifetime, about 85 µs by the paper’s own conversion, is close to the storage T₁.",
        "“Cat qubits have no bit flips.” They have rare bit flips, and the repetition code cannot correct them. The distance-5 code has more logical bit flips than the distance-3 sections at every |α|² reported.",
        "“The code corrects all errors.” It corrects phase flips only. The overall figure ε_L averages a corrected phase-flip error and an uncorrected bit-flip error.",
        "“This is a quantum computer.” It is a one-dimensional memory for one logical qubit, with no logical gates.",
        "“The surface code is obsolete.” The authors propose concatenating cats with rectangular or XZZX surface codes in future work, which keeps a two-dimensional outer code.",
      ],
    },
    {
      heading: "Questions the paper leaves open",
      body: [
        "The authors name most of the open problems themselves, and they are concrete. The first is gates. A computer needs logical operations between encoded qubits, and the bias-preserving CX between two cats, as opposed to between a cat and a transmon, is in the authors’ words hampered by large control errors. Guillaud and Mirrahimi’s 2019 scheme relies on such gates, including a bias-preserving Toffoli, to avoid magic-state distillation, so the overhead case depends on getting them to work.",
        "The second is the transmon floor. The ancillas’ double decay and heating, and heating of couplers during the CX, set a lower bound on the logical error in the paper’s analysis, and the cycle time of 2.8 µs could shrink by about a factor of 2 by removing padding and evening out gate lengths. Both are engineering targets rather than limits of principle, but the projected 0.5% per cycle at distance 5 depends on them.",
        "The third is scale. The distance-11 projection below 10⁻⁵ per cycle assumes 300 µs storage lifetime, about five times the T₁ measured here, and coherence-limited gates. The worked example on this page suggests that the bit-flip side alone then needs per-location bit-flip times of order seconds, including during gates. Whether a two-dimensional outer code, such as the thin surface codes in Chamberland and colleagues’ design or the LDPC-cat codes of Ruiz and colleagues, is needed to relax that demand is an open design choice.",
        "Finally there is the theory under the hardware. The exponential suppression of bit flips was established numerically and experimentally long before a rigorous bound appeared; Liang and Robin’s 2026 preprint proves it for the dissipative cat with single-photon loss. Real devices also have thermal photons, pump-induced heating and two-level-system defects, which the proof’s model does not include. As of 30 December 2026 this page has not checked for a published AWS result with logical gates or more than five cats.",
      ],
    },
  ],
  refs: [
    { title: "Hardware-efficient quantum error correction via concatenated bosonic qubits (arXiv:2409.13025)", url: "https://arxiv.org/abs/2409.13025", publisher: "arXiv (Harald Putterman and 120 co-authors, AWS Center for Quantum Computing), submitted 19 September 2024, revised 23 March 2025", note: "Opened 30 December 2026. Abstract page: title, 121 authors from Harald Putterman to Oskar Painter, DOI 10.1038/s41586-025-08642-7, distance-5 repetition code of cat qubits, noise-biased CX, below-threshold phase-flip code, 1.75(2)% and 1.65(3)% best logical error per cycle. Also opened the full text at arxiv.org/pdf/2409.13025 (dated 25 March 2025) and read the device description, appendices on buffer and coupling parameters, CX design, 2.8 µs cycle, single-cat bit-flip and phase-flip times, CX² per-cycle errors, the ε_L definition and the ε = T_cycle/(2T) conversion, bit-flip and phase-flip results, γ exponents, erasure decoding, error budget, projections and stated limitations." },
    { title: "Hardware-efficient quantum error correction via concatenated bosonic qubits (Nature record)", url: "https://ideas.repec.org/a/nat/nature/v638y2025i8052d10.1038_s41586-025-08642-7.html", publisher: "IDEAS/RePEc listing of Nature 638, 927–934 (2025)", note: "Opened 30 December 2026. Journal Nature, volume 638, issue 8052, pages 927–934, February 2025, DOI 10.1038/s41586-025-08642-7, first authors Putterman, Noh, Hann, MacCabe and Aghaeimeibodi, last author Painter, and the published abstract’s 1.75% and 1.65% figures." },
    { title: "Amazon announces Ocelot quantum chip", url: "https://aboutamazon.com/news/aws/quantum-computing-aws-ocelot-chip", publisher: "Amazon (About Amazon news), 27 February 2025", note: "Opened 30 December 2026. Company page, read as Amazon’s claims: chip name Ocelot, 14 core components (5 cat data qubits, 5 buffer circuits, 4 error-detecting qubits), up to 90% lower error-correction cost, one-tenth of the resources at scale, described as a prototype." },
    { title: "Repetition Cat Qubits for Fault-Tolerant Quantum Computation (arXiv:1904.09474)", url: "https://arxiv.org/abs/1904.09474v4", publisher: "arXiv (Jérémie Guillaud and Mazyar Mirrahimi), April 2019; Physical Review X", note: "Opened 30 December 2026. Abstract page: 1D repetition code of two-photon-stabilized cats, exponential bit-flip suppression with photon number, bias-preserving preparation, measurement, NOT, CNOT and Toffoli, no magic-state distillation, DOI 10.1103/PhysRevX.9.041053." },
    { title: "Bias-preserving gates with stabilized cat qubits (arXiv:1905.00450)", url: "https://arxiv.org/pdf/1905.00450", publisher: "arXiv (S. Puri, L. St-Jean, J. A. Gross and 9 others), May 2019", note: "Opened 30 December 2026. Full text: no bias-preserving CNOT for two-level qubits, CX with Kerr cats via a rotation in phase space, simulated gate bias about 732 at α = β = 2 with 1% thermal noise and about 3000 at 2.5, CX-gadget threshold about 7.5 × 10⁻³ at bias 10⁴." },
    { title: "Exponential suppression of bit-flips in a qubit encoded in an oscillator (arXiv:1907.11729)", url: "https://ar5iv.labs.arxiv.org/html/1907.11729", publisher: "ar5iv rendering of arXiv:1907.11729 (Raphaël Lescanne, Zaki Leghtas and 7 others)", note: "Opened 30 December 2026. Full text as rendered: bit-flip time multiplied by about 4.2 per added photon up to |α|² ≈ 3.5, plateau near 1 ms (about 300 times the 3.0 µs resonator decay time) above |α|² ≈ 5, phase-flip time about 2.0 µs at |α|² ≈ 2.6." },
    { title: "Building a fault-tolerant quantum computer using concatenated cat codes (arXiv:2012.04108)", url: "https://arxiv.org/abs/2012.04108", publisher: "arXiv (Christopher Chamberland, Kyungjoo Noh and 14 others, AWS), December 2020; PRX Quantum 2022", note: "Opened 30 December 2026. Abstract page: cats concatenated with a repetition or thin rectangular surface code on acoustic resonators, Toffoli magic-state preparation and distillation, around 1,000 components for classically intractable circuits and about 18,000 for the Hubbard model, DOI 10.1103/PRXQuantum.3.010329." },
    { title: "Quantum control of a cat-qubit with bit-flip times exceeding ten seconds (arXiv:2307.06617)", url: "https://arxiv.org/abs/2307.06617", publisher: "arXiv (Ulysse Réglade, Adrien Bocquet, Ronan Gautier and 14 others), July 2023, revised May 2024", note: "Opened 30 December 2026. Abstract page: bit-flip times above 10 s, about four orders of magnitude beyond earlier cats, phase-flip times above 490 ns, phase control without breaking bit-flip protection, DOI 10.1038/s41586-024-07294-3." },
    { title: "LDPC-cat codes for low-overhead quantum computing in 2D (arXiv:2401.09541)", url: "https://arxiv.org/abs/2401.09541", publisher: "arXiv (Diego Ruiz, Jérémie Guillaud, Anthony Leverrier, Mazyar Mirrahimi and Christophe Vuillot), January 2024", note: "Opened 30 December 2026. Abstract page: classical LDPC codes over cat qubits with short-range 2D interactions, code family [165+8ℓ, 34+2ℓ, 22], 100 logical qubits on 758 cat qubits, total logical error at most 10⁻⁸ per cycle per logical qubit at about 0.1% phase-flip probability, DOI 10.1038/s41467-025-56298-8." },
    { title: "Quantum error correction below the surface code threshold (arXiv:2408.13687)", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv (Google Quantum AI and collaborators), August 2024", note: "Opened 30 December 2026. Abstract page: 101-qubit distance-7 surface code memory with 0.143% ± 0.003% logical error per cycle, Λ = 2.14 ± 0.02, 2.4 ± 0.3 times beyond the best physical qubit, 1.1 µs cycle, real-time decoding at distance 5, repetition codes to distance 29, DOI 10.1038/s41586-024-08449-y." },
    { title: "Bosonic coding: introduction and use cases (arXiv:2211.05714)", url: "https://pdf.arxiv.org/pdf/2211.05714", publisher: "arXiv (Victor V. Albert, NIST and University of Maryland), November 2022", note: "Opened 30 December 2026. Review text: scope covering bosonic stabilizer, GKP, cat and binomial codes, loss and dephasing noise, concatenation with qubit codes and bias-preserving gates as use cases, and progress toward break-even; used as the general review of bosonic codes." },
    { title: "Exponential suppression of bit-flip errors in dissipative cat qubits (arXiv:2611.01296)", url: "https://arxiv.org/pdf/2611.01296", publisher: "arXiv (Ruikang Liang and Rémi Robin, ENS Paris and Inria), 2026", note: "Opened 30 December 2026. Full text front matter: model D[a² − α²] + εD[a], a two-dimensional spectral subspace near zero, an upper bound on the slow decay rate that falls exponentially in α² uniformly in ε, and the definition of the bit-flip rate as κ₂λ/2." },
  ],
};
