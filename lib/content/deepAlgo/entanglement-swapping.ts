import type { DeepProfile } from "../deepTypes";

export const entanglementSwapping: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What the 1993 event-ready proposal asked for",
      body: [
        "The letter by Żukowski, Zeilinger, Horne and Ekert was written to fix a practical weakness of photonic Bell tests. In a typical test most photons are never detected, so the statistics rest on the subset that were, and a local model can hide in the missing events. Their record on Scilit summarises the proposal: two independent down-conversion sources, with one photon from each (the idlers) detected together within a window shorter than their coherence time. That joint detection is a measurement that entangles the other two photons (the signals) and preselects them, without any interaction between the signals. Because the idler detection announces that a signal pair exists, every announced pair can be counted, including the cases where neither signal is detected.",
        "The same summary notes that the letter set out the conditions for high interference visibility and collection efficiency. Those two numbers, how indistinguishable the photons are when they meet and how many of them are caught, have stayed the limiting factors in every photonic swap since. The proposal did not claim an experiment, a rate or a loss budget; it established the scheme and the reason for it.",
        "Seen from today, the letter contains the three ingredients that later network designs use: independent sources, a Bell-type measurement at a station between them, and a herald that tells the endpoints a pair exists. A quantum repeater replaces the down-conversion sources with memories and adds purification, but the joining operation is the one described in 1993. The 2022 Nobel background puts it the same way, describing quantum repeaters as devices based on entanglement swapping.",
      ],
    },
    {
      heading: "The Bell-basis identity behind every swap",
      body: [
        "Write the four Bell states as Φ± = (|00⟩ ± |11⟩)/√2 and Ψ± = (|01⟩ ± |10⟩)/√2. For two perfect pairs Φ⁺ on qubits A–B and C–D, regrouping the four-qubit state in the Bell basis of B and C gives an equal superposition of four terms, each a Bell state on B–C times the matching Bell state on A–D. Measuring B and C picks one term at random. This page’s NumPy check projected the state onto each of the four Bell states, applied the listed correction to D and found probability 0.25 and fidelity 1.000000 with Φ⁺ in every case.",
        "The correction is always a single Pauli operator on one endpoint. That is why the classical message is exactly two bits, and why the correction can be postponed: an endpoint that will later measure in the Z or X basis can flip its recorded results in software instead of applying a gate, a technique called keeping a Pauli frame.",
      ],
      table: {
        caption: "One ideal swap of two Φ⁺ pairs. Probabilities and fidelities checked in NumPy on 27 December 2026; the last column is as reported by Sun et al. (2017) for their beam-splitter Bell measurement.",
        headers: ["Outcome on B–C", "Probability", "A–D state before correction", "Correction on D", "Identified in Sun et al. 2017?"],
        rows: [
          ["Φ⁺", "1/4", "Φ⁺", "I (none)", "No: Φ± cannot be told apart with linear optics"],
          ["Φ⁻", "1/4", "Φ⁻", "Z", "No: Φ± cannot be told apart with linear optics"],
          ["Ψ⁺", "1/4", "Ψ⁺", "X", "No: detector recovery time of about 40 ns"],
          ["Ψ⁻", "1/4", "Ψ⁻", "X, then Z", "Yes: one click in each beam-splitter output"],
        ],
      },
      after: [
        "Matter qubits can identify all four outcomes, because the Bell measurement becomes a CNOT, a Hadamard and two ordinary readouts. Photons are harder. Calsamiglia and Lütkenhaus proved in 2000 that linear optical elements with vacuum ancillas cannot discriminate four equally likely Bell states unambiguously with probability above 50%. The 2023 review by Azuma and colleagues repeats the consequence for repeaters: with such Bell measurements the success probability is 1/2 even in ideal cases.",
        "In practice a photonic swap therefore heralds on a subset of outcomes. Sun and colleagues used only Ψ⁻, a 1/4 success fraction before detector losses, and the 1998 Innsbruck experiment also heralded on Ψ⁻, as the Nobel background describes. Hensen and colleagues heralded the spins in Ψ⁻ when one early and one late photon arrived in different output ports. A failed outcome is not an error, because it is flagged: the endpoints simply discard that attempt.",
      ],
    },
    {
      heading: "Worked example: two partially entangled pairs, traced outcome by outcome",
      body: [
        "Real sources rarely make perfect Bell pairs. One clean way to see what a swap does with imperfect input, without mixing in noise, is to use pure pairs that are not maximally entangled. Take both pairs as cos θ|00⟩ + sin θ|11⟩ with θ = π/8, an illustrative choice: amplitudes 0.9239 and 0.3827, so the pair is 85.36% |00⟩ and 14.64% |11⟩. Its concurrence (a standard entanglement measure that is 0 for product states and 1 for Bell pairs) is sin 2θ = 0.7071, and its entanglement entropy is h(0.8536) = 0.6009 ebit.",
        "Step 1. Expand the four-qubit state. With c = cos θ and s = sin θ, it is c²|0000⟩ + cs|0011⟩ + sc|1100⟩ + s²|1111⟩ in the order A, B, C, D.",
        "Step 2. Project B and C onto Φ±. Only the terms with B = C survive: |0000⟩ and |1111⟩. The unnormalised A–D state is (c²|00⟩ ± s²|11⟩)/√2, with squared norm (c⁴ + s⁴)/2 = (0.7286 + 0.0214)/2 = 0.375. After the Z correction for Φ⁻, both give 0.9856|00⟩ + 0.1691|11⟩.",
        "Step 3. Project B and C onto Ψ±. Only |0011⟩ and |1100⟩ survive, both with amplitude cs, so the A–D state is proportional to |01⟩ ± |10⟩ (before correction) with probability c²s² = 0.125 each. After X or ZX it is exactly Φ⁺.",
        "Step 4. Average. The four probabilities add to 0.375 + 0.375 + 0.125 + 0.125 = 1, and the table below lists the entanglement each outcome leaves.",
      ],
      table: {
        caption: "Swapping two cos θ|00⟩ + sin θ|11⟩ pairs with θ = π/8 (illustrative). Computed in NumPy on 27 December 2026 by projecting the four-qubit state and applying Pauli corrections. E_S is twice the smaller squared Schmidt coefficient, the quantity Bose, Vedral and Knight use.",
        headers: ["Outcome", "Probability", "A–D state after correction", "Concurrence", "Entropy (ebit)", "E_S"],
        rows: [
          ["Φ⁺", "0.375", "0.9856|00⟩ + 0.1691|11⟩", "0.3333", "0.1873", "0.0572"],
          ["Φ⁻", "0.375", "0.9856|00⟩ + 0.1691|11⟩", "0.3333", "0.1873", "0.0572"],
          ["Ψ⁺", "0.125", "Φ⁺", "1", "1", "1"],
          ["Ψ⁻", "0.125", "Φ⁺", "1", "1", "1"],
          ["Average over outcomes", "1", "mixture of the above", "0.5000", "0.3905", "0.2929"],
          ["One input pair", "—", "0.9239|00⟩ + 0.3827|11⟩", "0.7071", "0.6009", "0.2929"],
        ],
      },
      code: {
        caption: "Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Projects the middle qubits onto each Bell state, applies the Pauli correction and prints the outcome probability, the A–D amplitudes and the concurrence.",
        lines: [
          "import numpy as np",
          "t = np.pi / 8                                   # each pair: cos t|00⟩ + sin t|11⟩",
          "pair = np.array([np.cos(t), 0, 0, np.sin(t)])",
          "state = np.kron(pair, pair).reshape(2, 2, 2, 2)  # qubit order A, B, C, D",
          "r = 1 / np.sqrt(2)",
          "bell = {'Φ+': [[r, 0], [0, r]], 'Φ-': [[r, 0], [0, -r]],",
          "        'Ψ+': [[0, r], [r, 0]], 'Ψ-': [[0, r], [-r, 0]]}",
          "fix = {'Φ+': np.eye(2), 'Φ-': np.diag([1, -1]),",
          "       'Ψ+': np.array([[0, 1], [1, 0]]), 'Ψ-': np.array([[0, 1], [-1, 0]])}",
          "avg_c = 0.0",
          "for name, b in bell.items():",
          "    ad = np.einsum('bc,abcd->ad', np.array(b), state)   # project B,C onto Bell state",
          "    p = np.sum(ad ** 2)",
          "    ad = ad @ fix[name].T / np.sqrt(p)                 # Pauli correction on D",
          "    conc = 2 * abs(ad[0, 0] * ad[1, 1] - ad[0, 1] * ad[1, 0])",
          "    avg_c += p * conc",
          "    print(f'{name}: p = {p:.4f}, AD = {np.round(ad.flatten(), 4)}, C = {conc:.4f}')",
          "print(f'average C = {avg_c:.4f}, product of input C = {np.sin(2 * t) ** 2:.4f}')",
          "# Output:",
          "# Φ+: p = 0.3750, AD = [0.9856 0.     0.     0.1691], C = 0.3333",
          "# Φ-: p = 0.3750, AD = [0.9856 0.     0.     0.1691], C = 0.3333",
          "# Ψ+: p = 0.1250, AD = [0.7071 0.     0.     0.7071], C = 1.0000",
          "# Ψ-: p = 0.1250, AD = [0.7071 0.     0.     0.7071], C = 1.0000",
          "# average C = 0.5000, product of input C = 0.5000",
        ],
      },
      after: [
        "Three things follow. First, the average concurrence equals the product of the input concurrences: 0.7071 × 0.7071 = 0.5. The check repeated this for θ = π/12, π/6 and 0.3 rad and found 0.25, 0.75 and 0.3188, each matching sin²2θ. Second, the average E_S is unchanged at 0.2929, which is the conservation law Bose, Vedral and Knight state for this quantity. Third, the Ψ outcomes act as heralded concentration: a quarter of the time the endpoints get a perfect pair from two imperfect ones, and they know which runs those were.",
        "The orientation of the input matters. If the second pair is instead cos(3π/8)|00⟩ + sin(3π/8)|11⟩, which is equally entangled but weighted the other way, the roles flip: Φ outcomes (probability 0.125 each) give perfect pairs and Ψ outcomes (0.375 each) give concurrence 1/3. Bose, Vedral and Knight give the general unequal-pair forms, and note that Bell pairs come out only when the two inputs are equally entangled.",
      ],
    },
    {
      heading: "Same fidelity, different noise: a chain of swaps and the CHSH value",
      body: [
        "Mixed-state noise behaves differently from the pure-state example. A common shorthand is to quote one fidelity per link and assume Werner noise, where the Bell pair is mixed with white noise. For two Werner links of fidelity F and perfect operations, the swapped pair has F′ = F² + (1 − F)²/3. The check confirmed this by full density-matrix simulation: two F = 0.97 links give 0.9412, matching the formula to twelve digits.",
        "But the same fidelity can hide different noise. A pure dephasing link, F|Φ⁺⟩⟨Φ⁺| + (1 − F)|Φ⁻⟩⟨Φ⁻|, also has fidelity 0.97, yet swapping it gives F′ = F² + (1 − F)², slightly higher (0.9418). Over a chain the difference grows. For Werner links the parameter p = (4F − 1)/3 = 0.96 multiplies at each swap, the chain fidelity is (1 + 3pᵏ)/4 and the best CHSH value is 2√2 pᵏ. For dephasing links λ = 2F − 1 = 0.94 multiplies, the fidelity is (1 + λᵏ)/2 and the best CHSH value is 2√(1 + λ²ᵏ), which approaches 2 from above but never reaches it.",
        "The table was computed by repeatedly swapping density matrices with ideal Bell measurements and corrections, averaged over outcomes, and reading the largest CHSH value from each state’s correlation matrix (twice the square root of the sum of the two largest eigenvalues of TᵀT). The closed forms above agree with the simulation at every row. The link fidelity 0.97 is an illustrative value; operations are perfect and memories do not decay.",
      ],
      table: {
        caption: "Chains of k links with F = 0.97 each, joined by k − 1 ideal swaps. QuantumAtlas calculation, NumPy 2.5.3, 27 December 2026. The even mix is half Werner and half dephasing noise at the same fidelity. CHSH values above 2 violate the Bell inequality.",
        headers: ["Links k", "Werner F", "Werner CHSH", "Dephasing F", "Dephasing CHSH", "Even mix F", "Even mix CHSH"],
        rows: [
          ["1", "0.9700", "2.7153", "0.9700", "2.7449", "0.9700", "2.7298"],
          ["2", "0.9412", "2.6067", "0.9418", "2.6689", "0.9413", "2.6358"],
          ["4", "0.8870", "2.4023", "0.8904", "2.5374", "0.8878", "2.4610"],
          ["8", "0.7910", "2.0404", "0.8048", "2.3423", "0.7944", "2.1577"],
          ["9", "0.7694", "1.9588", "0.7865", "2.3051", "0.7736", "2.0903"],
          ["11", "0.7287", "1.8052", "0.7531", "2.2417", "0.7346", "1.9644"],
          ["16", "0.6403", "1.4719", "0.6858", "2.1336", "0.6510", "1.6942"],
          ["24", "0.5316", "1.0618", "0.6133", "2.0507", "0.5499", "1.3630"],
          ["32", "0.4531", "0.7660", "0.5690", "2.0190", "0.4778", "1.1171"],
        ],
      },
      after: [
        "Werner links lose the Bell violation between 8 and 9 links: 0.96ᵏ > 1/√2 requires k < 8.49. The even mix lasts until 10 links and fails at 11. Pure dephasing never loses it in this idealised model. The Werner chain is still entangled (concurrence 0.0631 at 24 links) until 26 links, because entanglement needs only F > 1/2, a weaker condition than Bell violation.",
        "The lesson for reading results is that a single fidelity number does not fix how far a chain will go. Pure dephasing in one fixed basis is an idealisation, and real links mix noise types, so the depolarising column is the cautious planning figure. This is also why experiments report Bell-state fidelities and full state tomography rather than only one number.",
        "The networking lesson tabulates Werner chains by the white-noise weight, and the teleportation page compares damped links with Werner links by overlap. This table differs by holding fidelity fixed and changing the noise type, and by tracking the CHSH value, which is what an event-ready Bell test or a device-independent protocol actually needs.",
      ],
    },
    {
      heading: "Imperfect Bell measurements in the Briegel–Dür–Cirac–Zoller connection formula",
      body: [
        "The table above assumes perfect gates. Briegel, Dür, Cirac and Zoller wrote down, in their 1998 repeater paper, how fidelity falls when L Werner pairs of fidelity F are connected by imperfect operations. In the full text their equation reads F_L = 1/4 + (3/4) · (p₁p₂(4η² − 1)/3)^(L−1) · ((4F − 1)/3)^L, where p₁ and p₂ are the reliabilities of one- and two-qubit operations and η is the measurement quality. With p₁ = p₂ = η = 1 and L = 2 it reduces to F² + (1 − F)²/3, which this page’s check confirmed.",
        "Each connection multiplies the Werner parameter by p₁p₂(4η² − 1)/3 in addition to the link factor. With all three parameters at 0.99 that factor is 0.9541, a loss per connection larger than the link factor 0.96 from F = 0.97 itself. The paper’s own words are that the formula describes an exponential decrease of the fidelity unless the pairs and all operations are perfect, and that even perfect connections lower fidelity.",
      ],
      table: {
        caption: "F_L from the Briegel et al. (1998) connection formula with link fidelity F = 0.97 (illustrative) and p₁ = p₂ = η = q. Evaluated in NumPy on 27 December 2026. The last row is the largest L whose Werner output still exceeds F = 0.7803, the fidelity at which a Werner pair reaches CHSH = 2.",
        headers: ["Pairs connected L", "q = 1 (perfect)", "q = 0.995", "q = 0.99", "q = 0.98"],
        rows: [
          ["2", "0.9412", "0.9252", "0.9095", "0.8788"],
          ["4", "0.8870", "0.8438", "0.8032", "0.7295"],
          ["8", "0.7910", "0.7093", "0.6394", "0.5289"],
          ["16", "0.6403", "0.5247", "0.4429", "0.3444"],
          ["Largest L with CHSH > 2", "8", "5", "4", "3"],
        ],
      },
      after: [
        "Operation errors of 1% halve the usable chain length in this example, from 8 to 4 pairs, and 2% cut it to 3. That is the quantitative reason the 1998 paper nests purification between connection levels: a short segment is connected, purified back to a working fidelity, and only then connected to the next. The authors report that their scheme tolerates errors at the percent level, and that with the purification protocol of Deutsch and colleagues about 5 pairs per level suffice for errors around one per cent.",
        "The Entanglement Purification page covers the purification step itself; here the point is only that swapping without it cannot reach long distances, however good the links.",
      ],
    },
    {
      heading: "Loss budget of a photonic midpoint swap",
      body: [
        "Suppose two senders at the ends of a fibre of length L each send one photon to a Bell-measurement station in the middle, and a click pattern heralds a pair (the layout of the Hensen experiment and of MDI-QKD). Each photon crosses L/2, so each survives with probability 10^(−αL/20). Both must arrive in the same attempt, so the joint survival is 10^(−αL/10): exactly the loss of one photon over the full length. A midpoint station without memories buys a herald, not a better exponent.",
        "The table uses α = 0.2 dB/km and an illustrative detector efficiency of 0.9 for each of the two detected photons, so per-attempt success is f × 0.81 × 10^(−0.02L), where f is the fraction of Bell outcomes the station can identify. For comparison it lists the repeaterless bound −log₂(1 − η) on bits per channel use for a pure-loss channel of transmission η, which the 2023 review by Azuma and colleagues gives as the capacity of point-to-point links (the PLOB bound). For small η it is close to 1.44η.",
      ],
      table: {
        caption: "Per-attempt herald probability of a memoryless photonic swap at the midpoint of L km of fibre at 0.2 dB/km. QuantumAtlas calculation, 27 December 2026; detector efficiency 0.9 is illustrative and source multi-pair emission is ignored.",
        headers: ["L (km)", "Total loss (dB)", "Each half-link", "Herald, f = 1/2", "Herald, f = 1/4", "Repeaterless bound −log₂(1 − η)"],
        rows: [
          ["10", "2", "0.794", "0.256", "0.128", "1.44"],
          ["50", "10", "0.316", "4.05 × 10⁻²", "2.03 × 10⁻²", "0.152"],
          ["100", "20", "0.100", "4.05 × 10⁻³", "2.03 × 10⁻³", "1.45 × 10⁻²"],
          ["200", "40", "0.010", "4.05 × 10⁻⁵", "2.03 × 10⁻⁵", "1.44 × 10⁻⁴"],
          ["300", "60", "0.001", "4.05 × 10⁻⁷", "2.03 × 10⁻⁷", "1.44 × 10⁻⁶"],
        ],
      },
      after: [
        "Every 100 km costs a factor of 100 in this model, whatever the Bell measurement. The fix is a memory at each end of each segment: once a half-link succeeds it is stored, and the other half keeps trying, so the waiting times add instead of the probabilities multiplying. The Quantum Networking Fundamentals lesson computes exactly that waiting-time gain for a toy repeater; it is not repeated here.",
        "The same arithmetic explains the 2017 field test. Sun and colleagues report about 29 dB total loss over 103 km of fibre, a transmission of 1.26 × 10⁻³, and fourfold coincidences at about three per hour from 1 GHz sources. The loss of 29 dB corresponds to 145 km at 0.2 dB/km, so the deployed link with its connectors and components was lossier than bare fibre of the same length would be.",
      ],
    },
    {
      heading: "Demonstrations from 1998 to 2021 and what each did not show",
      body: [
        "The table lists experiments whose papers or official summaries were opened for this page. All figures are the authors’ reported values unless marked as this page’s arithmetic. The selection is not a complete record; it picks the first experiment, the event-ready Bell test, a field fibre test and a memory-based network node.",
      ],
      table: {
        caption: "Selected entanglement-swapping experiments. Sources: Nobel background (2022) for 1998; arXiv full texts of Hensen et al. (1508.05949), Sun et al. (1704.03960) and Pompili et al. (2102.04471).",
        headers: ["Year", "Team", "Platform and distance", "Bell measurement", "Reported result", "What it did not show"],
        rows: [
          ["1998", "Pan, Bouwmeester, Weinfurter, Zeilinger", "Two photon pairs from one BBO crystal pumped twice; tabletop", "Beam-splitter coincidence projecting photons 2 and 3 onto Ψ⁻", "Fourfold coincidences against polariser angle showed photons 1 and 4 entangled", "Distance, storage or use of the swapped pair; result read from coincidences after the fact"],
          ["2015", "Hensen et al., Delft", "NV electron spins in labs 1,280 m apart", "Photons from both spins interfere at a middle station; early and late photon in different ports heralds Ψ⁻", "245 trials in 220 h; S = 2.42 ± 0.20, p = 0.039; heralded-state fidelity 0.92 ± 0.03; success 6.4 × 10⁻⁹ per attempt", "A usable rate: about one heralded pair per hour; no memory or second swap"],
          ["2017", "Sun et al., USTC and partners", "Independent 1 GHz time-bin sources; 103 km of fibre, about 29 dB", "50:50 beam splitter and nanowire detectors, Ψ⁻ only", "Fourfold visibility (73.2 ± 5.6)%, above the Werner entanglement bound of 1/3; about 3 events per hour", "A CHSH violation or fidelity figure; photons were detected, not stored"],
          ["2021", "Pompili et al., Delft", "Three NV nodes; 30 m and 2 m of fibre; ¹³C memory at the middle node", "Deterministic gate-based Bell measurement on electron and nuclear spin; feed-forward to the far node", "Swapped fidelity 0.551(13) over all outcomes, 0.587(28) for outcome 00; 4,055 events in about 45 h; links about 0.81", "Long distance; a swapped pair good enough for Bell violation"],
        ],
      },
      after: [
        "Some arithmetic helps read these numbers. Hensen and colleagues’ 245 trials in 220 hours is 1.11 per hour, and with 6.4 × 10⁻⁹ success per attempt that corresponds to about 4.8 × 10⁴ attempts per second if the whole period were spent attempting (this page’s estimate; the paper gives no separate repetition rate). Their S = 2.42 ± 0.20 sits 2.1 standard deviations above 2 (this page’s arithmetic); the paper’s own significance statement is a p-value of 0.039 under its complete analysis.",
        "For the three-node network, 4,055 events in about 45 hours is one per 40 seconds, and the 853 events with outcome 00 are 21% of the total, close to the quarter expected for four equally likely outcomes. Treating both links as Werner pairs with the reported fidelities (0.8155 and 0.8095 on average), an ideal swap would give 0.672. The reported 0.551 is lower; under the Werner model the connection step multiplies the Werner parameter by about 0.71, a measure of the combined gate, readout and memory errors at the middle node. That is this page’s interpretation, not a figure from the paper. The swapped fidelity is above 1/2, so the outer nodes were entangled, but below the 0.78 that a Werner pair needs for CHSH violation.",
        "Sun and colleagues’ visibility of 73.2% is 0.44 standard deviations above the 70.7% a Werner state needs for CHSH violation, so their data do not establish a violation, and the paper claims only entanglement through the 1/3 visibility bound. The Hermans et al. 2022 Delft experiment that teleported a qubit across the swapped link is covered on the Quantum Teleportation Protocol page.",
      ],
    },
    {
      heading: "Open problems and a checklist for swapping headlines",
      body: [
        "The protocol itself is settled; what remains open is engineering at rates and distances that matter. The 2023 review by Azuma and colleagues classifies repeaters into generations by how they suppress loss and operation errors: first-generation designs use heralded entanglement generation against loss and two-way distillation against errors, both of which require classical signalling between nodes, while third-generation designs use quantum error correction or one-way distillation for both and avoid that waiting. Entanglement swapping is listed in the review among the repeater primitives, alongside teleportation, that these architectures build on.",
        "Specific open questions visible in the sources reviewed here include: Bell measurements on photons that beat the 50% linear-optics ceiling by adding resources the 2000 bound excludes (ancilla photons, nonlinearities or matter qubits); memories whose storage time is long compared with the round-trip signalling time of a link; and swapped pairs whose fidelity stays above the CHSH and key-rate thresholds after several connections, which no experiment in the table has yet reported. When reading a new result, these questions sort out what was achieved.",
      ],
      bullets: [
        "Was the swap heralded in real time, or were successful runs picked out afterwards from coincidence records?",
        "Which Bell outcomes were used? A result that heralds only Ψ⁻ runs at a quarter of the ideal rate before detector losses.",
        "Was the swapped pair stored and used (for a Bell test, teleportation or key), or only measured to verify it?",
        "What fidelity or CHSH value is reported for the swapped pair, with what error bar, and is it above 1/2 (entangled) or above about 0.78 for a Werner-like state (Bell violation)?",
        "Is the distance the separation of the nodes, the length of fibre, or the length of fibre coiled on spools in one laboratory? The 2017 field test, for example, combined coiled, underground and aerial fibre.",
        "What is the rate per second of usable pairs, and how does it compare with sending photons directly over the same loss?",
        "Did the result rely on independent sources and separate clocks, or on one laser pumping both pairs, which is easier to synchronise?",
      ],
    },
  ],
  refs: [
    {
      title: "“Event-ready-detectors” Bell experiment via entanglement swapping",
      url: "https://www.scilit.com/publications/c8583bc935c4c5a8f94a99aa80842b7d",
      publisher: "M. Żukowski, A. Zeilinger, M. A. Horne, A. K. Ekert, Physical Review Letters 71, 4287–4290 (1993); record on Scilit",
      note: "Opened 27 December 2026. Checked authors, volume 71, issue 26, pages 4287–4290, publication date 27 December 1993, DOI 10.1103/PhysRevLett.71.4287, and the abstract summary: two independent down-conversion sources, joint idler detection within the coherence time entangling and preselecting the signal photons, and conditions on visibility and collection efficiency.",
    },
    {
      title: "Experimental entanglement swapping: entangling photons that never interacted",
      url: "https://dx.doi.org/10.1103/physrevlett.80.3891",
      publisher: "J.-W. Pan, D. Bouwmeester, H. Weinfurter, A. Zeilinger, Physical Review Letters 80, 3891 (1998)",
      note: "Opened 27 December 2026. Checked the DOI landing record: Physical Review Letters volume 80, page 3891, 1998, and the abstract describing entanglement of two photons that never interacted, using two polarisation-entangled pairs and a Bell-state measurement on one photon from each pair.",
    },
    {
      title: "Scientific background on the Nobel Prize in Physics 2022",
      url: "https://www.nobelprize.org/uploads/2022/10/advanced-physicsprize2022.pdf",
      publisher: "Royal Swedish Academy of Sciences (2022)",
      note: "Opened 27 December 2026. Checked the credit to Bennett et al. for first discussing the idea and to Żukowski, Zeilinger, Horne and Ekert for coining the term in 1993; the description of the 1998 experiment (UV pulse through one BBO crystal twice, photons 2 and 3 projected onto Ψ⁻ at a beam splitter, fourfold coincidences); Micius pairs over 1,203 km with S = 2.37 ± 0.09; and repeaters described as based on entanglement swapping.",
    },
    {
      title: "Quantum repeaters for communication (full text)",
      url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9803056",
      publisher: "H.-J. Briegel, W. Dür, J. I. Cirac, P. Zoller, arXiv:quant-ph/9803056 (1998)",
      note: "Opened 27 December 2026. Read the HTML full text: the connection formula F_L = 1/4 + (3/4)(p₁p₂(4η² − 1)/3)^(L−1)((4F − 1)/3)^L, the statement that fidelity falls exponentially unless pairs and operations are perfect, nested connection and purification, tolerance of percent-level errors, and about 5 pairs per level with the Deutsch et al. purification at one per cent errors.",
    },
    {
      title: "Maximum efficiency of a linear-optical Bell-state analyzer",
      url: "https://arxiv.org/abs/quant-ph/0007058",
      publisher: "J. Calsamiglia, N. Lütkenhaus, arXiv:quant-ph/0007058 (2000), DOI 10.1007/s003400000484",
      note: "Opened 27 December 2026. Checked the abstract page: linear optical elements with auxiliary modes in the vacuum state cannot discriminate four equiprobable Bell states unambiguously with probability above 50%; submitted 18 July 2000.",
    },
    {
      title: "Purification via entanglement swapping and conserved entanglement (full text)",
      url: "https://arxiv.org/pdf/quant-ph/9812013",
      publisher: "S. Bose, V. Vedral, P. L. Knight, arXiv:quant-ph/9812013",
      note: "Opened 27 December 2026. Read the full text: swapping two cos θ|HH⟩ + sin θ|VV⟩ pairs gives (cos²θ|HH⟩ ± sin²θ|VV⟩)/N with probability (cos⁴θ + sin⁴θ)/2 each and Bell states Ψ± with probability cos²θ sin²θ each; the unequal-pair forms; and conservation of the average of their measure E_S.",
    },
    {
      title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km (full text)",
      url: "https://arxiv.org/pdf/1508.05949",
      publisher: "B. Hensen et al., R. Hanson (Delft), arXiv:1508.05949 (2015)",
      note: "Opened 27 December 2026. Read the full text: spins 1,280 m apart, heralding on one early and one late photon in different output ports at the middle station projecting onto ψ⁻, success probability about 6.4 × 10⁻⁹ per attempt, 245 trials in 220 hours, S = 2.42 ± 0.20, p = 0.039, heralded-state fidelity 0.92 ± 0.03.",
    },
    {
      title: "Field test of entanglement swapping over 100-km optical fiber with independent 1-GHz-clock sequential time-bin entangled photon-pair sources (full text)",
      url: "https://arxiv.org/pdf/1704.03960",
      publisher: "Q.-C. Sun et al., J.-W. Pan, arXiv:1704.03960 (2017)",
      note: "Opened 27 December 2026. Read the full text: 103 km of coiled, underground and aerial fibre with about 29 dB total loss, 1 GHz clock, beam-splitter Bell measurement identifying only Ψ⁻ (Φ± not distinguishable with linear optics, Ψ⁺ lost to about 40 ns detector recovery), fourfold visibility (73.2 ± 5.6)%, about 3 events per hour.",
    },
    {
      title: "Realization of a multinode quantum network of remote solid-state qubits (full text)",
      url: "https://arxiv.org/pdf/2102.04471",
      publisher: "M. Pompili, S. L. N. Hermans, S. Baier et al., R. Hanson (Delft), arXiv:2102.04471 (2021)",
      note: "Opened 27 December 2026. Read the full text: three NV nodes with a ¹³C memory at Bob, 30 m and 2 m fibre links, swapped fidelity 0.551(13) over all outcomes and 0.587(28) for outcome 00, 4,055 events in about 45 h, link fidelities about 0.81–0.82, memory decay near 1,800 attempts, 450-attempt timeout, feed-forward about 100 µs, GHZ fidelity 0.538(18), no post-selection.",
    },
    {
      title: "Quantum repeaters: From quantum networks to the quantum internet (accepted manuscript)",
      url: "https://par.nsf.gov/servlets/purl/10482889",
      publisher: "K. Azuma, S. E. Economou, D. Elkouss, P. Hilaire, L. Jiang, H.-K. Lo, I. Tzitrin, Reviews of Modern Physics 95, 045006 (2023)",
      note: "Opened 27 December 2026. Read the manuscript sections on entanglement swapping as an extension of teleportation, the classification of repeater generations by probabilistic or deterministic suppression of loss and operation errors, the repeaterless bound −log₂(1 − η) for the pure-loss channel, and Bell-measurement success of 1/2 in ideal linear-optics cases.",
    },
  ],
};
