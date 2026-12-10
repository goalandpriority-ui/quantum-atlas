import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026. Company figures are the companies' own published plans.
export const quantumRoadmap: DictionaryTerm = {
  slug: "quantum-roadmap",
  term: "Quantum Roadmap",
  shortDefinition: "A company's published plan for future quantum hardware: which systems it intends to build, in which year, with how many physical or logical qubits and how many operations. Roadmaps are statements of intent, not results, and the companies say so on the pages themselves. Reading one well means checking what kind of qubit and what kind of operation each number counts, and what error rate it would take for the promised system to work.",
  category: "Industry & Era",
  definition: "Quantum hardware companies publish roadmaps to show customers, investors and researchers where they are heading. A typical roadmap lists named systems by year and attaches a few numbers to each: physical qubit count, gate fidelity, logical qubit count, logical error rate, or the number of operations a circuit can contain. As of 10 December 2026, IBM's roadmap page plans Starling, which it calls the first fault-tolerant quantum computer, for 2029 with 200 qubits running 100 million gates, and Blue Jay with 2,000 qubits and 1 billion gates for 2033 and beyond. IonQ's roadmap page lists 2 million physical qubits and 80,000 logical qubits by 2030. Quantinuum's roadmaps page names Helios as its current system, Sol as planned for 2027 and Apollo, described as universal and fully fault-tolerant, as planned for 2029. All three pages carry disclaimers: IBM says its roadmap represents current intent and is subject to change or withdrawal; Quantinuum says its roadmaps are not a commitment to deliver any feature by any date. A roadmap is therefore a source for what a company claims it will try to do. It does not show what has been achieved, and numbers from different companies often count different things, so they cannot be ranked directly.",
  technicalDefinition: "Useful checks when reading a roadmap: (1) qubit type — physical, logical, or 'programmable' qubits; (2) operation type — physical two-qubit gates or logical gates, and whether a count is per circuit or in total; (3) implied error budget — for G logical operations and target success probability S, a per-operation logical error p_L ≲ −ln S / G; (4) implied overhead — physical qubits per logical qubit, compared with a code model such as the surface-code estimate p_L = 0.1 (p/0.01)^{(d+1)/2} with 2(d+1)² qubits per logical qubit (Katabarwa et al.); (5) growth rate — the yearly factor (N₂/N₁)^{1/(t₂−t₁)} needed to meet the plan.",
  analogy: "A builder's brochure for an apartment block still under construction. It tells you the planned floors, the planned amenities and the planned date, and it is useful for planning, but you would not count the swimming pool as existing until it is filled. You would also check whether 'area' means carpet area or built-up area before comparing two brochures.",
  useCases: [
    "Understanding where hardware vendors say they are heading and on what timescale",
    "Translating announced operation counts into the error rates they require",
    "Comparing plans across companies after converting to common units",
    "Following up later: checking whether a planned system appeared on time",
  ],
  relatedTerms: [
    { slug: "fault-tolerant-quantum-computer", term: "Fault-Tolerant Quantum Computer" },
    { slug: "early-fault-tolerance", term: "Early Fault Tolerance" },
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "quantum-advantage", term: "Quantum Advantage" },
    { slug: "resource-estimation", term: "Resource Estimation" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "A roadmap date is not a delivery date. The companies' own pages state that plans may change.",
    "Qubit counts from different roadmaps are not comparable without knowing whether they are physical or logical, and at what error rate.",
    "A larger logical qubit count does not by itself mean a more capable machine; the logical error rate and the number of operations matter as much.",
    "A roadmap does not show which problems the machine will solve better than classical computers. Statements about advantage are claims to be tested.",
  ],
  comparison: [
    "Roadmap vs resource estimate: a roadmap says what a company plans to build; a resource estimate says what a given algorithm would need.",
    "Physical-qubit targets vs logical-qubit targets: physical counts describe hardware scale; logical counts describe usable protected qubits and depend on the code and error rate.",
    "Gate count per circuit vs fault-tolerant operations: IBM's near-term numbers count gates in circuits on today's processors; its Starling and Blue Jay numbers describe fault-tolerant machines.",
    "Roadmap vs peer-reviewed result: a result reports a measured performance; a roadmap describes a target.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "IBM Starling (plan)", value: "2029: 200 qubits, 100 million gates; described by IBM as its first fault-tolerant quantum computer" },
    { label: "IBM Blue Jay (plan)", value: "2033+: 2,000 qubits, 1 billion gates" },
    { label: "IonQ (plan)", value: "2030: 2,000,000 physical and 80,000 logical qubits" },
    { label: "Quantinuum (plan)", value: "Sol 2027; Apollo, universal and fully fault-tolerant, 2029" },
    { label: "Error budget for 10⁸ operations", value: "≈ 1.05 × 10⁻⁹ per operation for 90% success (QuantumAtlas calculation)" },
  ],
  article: [
    {
      h: "What three roadmaps say (as published)",
      p: [
        "IBM's roadmap page, opened on 10 December 2026, lists milestones by year. For 2026 it says the community will demonstrate the first examples of quantum advantage using IBM hardware with high-performance computing, that its Nighthawk processor will run circuits with 7,500 gates in up to three 120-qubit modules, and that it will prototype a real-time error-correction decoder and show, in the Kookaburra processor, a module combining a logical processing unit with a quantum memory. For 2028 it lists circuits of up to 15,000 gates on up to 1,080 qubits, a prototype instruction set for fault-tolerant computing, and demonstrations of multiple modules and magic-state distillation. It then plans Starling for 2029 with 200 qubits running 100 million gates, and Blue Jay, 2,000 qubits and 1 billion gates, for 2033 and beyond. IBM's technology page adds that a new low-loss wiring layer is being developed for the long-range connections its qLDPC error-correcting code needs.",
        "IonQ's roadmap page gives a year-by-year table. It lists 36+ physical qubits at 99.6% physical fidelity for 2024 and 64–100+ at 99.9% for 2025. From 2026 it adds logical qubits: 12 logical qubits with 100–256+ physical qubits at 99.99% in 2026; 800 logical from 10,000 physical in 2027; 1,600 from 20,000 in 2028; 8,000 from 200,000 in 2029; and 80,000 logical from 2,000,000 physical in 2030. The table gives a logical error target of below 10⁻⁷ for 2026–2028 and is printed as '<1.00^-12' for 2029–2030, which we read as below 10⁻¹². The page does not name the error-correcting code.",
        "Quantinuum's roadmaps page names Helios as its system today, Sol as planned for 2027, and Apollo, described as a universal, fully fault-tolerant quantum computer, as planned for 2029. The page opened for this entry gives no qubit counts for Sol or Apollo.",
      ],
      table: {
        head: ["Company", "Planned system / year", "Stated numbers", "Counts"],
        rows: [
          ["IBM", "Nighthawk, 2026", "7,500 gates; up to three 120-qubit modules", "Gates per circuit"],
          ["IBM", "2028 milestone", "15,000 gates on up to 1,080 qubits", "Gates per circuit"],
          ["IBM", "Starling, 2029", "200 qubits, 100 million gates", "Fault-tolerant machine (page does not say logical)"],
          ["IBM", "Blue Jay, 2033+", "2,000 qubits, 1 billion gates", "Fault-tolerant machine (page does not say logical)"],
          ["IonQ", "2027", "10,000 physical / 800 logical; < 10⁻⁷", "Both"],
          ["IonQ", "2030", "2,000,000 physical / 80,000 logical; < 10⁻¹²", "Both"],
          ["Quantinuum", "Sol 2027; Apollo 2029", "No counts on the page opened", "—"],
        ],
        caption: "Company plans as stated on their official pages, opened 10 December 2026. These are claims and intentions, not achieved results.",
      },
    },
    {
      h: "How to read a roadmap number",
      p: [
        "First ask what is being counted. IBM's 2026 and 2028 gate counts describe circuits on today's style of processor, without full error correction; Starling's 100 million gates belong to a machine IBM calls fault-tolerant; the roadmap page does not use the word 'logical' for these qubits, but a fault-tolerant computer runs its algorithm on error-corrected qubits, so these are best read as protected operations. A physical 7,500-gate circuit and a logical 100-million-gate computation are different kinds of objects, so the jump from one to the other is not a simple growth curve.",
        "Second, work out the error rate the number implies. If a computation has G logical operations and should succeed with probability S, the per-operation logical error must be about −ln S / G or less. For 10⁸ operations and 90% success that is 1.05 × 10⁻⁹; for 10⁹ it is 1.05 × 10⁻¹⁰. A roadmap that promises a gate count is implicitly promising this error rate.",
        "Third, compare the qubit ratio with a code model. A physical-to-logical ratio far below what a surface code would need at the stated physical error rate implies a code with higher encoding rate (such as the qLDPC codes IBM mentions), different assumptions, or both. The ratio does not settle which; it tells you what question to ask.",
        "Finally, look at the implied growth. Plans that multiply qubit counts by large factors every year assume engineering progress, such as scale-independent error rates, that early fault-tolerance models show is not automatic.",
      ],
      formula: ["p_L ≲ −ln S / G", "yearly factor = (N₂/N₁)^{1/(t₂ − t₁)}"],
    },
    {
      h: "Why roadmaps matter, and their limits",
      p: [
        "Roadmaps give the field shared targets and give users a sense of when to start preparing software and skills. For readers they are also a useful record: comparing an old roadmap with what was later delivered shows how reliable a company's plans have been. QuantumAtlas does not rank companies by their roadmaps and does not offer investment views. The pages quoted here were opened on the date shown, and companies update them, so the current versions may differ.",
        "A careful reader keeps three columns apart: what was measured and published, what the company says it will do, and what independent analysis says would be needed. This entry deals only with the second and third.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The error rate behind '100 million gates'",
      setup: "IBM plans Starling to run 100 million gates and Blue Jay 1 billion. If each logical operation fails independently with probability p, what p allows success probability S = 0.9 or 0.5?",
      steps: [
        "Success ≈ e^{−pG}, so p ≈ −ln S / G.",
        "G = 10⁸, S = 0.9: p ≈ 0.1054/10⁸ = 1.05 × 10⁻⁹.",
        "G = 10⁸, S = 0.5: p ≈ 0.693/10⁸ = 6.9 × 10⁻⁹.",
        "G = 10⁹, S = 0.9: p ≈ 1.05 × 10⁻¹⁰; S = 0.5: 6.9 × 10⁻¹⁰.",
        "Read as error-corrected operations, these are error rates per operation far below any physical gate, so the plan depends on error correction working at scale.",
      ],
      result: "A 10× larger gate count needs a 10× lower logical error rate per operation. (QuantumAtlas calculation; assumes independent failures.)",
    },
    {
      title: "Physical-to-logical ratios in IonQ's table",
      setup: "From IonQ's roadmap: 10,000/800 (2027), 20,000/1,600 (2028), 200,000/8,000 (2029), 2,000,000/80,000 (2030), with 99.99% physical fidelity, i.e. p ≈ 10⁻⁴. Compare with the surface-code model p_L = 0.1 (p/0.01)^{(d+1)/2}, 2(d+1)² qubits per logical qubit.",
      steps: [
        "IonQ ratios: 12.5, 12.5, 25, 25 physical per logical.",
        "Surface-code model at p = 10⁻⁴: target 10⁻⁷ needs d = 7 → 2 × 8² = 128 per logical.",
        "Target 10⁻¹² needs d = 11 → 2 × 12² = 288 per logical.",
        "IonQ's ratios are about 10× lower than this surface-code estimate.",
        "So the plan implies a higher-rate code, other assumptions, or both; the page does not say which code it uses.",
      ],
      result: "The comparison does not show the plan is wrong; it shows it cannot be met with the simple surface-code model and points to the question to ask. (QuantumAtlas calculation.)",
    },
    {
      title: "Growth rates implied by the plans",
      setup: "Compute the yearly multiplication factor for IonQ's physical qubits from 36 (2024) to 2,000,000 (2030) and from 10,000 (2027) to 2,000,000 (2030).",
      steps: [
        "2024 → 2030: (2,000,000/36)^{1/6} = 55,556^{1/6} ≈ 6.2 per year.",
        "2027 → 2030: (200)^{1/3} ≈ 5.8 per year.",
        "For comparison, IBM's physical circuit size on the same page doubles from 7,500 gates (2026) to 15,000 (2028), about 1.4× per year.",
        "These numbers measure different things (qubits vs gates), so they show how ambitious each plan is, not which is better.",
      ],
      result: "Meeting IonQ's plan needs roughly a sixfold increase in physical qubits every year for six years. (QuantumAtlas calculation on published figures.)",
    },
  ],
  practice: [
    { q: "Which year and figures does IBM give for Starling?", a: "2029, 200 qubits running 100 million gates (company plan)." },
    { q: "What logical error per operation is needed for 10⁸ operations at 90% success?", a: "About 1.05 × 10⁻⁹." },
    { q: "Why can't IBM's 7,500-gate figure be compared directly with its 100-million-gate figure?", a: "The first counts gates in circuits on a pre-fault-tolerant processor; the second describes a fault-tolerant machine running error-corrected operations." },
    { q: "What physical-to-logical ratio does IonQ's 2030 target imply?", a: "2,000,000 / 80,000 = 25 physical qubits per logical qubit." },
    { q: "What do the roadmap pages themselves say about their dates?", a: "IBM says its roadmap is current intent, subject to change or withdrawal; Quantinuum says its roadmaps are not a commitment to deliver by any date." },
  ],
  tryIt: [
    { label: "Fault-tolerant quantum computer", href: "/dictionary/fault-tolerant-quantum-computer" },
    { label: "Early fault tolerance", href: "/dictionary/early-fault-tolerance" },
    { label: "Resource estimation", href: "/dictionary/resource-estimation" },
  ],
  sources: [
    {
      label: "IBM, Quantum Roadmap (IBM Technology Atlas)",
      note: "Official page opened 10 December 2026. 2026 Nighthawk 7,500 gates in up to three 120-qubit modules, Kookaburra, 2028 15,000 gates on up to 1,080 qubits, Starling 2029 (200 qubits, 100 million gates), Blue Jay 2033+ (2,000 qubits, 1 billion gates), 'current intent' disclaimer.",
      href: "https://www.ibm.com/roadmaps/quantum/",
    },
    {
      label: "IBM Quantum, Technology",
      note: "Official page opened 10 December 2026. Path to Starling (100 million operations on 200 qubits by 2029), low-loss wiring layer for the qLDPC code.",
      href: "https://www.ibm.com/quantum/technology",
    },
    {
      label: "IonQ, Roadmap",
      note: "Official page opened 10 December 2026. Year-by-year physical and logical qubit counts, physical fidelities, logical error targets, 2030 target of 2 million physical and 80,000 logical qubits.",
      href: "https://ionq.com/roadmap",
    },
    {
      label: "Quantinuum, Roadmaps",
      note: "Official page opened 10 December 2026. Helios today, Sol planned for 2027, Apollo (universal, fully fault-tolerant) planned for 2029, forward-looking-statement disclaimer.",
      href: "https://www.quantinuum.com/company/roadmaps",
    },
    {
      label: "Katabarwa, Gratsea, Caesura and Johnson, Early fault-tolerant quantum computing, arXiv:2311.14814",
      note: "arXiv abstract page and PDF opened 10 December 2026. Surface-code model p_L = 0.1 (p/0.01)^{(d+1)/2} and 2(d+1)² qubits per logical qubit, used for the ratio comparison.",
      href: "https://arxiv.org/abs/2311.14814",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Error budgets for 10⁸ and 10⁹ operations, surface-code ratios at p = 10⁻⁴ and implied growth factors, computed with NumPy on 10 December 2026.",
    },
  ],
};
