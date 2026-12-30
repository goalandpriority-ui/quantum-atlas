import type { ResearchLong } from "../researchTypes";

export const ryanAndersonRealTimeFaultTolerantQec2021Long: ResearchLong = {
  background: [
    "Quantum error correction stores one logical qubit in many physical qubits and repeatedly measures parity checks, called stabilizers, that reveal errors without reading the stored value. The measured pattern, the syndrome, goes to a classical decoder that decides which correction to apply. On paper this loop runs forever. In a real machine three things must happen at once: the checks must be measured without spreading new errors, the decoder must answer before the next round needs its result, and the qubits must stay coherent while the classical side thinks.",
    "Before 2021 most experiments did only part of that loop. Many encoded a state, measured a syndrome once and corrected afterwards in software, by reprocessing the recorded data. Others repeated checks on simpler codes that protect against only one kind of error, bit flips or phase flips but not both. The gap was a small code that corrects any single-qubit error, measured repeatedly with circuits designed so that one fault cannot turn into an uncorrectable error, with decoding done during the run.",
    "The seven-qubit code that Andrew Steane introduced in 1996 is the smallest code of the CSS family that corrects one arbitrary error, and in a triangle drawing it is the smallest member of the colour codes of Bombín and Martin-Delgado. Its checks act on four qubits each, so a single fault on the measuring ancilla can copy itself onto two data qubits, a so-called hook error. Chao and Reichardt showed (arXiv 2017, Physical Review Letters 2018) that one extra flag qubit per check can catch such faults, and Reichardt later gave flagged circuits that measure several checks in parallel with few qubits.",
    "Trapped ions suit this code because any ion can be brought next to any other. Honeywell Quantum Solutions (the arXiv version lists it; the journal version lists Quantinuum, the company it became) built machines with a quantum charge-coupled device (QCCD) layout: ions are shuttled between zones on a surface trap, so gates are not limited to neighbours on a fixed grid. Its controller could also measure and reset qubits in the middle of a circuit and branch on the result, the feature that real-time correction needs.",
  ],
  whatTheyDid: [
    "Ryan-Anderson and 16 co-authors used ten ¹⁷¹Yb⁺ qubit ions, each paired with a ¹³⁸Ba⁺ ion for sympathetic cooling, in a surface trap that runs operations in three zones in parallel. Seven ions held the code and three acted as ancillas that were measured, reset and reused every round. The paper reports a single-qubit gate error of 7(1) × 10⁻⁵, a two-qubit gate error of 3.0(1) × 10⁻³ and a physical preparation-and-measurement error of 2.4(8) × 10⁻³ for these qubits.",
    "They first prepared the logical |0⟩ fault-tolerantly. After an encoding circuit, an ancilla measured the logical Z operator through three CNOTs; if it reported the wrong value, every qubit was reset and the preparation was tried again, up to three times. The paper reports that the first attempt passed about 97.9(2)% of the time. Transversal single-qubit gates then turned |0⟩ into the other five states of the X, Y and Z bases.",
    "Each correction cycle was adaptive. The three ancillas first measured three of the six stabilizers with flagged parallel circuits taken from Reichardt’s work, then the other three, also flagged. If neither flagged round showed a change from the previous cycle, the cycle ended. If either did, a final round measured all six stabilizers with ordinary unflagged circuits, and that fresh syndrome, together with the flag pattern, was used to decide the correction.",
    "The decoder was a two-stage lookup table, run on the classical control system, which the paper describes as a network of controllers that combine programmable logic with ARM microprocessors. The first stage compares the unflagged syndrome with the last one recorded; the second uses the flags to tell a hook error from a harmless single error that gives the same syndrome. The result is a logical correction, I, X, Y or Z, stored in a two-bit Pauli frame in software, so most corrections cost no gates at all. The authors give the worst-case added latency for a conditional decision as under 250 µs, against a full cycle of under 200 ms.",
    "They ran zero to six cycles on each of the six logical states and fitted the logical error against the number of cycles. They also tested whether corrections could be applied physically as gates instead of in the frame, prepared a logical magic state, and simulated the whole experiment with a modified version of the PECOS simulator, driven by the same compiled instructions as the hardware, to find which physical errors dominate.",
  ],
  results: [
    "With no correction cycles, the logical qubit was prepared and measured with an average error of 1.7(6) × 10⁻³, below the 2.4(8) × 10⁻³ of a single physical qubit. That is the paper’s headline comparison, and it covers preparation and measurement only, not storage over time.",
    "Correction cycles added error. Fitting each state with p_L(c) = 0.5 + (p_SPAM − 0.5)(1 − 2p_cycle)^c, the authors report per-cycle errors between 0.94(7) × 10⁻² for |1⟩ and 2.5(1) × 10⁻² for |−i⟩, averaging 1.75(4) × 10⁻². Z-basis states held up best, which the authors read as a sign that qubit dephasing was a large error source. Fitting a full logical Pauli channel instead gives p_x = 8.1(6) × 10⁻³, p_y = 2.8(6) × 10⁻³ and p_z = 1.60(6) × 10⁻², a total of 2.70(6) × 10⁻² per cycle; the deep sections below show why both numbers are right.",
    "Applying the corrections as real gates before a logical S gate gave a logical fidelity of 93(2)%, and tracking them in software through the S gate gave 92(1)%. The authors conclude that the difference is not significant, so the software frame works in real time. The non-fault-tolerant magic state T|+⟩ had an error of 2.2(6)%, which they compare with a 33.5% noise threshold estimate for magic-state distillation.",
    "The simulations reproduced the experiment closely, with a simulated cycle error of 2.76(6) × 10⁻² against the measured 2.70(6) × 10⁻². They split the error roughly as 49% from gates, 45% from dephasing and 6% from preparation, measurement and reset, and attribute the large linear gate term mainly to leakage, where an ion leaves the two qubit levels. Defining the pseudo-threshold as the point where the logical error per cycle equals the dominant physical error, a two-qubit depolarizing rate of 3.1 × 10⁻³ in their model, they find the system short of it.",
  ],
  limitations: [
    "The logical qubit did not beat a physical qubit as a memory. A cycle error of about 2.7% is roughly nine times the two-qubit depolarizing rate the authors use as their benchmark (2.70 × 10⁻² ÷ 3.1 × 10⁻³ ≈ 8.7, computed for this page). The better-than-physical number applies only to preparing and measuring the state.",
    "Only one code size was tested. A distance-3 code corrects one error, and with a single size the experiment cannot show the key promise of error correction, that a bigger code gives a lower logical error. Six cycles is also short: the fits rest on seven points per state, with uncertainties of several per cent of each fitted value.",
    "The magic state was prepared without fault tolerance, because the verification step used for |0⟩ would have collapsed it, and the paper did not perform a logical gate between two logical qubits. A cycle took under 200 ms, which is slow next to the 10.5 ms physical clock the paper reports for one round of random two-qubit gates, and about 70 ms of each cycle went to moving ions.",
    "The decoder is a lookup table, which works because the code has only seven qubits and six checks. Lookup tables grow too fast to use for large codes, so the real-time decoding shown here does not by itself answer how to decode thousands of qubits within a cycle.",
  ],
  legacy: [
    "The paper was published in Physical Review X on 23 December 2021, with a Physics article by Philip Ball the same day. Ball quotes Laird Egan, a quantum engineer at IonQ, as saying that IonQ had implemented error-correction methods on trapped ions but not yet multiple rounds of true fault-tolerant correction, which he named as what set this work apart. Ball also notes that the logical qubit had not yet outperformed its physical qubits.",
    "Quantinuum kept the same code and pushed further. In 2022 Ryan-Anderson and colleagues reported a transversal logical CNOT between two colour-code qubits on a twenty-qubit machine, with logical preparation-and-measurement fidelities of 0.99939(15) and 0.99959(13) against about 0.997 physical. In 2024 they teleported a colour-code logical qubit on the H2 processor with process fidelity 0.975(2), and a Microsoft and Quantinuum team led by Paetznick and da Silva reported Steane-code Bell pairs with logical error rates 9.8 to 500 times below physical, depending on post-selection.",
    "The authors’ list of fixes named leakage pumping of the kind Hayes and colleagues showed in 2020, lower dephasing and better two-qubit gates; this page does not check which of them later machines adopted. The Paetznick and da Silva paper cites this experiment as the earlier benchmark of about 1.75% per correction cycle. A 2025 survey by Le Régent benchmarks QEC experiments across platforms, from early demonstrations to recent surface- and colour-code experiments, and is a convenient place to compare later results with this one.",
  ],
  keyNumbers: [
    { label: "Qubits used", value: "10 ¹⁷¹Yb⁺ qubits (7 data, 3 ancilla) plus 10 ¹³⁸Ba⁺ cooling ions (paper)" },
    { label: "Physical gate errors", value: "Single-qubit 7(1) × 10⁻⁵, two-qubit 3.0(1) × 10⁻³ (paper)" },
    { label: "Logical vs physical SPAM error", value: "1.7(6) × 10⁻³ against 2.4(8) × 10⁻³ (paper)" },
    { label: "Average error per QEC cycle, per basis", value: "1.75(4) × 10⁻² from the Table I fits (paper)" },
    { label: "Total logical Pauli error per cycle", value: "p_x + p_y + p_z = 2.70(6) × 10⁻² (paper, Table III)" },
    { label: "Cycle time and decision latency", value: "Under 200 ms per cycle, under 250 µs worst-case conditional latency (paper)" },
    { label: "Magic-state error", value: "2.2(6)% non-fault-tolerant T|+⟩, against a 33.5% threshold estimate (paper)" },
    { label: "Active vs software correction", value: "Logical fidelity 93(2)% vs 92(1)% (paper)" },
    { label: "Gap to pseudo-threshold", value: "2.70 × 10⁻² ÷ 3.1 × 10⁻³ ≈ 8.7 (computed for this page from the paper’s values)" },
  ],
  howToRead: [
    "Start with the introduction and Fig. 1, which shows the seven-qubit triangle, the six stabilizers and the logical operators, then Fig. 7 and the pseudocode in the appendix, which give the exact order of the flagged rounds and the decoder rules. Pseudocode is easier to follow than the prose description; where the prose lists the second flagged set as S1, S3 and S4, Fig. 7 and the pseudocode use S2, S3 and S4.",
    "For the results, read Table I next to Fig. 3 for the per-state fits, then Tables II and III for the basis errors and the logical Pauli channel. Knowing that X, Y and Z errors each flip two of the three bases is enough to connect those tables. Section IV on simulations, with Fig. 5 (error budget) and Fig. 6 (scaling physical errors), is the part that explains why the logical qubit was not yet below the pseudo-threshold.",
    "Notation to know: [[n,k,d]] for a code with n physical qubits, k logical qubits and distance d; SPAM for state preparation and measurement; MCMR for mid-circuit measurement and reset; and the Pauli frame, a record of corrections owed but not yet applied. The site’s lessons on the Steane code and on trapped-ion qubits cover the background.",
  ],
  faq: [
    {
      q: "What did Ryan-Anderson et al. 2021 actually achieve?",
      a: "They ran repeated, fault-tolerant error correction on one logical qubit of the seven-qubit colour code, up to six cycles, with the decoding and correction decisions made by the classical controller during the run rather than afterwards. They also showed that logical preparation and measurement had lower error than for one physical qubit.",
    },
    {
      q: "Was the logical qubit better than a physical qubit?",
      a: "Only for preparation and measurement: 1.7(6) × 10⁻³ against 2.4(8) × 10⁻³. Each correction cycle added about 1.75% to 2.7% logical error, depending on how it is counted, which is far more than a physical qubit loses in the same time. The authors say plainly that the system was not yet at the pseudo-threshold.",
    },
    {
      q: "Why are two per-cycle error rates, 1.75% and 2.70%, quoted for the same experiment?",
      a: "1.75% (and 1.80% in Table II) is the average chance that a stored state in one basis comes out flipped after a cycle. 2.70% is the chance that any of the three logical Pauli errors happened. Each Pauli error flips only two of the three bases, so the basis average is two-thirds of the total: 2/3 × 2.69% ≈ 1.79%.",
    },
    {
      q: "What does “real-time” mean in this paper?",
      a: "The syndrome from each round was decoded by the control system while the qubits waited, and the result decided what happened next: whether to run the unflagged round, and which correction to record. The worst-case added latency was under 250 µs, small next to a cycle of under 200 ms.",
    },
    {
      q: "Did the experiment use Steane-style syndrome extraction?",
      a: "No. The code is Steane’s code, but the syndromes were measured with three ancilla qubits using flagged parallel circuits from Reichardt’s 2020 paper, not with an encoded ancilla block as in Steane’s own extraction method.",
    },
    {
      q: "Why was the magic state not fault-tolerant?",
      a: "The fault-tolerant preparation of |0⟩ works by measuring the logical Z operator and rejecting bad runs. Measuring Z on T|+⟩ would destroy the state, so the authors prepared it directly and reported its error, 2.2(6)%.",
    },
    {
      q: "What limited the logical error rate?",
      a: "According to the authors’ simulations, two-qubit gate errors (with leakage a large part) and dephasing between operations each accounted for nearly half of the error. They estimate that cutting leakage and dephasing tenfold and two-qubit error about threefold would bring the pseudo-threshold within reach.",
    },
  ],
  relatedAlgorithms: ["quantum-error-correction-codes", "magic-state-distillation"],
  relatedHardware: ["quantinuum-h2"],
  relatedTerms: ["steane-code", "flag-qubit", "pauli-frame", "pseudo-threshold", "leakage-error"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "repetition-code-and-steane-code", title: "The Repetition Code and the Steane Code" },
    { slug: "trapped-ion-qubits", title: "Trapped-Ion Qubits" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
  ],
  relatedPapers: [
    "steane-error-correcting-codes-1996",
    "bombin-martin-delgado-color-codes-2006",
    "egan-fault-tolerant-control-error-corrected-qubit-2021",
    "postler-fault-tolerant-universal-gates-2022",
    "da-silva-logical-qubits-better-than-physical-2024",
  ],
};
