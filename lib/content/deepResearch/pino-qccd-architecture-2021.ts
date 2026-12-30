import type { DeepProfile } from "../deepTypes";

export const pinoQccdArchitecture2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim, stated narrowly",
      body: [
        "Stripped of context, the paper makes one architectural claim and three measured claims. The architectural claim is that every part the 2002 QCCD proposal needs can run together in one programmable machine: several trap zones, ion transport between them, a second ion species for cooling, gates in more than one zone at the same time, and a control system that compiles an arbitrary circuit into transport, cooling and gate steps. Honeywell’s team shows this with four and six qubits.",
        "The measured claims are the component error rates in Table I, a lower bound on the fidelity of a teleported CNOT, and passing quantum volume tests at sizes two, three, four and six. All are the authors’ reported values from their own device. The paper does not claim the machine is faster or larger than other hardware of its time, and it does not claim any computational advantage.",
        "Two smaller claims carry weight for later work. First, running both gate zones at once barely changes the two-qubit error (7.9 × 10⁻³ alone against 8.0 × 10⁻³ together), so parallel zones are not paid for in accuracy. Second, the quantum volume of 64 is described as limited by the number of qubits, not by errors: with only six qubits loaded, a size-seven test was not possible, whatever the error rates.",
      ],
      bullets: [
        "Architecture: integrated QCCD on a Honeywell cryogenic surface trap (198 DC electrodes, 12.6 K, 16 zones, 2 used for gates).",
        "Components: SPAM 3(1) × 10⁻³, single-qubit 1.1(3) × 10⁻⁴, two-qubit 8.0(4) × 10⁻³ with both zones running (authors’ Table I).",
        "Circuit: teleported CNOT with average fidelity at least 0.899(6), without SPAM correction.",
        "System: quantum volume 2⁶ = 64 in the Nature version; 2⁴ = 16 in the first arXiv version of March 2020.",
      ],
    },
    {
      heading: "What the 2002 blueprint asked for and what the 2021 chip delivered",
      body: [
        "Kielpinski, Monroe and Wineland’s proposal is short and qualitative, so it is worth setting its elements beside the 2021 hardware one by one. Some were built as described, some were replaced by something simpler, and one, junction transport, was left for later.",
        "The biggest quiet change is the qubit encoding. The 2002 paper proposed storing each logical qubit in two ions as a decoherence-free subspace, so that field noise common to both ions cancels; it estimated a suppression factor of about 10⁴ for its example layout. The Honeywell machine instead uses one ¹⁷¹Yb⁺ ion per qubit in hyperfine clock states, whose splitting is first-order insensitive to the magnetic field, and reports a spin-echo coherence time of about 2 s. The clock-state choice made the two-ion encoding unnecessary at this scale and halved the number of ions per qubit.",
      ],
      table: {
        caption: "Elements of the QCCD proposal (Kielpinski, Monroe and Wineland, Nature 2002, NIST copy) beside the 2021 implementation (Pino et al., arXiv v4 full text). The trap numbers in the last row are the values each paper gives.",
        headers: ["Element", "2002 proposal", "2021 Honeywell machine"],
        rows: [
          ["Zones", "Memory regions and interaction regions", "16 zones (gate, extended gate, auxiliary, loading); 2 used for gates"],
          ["Transport", "Shuttling between traps, including through T and X junctions", "Linear shifts, split/combine and swap on a linear trap; no junctions"],
          ["Cooling", "Second ion species cooled in the interaction region", "One ¹³⁸Ba⁺ coolant per ¹⁷¹Yb⁺ qubit, three cooling stages"],
          ["Qubit encoding", "Each logical qubit in two ions (decoherence-free subspace)", "One ion per qubit in hyperfine clock states, T₂ ≈ 2 s with spin echo"],
          ["Gate delivery", "Lasers focused on the interaction region", "Raman beams at 370.3 nm sent to both gate zones in parallel"],
          ["Trap scale", "Confinement up to about 20 MHz, RF near 250 MHz", "Trap frequencies 0.97, 2.8 and 2.7 MHz; RF 190 V at 42.35 MHz"],
        ],
      },
      after: [
        "The comparison also shows what made 2021 different from earlier ion experiments: not any one element but the control layer above them. The paper’s first figure describes a flow from a circuit to a schedule of transport, cooling and gate operations, with qubits re-sorted before each gate layer using a parallel odd–even sort. Checked by enumeration for this page, that sort needs at most six alternating rounds to put any ordering of six items in place, which is the O(N) behaviour the authors cite. Without that compiler, the QCCD would be a set of tricks rather than a computer.",
      ],
    },
    {
      heading: "Tracing the teleported CNOT branch by branch",
      body: [
        "The teleported CNOT is the most instructive experiment in the paper, because it uses every feature that error correction will later need: entanglement between distant qubits, measurement in the middle of a circuit, and gates chosen in real time from measurement results. The authors describe it as four qubits, three entangling operations, two mid-circuit measurements and two conditional single-qubit gates. The circuit below is the standard one with exactly those counts; this page uses it to show why the gate works, not to claim it is the paper’s exact gate sequence.",
        "Label the qubits q1 to q4. q1 is the control and q4 the target; they never interact. q2 and q3 are first prepared in the entangled pair (|00⟩ + |11⟩)/√2, which is the first entangling operation. Then a CNOT from q1 to q2 (second), a CNOT from q3 to q4 (third), a Hadamard on q3, and measurement of q2 and q3. If q2 reads 1, flip q4 with X; if q3 reads 1, apply Z to q1.",
        "Worked example, computed for this page with NumPy. Take control 0.8|0⟩ + 0.6|1⟩ and target |0⟩. A direct CNOT would give 0.8|00⟩ + 0.6|11⟩ on (q1, q4), an entangled state. Writing states in the order q1 q2 q3 q4, the start is 0.5657|0000⟩ + 0.5657|0110⟩ + 0.4243|1000⟩ + 0.4243|1110⟩, since 0.8/√2 = 0.5657 and 0.6/√2 = 0.4243.",
        "After the CNOT from q1 to q2, the q1 = 1 terms have q2 flipped: 0.5657|0000⟩ + 0.5657|0110⟩ + 0.4243|1010⟩ + 0.4243|1100⟩. After the CNOT from q3 to q4, every term with q3 = 1 has q4 flipped: 0.5657|0000⟩ + 0.5657|0111⟩ + 0.4243|1011⟩ + 0.4243|1100⟩. Already q1 and q4 are correlated, though they have never met: the shared pair carried the link.",
        "The Hadamard on q3 spreads each term into two, with a minus sign where q3 was 1 and stays 1. The result has eight terms of size 0.4 or 0.3: 0.4(|0000⟩ + |0010⟩ + |0101⟩ − |0111⟩) + 0.3(|1001⟩ − |1011⟩ + |1100⟩ + |1110⟩). Each of the four measurement outcomes for (q2, q3) now has probability 0.4² + 0.3² = 0.25, whatever the input amplitudes were, so the measurements reveal nothing about the data.",
      ],
      table: {
        caption: "The four branches of the worked example (computed for this page with NumPy on 30 December 2026; input 0.8|0⟩ + 0.6|1⟩ on q1, |0⟩ on q4). In every branch the corrected state equals the direct CNOT output up to a global sign.",
        headers: ["q2, q3 result", "Probability", "(q1, q4) before correction", "Correction", "(q1, q4) after correction"],
        rows: [
          ["0, 0", "0.25", "0.8|00⟩ + 0.6|11⟩", "None", "0.8|00⟩ + 0.6|11⟩"],
          ["0, 1", "0.25", "0.8|00⟩ − 0.6|11⟩", "Z on q1", "0.8|00⟩ + 0.6|11⟩"],
          ["1, 0", "0.25", "0.8|01⟩ + 0.6|10⟩", "X on q4", "0.8|00⟩ + 0.6|11⟩"],
          ["1, 1", "0.25", "−0.8|01⟩ + 0.6|10⟩", "X on q4, then Z on q1", "−(0.8|00⟩ + 0.6|11⟩)"],
        ],
      },
      after: [
        "The same script repeated the trace with target |1⟩ and target (|0⟩ + |1⟩)/√2 and got overlap 1.000000 with the direct CNOT output in all four branches each time. The lesson for hardware is in the third column: without the corrections, three branches out of four give the wrong answer. A machine that cannot measure q2 and q3 mid-circuit, and act on those results within the circuit, cannot run this gate deterministically. That is why the experiment is a stronger test of the control system than a plain CNOT.",
        "In the trap, the same circuit also tests transport, because the qubits involved sit in different crystals and have to be brought together and separated in between. The authors’ Fig. 9 gives its time budget. They also measured what measurement does to bystanders: idle qubits near a measured one lost between 0.35% and 1.5% of their fidelity, about 1% in a Ramsey experiment, which counts against the gate in a way an isolated gate benchmark would miss.",
      ],
    },
    {
      heading: "From two basis fidelities to the 0.899 bound",
      body: [
        "Full process tomography of a two-qubit gate needs many settings. The authors instead tested eight input states: the four computational-basis inputs, where a CNOT flips the target if the control is 1, and the four inputs in the X basis, where a CNOT acts in the reverse direction. They report a basis fidelity f₁ = 0.933(6) for the first group and f₂ = 0.941(5) for the second.",
        "Two such classical-looking tests can bound a quantum gate because a gate that works in two complementary bases must preserve the coherence between them. The bound commonly used for a CNOT puts the process fidelity at no less than f₁ + f₂ − 1. With the paper’s numbers that is 0.933 + 0.941 − 1 = 0.874. The standard conversion from process fidelity to average gate fidelity for two qubits, with dimension d = 4, is F_avg = (4F_pro + 1)/5, which gives (4 × 0.874 + 1)/5 = 0.8992. That reproduces the 0.899 the authors print, computed for this page; it is consistent with their bound being this one, though this page did not see the equation itself in the extracted full text.",
        "A useful comparison is the NIST experiment that came first. Wan and colleagues reported in 2019 an entanglement fidelity, which is the same quantity as process fidelity, between 0.845 and 0.872 at 95% confidence for their teleported CNOT. Converted with the same formula, that is an average fidelity of about 0.876 to 0.898. The two results are therefore similar in quality. The Honeywell contribution was to run the protocol as one program on a general-purpose QCCD machine rather than in a dedicated experiment.",
        "The bound is also loose in a known direction. Because f₁ + f₂ − 1 is only a lower bound, the true fidelity may be higher, and since SPAM errors of about 3 × 10⁻³ per qubit are not removed, part of the shortfall from 1 is readout and preparation rather than the gate.",
      ],
    },
    {
      heading: "Reproducing the quantum volume confidence figures",
      body: [
        "Quantum volume, defined by Cross and colleagues at IBM, asks whether a device can run square random circuits of size N (N qubits, N layers of random two-qubit gates) and return heavy outputs, the bitstrings whose ideal probability is above the median, more than two thirds of the time. Cross and colleagues set a one-sided two-sigma test and require at least 100 circuits. Their worst-case error model treats each circuit as either heavy or not, so the standard error of the heavy-output fraction h over n_c circuits is σ = √(h(1 − h)/n_c), however many shots each circuit gets.",
        "The paper’s confidence figures can be checked directly with that rule. The z-score is (h − 2/3)/σ, and the confidence is the one-sided normal probability of that z. The table shows the result: for two, four and six qubits it matches the confidence the authors print to the stated digits. For three qubits the computation gives 99.9996%, the value printed in the first arXiv version.",
      ],
      table: {
        caption: "Heavy-output fractions, circuit counts and printed confidence from Pino et al. (2021); σ, z, h − 2σ and the confidence recomputed for this page with the Cross et al. (2019) rule. Passing needs h − 2σ above 2/3 ≈ 0.6667.",
        headers: ["N", "Heavy fraction h", "Circuits × shots", "σ", "z", "h − 2σ", "Recomputed confidence", "Printed"],
        rows: [
          ["2", "0.7758", "100 × 500", "0.0417", "2.62", "0.6924", "99.556%", "99.56%"],
          ["3", "0.8328", "100 × 500", "0.0373", "4.45", "0.7582", "99.9996%", "99.9996% (v1)"],
          ["4", "0.7677", "100 × 500", "0.0422", "2.39", "0.6832", "99.163%", "99.16%"],
          ["6", "0.7296", "400 × 100", "0.0222", "2.83", "0.6852", "99.770%", "99.77%"],
        ],
      },
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (this listing uses only the math module).",
        lines: [
          "from math import sqrt, erf",
          "",
          "def one_sided(z):",
          "    return 0.5 * (1 + erf(z / sqrt(2)))",
          "",
          "tests = [  # (N, heavy fraction h, circuits n_c, printed confidence %)",
          "    (2, 0.7758, 100, '99.56'),",
          "    (3, 0.8328, 100, 'see text'),",
          "    (4, 0.7677, 100, '99.16'),",
          "    (6, 0.7296, 400, '99.77'),",
          "]",
          "for n, h, nc, printed in tests:",
          "    sigma = sqrt(h * (1 - h) / nc)",
          "    z = (h - 2 / 3) / sigma",
          "    lower = h - 2 * sigma",
          "    print(f'N={n}: sigma={sigma:.4f}  z={z:.2f}  '",
          "          f'conf={100 * one_sided(z):.4f}%  h-2sigma={lower:.4f}  printed {printed}')",
        ],
      },
      after: [
        "Output: N=2: sigma=0.0417 z=2.62 conf=99.5562% h-2sigma=0.6924; N=3: sigma=0.0373 z=4.45 conf=99.9996% h-2sigma=0.7582; N=4: sigma=0.0422 z=2.39 conf=99.1632% h-2sigma=0.6832; N=6: sigma=0.0222 z=2.83 conf=99.7700% h-2sigma=0.6852.",
        "The calculation explains a design choice in the paper. At six qubits the authors ran 400 circuits with 100 shots each, instead of the 100 circuits with 500 shots used for smaller sizes. With h = 0.7296 and only 100 circuits, σ would be 0.0444, z only 1.42 and h − 2σ = 0.6408, below the threshold: the same data quality would have failed. Solving 2σ < h − 2/3 for n_c gives n_c > 4h(1 − h)/(h − 2/3)² ≈ 199, so about 200 circuits was the minimum, and 400 gave margin. Under this rule extra shots per circuit do not help; only more circuits do.",
      ],
    },
    {
      heading: "Where the error and the time went",
      body: [
        "The authors’ error budget for one two-qubit gate is one of the most useful parts of the paper, because it shows that the limit was not the ions but the electronics. The rows are reproduced below with the share of each, computed for this page. Several rows are upper bounds, and the rows as printed add to 8.3 × 10⁻³ against a printed total of below 8.2 × 10⁻³; the difference sits in the rounding of the bounded rows. Either way, the measured 8.0 × 10⁻³ from randomized benchmarking is almost fully accounted for.",
      ],
      table: {
        caption: "Two-qubit gate error budget, Pino et al. (2021), Table IV, in units of 10⁻³; the share column is computed for this page against the printed rows’ sum of 8.3.",
        headers: ["Error source", "Magnitude (10⁻³)", "Share of row sum"],
        rows: [
          ["Position fluctuations (voltage-noise induced)", "5", "60%"],
          ["Spontaneous emission", "1.5", "18%"],
          ["Heating", "< 1.0", "≤ 12%"],
          ["Laser phase noise", "< 0.5", "≤ 6%"],
          ["Debye–Waller", "0.1", "1%"],
          ["Spectator mode coupling", "0.1", "1%"],
          ["Trap frequency fluctuations", "< 0.1", "≤ 1%"],
          ["Total as printed", "< 8.2", ""],
        ],
      },
      after: [
        "A rough consistency check, done for this page as an illustration and not by the authors: the paper says a six-qubit model circuit has about 15 random SU(4) blocks, compiled into about 45 two-qubit gates (down from 54 before optimisation). If each two-qubit gate keeps 1 − 8.0 × 10⁻³ of the signal and each of six qubits loses 3 × 10⁻³ to SPAM, the circuit keeps 0.992⁴⁵ × 0.997⁶ ≈ 0.684. Mixing an ideal heavy-output probability of (1 + ln 2)/2 ≈ 0.847 with the noise value 0.5 in that proportion gives about 0.737, close to the measured 0.7296. With 54 gates the same estimate gives about 0.721. Memory errors, crosstalk and measurement disturbance are ignored here, so the closeness is partly luck, but it shows that two-qubit gates dominated the error, as the authors say.",
        "Time tells a different story. In the authors’ Tables II and III, a two-qubit gate takes 25 µs and a single-qubit π/2 pulse 5 µs, while the three cooling stages take 550, 850 and 650 µs, a total of 2,050 µs, 82 times a gate if all three run. Over the five-hour six-qubit test, the 40,000 shots and about 10⁷ transport operations work out to roughly 0.45 s and 250 transport operations per shot on average, computed for this page and including calibration time. The QuantumAtlas Ion Shuttling dictionary entry lists the individual transport durations; the point here is the ratio. The error was in the gates, but the clock time was in cooling and moving.",
      ],
    },
    {
      heading: "Five QCCD milestones side by side",
      body: [
        "The table follows the same architecture from this paper to Helios. Every row is the cited source’s own reported value, and company product updates are claims. The columns are not all measured the same way (for example, single-qubit errors come from different benchmarking variants), so treat the table as a trend, not a contest.",
      ],
      table: {
        caption: "QCCD machines from the Honeywell and Quantinuum group. Sources: Pino et al. (2021); Ryan-Anderson et al. (arXiv 2107.07505, abstract); Moses et al. (arXiv 2305.03828, full text); Quantinuum product update of 3 November 2025 (company claim); Ransford et al. (arXiv 2511.05465, abstract). A dash means the opened page did not give the value.",
        headers: ["Year and source", "Qubits", "Qubit ion", "Two-qubit error", "Quantum volume or headline"],
        rows: [
          ["2021, Pino et al.", "6", "¹⁷¹Yb⁺ (¹³⁸Ba⁺ coolant)", "8.0(4) × 10⁻³", "2⁶ = 64"],
          ["2021, Ryan-Anderson et al.", "10", "¹⁷¹Yb⁺ (¹³⁸Ba⁺ coolant)", "–", "[[7,1,3]] colour code with real-time decoding"],
          ["2023, Moses et al. (H2)", "32", "¹⁷¹Yb⁺ (¹³⁸Ba⁺ coolant)", "1.84(5) × 10⁻³", "2¹⁶ = 65,536"],
          ["2025, Quantinuum update (H2-2)", "–", "–", "below 10⁻³ (fidelity > 99.9%, claim)", "33.5 million = 2²⁵ (claim)"],
          ["2025, Ransford et al. (Helios)", "98", "¹³⁷Ba⁺", "7.9(2) × 10⁻⁴", "Random circuit sampling reported beyond classical simulation"],
        ],
      },
      after: [
        "Two trends stand out. The two-qubit error fell by a factor of about 4.3 from 2021 to H2 and about 10 from 2021 to Helios (8.0 × 10⁻³ divided by 1.84 × 10⁻³ and by 7.9 × 10⁻⁴, computed for this page). And the quantum volume claim rose from 2⁶ to 2²⁵, a gain of 19 in log₂, which is a factor of about 14 per year if spread evenly over five years; because quantum volume is exponential in circuit size, that corresponds to circuits growing from 6 to 25 qubits wide and deep.",
        "One thing did not improve as fast: time spent moving ions. Moses and colleagues report that transport takes about 60% of circuit time on average on H2, and that sideband cooling before two-qubit gates takes roughly 25% to 68% of the budget depending on the circuit. The bottleneck named in 2021 was still the main constraint on speed two years later. Helios’s junction and rotatable storage ring are a different answer to the same routing problem.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it says",
      body: [
        "Because the preprint and the published paper report different headline numbers, and because the company later published many quantum volume claims, this paper is often cited loosely. The points below separate what it shows from what it is said to show.",
      ],
      bullets: [
        "“Honeywell reached quantum volume 16 in this paper.” That was the first arXiv version (March 2020). The Nature version reports 64 with six qubits, and the authors note that the previous highest published value was 16.",
        "“The first trapped-ion QCCD.” Segmented traps and shuttling were used for years before. The paper’s claim is the first integration of all QCCD parts into one programmable computer, and it says earlier efforts lacked parallel zones, sympathetic cooling or more than one qubit pair.",
        "“The first teleported CNOT.” Wan and colleagues at NIST reported a teleported CNOT between separated ions in 2019. The new element here is doing it as a program on a general-purpose machine with mid-circuit measurement and conditional gates.",
        "“Quantum volume 64 was set by gate errors.” The authors say it was set by the number of qubits loaded. A size-seven test was not attempted.",
        "“QCCD machines are fast because the gates are fast.” The two-qubit gate took 25 µs, but cooling took about 2 ms in total and dominated runtime, by the authors’ own account.",
        "“This is the H1 computer.” It is the same architecture and ion species from the same group, but a smaller early system; Moses and colleagues describe H1’s later configuration as having 20 qubits.",
      ],
    },
    {
      heading: "Questions the paper left open",
      body: [
        "The authors list their own next steps: extend optical delivery to five gate zones, add qubits, reduce voltage noise with better filtering, and lower spontaneous emission with larger Raman detunings. For longer-term scale they name three routes: linear traps placed end to end, which keeps transport time growing only linearly; flying qubits; and two-dimensional traps with junction transport. Later work has taken up several of these. The race-track H2 trap and the junction in Helios are both answers to the routing question, and the drop in two-qubit error suggests the noise sources in Table IV were addressed, though this page has not traced which fix produced which gain.",
        "Other questions remain open in 2026. Can cooling and transport time be cut enough that error-corrected circuits, which need many rounds of syndrome measurement, run in reasonable wall-clock time? How far can a single chip grow before electrode count and control wiring become the limit, as they are for other platforms? And does the QCCD approach or the long-chain approach with photonic links scale better? The Strohm and colleagues survey of 2024 is a good place to see these trade-offs from a user’s point of view. This paper does not answer them; it established that the starting point works.",
        "For readers following the site’s pages, the Kielpinski, Monroe and Wineland summary gives the original proposal, the Cross and colleagues summary explains the quantum volume test used here, and the Moses and colleagues summary picks up the story with H2.",
      ],
    },
  ],
  refs: [
    {
      title: "Demonstration of the trapped-ion quantum-CCD computer architecture (arXiv:2003.01293, abstract page)",
      url: "https://arxiv.org/abs/2003.01293",
      publisher: "arXiv (Pino, Dreiling, Figgatt and colleagues, Honeywell Quantum Solutions)",
      note: "Opened 30 December 2026. Confirmed the title and all twelve authors, first submission 3 March 2020, current version v4 dated 9 April 2021, DOI 10.1038/s41586-021-03318-4, and that the abstract reports four- and six-qubit tests, a teleported CNOT with mid-circuit measurement and a quantum volume of 2⁶ = 64.",
    },
    {
      title: "Demonstration of the trapped-ion quantum-CCD computer architecture (arXiv v4 full text)",
      url: "https://arxiv.org/pdf/2003.01293v4",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: trap details (198 electrodes, 12.6 K, 16 zones), ion species and pairing, Tables I to IV (component errors, transport and cooling times, error budget), the teleported CNOT values f₁ = 0.933(6), f₂ = 0.941(5) and F_avg ≥ 0.899(6), the quantum volume fractions and confidences, the 400 × 100 six-qubit run over five hours, the odd–even sort, and the authors’ stated bottlenecks and plans.",
    },
    {
      title: "Demonstration of the trapped-ion quantum-CCD computer architecture (arXiv v1 full text)",
      url: "https://arxiv.org/pdf/2003.01293v1",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text of the first version checked for the earlier headline: quantum volume 2⁴ = 16 with four qubits, the heavy-output fractions for two, three and four qubits, and the 99.9996% confidence printed for three qubits.",
    },
    {
      title: "Demonstration of the trapped-ion quantum CCD computer architecture (bibliographic record)",
      url: "https://ideas.repec.org/a/nat/nature/v592y2021i7853d10.1038_s41586-021-03318-4.html",
      publisher: "RePEc IDEAS (record of the Nature article)",
      note: "Opened 30 December 2026. Checked the journal citation: Nature volume 592, issue 7853, pages 209–213, April 2021, with the same author list and DOI.",
    },
    {
      title: "Architecture for a large-scale ion-trap quantum computer",
      url: "https://tf.boulder.nist.gov/general/pdf/1566.pdf",
      publisher: "NIST (copy of Kielpinski, Monroe and Wineland, Nature 417, 709–711, 2002)",
      note: "Opened 30 December 2026. Checked the proposal’s elements: memory and interaction regions, transport through T and X junctions, sympathetic cooling with a second species, two-ion decoherence-free encoding with an estimated suppression of about 10⁴, confinement up to about 20 MHz with RF near 250 MHz, and the absence of gate-time or error targets for the full machine.",
    },
    {
      title: "Validating quantum computers using randomized model circuits (full text)",
      url: "https://arxiv.org/pdf/1811.12926",
      publisher: "arXiv (Cross, Bishop, Sheldon, Nation and Gambetta, IBM; Physical Review A 100, 032328, 2019)",
      note: "Opened 30 December 2026. Full text checked for the quantum volume test: the two-thirds threshold, the one-sided two-sigma criterion, the minimum of 100 circuits, the worst-case binomial error model used for the confidence recomputation on this page, and the asymptotic ideal heavy-output probability (1 + ln 2)/2.",
    },
    {
      title: "Quantum gate teleportation between separated qubits in a trapped-ion processor",
      url: "https://arxiv.org/abs/1902.02891v1",
      publisher: "arXiv (Wan, Kienzler, Erickson and colleagues, NIST; Science, DOI 10.1126/science.aaw9415)",
      note: "Opened 30 December 2026. Abstract checked: a deterministic teleported CNOT between separated qubits in one ion trap using shuttling and same- and mixed-species gates, entanglement fidelity between 0.845 and 0.872 at 95% confidence, submitted 8 February 2019.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction",
      url: "https://arxiv.org/abs/2107.07505",
      publisher: "arXiv (Ryan-Anderson, Bohnet, Lee and colleagues, Honeywell Quantum Solutions)",
      note: "Opened 30 December 2026. Abstract checked: a ten-qubit QCCD trapped-ion computer, one logical qubit in the [[7,1,3]] colour code, repeated syndrome measurement with a real-time decoder, logical SPAM error 1.7(6) × 10⁻³ against physical 2.4(8) × 10⁻³, submitted 15 July 2021.",
    },
    {
      title: "A Race Track Trapped-Ion Quantum Processor (full text)",
      url: "https://arxiv.org/pdf/2305.03828",
      publisher: "arXiv (Moses, Baldwin, Allman and colleagues, Quantinuum, 2023)",
      note: "Opened 30 December 2026. Full text checked for the H2 numbers: 32 ¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ coolants, eight gate zones with four used for gating, two-qubit error 1.84(5) × 10⁻³, single-qubit 2.5(3) × 10⁻⁵, SPAM 1.6(1) × 10⁻³, quantum volume 2¹⁶, prior record 2¹⁵ on H1, 20 qubits in H1’s latest configuration, transport about 60% of circuit time and sideband cooling 25–68% of the budget.",
    },
    {
      title: "Product update, 3 November 2025",
      url: "https://docs.quantinuum.com/product-updates/posts/systems_11_2025/",
      publisher: "Quantinuum (company documentation; claims)",
      note: "Opened 30 December 2026. Checked the company’s claims for H2-2: quantum volume 33.5 million, described as four times the 8 million reached in May, and two-qubit gate fidelity above 99.9%. Labelled on this page as company claims.",
    },
    {
      title: "Helios: A 98-qubit trapped-ion quantum computer",
      url: "https://arxiv.org/abs/2511.05465v1",
      publisher: "arXiv (Ransford, Allman, Arkinstall and colleagues, Quantinuum)",
      note: "Opened 30 December 2026. Abstract checked: 98 ¹³⁷Ba⁺ hyperfine qubits in a QCCD design with a rotatable storage ring joining two operating regions through a junction, single-qubit error 2.5(1) × 10⁻⁵, two-qubit error 7.9(2) × 10⁻⁴, SPAM 4.8(6) × 10⁻⁴, submitted 7 November 2025.",
    },
    {
      title: "Ion-Based Quantum Computing Hardware: Performance and End-User Perspective",
      url: "https://arxiv.org/abs/2405.11450v1",
      publisher: "arXiv (Strohm, Wintersperger, Dommert and colleagues)",
      note: "Opened 30 December 2026. Abstract checked: a 2024 survey of trapped-ion hardware for industrial users covering qubit types, trap architectures, qubit count, gate times and errors, native gates, stability and scalability, drawn from the literature and discussions with vendors.",
    },
  ],
};
