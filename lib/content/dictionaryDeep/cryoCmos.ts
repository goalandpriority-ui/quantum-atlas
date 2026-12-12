import type { DictionaryTerm } from "../dictionary";

// Arithmetic recomputed on 8 Dec 2026. Power budgets in the examples are illustrative.
export const cryoCmos: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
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
          ["Leakage current", "Very low", "Lower static power; charge can even be stored on floating gates"],
          ["Subthreshold slope", "Steeper", "Higher on/off current ratio for digital logic"],
          ["Device mismatch", "Reported to get worse", "Calibration and larger devices for analogue parts"],
          ["Simulation models", "No standard cryogenic models for commercial processes", "Designers adapt and re-characterise models at 4 K"],
        ],
        caption: "Trends as reported by Patra et al. (2018), and for leakage by Pauka et al. (2019); details depend on the process.",
      },
    },
    {
      h: "What has been built",
      list: [
        "Intel's Horse Ridge (announced December 2019), a control chip designed to operate at about 4 K for silicon spin and superconducting qubit systems.",
        "A 28 nm cryogenic CMOS pulse modulator for transmon control using under 2 mW, from Bardin and colleagues (2019).",
        "A chip of about 100,000 transistors operating near 100 mK to control many qubit gate electrodes, from Pauka, Reilly and colleagues (2019).",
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
    { q: "What happens to transistor leakage at 4 K?", a: "It becomes very low, low enough that one design stores charge on floating gates near 100 mK." },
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
    { label: "B. Patra, R. M. Incandela, J. P. G. van Dijk et al. (incl. E. Charbon), “Cryo-CMOS circuits and systems for quantum computing applications”, IEEE Journal of Solid-State Circuits 53, 309 (2018), TU Delft repository copy", note: "Opened 12 Dec 2026. At 4 K: higher mobility, higher threshold voltage, steeper subthreshold slope; mismatch reported to deteriorate; no standard cryogenic models for commercial processes.", href: "https://pure.tudelft.nl/ws/portalfiles/portal/45181608/26955419_08036394.pdf" },
    { label: "J. C. Bardin, E. Jeffrey, E. Lucero et al., “A 28nm bulk-CMOS 4-to-8GHz <2mW cryogenic pulse modulator for scalable quantum computing”, arXiv:1902.10864 (ISSCC 2019)", note: "Opened 12 Dec 2026. Cryogenic CMOS circuit optimised for transmon control, validated in quantum control experiments.", href: "https://arxiv.org/abs/1902.10864" },
    { label: "S. J. Pauka, K. Das, R. Kalra et al., “A cryogenic interface for controlling many qubits”, arXiv:1912.01299 (2019)", note: "Opened 12 Dec 2026. About 100,000 transistors operating near 100 mK, using the low leakage of cold transistors to store charge on floating gates.", href: "https://arxiv.org/abs/1912.01299" },
    { label: "Intel news release, “Intel introduces ‘Horse Ridge’ to enable commercially viable quantum computers” (9 December 2019)", note: "Opened 12 Dec 2026. A mixed-signal control chip in Intel 22FFL, designed to operate at about 4 kelvin, for silicon spin and superconducting qubit systems.", href: "https://download.intel.com/newsroom/2021/archive/2019-12-09-news-intel-introduces-horse-ridge-enable-commercially-viable-quantum-computers.pdf" },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed on 8 December 2026; budgets are illustrative." },
  ],
};
