import type { DictionaryTerm } from "../dictionary";

// Arithmetic recomputed on 8 Dec 2026. Power budgets in the examples are illustrative.
export const cryoCmos: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Control electronics moved into the cold",
      p: [
        "Cryo-CMOS means standard silicon chip technology (CMOS) designed to operate at cryogenic temperatures, usually around 4 kelvin, close to the qubits it controls. Today most superconducting and spin-qubit systems generate control signals with room-temperature electronics and send them down through coaxial cables, several per qubit. That works for hundreds of qubits but not for millions: the cables, their heat load and the space they take become impossible. Putting some of the electronics inside the cryostat cuts the number of wires and the delay of feedback loops.",
        "The difficulty is heat. Every watt dissipated at 4 K must be removed by the cryostat, which has a limited cooling budget, and colder stages have far less. Cryo-CMOS design is therefore a balance between what is gained by fewer wires and what is lost by dissipating power close to the qubits.",
      ],
    },
    {
      h: "How CMOS behaves at 4 K",
      table: {
        head: ["Effect", "Change from room temperature", "Design consequence"],
        rows: [
          ["Threshold voltage", "Increases", "Needs adjusted supply voltages or device choices"],
          ["Carrier mobility", "Increases", "Faster transistors, partly offsetting the threshold shift"],
          ["Leakage current", "Falls sharply", "Lower static power"],
          ["Subthreshold slope", "Steeper (saturates below some temperature)", "Better switching, enables lower voltages"],
          ["Device mismatch", "Often worse", "Calibration and larger devices for analogue parts"],
          ["Simulation models", "Room-temperature models fail", "Foundry models must be re-characterised at 4 K"],
        ],
        caption: "General trends reported in cryo-CMOS literature (cited from memory); details depend on the process.",
      },
    },
    {
      h: "What has been built",
      list: [
        "Intel's Horse Ridge controllers (from 2019) for spin qubits, operating at about 3–4 K (cited from memory).",
        "Google's cryo-CMOS controller for transmon qubits, reported in 2019 (cited from memory).",
        "Microsoft's Gooseberry and related cryo-CMOS work for its quantum programme (cited from memory).",
        "Research chips from groups in Delft, EPFL and elsewhere for multiplexed readout and control.",
        "For spin qubits made in silicon, there is a further goal: integrating qubits and control on the same chip, possible if qubits can work at around 1 K (“hot” qubits).",
      ],
    },
    {
      h: "Alternatives and complements",
      p: [
        "Multiplexing (frequency or time) lets one line serve several qubits. Superconducting digital logic (single flux quantum, SFQ) dissipates very little power and can run at the coldest stages. Photonic links can replace copper cables to carry signals into the cryostat. Large systems will probably combine several of these approaches.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The heat budget per qubit",
      setup: "Assume the 4 K stage can absorb 1.5 W (an illustrative value; it depends on the cryostat) and the system has 1,000 qubits.",
      steps: [
        "Budget per qubit: 1.5 W / 1,000 = 1.5 mW",
        "If a controller uses 20 mW per qubit: 1.5 W / 20 mW = 75 qubits",
      ],
      result: "A controller must dissipate only a few milliwatts or less per qubit to be useful at scale, which is a hard target for analogue microwave generation.",
    },
    {
      title: "Dynamic power of digital logic",
      setup: "Switching power P = C V² f for an effective capacitance C = 1 pF switching at f = 1 GHz with V = 0.8 V.",
      steps: [
        "P = 10⁻¹² × 0.8² × 10⁹",
        "P ≈ 0.64 mW",
      ],
      result: "Lowering the supply voltage pays off quadratically, which is one reason designers exploit the steeper subthreshold slope at low temperature.",
    },
    {
      title: "Data rates without cryo-CMOS",
      setup: "Each qubit is driven by a waveform generator at 1 gigasample per second with 14-bit resolution, for 1,000 qubits.",
      steps: [
        "Per qubit: 14 Gbit/s",
        "Total: 14,000 Gbit/s = 14 Tbit/s",
      ],
      result: "Moving waveform generation into the cryostat replaces this raw stream with compact digital commands, reducing what must cross the temperature stages.",
    },
  ],
  practice: [
    { q: "At what temperature does cryo-CMOS usually operate?", a: "Around 4 K." },
    { q: "Why not put the control electronics at the coldest stage?", a: "The cooling power there is tiny, so dissipated heat would warm the qubits." },
    { q: "What happens to transistor leakage at 4 K?", a: "It falls sharply." },
    { q: "Name one alternative to cryo-CMOS for reducing wiring.", a: "Multiplexing, SFQ superconducting logic, or photonic links." },
    { q: "If V is halved in P = C V² f, how does power change?", a: "It falls by four times." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Dictionary: dilution refrigerator", href: "/dictionary/dilution-refrigerator" },
    { label: "Dictionary: spin qubit", href: "/dictionary/spin-qubit" },
  ],
  sources: [
    { label: "E. Charbon et al., “Cryo-CMOS for quantum computing” (IEDM 2016)", note: "Cited from memory." },
    { label: "J. C. Bardin et al., “Design and characterization of a 28-nm bulk-CMOS cryogenic quantum controller” (2019)", note: "Google. Cited from memory." },
    { label: "B. Patra et al., cryo-CMOS controller for spin qubits (Intel Horse Ridge, 2020)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed on 8 December 2026; budgets are illustrative." },
  ],
};
