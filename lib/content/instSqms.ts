import type { Programme } from "./programmeTypes";

export const sqmsInstitution: Programme = {
  slug: "fermilab-sqms-center",
  name: "Fermilab and the SQMS Center",
  shortName: "SQMS",
  country: "United States",
  tagline: "The superconducting quantum materials and systems center hosted by Fermilab: cavities, qudits, coherence records, a 100-qudit processor plan and the limits of what is public.",
  metaDescription:
    "The Superconducting Quantum Materials and Systems Center (SQMS) at Fermilab: renewed with $125 million in November 2025, SRF cavity qudits, 43 partners, coherence results, goals for a 100-plus-qudit processor and how to study or work there.",
  summary:
    "The Superconducting Quantum Materials and Systems Center, SQMS, is one of five National Quantum Information Science Research Centers funded by the US Department of Energy. It is hosted by Fermilab and was renewed in November 2025 with $125 million over five years. This page uses the department's and Fermilab's own announcements, partner pages and a physics magazine interview to explain what the center does, how it is structured, what it has reported and where the public record stops.",
  snapshot: [
    { label: "Host", value: "Fermi National Accelerator Laboratory, a Department of Energy national laboratory" },
    { label: "Renewal", value: "$125 million over five years from 2025, with $25 million in the first year; later years depend on appropriations" },
    { label: "First award", value: "$115 million over five years announced in 2020, plus $8 million in matching contributions from partners" },
    { label: "Director", value: "Anna Grassellino, with Akshay Murthy as deputy director" },
    { label: "Partners", value: "More than 300 experts from 43 partner institutions named in the 2025 release" },
    { label: "Core idea", value: "Build quantum devices on superconducting radio-frequency (SRF) cavities developed for particle accelerators" },
    { label: "Stated targets", value: "10 ms coherence in chip-based transmons; a 100-plus-qudit SRF processor, described as roughly 500 qubits in one refrigerator" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "SQMS is the Fermilab-hosted member of a group of five US national quantum research centers. The five were created in 2020 under the National Quantum Initiative Act of 2018 and renewed together in November 2025. Fermilab is best known as a particle physics laboratory near Chicago, so a quantum computing center there may look odd at first. The explanation is the technology: the center builds on superconducting cavities that the laboratory developed for particle accelerators.",
        "This page is built from documents that were opened and read: the Department of Energy announcement of the renewals, Fermilab's November 2025 press release, Fermilab features on qubit performance and on a new partner, Northwestern University's 2020 announcement of the original award, the center's own people page, and a Physics World interview with the center's director. Several were read as search excerpts, which the sources list says.",
        "The page does not rank SQMS against the other four centers or against companies, because no source compares them on a common measure. It does not give coherence numbers beyond those the sources print. The 2025 press release, for example, says SQMS has reached world-leading coherence times but gives no number for past results and only a target for the future, and this page repeats that limit instead of filling the gap from memory.",
        "A note on terms. Coherence time is how long a qubit keeps its quantum state, and it is the single most watched number in superconducting hardware. A qudit is a quantum unit with more than two levels. A cavity is a metal enclosure that traps microwave light. These terms are explained below. If you prefer to start with the national picture, the page on the United States programme on this site covers the law, the funding agencies and the export rules.",
      ],
    },
    {
      heading: "From accelerator cavities to quantum devices",
      body: [
        "Particle accelerators use superconducting radio-frequency cavities, called SRF cavities, to push particles to high energy. A cavity is a hollow metal structure, often made of niobium, that stores electromagnetic energy at microwave frequencies. When cooled to a few kelvin, niobium becomes superconducting and the cavity can hold energy for an extremely long time with almost no loss. A measure of that ability is the quality factor, and accelerator cavities have among the highest ever made.",
        "That property is also what a quantum device wants. A quantum state stored in the electromagnetic modes of a cavity can last long, because the cavity loses little energy. The center's 2020 announcement by Northwestern said its aim was to build and deploy a beyond-state-of-the-art quantum computer based on this accelerator technology, and said the heart of the research is quantum coherence, the length of time a qubit can retain information. A later Physics World interview quotes the director saying the goal is to tackle one of the biggest cross-cutting challenges in quantum information science, decoherence in superconducting quantum devices.",
        "The Fermilab press release of November 2025 describes the center's platform as three-dimensional cavity based and qudit based. A qudit uses many energy levels of one cavity mode instead of two levels of a qubit. The release says a 100-qudit processor would be equivalent to roughly 500 qubits in one dilution refrigerator, which is the center's own comparison. The conversion depends on how many levels each qudit uses and how many can be controlled reliably, and the release does not show the working, so this page treats it as a stated goal, not a proven equivalence.",
        "Why this approach matters: most superconducting processors, such as those of IBM and Google, are built from flat chips with tiny circuits called transmons. SQMS works on both routes. It works on improving chip-based transmons through better materials, and it works on cavity-based devices. That dual approach is unusual for a single center, and it means readers should keep the two routes apart when they read results.",
      ],
    },
    {
      heading: "History and funding: $115 million, then $125 million",
      body: [
        "The Department of Energy announced the five centers in 2020. Northwestern University's announcement says SQMS would receive a planned $115 million over five years from the department, with an additional $8 million in matching contributions from center partners. It named Anna Grassellino of Fermilab as director.",
        "In November 2025 the department renewed all five centers. Its announcement says the total is $625 million for awards lasting up to five years, with $125 million in fiscal year 2025 dollars and out-year funding depending on congressional appropriations. Fermilab's release says SQMS itself gets $125 million over five years starting in 2025, with $25 million in the first year. The two numbers are consistent: five centers at $25 million each in the first year gives $125 million, and five centers at $125 million each over five years gives $625 million. That arithmetic is this page's own.",
        "The department's announcement carries an important caution. It says selection for award negotiations is not a commitment to issue an award or provide funding, and the department may cancel negotiations and rescind a selection before funds are issued. Fermilab's release says later funding depends on congressional appropriations. So the figure of $125 million is a planned total and not money in the bank. Readers should not assume that every year will be funded at $25 million.",
        "Some news sites, and the Physics World interview, mention turbulence around US science funding generally. This page does not assess that. It notes only that the planned amounts are contingent by the terms of the announcements.",
      ],
      bullets: [
        "2020: planned $115 million over five years, plus $8 million partner matching.",
        "November 2025: planned $125 million over five years, $25 million in year one.",
        "Out-year money depends on congressional appropriations.",
        "The figures are plans, not payments received.",
      ],
    },
    {
      heading: "Who runs it and who is in it",
      body: [
        "Anna Grassellino is the SQMS center director, and Akshay Murthy is deputy director. The 2025 release names Young-Kee Kim as interim director of Fermilab. The sources do not describe how decisions are made inside the center beyond these roles.",
        "The 2025 release says the center brings together more than 300 experts from 43 partner institutions. It names them: universities such as Northwestern, Stanford, Rutgers, Johns Hopkins, New York University, the University of Maryland and the University of Colorado Boulder; laboratories such as Ames, Lawrence Livermore, NASA Ames, NIST and the UK's National Physical Laboratory; international institutions such as DESY in Germany, INFN in Italy, Aalto University in Finland and the Universities of Glasgow, Pisa, Toronto and Waterloo; and companies such as IBM, Rigetti, Applied Materials, Bluefors, Infleqtion, Kyocera, Lockheed Martin, Maybell Quantum Industries, NVIDIA and Quantum Machines.",
        "The range of partners is wide. It includes superconducting hardware makers, makers of refrigeration and control electronics, a chip equipment company and a defence contractor. It also includes university groups in theory and materials. For a center whose problem is materials and systems integration, that mix makes sense.",
        "The number of partners has grown. An earlier Fermilab item, when Rutgers University joined, said Rutgers was joining 19 other contributing partners representing national labs, academia and industry. The same item describes an onboarding process for new partners. The 2025 figure of 43 is not directly comparable, since it may count differently, for example including all named collaborators, so this page notes the change without drawing a conclusion.",
        "The center also set up what it calls the first national Nanofabrication Taskforce, which brings together qubit fabrication experts from Fermilab, NIST, Northwestern and Rigetti Computing, according to its people page. That is a concrete example of cross-institution organisation.",
      ],
    },
    {
      heading: "Coherence: what has been reported",
      body: [
        "The center's most cited results concern coherence of superconducting qubits. A Fermilab feature from May 2024 says researchers at SQMS achieved reproducible improvements in transmon qubit lifetimes with record values of 0.6 milliseconds. The feature explains that the team systematically studied different oxides and deposition techniques, and describes a qubit made with native niobium oxide compared with tantalum and gold capping layers that prevent regrowth of the oxide.",
                "The 2025 release says the center has achieved world-leading coherence times and developed building blocks for its cavity-based platforms. It gives no number. Its only numeric target is 10 milliseconds of coherence in chip-based transmons, which is more than an order of magnitude beyond the 0.6 milliseconds reported in 2024. That is this page's comparison of two numbers from two documents.",
        "A different centre, Brookhaven's C2QA, reports coherence exceeding one millisecond for superconducting transmon qubits, described by Brookhaven as the longest ever reported. That sits alongside the 0.6 milliseconds above and shows that different groups report different best values, with different definitions and devices. See the C2QA page on this site. When two centers each report a record, the sensible response is to ask what exactly was measured and on what device.",
      ],
    },
    {
      heading: "The three goals for the next five years",
      body: [
        "The November 2025 release lists three thrusts for the next phase. The first is chip-based materials and device breakthroughs: higher coherence superconducting devices, with the 10 millisecond transmon goal. The release says new materials and fabrication methods will be pursued to deliver progressively higher coherence devices for cavity-based computing, communication and sensing.",
        "The second is a 100-plus-qudit SRF quantum processor at Fermilab: a cavity-based prototype with 100 qudits, described as equivalent to roughly 500 qubits, in a single dilution refrigerator. It will be built with partners such as Quantum Machines and aims for higher connectivity and reduced control complexity. A prototype nine-cell SRF cavity-qubit system is already installed in a dilution refrigerator at Fermilab, according to a photo caption in the release.",
        "The third is the first scalable quantum data center unit: cavity-based links between multiple IBM quantum networking units, together with an energy-efficient liquid-helium cryoplant solution developed with Maybell Quantum Industries. A quantum data center, in the center's usage, is a facility in which several quantum processors are linked so that they can work together. The IBM director quoted in the release says the work complements IBM's efforts to scale quantum computing and that IBM aims to entangle two separated cryogenic quantum computers within five years.",
        "A caution on all three: they are goals stated in a press release at the time of renewal. None comes with a date for completion inside the five years, and none comes with a quantity that can be checked later, other than the 10 millisecond and 100-qudit figures. The next test will be reports from the center on progress toward these numbers.",
      ],
    },
    {
      heading: "Qudits, cavities and refrigerators in plain language",
      body: [
        "A qubit has two levels, written zero and one. A qudit has more, for example d levels. A cavity mode behaves like a quantum harmonic oscillator whose energy levels are evenly spaced, so a single cavity can in principle store many levels. Control is done by coupling the cavity to a small superconducting circuit, often a transmon, which acts as a switch that can add or remove energy in a controlled way.",
        "Why bother? More levels per device means fewer devices for a given amount of information, which can reduce wiring and hardware overhead. The difficulty is control. Operating on many levels of an oscillator requires precise pulses, and errors can spread across levels. The center's release says the 100-qudit design aims for reduced control complexity, which is the right problem to be addressing.",
        "A dilution refrigerator is the machine that cools the chip to about ten millikelvin, colder than outer space. It is the most visible piece of equipment in a superconducting lab. The release names a single refrigerator as the target for the 100-qudit processor, which tells you that scale is being measured against what one machine can hold. Companies such as Bluefors and Maybell Quantum Industries, both named as partners, make this equipment.",
        "The data center idea adds a networking layer. Two cryostats can be linked by cavity-based connections, which in principle lets a bigger system be built from modules. This theme also appears in Brookhaven's C2QA, which proposes a modular architecture, and in Argonne's Q-NEXT, which works on interconnects. Reading the three together shows that modularity is a shared direction in the US program.",
        "This background is general knowledge and not a claim about SQMS results. The center's own statements are attributed above.",
      ],
    },
    {
      heading: "Sensing and science goals",
      body: [
        "SQMS is often described as a computing center, but the November 2025 release says it is also a sensing center. It says the center has produced record sensitivities in quantum sensing and novel methods for dark-matter searches and precision measurements. The science goals listed include quantum-sensing searches for dark matter and gravitational waves, precision magnetometry, fundamental tests of quantum mechanics and simulations relevant to high-energy and condensed-matter physics.",
        "The connection to a particle physics laboratory is natural here. Dark matter searches use extremely sensitive detectors, and a cavity that holds a quantum state for a long time can be a sensitive detector of weak signals. Fermilab has a long record in such experiments. The release does not give numerical sensitivities, so this page does not either.",
        "A caution: record sensitivity is a claim that needs a reference. Records are set for specific measurements under specific conditions. When a headline says record, ask what was measured, how it was measured and what the previous record was. The release does not provide those details.",
        "For readers deciding whether SQMS is a computing or a sensing center, the honest answer is both, with computing receiving most of the attention in the release.",
      ],
    },
    {
      heading: "Facilities and the way the center works",
      body: [
        "The release names the SQMS Quantum Garage as one of the center's world-class quantum research facilities. The sources opened give no further detail, so this page does not describe its equipment. A prototype nine-cell SRF cavity-qubit system installed in a dilution refrigerator at Fermilab's SQMS labs is shown in a release photo. Photographs of Fermilab researchers with SRF cavities accompany the 2020 announcement.",
        "The center works through thrusts that combine materials, devices, systems and theory. The people page lists leaders for subjects such as materials characterisation, device performance and nanofabrication, and describes a task force. The Physics World interview describes the center as a multidisciplinary hub. The structure is typical of a large collaborative center: a management group, thrust leaders and many partner groups who contribute through shared projects.",
        "An important feature of the DOE centers is that they are meant to serve as national resources. The 2020 announcements said partners would share facilities and expertise. The sources opened do not describe user access rules for the SQMS facilities, so a company or university wanting access should contact the center.",
        "The honest limit is that a press release is not a facility inventory. For a technical audience, the center's website and publications are the places to look. A reader should also check the date of any facility description, since equipment lists change as new refrigerators and fabrication tools are installed.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only from opened sources, several strengths stand out. The first is a distinctive technical base. Few groups in the world have Fermilab's long experience with SRF cavities, and the center connects that to quantum devices. That gives it a path that does not duplicate that of every other lab.",
        "The second is materials discipline. The 2024 feature describes a systematic study of oxides and deposition methods that produced reproducible improvements, and the center's people page describes a nanofabrication taskforce. Qubit performance is often limited by materials, so a center that treats materials systematically has a good chance of making progress.",
        "The third is the range of partners. Forty-three named institutions, including IBM and Rigetti on the hardware side and Bluefors and Maybell on the cryogenic side, give the center a route from research to industry.",
        "The fourth is a clear numerical target for coherence, 10 milliseconds, which can be checked. Not every program offers one.",
        "The fifth is an unusual ambition in networking: a data center unit linking IBM quantum networking units is a concrete engineering goal, not only a research direction.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several important questions have no answer in the opened sources. There is no number for the center's best coherence time in the 2025 release, and no published timeline for the 100-qudit processor. There is no description of how the center will handle control electronics at the scale it proposes, other than a mention of Quantum Machines as a partner.",
        "The sources do not say how the $125 million will be split across thrusts or partners, or what happens if appropriations fall short. They also do not say how many people the center employs or trains.",
        "There is no independent assessment in the opened sources. The quotes in the release come from the center, partners and the laboratory leadership, who naturally speak positively. An independent review would be a valuable addition, and the department's own review process for the renewal is not described.",
        "Finally, the claim that the 100-qudit device is equivalent to roughly 500 qubits needs scrutiny when results appear. Equivalent in what sense, and with what error rates, will matter far more than the headline number.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "A few points do not line up. The first is the partner count: 19 other partners plus Rutgers at an earlier date, 20 in total, versus 43 named in 2025. The second is the director list of the US centers on some pages, which can be out of date. A Department of Science page, for example, lists some centers with earlier directors, so check the date of any list.",
        "The third is the way funding is described. The department's page says $125 million in fiscal year 2025 dollars for the whole program, while center pages say $125 million each. Both are correct, as explained above, but the same number means different things.",
        "The fourth is the coherence record. SQMS reports 0.6 milliseconds in 2024 and C2QA reports more than one millisecond. They are different devices, different dates and possibly different measurement definitions. Neither source compares the two.",
        "The fifth is names. The center appears as SQMS, the SQMS Center and the Superconducting Quantum Materials and Systems Center, and Fermilab appears as Fermilab and Fermi National Accelerator Laboratory. All refer to the same entities.",
        "When a figure matters for a decision, go to the primary document and check the date.",
      ],
    },
    {
      heading: "For students: how to approach SQMS",
      body: [
        "This is general guidance and not an admissions statement. Rules change, so read the pages of Fermilab and the partner universities. Fermilab is a national laboratory, and students normally join through a partner university, an internship program or a postdoctoral position, not through a Fermilab degree.",
        "The preparation that helps most is quantum mechanics at graduate level, electromagnetism and microwave engineering, solid-state and materials physics, and Python or similar for data analysis. For the cavity and qudit side, learn about harmonic oscillators, the Jaynes-Cummings model and circuit quantum electrodynamics. For materials, learn about thin-film growth, surface science and loss mechanisms in superconductors.",
        "The center's partner list shows where groups are: Northwestern, Rutgers, Stanford, Maryland, Colorado Boulder and others. A student interested in this area can look at those institutions' faculty pages. Reading two or three recent papers from a group before writing to a professor is more effective than a generic message.",
        "None of the opened sources reports placement or salary data for the center, so this page does not either. The jobs and salary pages on this site cover the US market.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers outside academia can engage with SQMS in several ways. The center has industry partners, and the release says the data center work will be done with IBM and Maybell. The nanofabrication taskforce includes Rigetti. Companies that make cryogenic equipment, control electronics, microwave components and fabrication tools are natural partners.",
        "Skills that are likely to matter are cryogenic engineering, microwave and RF design, FPGA and control software, superconducting thin-film fabrication, vacuum systems and systems integration. This is a general observation about the field and not a published skills list from the center.",
        "A practical tip: if you wish to propose a collaboration, be specific about what problem you can solve for the center, such as a component spec or a control firmware feature, and ask about intellectual property and data sharing early. The opened sources do not describe those terms.",
        "The company and hardware pages on this site cover IBM, Rigetti and superconducting processors, which are directly related to this center's work.",
      ],
    },
    {
      heading: "How to read news about SQMS",
      body: [
        "News about SQMS mixes funding announcements, partner announcements and research results. A funding announcement says what is planned. A partner announcement says an institution joined. A research result says what was measured. Only the last is evidence of progress, and even then the device and conditions matter.",
        "When a headline says record coherence, ask whether it is a qubit on a chip or a cavity, how it was measured, and how it compares with other labs. When it says a processor will be built, look for dates and numbers. When it says a quantum data center, ask what is being connected and over what distance. When it says a number of qubits equivalent, ask how the equivalence was calculated.",
        "Prefer primary sources: the department, Fermilab, the center and the underlying papers. Treat trade publications as summaries and company quotes as opinion.",
      ],
    },
    {
      heading: "How SQMS fits among the five national centers",
      body: [
        "The Department of Energy did not create five copies of one center. Its November 2025 announcement describes each renewed center with a distinct emphasis: SQMS at Fermilab on devices based on superconducting microwave cavities, new refrigeration methods and technologies for connecting them; the Quantum Systems Accelerator at Berkeley Lab on error correction using neutral atoms, ions and superconducting circuits; and the others on materials, networking, sensing and quantum-accelerated high-performance computing. Read side by side, SQMS is the center most tied to one hardware family, superconducting circuits and cavities.",
        "That focus has a consequence for how to read its claims. A center that works on one family can go deep, and its results can be compared with the same family elsewhere, for example with the chips of IBM, Google or Rigetti. A center that works across several families, such as the Berkeley-led one, answers a different question: which platform scales best. SQMS does not try to answer that second question, and readers should not expect it to.",
        "The five centers also overlap on purpose. Brookhaven's center works on superconducting qubit coherence and modular architecture, Argonne's on interconnects and networks, and Oak Ridge's on hybrid computing with supercomputers. SQMS's data center unit touches networking, and its materials work touches the coherence theme of Brookhaven. The overlap is a feature, because independent groups attacking the same bottleneck give a field cross-checks. Each of these centers has its own page on this site.",
        "A reader comparing the centers should therefore compare questions, not scores. No source opened for this page offers a common scoreboard, and any ranking would be this page's invention.",
      ],
    },
    {
      heading: "Reading SQMS numbers carefully",
      body: [
        "Four numbers recur in coverage of the center, and each deserves a short check. The first is $125 million. It is a planned five-year total, with $25 million in year one, and it depends on appropriations. It is the center's budget ceiling, not a spending record.",
        "The second is 43 partners and more than 300 experts. These are counts of people and institutions named as collaborators. They show breadth, but they do not say how much each partner contributes, and a partner may be a single research group.",
        "The third is 0.6 milliseconds. It is a lifetime reported for transmon qubits in a Fermilab feature in 2024. It is a best value reported under particular conditions, not a statement that every device on a chip achieves it. Median values across a chip are usually lower, and the feature, as read here, does not give them.",
        "The fourth is 100 qudits, described as roughly 500 qubits. It is a future goal. Until a paper reports a working device with measured gate errors, it should be read as a design target.",
        "A sensible habit is to attach one question to each number: what was counted, by whom, when and under what conditions. That habit works for any research center, and it is the main skill this page hopes to leave with a reader.",
        "The difference between a research center and a company also matters when reading. A company reports products and roadmaps that investors will judge. A national center reports research that its funder will review. The second kind of reporting tends to be more cautious in public, but it is still a press office writing about its own center, and the opened documents are of that kind.",
      ],
    },
    {
      heading: "Questions to put to any press release from a national center",
      body: [
        "First, is the number a target or a result? Second, is the comparison in the sentence against another group, an earlier result of the same group, or nothing? Third, what device was used, and was it a single best device or a typical one? Fourth, is there a paper, and has it been through peer review? Fifth, who is quoted, and do they have a stake in the result?",
        "Applied to the November 2025 release for SQMS, the answers are mixed in a healthy way. The 10 millisecond figure is a target. The 100-qudit processor is a target. The data center unit is a plan with named partners. Past achievements are described in general terms without numbers. The quotes come from the director, an IBM leader, an INFN leader, a university theorist and the laboratory leadership, all of whom have an interest in the center's success. None of this is a criticism. It is the normal shape of a renewal announcement, and it tells a reader to look to the papers for evidence.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "SQMS: Superconducting Quantum Materials and Systems Center. DOE: US Department of Energy. SRF: superconducting radio frequency. Cavity: a hollow metal structure that stores microwave energy. Transmon: a common superconducting qubit circuit. Qudit: a quantum unit with more than two levels. Coherence time: how long a quantum state stays usable. Dilution refrigerator: a machine that cools devices to millikelvin temperatures. Quantum networking unit: a device that links quantum processors. Cryoplant: a plant that supplies cryogenic cooling. Appropriations: money approved by the US Congress. Matching contribution: money added by partners to a federal award.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: the Department of Energy announcement of November 2025 and Fermilab's press release of the same month. Fermilab features on transmon performance and on Rutgers joining, Northwestern's 2020 announcement, LSU's page, the center's people page and a Physics World interview were read as search excerpts. Details that appear only in those excerpts are limited to what the excerpts show.",
        "Arithmetic marked as this page's own: the consistency of the funding totals and the comparison of coherence figures. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "2018", event: "The National Quantum Initiative Act is signed into law." },
    { year: "August 2020", event: "DOE announces five national quantum research centers; SQMS is planned at $115 million over five years plus $8 million partner matching." },
    { year: "May 2024", event: "Fermilab reports reproducible transmon lifetimes with record values of 0.6 milliseconds." },
    { year: "4 November 2025", event: "DOE announces $625 million to renew the five centers; Fermilab announces $125 million over five years for SQMS." },
    { year: "Next five years", event: "Stated goals: 10 millisecond transmons, a 100-plus-qudit SRF processor and a first quantum data center unit." },
  ],
  watch: [
    "Published coherence numbers from the center against the 10 millisecond target.",
    "Progress and dates for the 100-plus-qudit processor and its control system.",
    "Results from the link between cavity systems and IBM quantum networking units.",
    "Annual appropriations: whether the planned $25 million a year is delivered.",
    "Independent comparison of SQMS results with other centers and companies.",
  ],
  faq: [
    {
      q: "What is SQMS?",
      a: "The Superconducting Quantum Materials and Systems Center is a US Department of Energy National Quantum Information Science Research Center hosted by Fermilab. It was renewed in November 2025 with a planned $125 million over five years.",
    },
    {
      q: "What is a qudit?",
      a: "A qudit is a quantum unit with more than two levels. SQMS uses many levels of a superconducting cavity. Its release says a 100-qudit processor would be equivalent to roughly 500 qubits, which is the center's own comparison.",
    },
    {
      q: "What coherence has SQMS achieved?",
      a: "A 2024 Fermilab feature reports transmon lifetimes with record values of 0.6 milliseconds. The 2025 release states a target of 10 milliseconds for chip-based transmons.",
    },
    {
      q: "Who are the partners?",
      a: "The 2025 release names 43 partner institutions, including Northwestern, Stanford, Rutgers, NIST, IBM, Rigetti, DESY, INFN, Bluefors, Maybell Quantum Industries, Quantum Machines and NVIDIA.",
    },
    {
      q: "Is the $125 million guaranteed?",
      a: "No. The department says selection is not a commitment to fund, and Fermilab says later years depend on congressional appropriations. $25 million is planned for the first year.",
    },
  ],
  refs: [
    {
      title: "Energy Department announces $625 million to advance the next phase of National Quantum Information Science Research Centers",
      url: "https://www.energy.gov/articles/energy-department-announces-625-million-advance-next-phase-national-quantum-information",
      publisher: "US Department of Energy",
      note: "Dated 4 November 2025. Source for the total and the caution on funding.",
    },
    {
      title: "Fermilab's SQMS Center funded with $125 million to shape the future of quantum information science",
      url: "https://news.fnal.gov/2025/11/fermilabs-sqms-center-funded-with-125-million-to-shape-the-future-of-quantum-information-science/",
      publisher: "Fermilab",
      note: "Primary source for partners, goals and quotes.",
    },
    {
      title: "Researchers at the SQMS Center achieve leading performance in transmon qubits",
      url: "https://news.fnal.gov/2024/05/researchers-at-the-sqms-center-achieve-leading-performance-in-transmon-qubits/",
      publisher: "Fermilab",
      note: "Source for the 0.6 millisecond result; seen as a search excerpt.",
    },
    {
      title: "SQMS Center announces the addition of Rutgers University-New Brunswick",
      url: "https://news.fnal.gov/?p=270364",
      publisher: "Fermilab",
      note: "Partner count at an earlier date; seen as a search excerpt.",
    },
    {
      title: "Northwestern is key partner in $115 million national center to build revolutionary quantum computer",
      url: "https://news.northwestern.edu/stories/2020/08/northwestern-is-key-partner-in-115-million-national-center-to-build-revolutionary-quantum-computer",
      publisher: "Northwestern University",
      note: "2020 announcement; seen as a search excerpt.",
    },
    {
      title: "SQMS Center people: core management group",
      url: "https://sqmscenter.fnal.gov/people/",
      publisher: "SQMS Center",
      note: "Seen as a search excerpt.",
    },
    {
      title: "Fermilab's Anna Grassellino: eyeing the prize of quantum advantage",
      url: "https://physicsworld.com/a/fermilabs-anna-grassellino-eyeing-the-prize-of-quantum-advantage/",
      publisher: "Physics World",
      note: "Interview; seen as a search excerpt.",
    },
    {
      title: "National QIS Research Centers",
      url: "https://science.osti.gov/Initiatives/QIS/QIS-Centers",
      publisher: "DOE Office of Science",
      note: "Listing of centers; director names on some DOE pages may be out of date.",
    },
  ],
  links: [
    { label: "National programme: United States", href: "/programmes/usa" },
    { label: "Company: IBM", href: "/companies/ibm" },
    { label: "Company: Rigetti", href: "/companies/rigetti" },
    { label: "Hardware: IBM Heron (superconducting)", href: "/hardware/ibm-heron" },
    { label: "Hardware: Google Willow (superconducting)", href: "/hardware/google-willow" },
    { label: "Jobs: United States", href: "/jobs/united-states" },
    { label: "News: United States", href: "/news/country/united-states" },
  ],
  checkedOn: "December 2026",
};
