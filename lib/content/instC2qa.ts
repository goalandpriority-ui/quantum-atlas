import type { Programme } from "./programmeTypes";

export const c2qaInstitution: Programme = {
  slug: "brookhaven-c2qa-center",
  name: "Brookhaven National Laboratory and the C2QA Center",
  shortName: "C2QA",
  country: "United States",
  tagline: "The Co-design Center for Quantum Advantage: tantalum qubits, error correction beyond break-even, modular architecture, three platforms and what the public record does and does not show.",
  metaDescription:
    "The Co-design Center for Quantum Advantage (C2QA) at Brookhaven National Laboratory: renewed with $125 million in November 2025, 28 institutions, tantalum qubits, dual-rail qubits, modular architecture and a move to neutral atoms and diamond.",
  summary:
    "The Co-design Center for Quantum Advantage, C2QA, is one of five National Quantum Information Science Research Centers funded by the US Department of Energy and led by Brookhaven National Laboratory on Long Island, New York. It was renewed in November 2025 with $125 million over five years. This page uses the department's and Brookhaven's own announcements and the partner list they print to explain the center's purpose, results, structure and limits.",
  snapshot: [
    { label: "Lead laboratory", value: "Brookhaven National Laboratory, a Department of Energy Office of Science laboratory in New York" },
    { label: "Renewal", value: "$125 million over five years, announced 4 November 2025; later years depend on appropriations" },
    { label: "Created", value: "2020, under the National Quantum Initiative Act of 2018" },
    { label: "Director", value: "Charles Black, also deputy associate laboratory director; Andrew Houck was director from 2021 to 2025 and is now chief scientist" },
    { label: "Partners", value: "28 institutions across national laboratories, universities, applied R&D organisations and industry" },
    { label: "Idea in one line", value: "Co-design: let applications, architecture, devices and materials shape each other, instead of building each in isolation" },
    { label: "Platforms next", value: "Superconducting (the focus so far), neutral atom and diamond" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "C2QA is the Brookhaven-led member of the five national quantum centers that the US Department of Energy created in 2020 and renewed together in November 2025. Brookhaven is a national laboratory on Long Island, better known for accelerators, nuclear physics and its synchrotron light source than for computing. Its centre for quantum work is a consortium rather than a single building, with partners spread across the country.",
        "This page is built from documents that were opened and read: the Department of Energy announcement of the renewals and Brookhaven's own news release of 4 November 2025, which names the leadership, results, goals, facilities and the full partner list. Some points were seen only in search excerpts, and the sources list at the end says which.",
        "The page does not rank C2QA against the other four centers or against companies, since no source offers a common measure. It does not report numbers beyond those the sources print. It also does not describe internal budgets, because the sources do not give a split of the $125 million across projects or partners.",
        "A word on terms. Co-design, in the center's usage, means that researchers working on algorithms, software, architecture, devices and materials work together from the start so that each layer is shaped by the others. Coherence is how long a qubit keeps its quantum state. Error correction is the use of many physical qubits to protect one logical qubit. These terms are explained again below. For the national picture, see the page on the United States programme on this site.",
      ],
    },
    {
      heading: "Why Brookhaven, and why co-design",
      body: [
        "Brookhaven National Laboratory is one of the Department of Energy's Office of Science laboratories. Its release lists two of its user facilities as central to the center: the National Synchrotron Light Source II, a very bright X-ray source used to study materials, and the Center for Functional Nanomaterials, which offers nanofabrication and characterisation. Both are open to outside scientists through the department's user programme. A center devoted to qubit materials has an obvious use for tools that can image and probe thin films and interfaces at the atomic scale.",
        "The idea of co-design appears in the center's name. In conventional development, a physicist designs a qubit, an engineer builds a chip and a software team writes programs for whatever hardware results. Co-design tries to let information flow in both directions: knowing what algorithms need can steer which qubit properties matter most, and knowing what materials can deliver can steer which architectures are realistic. The release's example is that a new type of superconducting qubit was informed by recent progress in neutral atom qubits, which is a cross-platform idea transferred between communities.",
        "The release names two main challenges for quantum computing: insufficient qubit coherence times and limits on scaling. Both challenges have a materials side, because coherence is limited by defects in materials, and a scaling side, because large systems need many qubits wired together. The center was set up to address both together.",
        "The release describes the center as a collaboration among national laboratories, academia, applied research and development organisations, and industry, 28 institutions in all.",
      ],
    },
    {
      heading: "History and funding",
      body: [
        "The department announced the five centers in 2020 under the National Quantum Initiative Act of 2018. Brookhaven's 2025 release says C2QA was established in 2020. The department's Berkeley-led sister center was announced in 2020 with $115 million, and the five original awards were the same size according to the sources read for this site's other centre pages. The C2QA original amount is not printed in the Brookhaven release opened for this page, so it is not stated here.",
        "In November 2025 the department announced $625 million to renew the five centers, for awards lasting up to five years, with $125 million in fiscal year 2025 dollars and later money contingent on congressional appropriations. Brookhaven's release states $125 million over five years for C2QA. The two figures fit together: five centers at $125 million each over five years gives $625 million, and five centers at $25 million in the first year gives $125 million. That arithmetic is this page's own.",
        "The department's announcement carries a caution that applies to every figure above: selection for award negotiations is not a commitment to issue an award, and out-year funding depends on appropriations. A reader should treat $125 million as a planned total.",
      ],
      bullets: [
        "2018: National Quantum Initiative Act.",
        "2020: C2QA established, led by Brookhaven.",
        "2021 to 2025: Andrew Houck as director, according to the 2025 release.",
        "June 2025 onward: Charles Black as director.",
        "November 2025: renewal at a planned $125 million over five years.",
      ],
    },
    {
      heading: "Leadership and organisation",
      body: [
        "The 2025 release names four people. Charles Black is the C2QA director and deputy associate laboratory director at Brookhaven, and he previously directed the Center for Functional Nanomaterials. Andrew Houck is chief scientist of C2QA and dean of Princeton University's School of Engineering and Applied Science, and was director from 2021 to 2025. Kimberly McGuire is chief operating officer and leads outreach, education and workforce development. James Misewich is associate laboratory director for Brookhaven's Energy and Photon Sciences Directorate.",
        "That leadership structure is worth noting because it shows a handover from an academic director, who remains involved as chief scientist, to a laboratory director with deep knowledge of Brookhaven's facilities. The sources do not say why the change was made, and this page does not guess.",
        "The sources do not describe the decision process inside the center, such as how projects are selected or how partners are held to milestones. Those details usually appear in a center's management plan, which was not among the opened documents.",
      ],
    },
    {
      heading: "The 28 partner institutions",
      body: [
        "The Brookhaven release prints a list of partners. It includes the California Institute of Technology, City College of New York, Columbia University, Cornell University, Harvard University, Howard University, IBM, the Thomas Jefferson National Accelerator Facility, Johns Hopkins University, the Massachusetts Institute of Technology, NASA Ames Research Center, New York University, North Carolina A&T State University, Northwestern University, NY Creates, Pacific Northwest National Laboratory, Princeton Plasma Physics Laboratory, Princeton University, Rensselaer Polytechnic Institute, Stanford University, Stony Brook University, the University of California Santa Barbara, the University of Illinois Chicago, the University of Toronto, the University of Washington, Virginia Tech and Yale University, with Brookhaven itself as the lead.",
        "The list has a recognisable shape. It includes research universities with strong materials and physics groups, two historically Black institutions (Howard University and North Carolina A&T State University, a fact about the institutions and not a claim from the release), laboratories with their own facilities, one industrial partner, IBM, and a New York technology development organisation, NY Creates. IBM is the only company named in the opened excerpt, so the center is more academic and laboratory based than some of the others, but a single release is not enough to say how much industry works with the center in practice.",
        "A count of the names in the opened list should match the stated 28 once Brookhaven is included. This page did not recount them, and a reader needing the exact number should use the center's own page. A partner list is a list of who is part of the collaboration, not of how much each contributes.",
      ],
    },
    {
      heading: "Results reported in the first five years",
      body: [
        "The release lists several accomplishments. First, qubits based on tantalum, which have longer coherence times than qubits made from other superconducting metals. Tantalum has become a popular material for superconducting circuits because its surface oxide is believed to be less lossy than that of niobium, which is a general point from the field and not a claim from the release.",
        "Second, coherence times exceeding one millisecond, which the release calls the longest ever reported for superconducting qubits. The words in the release should be kept: it is Brookhaven's description of its own result. The Fermilab center reports 0.6 milliseconds for transmon qubits in a 2024 feature. The two figures are from different groups, dates and possibly different devices and measurement definitions, and neither source compares them. See the SQMS page on this site.",
        "Third, the first quantum error correction significantly beyond break-even, led by Michel Devoret, who shared the 2025 Nobel Prize in Physics. Break-even means that an error-corrected logical qubit lasts longer than the best physical qubit used to build it. Beyond break-even is therefore a statement that correction is helping. The release does not give the numerical gain, so this page does not either.",
        "Fourth, a superconducting dual-rail qubit architecture, which promises increased error resilience and was informed by neutral atom qubit progress. In a dual-rail design, a qubit is encoded in the presence of a single excitation in one of two resonators, so that the dominant error, loss of the excitation, can be detected. That explanation is general background, not from the release.",
        "Fifth, diamond-based sensor methods adapted to better understand and boost superconducting qubit coherence. Diamond with nitrogen-vacancy centers is a well known quantum sensor, and the idea here is to use such sensors to study the noise that limits qubits.",
        "Sixth, a modular architecture framework developed by researchers from 14 institutions, which groups qubits into smaller modules that unify into one computing system.",
        "All six items are statements by the center's host laboratory in a renewal announcement. The papers behind them are where details such as devices, error bars and definitions would be found, and they were not among the documents opened.",
      ],
    },
    {
      heading: "Goals for the next five years",
      body: [
        "The release lists five goals. The first is to develop hardware for individual modules, interconnect structures, quantum algorithms and error correction strategies for modular quantum computing. The second is vertical co-design across applications, architecture, devices and materials. The third is to expand from superconducting systems to three physical platforms: superconducting, neutral atom and diamond. The fourth is to apply coherence-driven materials design to both quantum computers and practical quantum sensors. The fifth is to deepen engagement with user facilities.",
        "The department's own summary of the renewal says C2QA will pursue approaches for superconducting and neutral atom systems, and a search excerpt from the Brookhaven release adds that researchers plan to continue a cross-platform approach by pursuing neutral atom and diamond material systems in addition to the superconducting systems that were the focus of the first five years.",
        "The move from one platform to three is the most notable change. It raises a question the sources do not answer: how will a center of this size divide effort across three platforms, and how will results be compared? A reader should watch for the center's reports on this.",
        "As with the other centers, none of the goals comes with a date or a number inside the release, other than the structure of three platforms and modular computing. They are directions, and progress will be visible only in papers and reports.",
      ],
    },
    {
      heading: "Modular quantum computing in plain language",
      body: [
        "Why modules? A large superconducting chip is hard to make and hard to cool and wire. If one chip has a defect, the whole chip may be lost, and the wiring to a dilution refrigerator becomes crowded. A modular design builds a large machine from smaller, well tested modules linked together, as a data center is built from racks.",
        "The challenge is the link. Qubits on the same chip talk through short on-chip connections that are fast and fairly clean. Links between modules need to carry quantum states between chips or even between refrigerators, and they are slower and noisier. Error correction has to account for this, which is why the release lists interconnect structures together with algorithms and error correction.",
        "The center's framework came from researchers at 14 institutions, according to the release, which suggests a community effort. A framework of this kind is a design document, not a machine. It sets out what modules and links a large system would need and what performance each would need to reach. The release does not give those numbers.",
        "Modularity appears across the American program: Fermilab's center proposes cavity links between IBM networking units, and Argonne's center works on interconnects. Readers comparing the centers should note that they approach the same problem from different directions.",
      ],
    },
    {
      heading: "Facilities and workforce",
      body: [
        "The release names two Brookhaven user facilities as part of the center's toolkit. The National Synchrotron Light Source II produces X-rays to study materials structure, and the Center for Functional Nanomaterials supports nanofabrication and characterisation. Both are Department of Energy Office of Science user facilities, which means outside researchers can apply for time. The release says the center intends to deepen its engagement with user facilities.",
        "IBM is the one company named in the partner list. This page did not open a document describing what that partnership includes, such as hardware access, so it does not state it.",
        "On workforce, the release lists summer schools for high school and undergraduate students, QIS career fairs and self-study courses for practising scientists and engineers moving into quantum careers. Kimberly McGuire is quoted saying that C2QA has changed how the team thinks about workforce development by building cross-institutional pathways into quantum careers.",
        "The sources give no enrolment numbers, so this page does not estimate the reach of these programmes.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only by what was opened, several strengths stand out. The first is the co-design approach itself. Many research programmes talk about collaboration across layers; this center puts it in its name, and its release gives a concrete example of an idea moving from neutral atoms to superconducting circuits.",
        "The second is access to unusual facilities. A synchrotron and a nanomaterials center on the same campus are valuable for studying the materials that limit qubits.",
        "The third is the reported error correction result, led by a Nobel laureate, and the coherence result above one millisecond. If confirmed in the papers, they sit at the front of the field.",
        "The fourth is a broad academic network, 28 institutions with strong materials and physics groups, including institutions that are not usually at the centre of quantum headlines.",
        "The fifth is an explicit education plan, with named programmes and a chief operating officer who leads workforce development.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several questions have no answer in the opened sources. The first is how much of the $125 million goes to each platform and partner. The second is how the center will measure success across superconducting, neutral atom and diamond work. The third is the timeline for the modular architecture: when would a multi-module demonstration appear, and with what error rates?",
        "The fourth is industry engagement. IBM is the one company named in the opened excerpt. Whether other companies take part, and how intellectual property is handled, is not described.",
        "The fifth is independent assessment. All opened sources are from the department, the laboratory and its partners. An independent review would add confidence.",
        "The sixth is the definition behind the record coherence claim: which device, what measurement method and how many devices reached it.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "Coherence claims are the clearest case. Brookhaven says more than one millisecond is the longest ever reported for superconducting qubits, while Fermilab reports 0.6 milliseconds as a record for its transmon devices. Both can be true if they refer to different qubit types or measurement definitions, and the sources do not reconcile them.",
        "The second point is leadership lists. Some older pages name Andrew Houck as director. The 2025 release names Charles Black as director and Houck as chief scientist. Check dates when reading any page about the center.",
        "The third point is the partner count. The release says 28 institutions, and a separate list of names is printed. A reader counting the names may get a slightly different number depending on whether Brookhaven and the pairs of related institutions are counted.",
        "The fourth point is naming. The center appears as C2QA, the Co-design Center for Quantum Advantage and the Brookhaven-led center. They are the same entity.",
      ],
    },
    {
      heading: "For students",
      body: [
        "This is general guidance, not an admissions statement. Brookhaven is a national laboratory, and students typically join through a partner university, the Department of Energy's undergraduate internship programme, or a postdoctoral position. The center's own summer schools, listed in the release, are a route for high school and undergraduate students.",
        "Helpful preparation includes quantum mechanics, solid-state physics, materials science, electromagnetism and Python. For error correction, learn the stabiliser formalism and the surface code. For hardware, learn circuit quantum electrodynamics and thin-film fabrication. For the neutral atom and diamond directions, learn atomic physics and the physics of colour centers.",
        "The partner list shows where groups are. A student can look at the faculty pages of Princeton, Yale, Columbia, MIT, Stanford and the other partners, and read two or three recent papers before writing to a professor.",
        "None of the opened sources gives placement or salary data. The jobs pages on this site cover the US market.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers can engage in several ways. Cryogenic and microwave engineering, nanofabrication, control electronics, FPGA programming, vacuum and thin-film deposition and software for quantum control are all relevant. These are general observations about the field, not a skills list from the center.",
        "Companies can interact through the partners that already work with the center, through user facility proposals at Brookhaven, or through programmes run by the department. The opened sources do not describe industry membership terms, so a company should ask the center directly.",
        "A practical tip is to be specific. State what problem you can help with, such as a materials characterisation method or a control firmware feature, and ask early about data sharing and intellectual property.",
        "The company and hardware pages on this site cover IBM and superconducting processors, which relate directly to this center's work.",
      ],
    },
    {
      heading: "How to read news about C2QA",
      body: [
        "News about the center mixes funding announcements, leadership changes and research results. A funding announcement says what is planned. A leadership change says who now runs the center. A research result says what was measured. Only the last is evidence of progress, and even then the device and conditions matter.",
        "When a headline says the longest coherence ever, ask what kind of qubit, how it was measured and how it compares with other groups. When it says beyond break-even, ask by how much and with what code. When it says modular, ask how many modules were actually linked and over what distance.",
        "Prefer primary sources: the department, Brookhaven and the papers. Treat trade publications as summaries and quotes from partners as opinion.",
      ],
    },
    {
      heading: "Questions to ask of any national center renewal",
      body: [
        "A renewal announcement is a good moment to ask a few standing questions. What was promised in the first period, and what was delivered? The 2020 announcements set out goals for each center, and the 2025 release lists accomplishments, so a careful reader can set the two side by side. Were the headline numbers new in the release or already published? Is the renewal for the same scope or a changed one? Here the scope has changed, because C2QA now adds neutral atom and diamond platforms to superconducting devices.",
        "Who reviewed the renewal? The department's announcement says awards were selected, with the usual caution about negotiations, and the sources do not describe the review process. A reader who needs to know how competitive the renewal was should look for the department's funding opportunity notice.",
        "What is the scale relative to the field? Five centers share a planned $625 million over five years. That figure is this page's own context from the department's total and says nothing about how it compares with private spending, which no opened source covers.",
      ],
    },
    {
      heading: "How C2QA fits among the five national centers",
      body: [
        "The department's November 2025 announcement describes each renewed center with its own emphasis. For this one it points to approaches for superconducting and neutral atom systems. Fermilab's center centres on superconducting microwave cavities and refrigeration, the Berkeley-led center on error correction across neutral atoms, ions and superconducting circuits, and the others on networking, sensing and quantum-accelerated supercomputing. Seen together, C2QA is the center most explicitly organised around a method, co-design, rather than around one device family.",
        "That has a practical consequence for readers. A center organised around a method will report results of many kinds: a material, a qubit design, a code, a software framework. Comparing such a list with a center that reports one kind of number, such as a coherence time, is not straightforward. The honest comparison is by question: what problem is each center trying to solve, and how would we know if it had?",
        "The centers also overlap deliberately. Brookhaven and Fermilab both work on superconducting qubit coherence and modular links. Brookhaven and Berkeley both now include neutral atoms. Overlap gives the field independent attempts at the same bottleneck and lets results be cross-checked. Each center has its own page on this site.",
      ],
    },
    {
      heading: "Reading C2QA numbers carefully",
      body: [
        "Five numbers recur in coverage of the center. The first is $125 million, a planned five-year total that depends on appropriations. It is a budget ceiling, not a spending record.",
        "The second is 28 institutions. It is a count of named collaborators. It shows breadth but not how much each partner contributes.",
        "The third is more than one millisecond. It is a coherence time reported by Brookhaven as the longest ever for superconducting qubits. It is a best value under particular conditions, and the median across devices is usually lower. The release does not give it.",
        "The fourth is 14 institutions behind the modular framework. It shows a community effort, but a framework is a design, not a machine.",
        "The fifth is three platforms. It is a plan for the coming five years, not a record of results on neutral atoms and diamond inside the center.",
        "A sensible habit is to attach one question to each number: what was counted, by whom, when and under what conditions. That habit works for any research center.",
      ],
    },
    {
      heading: "Questions to put to any press release from a national center",
      body: [
        "First, is the number a target or a result? Second, is the comparison against another group, an earlier result of the same group, or nothing? Third, what device was used, and was it a single best device or a typical one? Fourth, is there a paper, and has it been peer reviewed? Fifth, who is quoted, and do they have a stake in the result?",
        "Applied to the November 2025 release for C2QA, the answers are mixed in a healthy way. The five-year goals are directions. The accomplishments are results, but without numbers other than one millisecond and 14 institutions. The quotes come from the director, the chief scientist, the chief operating officer and a laboratory leader, all with an interest in the center's success. None of this is a criticism. It is the normal shape of a renewal announcement, and it tells a reader to look to the papers for evidence.",
        "The difference between a research center and a company also matters. A company reports products and roadmaps that investors will judge. A national center reports research that its funder will review. The second kind tends to be more cautious in public, but it is still a press office describing its own center.",
      ],
    },
    {
      heading: "A short guide to the science behind the headlines",
      body: [
        "Three ideas explain most of the center's vocabulary. The first is decoherence. A qubit stored in a superconducting circuit loses its state because of defects in the materials around it, stray radiation and imperfect control. Better materials and cleaner surfaces make the state last longer, which is why a materials-focused center spends effort on metals such as tantalum and on the oxide layers that form on them.",
        "The second is error correction. Even a very good physical qubit makes errors at a rate that is too high for long computations. Error correction spreads one logical qubit over many physical qubits and checks them repeatedly. It only helps when the physical error rate is below a threshold, and break-even is the first practical test: does the protected logical qubit outlast the unprotected one?",
        "The third is scale. A machine useful for chemistry or materials science is expected to need many logical qubits, which means very many physical qubits. That is the motivation for modular designs, where several smaller chips are linked, and for platforms such as neutral atoms where large arrays are easier to make. This is general background and not a statement about what any one center will deliver.",
        "These three ideas connect to the center's goals as the release states them: coherence-driven materials design addresses the first, error correction strategies for modular computing address the second, and modular hardware with interconnects addresses the third.",
      ],
    },
    {
      heading: "What to check before relying on a C2QA result",
      body: [
        "Before quoting a result, find the paper and read the abstract and the methods. Check which device and how many were measured. Check whether the claim is about a single best device or about typical performance. Check whether the work has been through peer review or is a preprint. Check whether the result was reproduced by anyone outside the center.",
        "For error correction claims, check the code used, the number of rounds, and the logical error rate per round compared with the best physical qubit. For coherence claims, check which time is meant, such as energy relaxation or dephasing, and under what conditions it was measured. For architecture claims, check whether a device was built or only designed.",
        "None of these checks suggests the center's claims are wrong. They are the habits that let a reader tell a result from a hope.",
      ],
    },
    {
      heading: "What this page cannot tell you",
      body: [
        "This page cannot tell you whether C2QA will reach advantage in any sense, because the sources are announcements of plans and past accomplishments, not forecasts. It cannot tell you how the center compares with private companies, because no opened source offers a common measure. It cannot tell you how the money is divided or what the center's internal milestones are, because the sources do not print them. And it cannot tell you the detail behind any single result, because the papers were not among the opened documents.",
        "What it can do is show the structure: who leads, who participates, what was claimed, what is planned and what to check. Readers who need more should go to the center's website and its publications list.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "C2QA: Co-design Center for Quantum Advantage. DOE: US Department of Energy. Co-design: developing applications, architecture, devices and materials together. Coherence time: how long a quantum state stays usable. Break-even: the point where an error-corrected logical qubit outlasts the best physical qubit. Dual-rail qubit: a qubit encoded in one excitation shared between two modes so that loss can be detected. Tantalum: a superconducting metal used for qubit circuits. Modular architecture: building a large machine from linked smaller modules. NSLS-II: the National Synchrotron Light Source II. CFN: Center for Functional Nanomaterials. Appropriations: money approved by the US Congress.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: the Department of Energy announcement of November 2025 and Brookhaven National Laboratory's news release of 4 November 2025. Some details, such as the plan to pursue neutral atom and diamond systems, were also seen in search excerpts of the same release.",
        "Arithmetic marked as this page's own: the consistency of the funding totals. General explanations of tantalum, dual-rail qubits and modular design are background knowledge and are labelled as such. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "2018", event: "The National Quantum Initiative Act is signed into law." },
    { year: "2020", event: "DOE establishes five national quantum research centers; Brookhaven leads C2QA." },
    { year: "2021", event: "Andrew Houck becomes C2QA director, according to the 2025 release." },
    { year: "June 2025", event: "Charles Black becomes director; Houck becomes chief scientist." },
    { year: "4 November 2025", event: "DOE announces $625 million to renew the five centers; Brookhaven announces $125 million over five years for C2QA." },
    { year: "Next five years", event: "Stated goals: modular computing, vertical co-design, and expansion to neutral atom and diamond platforms." },
  ],
  watch: [
    "Papers behind the more-than-one-millisecond coherence and beyond-break-even error correction claims.",
    "How the center divides effort across superconducting, neutral atom and diamond platforms.",
    "A first multi-module demonstration and the error rates on the links.",
    "Annual appropriations: whether the planned $25 million a year is delivered.",
    "Independent comparison of C2QA results with other centers and companies.",
  ],
  faq: [
    {
      q: "What is C2QA?",
      a: "The Co-design Center for Quantum Advantage is a US Department of Energy National Quantum Information Science Research Center led by Brookhaven National Laboratory. It was renewed in November 2025 with a planned $125 million over five years.",
    },
    {
      q: "What does co-design mean?",
      a: "It means developing applications, architecture, devices and materials together so each shapes the others, instead of building them separately. The release gives the example of a superconducting qubit informed by neutral atom progress.",
    },
    {
      q: "What has C2QA reported?",
      a: "Brookhaven lists tantalum qubits, coherence above one millisecond, error correction significantly beyond break-even led by Michel Devoret, a dual-rail qubit architecture, diamond-based sensor methods and a modular architecture framework from 14 institutions.",
    },
    {
      q: "Who leads it?",
      a: "Charles Black is the director. Andrew Houck, who directed the center from 2021 to 2025, is chief scientist, and Kimberly McGuire is chief operating officer.",
    },
    {
      q: "Is the $125 million guaranteed?",
      a: "No. The department says selection is not a commitment to fund, and later years depend on congressional appropriations.",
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
      title: "DOE renews Brookhaven Lab-led quantum research center",
      url: "https://www.bnl.gov/newsroom/news.php?a=222687",
      publisher: "Brookhaven National Laboratory",
      note: "Primary source for leadership, results, goals and partners. Dated 4 November 2025.",
    },
    {
      title: "National QIS Research Centers",
      url: "https://science.osti.gov/Initiatives/QIS/QIS-Centers",
      publisher: "DOE Office of Science",
      note: "Listing of centers; director names on some pages may be out of date.",
    },
  ],
  links: [
    { label: "National programme: United States", href: "/programmes/usa" },
    { label: "Company: IBM", href: "/companies/ibm" },
    { label: "Hardware: IBM Heron (superconducting)", href: "/hardware/ibm-heron" },
    { label: "Hardware: Google Willow (superconducting)", href: "/hardware/google-willow" },
    { label: "Jobs: United States", href: "/jobs/united-states" },
    { label: "News: United States", href: "/news/country/united-states" },
  ],
  checkedOn: "December 2026",
};
