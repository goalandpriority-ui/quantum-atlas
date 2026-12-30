import type { DeepProfile } from "../deepTypes";

export const placeTantalumTransmonCoherence2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What Princeton measured, and what it only proposed",
      body: [
        "The paper’s claim fits in one sentence: planar transmons whose large superconducting parts are made of alpha-phase tantalum on sapphire, fabricated with a particular cleaning and etching recipe, relax and decohere more slowly than any planar transmon published before, and they do so across a batch of devices rather than in one lucky sample. The title’s 0.3 ms refers to the best device.",
        "It helps to sort the statements by what supports them. Some are direct measurements with error bars. Some are comparisons within the group’s own fabrication line. One, the reason tantalum helps, is a hypothesis that the paper motivates but does not test.",
      ],
      bullets: [
        "Measured: peak T1 of 0.36 ± 0.01 ms and time-averaged T1 of 303 ± 32 µs in device 18a; time-averaged echo T2 of 0.20 ± 0.03 ms and CPMG T2 of 0.38 ± 0.11 ms in the same device.",
        "Measured: an average T1 of 0.23 ms across the eight devices of Figure 2, with time averages between 0.15 and 0.30 ms.",
        "Compared within one lab: niobium transmons at 23 µs and 79 µs against tantalum devices from 98 µs (first try) to 303 µs (best), and a step-by-step record of how each process change moved T1.",
        "Characterised: the film is alpha-phase tantalum (transition at 4.38 ± 0.02 K, no beta-phase diffraction peak) with grains 5 to 50 nm across and a native oxide about 2 nm thick.",
        "Proposed, not tested: that tantalum’s insulating oxide loses less microwave energy than niobium’s mixture of oxides, some of which are not insulating.",
      ],
    },
    {
      heading: "Growing the right tantalum: phase, grains and a 2 nm oxide",
      body: [
        "Tantalum is not one material for this purpose. Sputtered films can grow in the alpha phase, a body-centred cubic crystal that superconducts near 4.4 K, or in the beta phase, a tetragonal form whose transition lies below 1 K. A transmon is operated in a dilution refrigerator far below 1 K, so both phases could superconduct there, but a film with a lower transition temperature has a smaller superconducting gap and is easier to disturb with broken pairs (quasiparticles) that absorb energy. Heating the sapphire to about 500 °C during sputtering favoured the alpha phase, and the team checked the result with resistance and diffraction instead of assuming it.",
        "The microscopy describes a film that is far from a perfect crystal. Grains grow as columns along the [110] direction, each a single crystal 5 to 50 nm wide. The lattice of tantalum and the lattice of sapphire differ by 12.6% along the matching directions the authors identify, and the interface shows dislocations and atomic steps. Energy-dispersive spectroscopy found no oxygen enrichment at grain boundaries, so oxide does not creep down between grains into the film.",
        "The surface oxide is the part the paper cares most about. XPS gives a native Ta₂O₅ layer near 2 nm, and electron microscopy shows an amorphous layer 2 to 3 nm thick. The authors report that its thickness and composition stayed the same across depositions and survived lithography and piranha cleaning. That stability is part of the argument: a surface that comes out the same every time is easier to engineer than one whose chemistry varies from run to run.",
      ],
    },
    {
      heading: "Reading supplementary Table S1 as a process ladder",
      body: [
        "Table S1 lists every qubit with its average and maximum T1, a quality factor and, for some rows, Ramsey, echo and CPMG times, with a note on what changed. Read in order, it is a record of a process being tuned. The table below picks one or two rows for each stage; all numbers are copied from the arXiv full text.",
      ],
      table: {
        caption: "Selected rows of Table S1 in Place et al. (arXiv:2003.00024, full text). T1 in microseconds; Q in millions. Stage labels summarise the table’s notes.",
        headers: ["Device", "Stage", "Average T1 (µs)", "Maximum T1 (µs)", "Q (millions)"],
        rows: [
          ["Nb1", "Niobium control, dry etch", "23 ± 1", "23", "0.4"],
          ["Nb2", "Niobium deposited at about 500 °C", "79 ± 1", "82", "2.0"],
          ["1a", "Tantalum, dry etch, no acid cleaning", "98 ± 2", "99", "1.9"],
          ["2a", "Purcell filter added", "150 ± 2", "151", "4.2"],
          ["4a", "Piranha clean before resist", "200 ± 11", "219", "5.3"],
          ["7b", "First wet etch (rough sidewalls)", "184 ± 18", "220", "6.1"],
          ["11b", "Optimised wet etch", "273 ± 27", "303", "6.7"],
          ["13a", "Xmon geometry, optimised wet etch", "288 ± 35", "351", "6.6"],
          ["18a", "Optimised wet etch, best device", "303 ± 32", "362", "7.1"],
          ["Si1", "Tantalum on silicon", "118 ± 2", "124", "2.3"],
        ],
      },
      after: [
        "Three readings follow from the table. First, tantalum helped before any recipe tuning: device 1a at 98 µs is 4.3 times Nb1 (computed for this page). Second, the recipe roughly tripled T1 again within tantalum, from 98 to 303 µs. Third, the hot niobium film Nb2 at 79 µs shows that the deposition temperature alone does not account for the gap.",
        "How strong is the evidence that the optimised wet etch mattered? The paper states that 0 of 10 devices made before it exceeded 200 µs, against 6 of 8 made after it with the full cleaning. A simple check, computed for this page, asks: if the etch made no difference, how likely is it that all six of the qubits above 200 µs fall in the later group of eight? Of 18 devices, 6 are above 200 µs. The number of ways to choose 6 of 18 is 18,564. The number of ways to choose all 6 from the later 8 is 28. So the chance is 28 / 18,564 ≈ 0.0015, a one-sided Fisher exact test.",
        "That small number does not prove the etch was the cause. The later devices also came after more practice, more shielding and more cleaning, and they were not assigned to treatments at random. What it does rule out is that the jump is pure scatter between nominally identical qubits.",
      ],
    },
    {
      heading: "Worked example: how close was device 18a to the sapphire ceiling?",
      body: [
        "The paper argues that bulk sapphire is nowhere near limiting, quoting a loss tangent below 10⁻⁹. Later Princeton work measured something quite different. This worked example traces what each figure implies for the best 2020 qubit, using only numbers from opened sources.",
        "Step 1: find the frequency. Table S1 gives device 18a a time-averaged T1 of 303 µs and Q of 7.1 million but no frequency. For a qubit, Q = 2πf·T1. Solving for f gives 7.1 × 10⁶ / (2π × 303 × 10⁻⁶ s) ≈ 3.73 × 10⁹ Hz. Tuokkola and colleagues’ 2025 comparison table lists this device at 3.73 GHz, so the relation and the reading of the table agree.",
        "Step 2: turn a loss tangent into a ceiling. If a fraction p of the qubit’s electric energy sits in a material with loss tangent tan δ, that material alone limits Q to 1 / (p·tan δ). Taking p = 1 for the substrate, the most pessimistic case, gives the ceiling the 2025 preprint by Bland and colleagues quotes: a loss tangent of 1.3 × 10⁻⁷ caps a planar transmon’s Q at about 7.7 million. In real devices slightly less than all of the energy is in the substrate, so the true ceiling is a little higher.",
        "Step 3: convert the ceilings to T1 at 3.73 GHz with T1 = Q / (2πf). The program below does this for the paper’s own bound and for Bland’s value with its quoted uncertainty of ± 0.2 × 10⁻⁷.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output, with column spacing condensed: Place bound Qcap=1.00e+09 T1cap=42669 us; Bland low Qcap=9.09e+06 T1cap=388 us; Bland mid Qcap=7.69e+06 T1cap=328 us; Bland high Qcap=6.67e+06 T1cap=284 us; 18a avg: Q=7.10e+06, 1/Q=1.41e-07; 18a max: Q=8.48e+06, 1/Q=1.18e-07.",
        lines: [
          "from math import pi",
          "f = 3.73e9                      # device 18a frequency",
          "T1_avg, T1_max = 303e-6, 362e-6  # Table S1, Place et al.",
          "for name, tand in [(\"Place bound\", 1e-9), (\"Bland low\", 1.1e-7),",
          "                   (\"Bland mid\", 1.3e-7), (\"Bland high\", 1.5e-7)]:",
          "    Qcap = 1 / tand",
          "    T1cap = Qcap / (2 * pi * f)",
          "    print(f\"{name:11s} Qcap={Qcap:.2e} T1cap={T1cap*1e6:8.0f} us\")",
          "for name, T1 in [(\"avg\", T1_avg), (\"max\", T1_max)]:",
          "    Q = 2 * pi * f * T1",
          "    print(f\"18a {name}: Q={Q:.2e}, 1/Q={1/Q:.2e}\")",
        ],
      },
      after: [
        "Step 4: compare. Under the paper’s own bound, the substrate would allow T1 of about 43 ms at 3.73 GHz, 140 times what was measured, and the conclusion that surfaces dominate follows. Under Bland’s figure, the substrate alone allows about 328 µs, and the measured 303 µs average is already 92% of that ceiling in Q. Subtracting loss rates, 1/7.1 × 10⁶ − 1/7.7 × 10⁶ ≈ 1.1 × 10⁻⁸, which would leave every other channel together (surfaces, junction, radiation, quasiparticles) at an equivalent Q near 90 million. The peak fit of 362 µs corresponds to Q of 8.5 million, above the central ceiling but inside the range set by Bland’s uncertainty.",
        "These are estimates computed for this page with p = 1, and the two loss tangents come from different sapphire wafers measured years apart. The conclusion is still useful: the 2020 film probably removed so much surface loss that the substrate became the dominant remaining loss, which is exactly the problem the 2025 move to silicon set out to solve.",
      ],
    },
    {
      heading: "Relaxation and dephasing in the best qubit",
      body: [
        "The title speaks of coherence times, plural, and the distinction matters. In device 18a the Ramsey time was 105 µs, the echo time 201 µs on average and the CPMG time 377 µs on average, against T1 of 303 µs. As fractions of T1, computed for this page, that is 0.35, 0.66 and 1.24. Each added refocusing pulse removed more of the slow phase noise, and only the many-pulse CPMG sequence passed T1.",
        "The paper reads this as evidence of noise that tantalum did not address. The echo time was below T1 in every tantalum device, so something besides energy loss was still shifting the qubit frequency. For one device the authors fit the noise spectrum with a form A/f^α plus a constant, with α about 0.7, a low-frequency noise that pulse sequences are designed to cancel. Their outlook names better shielding and filtering as the way to measure longer T2.",
        "For the site’s worked conversion from T2 to pure dephasing times, with these same device 18a values, see the T1, T2 and Decoherence lesson. The point here is narrower: when a summary of this paper says “coherence above 0.3 ms”, it is quoting T1 and the CPMG time, not the Ramsey time that a simple idle period would see.",
      ],
    },
    {
      heading: "What 0.3 ms buys during a circuit",
      body: [
        "A lifetime number is easier to judge as a survival probability. If a qubit is left excited, the chance that it has not decayed after a time t is e^(−t/T1). The table applies this to the paper’s controls, its first and best tantalum qubits, the prior record it cites and the best time average reported in 2025. The windows of 10, 50 and 100 µs are illustrations chosen for this page, not times taken from any experiment.",
      ],
      table: {
        caption: "Probability that an excitation survives a window t, e^(−t/T1), computed for this page on 30 December 2026. T1 values from Place et al. Table S1, the 114 µs record Place et al. cite, and Bland et al. (2025 preprint, best qubit time average).",
        headers: ["Qubit", "T1", "After 10 µs", "After 50 µs", "After 100 µs"],
        rows: [
          ["Niobium control Nb1", "23 µs", "0.647", "0.114", "0.013"],
          ["Niobium control Nb2", "79 µs", "0.881", "0.531", "0.282"],
          ["First tantalum device 1a", "98 µs", "0.903", "0.600", "0.360"],
          ["Prior planar record cited", "114 µs", "0.916", "0.645", "0.416"],
          ["Best tantalum device 18a (average)", "303 µs", "0.968", "0.848", "0.719"],
          ["Bland et al. best qubit (average)", "1.00 ms", "0.990", "0.951", "0.905"],
        ],
      },
      after: [
        "Over a 50 µs window, the share of excitations lost falls from 89% for Nb1 to 15% for device 18a. Real circuits do not leave a qubit excited for the whole window, and errors also come from gates, readout and dephasing, so these figures bound only one error source. They do show why a factor of three in T1 matters more at long circuit depths than at short ones.",
      ],
    },
    {
      heading: "Tantalum after 2021: the record trail",
      body: [
        "The paper’s method spread quickly, and the follow-ups changed the picture of what limits a tantalum qubit. The table collects results from sources opened for this page. Ratios to device 18a’s 303 µs time average are computed for this page; values from preprints are labelled as such.",
      ],
      table: {
        caption: "Selected results before and after Place et al. Ratio is the listed lifetime divided by 303 µs, computed for this page on 30 December 2026.",
        headers: ["Year", "Group", "Platform", "Reported lifetime", "Ratio to 303 µs", "Source"],
        rows: [
          ["2019", "Rigetti (Nersisyan et al.)", "Niobium on high-resistivity silicon", "Mean 76 ± 13 µs over 24 qubits; best at least 110 µs", "0.36 (best 114 µs as cited by Place)", "arXiv:1901.08042"],
          ["2021", "Princeton (Place et al.)", "Tantalum on sapphire, wet etch", "Peak 362 µs; average 303 µs", "1.00", "arXiv:2003.00024"],
          ["2022", "Beijing Academy of QIS (Wang et al.)", "Tantalum on sapphire, dry etch", "Best 503 µs; that qubit averaged 401 µs", "1.66", "npj Quantum Inf. 8; arXiv:2105.09890"],
          ["2023", "Princeton (Crowley et al.)", "Tantalum resonators on sapphire", "Single-photon Q of 5 to 15 million", "not a qubit", "Phys. Rev. X 13, 041005"],
          ["2024", "Yale (Ganjam et al.)", "Tantalum memories on annealed sapphire", "T1 1.0 to 1.4 ms; T2 2.0 to 2.7 ms", "3.3 to 4.6 (memory, not transmon)", "Nat. Commun. 15, 3687"],
          ["2025", "Aalto and VTT (Tuokkola et al.)", "Niobium on silicon", "Median 425 µs; maximum 666 ± 33 µs", "1.40 (median)", "arXiv:2407.18778 (v3)"],
          ["2025", "Princeton (Bland et al., preprint)", "Tantalum on high-resistivity silicon", "Mean 0.45 ms over 45 qubits; best 1.68 ms peak, 1.00 ms average", "1.49 (mean); 5.54 (peak)", "arXiv:2503.14798"],
        ],
      },
      after: [
        "Two points stand out. Wang and colleagues reached 503 µs with dry etching, the method the Princeton team abandoned because it left rough sidewalls, so the wet etch fixed a process, not a law of the material. And Tuokkola and colleagues reached a median of 425 µs with niobium, the metal this paper beat by a factor of 13, which shows that a careful process can rescue niobium as well.",
        "The Princeton group’s own 2025 preprint answers the substrate question raised in the worked example above. It reports a bulk-limited Q for tantalum on silicon of at least 5.3 × 10⁷, against the 7.7 × 10⁶ it gives for sapphire, and a mean time-averaged echo time of 1.2 T1 for qubits with junctions made in ultra-high vacuum. As a consistency check computed for this page, its best qubit’s Q of 2.5 × 10⁷ and T1 of 1.68 ms imply a frequency near 2.37 GHz, at the bottom of the 2.4 to 5.0 GHz range its table lists.",
      ],
    },
    {
      heading: "How the paper is misread",
      body: [
        "The paper is short and its title is quoted often, so a few readings drift from what it says.",
      ],
      bullets: [
        "“Tantalum qubits live 0.3 ms.” The best device did; the eight in Figure 2 averaged 0.23 ms, and the first tantalum devices were near 100 µs.",
        "“The qubits are made of tantalum.” The capacitor pads, ground plane and resonators were; every transmon junction was aluminium and aluminium oxide.",
        "“Coherence exceeds 0.3 ms, so T2 does too.” Only the CPMG time did. The echo time averaged 0.20 ms and the Ramsey time 105 µs.",
        "“Tantalum’s oxide is proven to be the reason.” The paper proposes this. Later Princeton work found two-level-system loss at surfaces and in the substrate, with comparable shares.",
        "“Sapphire is not a limit.” The paper said so in 2020, but the group’s 2023 and 2025 work puts sapphire’s bulk loss near 1.3 to 1.5 × 10⁻⁷, close to what device 18a’s Q implies.",
        "“This is a better quantum processor.” No processor or gate was built. The first gate fidelity in this line of work came in the 2025 silicon preprint.",
      ],
    },
    {
      heading: "The authors’ open questions, five years on",
      body: [
        "The paper ends with a list of what it did not settle. Each item has since had at least a partial answer from the sources opened for this page.",
        "How do the oxide’s properties set the loss? Crowley and colleagues compared four surface treatments of tantalum and found the surface loss tangent fell by about a factor of two after a buffered oxide etch, which also thinned the oxide from about 3 nm to about 2.4 nm. They separated a loss tied to hydrocarbons from one intrinsic to the tantalum oxide, both near 5 × 10⁻⁴. The oxide matters, but it is not the only surface contributor.",
        "How does T1 scale with surface participation, and how much does the substrate add? The same study found surface loss dominant in small devices and bulk loss, traced to a damaged sapphire layer within about 50 µm of the surface, important in large ones. Ganjam and colleagues at Yale showed that annealing sapphire cut bulk loss by about a factor of 8 for one grade and 2 for another, and the 2025 Princeton preprint replaced sapphire with silicon.",
        "Do grain size, the quality of the interface and qubit-to-qubit variation matter? The 2025 preprint grew films hotter, at 600 to 650 °C, and reports a spread across 45 qubits (mean time-averaged T1 of 0.45 ± 0.18 ms), which shows that variation is still large. Whether all-tantalum qubits, with tantalum junctions, would help, which the paper flagged as unexplored, is not answered by any source opened for this page.",
        "The larger open question is whether these lifetimes survive inside dense processors with couplers, crossings and many control lines. None of the tantalum papers listed here reports a multi-qubit processor, so that remains to be shown in the published record cited on this page.",
      ],
    },
  ],
  refs: [
    { title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds (arXiv:2003.00024)", url: "https://arxiv.org/abs/2003.00024", publisher: "arXiv (Alex P. M. Place and 17 co-authors, Princeton University), submitted 28 February 2020", note: "Opened 30 December 2026. Abstract page: title, the 18 authors from Alex P. M. Place to Andrew A. Houck, single version of 28 February 2020, DOI 10.1038/s41467-021-22030-5, and the abstract’s claims (surface-limited lifetimes, niobium replaced by tantalum, T1 and decoupled coherence above 0.3 ms, seventeen devices). Also opened the full text at arxiv.org/pdf/2003.00024 and read the main text and supplement: film growth at about 500 °C, Tc 4.38 ± 0.02 K, grains, 12.6% mismatch, oxide thickness, cleaning and etch recipes, every row of Table S1, the 0 of 10 and 6 of 8 statement, T2 values, the noise fit and the fluxonium figures." },
    { title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds (open copy)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7979772", publisher: "Nature Communications 12, 1779 (2021), PubMed Central copy", note: "Opened 30 December 2026. Published 19 March 2021, received 23 July 2020, accepted 24 February 2021, CC BY 4.0; the 114 µs prior record and its citation of Nersisyan et al.; the 0.36 ms peak, 0.23 ms average, echo and CPMG values; the oxide hypothesis stated as a hypothesis; the outlook on shielding, oxide studies, participation, grain size and all-tantalum qubits." },
    { title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds (journal page)", url: "https://www.nature.com/articles/s41467-021-22030-5", publisher: "Nature Communications (Springer Nature)", note: "Opened 30 December 2026. Title, volume 12 and article number 1779; the same T1, echo and CPMG figures and the 114 µs comparison as the arXiv version." },
    { title: "Manufacturing low dissipation superconducting quantum processors", url: "https://arxiv.org/abs/1901.08042v1", publisher: "arXiv (Ani Nersisyan and 12 co-authors, Rigetti), submitted 23 January 2019", note: "Opened 30 December 2026. Abstract page: 242 resonators and qubits tested, average T1 of 76 ± 13 µs over 24 qubits, best qubits at or above 110 µs, end-to-end process optimisation. Also opened the full text at arxiv.org/pdf/1901.08042: Rigetti Computing affiliation, 200 nm niobium circuitry on high-resistivity silicon with aluminium junctions, two qubits at 114 ± 19 µs, and bounds on three interface loss channels." },
    { title: "Transmon qubit with relaxation time exceeding 0.5 milliseconds", url: "https://www.arxiv.org/pdf/2105.09890", publisher: "arXiv (Chenlu Wang and 27 co-authors, Beijing Academy of Quantum Information Sciences), submitted 20 May 2021", note: "Opened 30 December 2026. Abstract page and full text: tantalum by magnetron sputtering on cleaned, annealed sapphire, dry etching, best T1 of 503 µs with an average of 401 µs for that qubit, niobium and aluminium comparison devices, ranking tantalum over aluminium over niobium, oxide at the metal-air interface proposed as the cause." },
    { title: "Towards practical quantum computers: transmon qubit with a lifetime approaching 0.5 milliseconds", url: "https://doaj.org/article/89481ca49254402ca66add6748aff06d", publisher: "npj Quantum Information 8 (2022), DOAJ record", note: "Opened 30 December 2026. Published title, journal, volume 8, January 2022, the same 28 authors as the arXiv version, and the 503 µs tantalum result with dry etching." },
    { title: "Disentangling Losses in Tantalum Superconducting Circuits", url: "https://arxiv.org/abs/2301.07848", publisher: "arXiv (Kevin D. Crowley, Russell A. McLellan, Aveek Dutta and 17 others, Princeton and Brookhaven), submitted 19 January 2023; Physical Review X 13, 041005", note: "Opened 30 December 2026. Abstract page: TLS-dominated loss with comparable surface and bulk parts, single-photon Q of 5 to 15 million, DOI 10.1103/PhysRevX.13.041005. Also opened the full text at arxiv.org/pdf/2301.07848: surface loss tangents for four treatments, bulk sapphire loss of (1.5 ± 0.2) × 10⁻⁷, oxide thicknesses, hydrocarbon and TaOx loss tangents near 5 × 10⁻⁴, damaged sapphire layer within about 50 µm." },
    { title: "Surpassing millisecond coherence times in on-chip superconducting quantum memories by optimizing materials, processes, and circuit design", url: "https://arxiv.org/abs/2308.15539v1", publisher: "arXiv (Suhas Ganjam and 12 co-authors, Yale), submitted 29 August 2023", note: "Opened 30 December 2026. Abstract page: tantalum on annealed sapphire, single-photon Ramsey times of 2.0 to 2.7 ms limited by T1 of 1.0 to 1.4 ms, coaxial tunnel architecture, aluminium and tantalum transmons predicted and verified." },
    { title: "Surpassing millisecond coherence in on chip superconducting quantum memories by optimizing materials and circuit design (published version)", url: "https://rsl.yale.edu/sites/default/files/2024-s_ganjam-surpassing_millisecond_coherence-s41467-024-47857-6.pdf", publisher: "Nature Communications 15, 3687 (2024), Yale copy", note: "Opened 30 December 2026. Citation and DOI 10.1038/s41467-024-47857-6; tantalum surface loss more than two times lower than the best aluminium process; annealing cutting bulk loss about 8 times (EFG sapphire) and 2 times (HEM sapphire); tantalum transmons predicted above 240 µs at 5 GHz; Place et al. cited for tantalum coherence and for the piranha step." },
    { title: "Methods to achieve near-millisecond energy relaxation and dephasing times for a superconducting transmon qubit", url: "https://arxiv.org/abs/2407.18778", publisher: "arXiv (Mikko Tuokkola and 8 co-authors, Aalto University and VTT), v1 26 July 2024, v3 3 February 2025", note: "Opened 30 December 2026. Abstract page: 2.9 GHz qubit, median T1 425 µs and maximum 666 ± 33 µs, median echo time 541 µs and maximum 1057 ± 138 µs. Also opened the full text at arxiv.org/pdf/2407.18778: niobium on high-resistivity silicon, aluminium junctions, Q of 7.7 million, and the comparison table listing the Place et al. device at 3.73 GHz, 303 µs, Q 7.1 million and echo 201 µs." },
    { title: "2D transmons with lifetimes and coherence times exceeding 1 millisecond", url: "https://arxiv.org/abs/2503.14798", publisher: "arXiv (Matthew P. Bland and 16 co-authors, Princeton University), submitted 19 March 2025 (preprint)", note: "Opened 30 December 2026. Abstract page: tantalum on high-resistivity silicon, Q time-averaged above 1.5 × 10⁷ and up to 2.5 × 10⁷, T1 up to 1.68 ms, echo times above T1, 99.994% single-qubit gates. Also opened the full text at arxiv.org/pdf/2503.14798: 45 qubits on 9 chips, mean time-averaged T1 0.45 ± 0.18 ms, best average 1.00 ms over 88 hours, films at 600 to 650 °C, sapphire loss tangent (1.3 ± 0.2) × 10⁻⁷ capping Q at 7.7 × 10⁶, silicon bulk-limited Q at least 5.3 × 10⁷, 40 ns gates with error 6.4 × 10⁻⁵, frequencies 2.4 to 5.0 GHz, no multi-qubit processor." },
    { title: "Materials challenges and opportunities for quantum computing hardware", url: "https://www.osti.gov/biblio/1777671", publisher: "Science 372, issue 6539 (2021), OSTI record", note: "Opened 30 December 2026. Review of materials limits across five hardware platforms with affiliations including Princeton, IBM Quantum, ETH Zürich and Innsbruck; journal, volume and issue; its reference list includes Place et al. on tantalum transmons." },
  ],
};
