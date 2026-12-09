import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const flagQubit: DictionaryTerm = {
  slug: "flag-qubit",
  term: "Flag Qubit",
  shortDefinition: "An extra ancilla qubit added to a syndrome-measurement circuit that 'raises a flag' when a single fault on the syndrome ancilla could have spread into a dangerous multi-qubit error on the data, letting small codes be measured fault-tolerantly with very few extra qubits.",
  category: "Error Correction",
  definition: "To measure a stabilizer such as X₁X₂X₃X₄, the usual circuit couples one ancilla to four data qubits in turn. If the ancilla is hit by an error partway through, the remaining couplings copy that error onto several data qubits at once. One fault then becomes two data errors, which a distance-3 code cannot correct. The traditional fixes need many extra qubits: large verified 'cat' states, or whole encoded ancilla blocks. A flag qubit is a cheaper fix. One more qubit is coupled to the syndrome ancilla at carefully chosen moments, so that exactly the dangerous faults flip it. If the flag stays quiet, the syndrome is trusted as usual. If it fires, the circuit knows a spreading fault may have happened and runs a follow-up round that can tell which correction to apply. Chao and Reichardt showed this lets the five-qubit code be tested with only seven qubits in total.",
  technicalDefinition: "A flag gadget adds flag qubits, prepared in |0⟩ (for X-type checks with a |+⟩ syndrome ancilla) and measured in the Z basis, coupled by CNOTs from the syndrome ancilla after the first and before the last data interaction. An X fault on the syndrome ancilla between those two CNOTs propagates both to later data qubits and to the flag, so any single fault that produces a data error of weight greater than one (modulo stabilizers) also flips the flag. When a flag fires, the protocol measures all stabilizers again with unflagged circuits and decodes using a lookup table for the possible 'hook' errors. Chao and Reichardt applied this to distance-3 codes using two ancilla qubits, including the [[5,1,3]] code on seven qubits and the [[15,7,3]] Hamming code protecting seven encoded qubits on 17. Chamberland and Beverland extended flag error correction to codes of arbitrary distance: flag circuits signal when errors resulting from v faults have weight greater than v.",
  analogy: "A courier carrying a sealed bag through several stops. If the seal breaks between stops, the contents could leak at every later stop. A tamper strip checked at two points along the route shows whether the seal broke in the risky stretch, so you know whether to recheck the deliveries.",
  useCases: [
    "Fault-tolerant syndrome measurement for small codes on small devices",
    "Reducing ancilla overhead compared with Shor-style cat-state extraction",
    "Devices with limited qubit connectivity, where large ancilla states are hard to build",
    "Measuring high-weight stabilizers in colour codes and qLDPC codes",
  ],
  relatedTerms: [
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "fault-tolerance", term: "Fault Tolerance" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
    { slug: "stabilizer-generator", term: "Stabilizer Generator" },
    { slug: "five-qubit-code", term: "Five-Qubit Code" },
    { slug: "steane-code", term: "Steane Code" },
  ],
  misconceptions: [
    "A flag does not correct anything by itself. It only signals that a follow-up round and a special decoding table are needed.",
    "A firing flag does not mean the data were damaged. Some flagged faults leave only a harmless single-qubit error.",
    "Flags are not free. They add gates, a measurement and sometimes extra rounds, each of which can fail.",
    "Flags do not replace a good decoder. The decoder must use the flag outcomes, or the extra information is wasted.",
  ],
  comparison: [
    "Flag-based versus Shor-style extraction: Shor-style uses a verified cat state with as many qubits as the check's weight; flags use one or two extra qubits.",
    "Flag-based versus Steane-style extraction: Steane-style uses whole encoded ancilla blocks and transversal CNOTs; flags work with bare ancillas.",
    "Flag qubit versus syndrome ancilla: the syndrome ancilla records the check's value; the flag records whether that recording may have spread an error.",
    "Flags versus careful CNOT ordering: in the surface code, a good ordering makes hook errors harmless; flags handle codes where no ordering suffices.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced for distance 3", value: "Chao and Reichardt (PRL 2018)" },
    { label: "Five-qubit code", value: "7 qubits in total (5 data + 2 ancilla)" },
    { label: "[[15,7,3]] Hamming code", value: "7 encoded qubits on 17 physical qubits" },
    { label: "Arbitrary distance", value: "Chamberland and Beverland (Quantum 2018)" },
  ],
  article: [
    {
      h: "How one fault becomes two errors",
      p: [
        "In the circuit for X₁X₂X₃X₄, the ancilla starts in |+⟩ and acts as the control of four CNOTs, one to each data qubit. An X error on the ancilla is copied to the target of every CNOT that comes after it. If the fault happens before all four CNOTs, it lands on all four data qubits, which is the stabilizer itself and harmless. After the first, it gives X₂X₃X₄, equal to X₁ times the stabilizer, a weight-1 error. But between the second and third CNOTs it gives X₃X₄, and no stabilizer reduces that below weight 2. This 'hook' error is the dangerous one.",
        "A flag qubit coupled to the ancilla by a CNOT after the first data CNOT and another before the last catches exactly this window: an X fault on the ancilla between the two flag CNOTs flips the flag once. Faults outside the window either do not flip it or flip it twice (no net change). The flagged window includes some harmless faults, so a firing flag means 'possibly dangerous', not 'certainly dangerous'.",
      ],
      formula: [
        "Gate order: CNOT(a→1), CNOT(a→f), CNOT(a→2), CNOT(a→3), CNOT(a→f), CNOT(a→4)",
        "X fault on a after CNOT(a→2): data error X₃X₄, flag = 1",
        "Without flags: the same fault gives X₃X₄ and nothing signals it",
      ],
    },
    {
      h: "Where an ancilla X fault lands (weight-4 X check)",
      table: {
        head: ["Fault position on ancilla", "Data error", "Weight (mod stabilizer)", "Flag"],
        rows: [
          ["Before CNOT to qubit 1", "X₁X₂X₃X₄", "0", "0"],
          ["After qubit 1, before first flag CNOT", "X₂X₃X₄", "1", "0"],
          ["After first flag CNOT, before qubit 2", "X₂X₃X₄", "1", "1"],
          ["After qubit 2", "X₃X₄", "2", "1"],
          ["After qubit 3, before second flag CNOT", "X₄", "1", "1"],
          ["After second flag CNOT", "X₄", "1", "0"],
          ["After qubit 4", "none", "0", "0"],
        ],
        caption: "Enumerated by Pauli propagation in Python. The only weight-2 outcome is flagged.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the flag catches every hook",
      setup: "Enumerate a single X fault on the syndrome ancilla at each of the seven positions in the flagged circuit for X₁X₂X₃X₄, and record the data error and flag outcome.",
      steps: [
        "Seven positions, seven outcomes (see the table above)",
        "Exactly one position gives a weight-2 data error (X₃X₄), and the flag fires there",
        "Two other positions also fire the flag but leave only weight-1 errors",
        "With no flag qubit, the X₃X₄ case is indistinguishable from a clean measurement",
      ],
      result: "Every dangerous single fault is flagged, and the cost of a false alarm is only an extra round. That is the guarantee a distance-3 code needs.",
    },
    {
      title: "Qubit counts for the five-qubit code",
      setup: "Compare the qubits needed to measure the five-qubit code's weight-4 stabilizers fault-tolerantly with a flag scheme and with Shor-style extraction using a 4-qubit cat state plus one verification qubit.",
      steps: [
        "Flag scheme (Chao–Reichardt): 5 data + 1 syndrome ancilla + 1 flag = 7 qubits",
        "Shor-style: 5 data + 4 cat-state qubits + 1 verification qubit = 10 qubits",
        "The [[15, 7, 3]] Hamming code with flags: 15 data + 2 = 17 qubits for 7 logical qubits",
      ],
      result: "Flags cut the ancilla overhead to a constant two qubits for these distance-3 codes, which is why they suit early hardware with tens of qubits.",
    },
    {
      title: "Why heavier checks need more care",
      setup: "A weight-6 X check (as in a colour code) is measured with one ancilla and six CNOTs, no flags. List the effective weight of the data error from an ancilla X fault after each CNOT.",
      steps: [
        "After CNOT k, the error lands on the remaining 6 − k qubits: weights 5, 4, 3, 2, 1",
        "Multiplying by the weight-6 stabilizer gives the smaller of w and 6 − w: 1, 2, 3, 2, 1",
        "So one fault can produce an effective weight-3 error",
        "A distance-5 code corrects only 2 errors, so a single fault would already be too much",
      ],
      result: "Higher-weight checks and higher distances need flags that catch more cases, using more flag qubits or more complex patterns. Chamberland and Beverland give conditions and constructions for arbitrary distance: flags must signal whenever v faults cause an error heavier than v.",
    },
    {
      title: "How often does the flag fire?",
      setup: "Each gate, preparation and measurement fails with probability 10⁻³. In the flagged weight-4 circuit, about 7 locations (the ancilla between the flag CNOTs, the two flag CNOTs, flag preparation and measurement) can fire the flag. Estimate how often an extra round is needed. (A rough first-order count.)",
      steps: [
        "Probability of a flag event per check ≈ 7 × 10⁻³ × (fraction of faults that flip the flag, at most 1) ≲ 0.7%",
        "For a code with 4 checks, the chance at least one flags in a round is ≲ 2.8%",
        "Each flagged round triggers one extra unflagged round of 4 checks",
      ],
      result: "At 10⁻³ error rates, follow-up rounds are needed in a few percent of cycles, a small time overhead. At higher error rates flags fire more often, and the time cost of the follow-up rounds grows accordingly.",
    },
  ],
  practice: [
    { q: "What does a flag qubit detect?", a: "That a fault on the syndrome ancilla may have spread into a multi-qubit data error." },
    { q: "Total qubits to test the five-qubit code with flags (Chao–Reichardt)?", a: "7." },
    { q: "Where are the flag CNOTs placed in a weight-4 check?", a: "After the first data CNOT and before the last one." },
    { q: "Which single fault in an unflagged weight-4 check is dangerous?", a: "An X fault on the ancilla between the second and third data CNOTs, giving X₃X₄." },
    { q: "What happens when a flag fires?", a: "The stabilizers are measured again with unflagged circuits and a special lookup table is used." },
    { q: "Who extended flags to arbitrary distance?", a: "Chamberland and Beverland." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
  ],
  sources: [
    { label: "R. Chao and B. W. Reichardt, “Quantum error correction with only two extra qubits”, Phys. Rev. Lett. 121, 050502 (2018)", note: "arXiv abstract page opened 9 December 2026. Source of the 7-qubit and 17-qubit figures.", href: "https://arxiv.org/abs/1705.02329" },
    { label: "C. Chamberland and M. E. Beverland, “Flag fault-tolerant error correction with arbitrary distance codes”, Quantum 2, 53 (2018)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1708.02246" },
    { label: "QuantumAtlas worked-example check", note: "Fault propagation tables enumerated in Python on 9 December 2026." },
  ],
};
