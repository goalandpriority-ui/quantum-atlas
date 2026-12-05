import type { Programme } from "./programmeTypes";

export const qscInstitution: Programme = {
  slug: "oak-ridge-quantum-science-center",
  name: "Oak Ridge National Laboratory and the Quantum Science Center",
  shortName: "QSC",
  country: "United States",
  tagline: "The Quantum Science Center: quantum-accelerated high-performance computing, five coordinated thrusts, 19 named partners and the difference between a press release and a roadmap.",
  metaDescription:
    "The Quantum Science Center (QSC) at Oak Ridge National Laboratory: renewed with $125 million through 2030, quantum-accelerated high-performance computing, five research thrusts, partners from IBM to Quantinuum and what to check in the claims.",
  summary:
    "The Quantum Science Center, QSC, is one of five National Quantum Information Science Research Centers funded by the US Department of Energy. It is headquartered at Oak Ridge National Laboratory in Tennessee and was renewed in November 2025 with $125 million over five years, to build fault-tolerant, quantum-accelerated high-performance computing. This page uses the department's announcement, Oak Ridge's release, Los Alamos's release and a sponsored interview to explain the structure, goals and limits of the public record.",
  snapshot: [
    { label: "Host", value: "Oak Ridge National Laboratory (ORNL), Tennessee, with Los Alamos National Laboratory and Pacific Northwest National Laboratory" },
    { label: "Renewal", value: "$125 million over five years through 2030, with $25 million in year one; later years depend on appropriations" },
    { label: "Created", value: "2020, in response to the National Quantum Initiative Act of 2018" },
    { label: "Director", value: "Travis Humble, director since 2022" },
    { label: "Focus", value: "Fault-tolerant, quantum-accelerated high-performance computing (QHPC)" },
    { label: "Thrusts", value: "Five: collaborative software, hybrid algorithms, QHPC architectures, scientific applications and experimental baselines for quantum materials" },
    { label: "Named partners", value: "19: two other national laboratories, eight universities and nine companies and organisations" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "QSC is the Oak Ridge-led member of the five national quantum centers that the US Department of Energy created in 2020 and renewed together in November 2025. Oak Ridge is a national laboratory in Tennessee that hosts some of the world's largest supercomputers, and the center's renewed mission is built on that: connecting quantum computers to leadership-class supercomputers.",
        "This page is built from documents that were opened and read: the Department of Energy announcement of the renewals and Oak Ridge's news release of 4 November 2025, which names the thrusts, their leaders and the partners. Other details come from search excerpts of Los Alamos's release, the University of Tennessee's release, a trade report and a sponsored Physics World interview, and the sources list says which.",
        "The page does not rank QSC against the other centers or against companies, because no opened source provides a common measure. It does not give numbers beyond those the sources print.",
        "A word on terms. High-performance computing, HPC, means very large conventional computers used for science. Quantum-accelerated HPC, or QHPC, means using quantum processors as accelerators inside such systems, a little as graphics processors are used today. These terms are explained again below. For the national picture, see the page on the United States programme on this site.",
      ],
    },
    {
      heading: "History and funding",
      body: [
        "The Oak Ridge release says QSC was created in 2020 in response to the National Quantum Initiative Act of 2018 and is one of five multidisciplinary centers supported by the Department of Energy's Office of Science. The original 2020 award amount is not printed in the opened renewal release, and this page does not state it.",
        "In November 2025 the department announced $625 million to renew the five centers, for awards lasting up to five years, with $125 million in fiscal year 2025 dollars and out-year funding contingent on congressional appropriations. The Oak Ridge release says the department renewed funding for QSC through 2030, with a planned total of $125 million over five years, $25 million in year one, and later money dependent on appropriations. The totals fit together: five centers at $125 million each over five years gives $625 million. That arithmetic is this page's own.",
        "The University of Tennessee, Knoxville, said in a release seen as a search excerpt that it expects to receive $2.3 million. That is one partner's expected share of the planned total. It is not the center's budget split, and it comes with the same caution that selection is not a commitment to fund.",
        "A Physics World interview, marked as sponsored by the Quantum Science Center, says the renewal came despite turbulence around US science funding. As sponsored content it should be read as the center's own account.",
      ],
      bullets: [
        "2018: National Quantum Initiative Act.",
        "2020: QSC created at Oak Ridge.",
        "2022: Travis Humble becomes director, according to the Physics World interview.",
        "4 November 2025: renewal through 2030 at a planned $125 million.",
      ],
    },
    {
      heading: "Leadership",
      body: [
        "Travis Humble is the QSC director and, per the sponsored interview, has held the post since 2022. The Oak Ridge release also names Stephen Streiffer as the laboratory's director and Gina Tourassi as associate laboratory director for the Computing and Computational Sciences Directorate, and quotes both.",
        "Tourassi is quoted saying that bringing quantum and high-performance computing together will redefine what is possible in science and technology. Humble is quoted saying that the center is tackling the major scientific challenge of realising quantum computation as a paradigm that takes science beyond the capabilities of today's leadership-class HPC systems.",
        "The sources do not describe how decisions are made inside the center, such as how projects are chosen. That information normally sits in a center's management plan.",
      ],
    },
    {
      heading: "The five research thrusts",
      body: [
        "The Oak Ridge release lists five thrusts and their leaders. The first is collaborative software, called openQSE, led by Oak Ridge's Vicente Leyton, which develops an adaptive, end-to-end software ecosystem for QHPC systems and applications. The second is hybrid algorithms, led by Yigit Subasi of Los Alamos National Laboratory, which designs algorithms combining conventional and quantum methods for simulating model materials.",
        "The third is QHPC architectures, led by Oak Ridge's Chris Zimmer, which co-designs hybrid systems that integrate quantum computers with leadership-class HPC. The fourth is scientific applications, led by Los Alamos's Andrew Sornborger, which develops and validates quantum simulation applications on prototype QHPC systems. The release spells the name Sornberger, and Los Alamos and a trade report spell it Sornborger, so this page uses the second spelling and notes the difference. The fifth is experimental baselines for quantum materials, led by Oak Ridge's Michael McGuire, which validates QHPC simulations against real-world measurements.",
        "The thrusts form a chain. Software lets programmers use quantum and classical resources together. Algorithms say what to run. Architectures say how to connect the machines. Applications show whether the result is useful, and experimental baselines check whether the simulations agree with nature. A chain is only as strong as its weakest link, and the center's design reflects that.",
        "The Oak Ridge release lists goals in the same order: build an open, interconnected QHPC software system, develop quantum algorithms for hybrid computing, co-design QHPC architectures, create scientific applications for fault-tolerant quantum computers, and build an experimental database for validating applications against real materials. It adds that the work aims to improve computational robustness, algorithmic scalability and simulation accuracy.",
      ],
    },
    {
      heading: "Quantum-accelerated HPC in plain language",
      body: [
        "A supercomputer solves problems by splitting them over many classical processors. Some problems, such as simulating the electrons in a complex material, grow too fast in difficulty for even the largest classical machine. A quantum computer may handle some of them more efficiently, but present quantum machines are small and noisy, and a useful machine will likely be used for part of a task while a classical machine does the rest.",
        "That is the idea of QHPC. A program runs mostly on classical hardware, hands a specific piece to a quantum processor, receives the result and continues. The practical work is in the connection: fast data movement, shared software, scheduling, and error handling when the quantum piece fails. The release's thrust on collaborative software addresses this directly.",
        "The release names three kinds of quantum platform: transmon, neutral-atom and trapped-ion computers, integrated with leadership-class HPC systems. Unlike centers built around one platform, QSC treats the platform as a component to be plugged in. Whether that stance holds up depends on how different the interfaces of the platforms turn out to be.",
        "This background is general knowledge and is not a claim about QSC results. The center's own statements are attributed above.",
      ],
    },
    {
      heading: "Partners",
      body: [
        "The Oak Ridge release lists 19 partners. National laboratories: Los Alamos National Laboratory and Pacific Northwest National Laboratory. Universities: the California Institute of Technology, Cornell University, North Carolina State University, Purdue University, the University of California Berkeley, the University of California Davis, the University of California San Diego and the University of Tennessee, Knoxville. Companies and organisations: Atom Computing, IBM, Infleqtion, IonQ, IQM, Quantinuum, QuEra, Riverlane Research and the Unitary Foundation.",
        "The count of named partners is 2 plus 8 plus 9, which is 19 and matches the release's own figure; that count is this page's own arithmetic. Los Alamos's release says the center combines the efforts of three national laboratories, which would be Oak Ridge, Los Alamos and Pacific Northwest.",
        "The list has a clear shape. The companies include builders of all three platforms the release mentions: superconducting hardware from IBM and IQM, neutral-atom hardware from Atom Computing, Infleqtion and QuEra, and trapped-ion hardware from IonQ and Quantinuum. It also includes Riverlane, a company known for error correction software, and the Unitary Foundation, a nonprofit that supports open-source quantum software. That platform and software coverage is notable for a center whose job is to connect different machines to supercomputers.",
        "A sponsored Physics World interview quotes Humble saying the broad representation of industry partners will let the center establish a common framework by which scientific end-users, software developers and hardware architects can collaboratively advance tightly coupled, scalable hybrid systems. Read it as the center's own framing.",
      ],
    },
    {
      heading: "Results reported",
      body: [
        "The Oak Ridge release lists three achievements. First, integrating open-source programming of industrial quantum computers with Department of Energy leadership computing systems, which enables more complex simulations alongside HPC. Second, simulating topological matter with custom quantum computers, which supports new hardware platforms. Third, running the first large-scale quantum computer simulation of nuclear physics exceeding 100 qubits.",
        "These are statements in a renewal release. The papers behind them, the devices used and the error mitigation applied were not among the opened documents. A simulation on more than 100 qubits on a noisy machine is a technical milestone, but whether it exceeds what a classical computer can do is a separate question, and the release as read does not claim that it does.",
        "A reader should also note that the first phase of the center had a different emphasis, which the sponsored interview and earlier research for this site associate with topological quantum materials. This page did not reopen a source for the original goals, so it does not detail them.",
      ],
    },
    {
      heading: "Facilities and the Oak Ridge advantage",
      body: [
        "The Oak Ridge release places the center within the laboratory's global leadership in high-performance computing and deep expertise in the materials science underlying quantum technologies. Associate laboratory director Tourassi is quoted on that point. The release does not itemise the facilities, so this page does not name specific supercomputers or instruments.",
        "What the sources do show is the logic: a laboratory that runs leadership-class machines is a natural host for a center whose goal is to connect quantum computers to them. The Los Alamos release, seen as a search excerpt, says integration of quantum and high-performance computing stands to accelerate advances in crucial scientific areas, including technological progress and national security applications.",
        "The release does not describe how outside researchers can access QSC's quantum resources. A reader who needs access terms should consult the center and the laboratory's user programmes.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only by what was opened, several strengths stand out. The first is a clear and distinctive mission: no other center is organised around connecting quantum computers to supercomputers in the way the release describes.",
        "The second is platform neutrality, with partners building transmon, neutral-atom and trapped-ion machines in one framework.",
        "The third is a well-defined structure of five thrusts with named leaders from two laboratories, which makes accountability easier to follow.",
        "The fourth is a partner list that includes error correction software and an open-source foundation, not only hardware.",
        "The fifth is a validation thrust. Experimental baselines to check simulations against real measurements is a good discipline, because it addresses the risk that a quantum simulation looks impressive but does not match reality.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several questions have no answer in the opened sources. The first is the timeline: when would a prototype QHPC system appear, and with how many qubits? The second is the definition of fault tolerant in the center's usage, since fault-tolerant machines are still future systems.",
        "The third is the split of the $125 million across thrusts and partners. The fourth is the method of comparing platforms inside the framework. The fifth is independent assessment: the opened sources are from the department, the laboratories, a university and a sponsored interview.",
        "The sixth is the practical interface problem. Different quantum machines have different control systems, and the sources do not say how openQSE will hide or manage that difference.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "The first case is the spelling of Andrew Sornborger's name, which differs between the Oak Ridge release and other sources. The second is the description of the funding: the department's page gives $125 million in fiscal year 2025 dollars for the whole program, while the center's release gives $125 million for QSC alone. Both are correct, as explained above.",
        "The third is the count of national laboratories. The Oak Ridge partner list names two besides Oak Ridge, and Los Alamos says three national laboratories. These agree once Oak Ridge is counted. The fourth is the center's description of itself, which appears as QSC, the Quantum Science Center and the Oak Ridge-led center. They are the same entity.",
        "The fifth is the nature of sources. One of the opened items is sponsored content, and the center's own release is a press release. Neither is an independent review.",
      ],
    },
    {
      heading: "For students",
      body: [
        "This is general guidance, not an admissions statement. Oak Ridge is a national laboratory, and students typically join through a partner university, the Department of Energy's internship programme or a postdoctoral position. The partner universities include Caltech, Cornell, NC State, Purdue, three University of California campuses and the University of Tennessee, Knoxville.",
        "Helpful preparation includes quantum mechanics, computational physics, numerical methods, parallel programming and Python or C++. For QHPC, learn about quantum circuits, variational algorithms, tensor networks and high-performance computing tools such as MPI. For materials simulation, learn condensed matter physics and electronic structure methods.",
        "The thrust leaders named in the release are a starting point for reading: a student can look up recent papers from the leaders' groups and from the partner universities before writing to a professor.",
        "None of the opened sources gives placement or salary data. The jobs pages on this site cover the US market.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Software engineers are perhaps the group with the most direct path into this center's work. Quantum software frameworks, compilers, workflow managers, HPC scheduling, data movement and performance engineering are all relevant, and the center has an open-source software thrust. These are general observations about the field, not a skills list from the center.",
        "Hardware engineers can look at control electronics, cryogenics, optics for atom systems and the interfaces between quantum devices and classical computers. Companies can interact through the partners that already work with the center, through user-facility proposals, or through programmes run by the department. The opened sources do not describe industry membership terms.",
        "A practical tip is to be specific. State what problem you can help with, such as a scheduler plugin or a calibration tool, and ask early about licensing and intellectual property. Open-source work is explicitly part of the center's approach, which may simplify collaboration.",
        "The company pages on this site cover IBM, IonQ, Quantinuum and QuEra, all named as partners.",
      ],
    },
    {
      heading: "How to read news about QSC",
      body: [
        "News about the center mixes funding announcements, partner announcements and research results. A funding announcement says what is planned. A partner announcement says who joined. A research result says what was measured. Only the last is evidence of progress, and even then the device and conditions matter.",
        "When a headline says a simulation of more than 100 qubits, ask what was simulated, on what hardware, with what error mitigation and whether a classical computer can do the same. When it says quantum-accelerated, ask which part of the calculation ran on the quantum machine and how much of the answer depended on it. When it says integrated, ask how tightly and at what speed.",
        "Prefer primary sources: the department, Oak Ridge, Los Alamos and the papers. Treat trade publications as summaries, sponsored content as the sponsor's account and company quotes as opinion.",
      ],
    },
    {
      heading: "How QSC fits among the five national centers",
      body: [
        "The department's November 2025 announcement describes each renewed center with its own emphasis. For QSC it says the center will pioneer quantum-accelerated high-performance computing, developing open-source software for quantum-classical workflows that accelerate scientific advancements. Fermilab's center centres on superconducting cavities, Brookhaven's on co-design across several platforms, Berkeley's on error correction across three qubit families, and Argonne's on networks and sensing.",
        "QSC is the most software and systems oriented of the five. It does not set out to build a new qubit. It sets out to connect existing machines to the supercomputers science already uses. That makes its success partly dependent on the other centers and on companies, since it needs good hardware to plug in.",
        "A reader comparing the centers should compare questions, not scores. No opened source offers a common scoreboard.",
      ],
    },
    {
      heading: "Reading QSC numbers carefully",
      body: [
        "Five numbers recur in coverage. The first is $125 million, a planned five-year total that depends on appropriations. The second is 19 partners, a count of named collaborators. The third is five thrusts, a design choice. The fourth is more than 100 qubits, the size of a reported nuclear physics simulation. The fifth is $2.3 million, the University of Tennessee's expected share, which is one partner's figure and not a budget split.",
        "A sensible habit is to attach one question to each number: what was counted, by whom, when and under what conditions. Another is to ask whether a number is a target or a result. The 100-qubit simulation is a reported result. The funding totals are plans.",
      ],
    },
    {
      heading: "Questions to put to any press release from a national center",
      body: [
        "First, is the number a target or a result? Second, is the comparison against another group, an earlier result of the same group, or nothing? Third, what device was used, and was it a single best device or a typical one? Fourth, is there a paper, and has it been peer reviewed? Fifth, who is quoted, and do they have a stake in the result?",
        "Applied to the Oak Ridge release, the answers are mixed in a healthy way. The goals are directions. The accomplishments are results without detailed numbers. The quotes come from the laboratory director, an associate director and the center director, all with an interest in the center's success. None of this is a criticism. It is the normal shape of a renewal announcement, and it tells a reader to look to the papers for evidence.",
      ],
    },
    {
      heading: "What to check before relying on a QSC result",
      body: [
        "Before quoting a result, find the paper and read the abstract and the methods. Check which device and how many qubits were used. Check whether the simulation was verified against an exact or experimental result. Check whether the work has been through peer review or is a preprint. Check whether it was reproduced by anyone outside the center.",
        "For hybrid computing claims, check how much of the computation ran on the quantum processor and how much on the classical machine, and whether the quantum part was essential. For software claims, check whether the code is public and which platforms it supports. For architecture claims, check whether a system was built or only designed.",
        "None of these checks suggests the center's claims are wrong. They are the habits that let a reader tell a result from a hope.",
      ],
    },
    {
      heading: "What this page cannot tell you",
      body: [
        "This page cannot tell you whether QSC will deliver fault-tolerant quantum-accelerated computing, because the sources are announcements of plans and past accomplishments, not forecasts. It cannot tell you how the center compares with private companies, because no opened source offers a common measure. It cannot tell you how the money is divided, because the sources do not print it. And it cannot tell you the detail behind any single result, because the papers were not among the opened documents.",
        "What it can do is show the structure: who leads, who participates, what was claimed, what is planned and what to check. Readers who need more should go to the center's website and its publications list.",
      ],
    },
    {
      heading: "Why hybrid computing is hard: a closer look at each thrust",
      body: [
        "Take the software thrust first. A classical HPC program is usually written in languages such as C++ or Fortran, launched by a batch scheduler on thousands of nodes, and moves data through fast networks. A quantum program is a short circuit sent to a device that may be in another building, with results returned as statistical samples. Joining the two means agreeing on how jobs are described, queued and retried, how calibration data is shared and how results come back into a running calculation. The release calls the software an adaptive, end-to-end ecosystem, which is a description of that scope.",
        "The algorithms thrust faces a different problem. Near-term quantum devices are noisy, so algorithms must be short or must tolerate errors, while fault-tolerant machines will support longer algorithms. Hybrid algorithms split the work: the quantum device prepares and measures a state, and the classical machine processes the measurements and decides the next step. The release says the thrust designs algorithms combining conventional and quantum methods for simulating model materials, which is the problem class the center keeps returning to.",
        "The architecture thrust asks how close the quantum machine should sit to the supercomputer. Tight coupling reduces delay but demands physical proximity and common interfaces, while loose coupling is easier to build but wastes time. The release says the thrust co-designs hybrid systems, which suggests that the answer will be worked out jointly with hardware partners.",
        "The applications thrust is the test of usefulness. It develops and validates quantum simulation applications on prototype systems. The experimental baselines thrust, led from Oak Ridge, measures real materials so that simulation results can be checked. Together these two form the scientific end of the chain.",
        "The explanations in this section are general background about hybrid computing and are labelled as such. The center's exact designs are described in its own documents and papers.",
      ],
    },
    {
      heading: "How QSC fits the 2018 law and the wider US programme",
      body: [
        "The Oak Ridge release says QSC was created in response to the National Quantum Initiative Act of 2018. The Act set up a coordinated federal programme, and the Department of Energy's five centers are its part for the Office of Science. The page on the United States programme on this site explains the Act, the funding agencies and the question of reauthorisation.",
        "Within that programme, QSC is the center closest to the department's supercomputing mission. The department runs several of the largest open science computers in the country, and a link between those machines and quantum hardware is a natural extension of its role. That is a reading of the structure, not a statement from the sources.",
        "A reader should also keep the federal context in mind. The sponsored interview mentions turbulence around US science funding, and the department's announcement states that out-year money depends on appropriations. The centers are federal research projects, so their future depends in part on decisions in Washington, which no center controls.",
      ],
    },
    {
      heading: "Industry partners and what they bring",
      body: [
        "The release names nine companies and organisations, and they cover distinct roles. IBM and IQM build superconducting quantum computers. Atom Computing, Infleqtion and QuEra build neutral-atom machines. IonQ and Quantinuum build trapped-ion machines. Riverlane Research works on error correction software and the Unitary Foundation supports open-source quantum software. The role descriptions are general knowledge of what those organisations do and are not statements from the release.",
        "That mix allows the center to test its software and architecture ideas on each platform. It also means partners are competitors in the market, so the center has to manage collaboration among companies that may not share everything. The sources do not describe how that is handled, such as through common interfaces or non-disclosure arrangements.",
        "The company pages on this site describe IBM, IonQ, Quantinuum and QuEra in more detail. Readers should treat company claims there and here as separate matters: a company being a partner does not mean the center endorses its performance claims.",
      ],
    },
    {
      heading: "Reading the sponsored interview",
      body: [
        "A Physics World item of 8 December 2025 about the center is marked as sponsored by the Quantum Science Center. Sponsored content in a respected magazine is written or approved with the sponsor's involvement, so it is useful for what the center wants to say but is not independent journalism. The excerpts opened for this page quote Humble describing hybrid classical-quantum computing systems as the future and the center's approach to a common framework with industry partners.",
        "This page uses the interview only for facts that are also plausible from primary sources, such as the date Humble became director, and attributes the framing to the center. A reader citing the interview should say it is sponsored.",
      ],
    },
    {
      heading: "The Los Alamos role",
      body: [
        "Los Alamos National Laboratory appears in the Oak Ridge release as a partner and as the home of two thrust leaders: Yigit Subasi leads hybrid algorithms and Andrew Sornborger leads scientific applications. A Los Alamos release dated 6 January 2026, seen as a search excerpt, says the laboratory continues to play a vital role along with Oak Ridge in the center's mission and describes integration of quantum and high-performance computing as an accelerator of advances in crucial scientific areas, including national security applications.",
        "A trade report on that release says Sornborger helms the thrust charged with developing and validating computer simulations of quantum materials for systems that integrate quantum and high-performance computing. This agrees with the Oak Ridge description of the thrust. The excerpts opened do not describe Los Alamos's budget share or facilities in the center, so this page does not.",
        "Two of the five thrusts being led from Los Alamos is a concrete sign that the center is shared between laboratories and not simply hosted at one.",
      ],
    },
    {
      heading: "What to watch over the next five years",
      body: [
        "A reader who wants to follow the center can use a simple checklist. Look first for released software: an openQSE release that others can install is the clearest evidence that the first thrust is working. Look second for a named prototype system that links a specific quantum machine to a specific supercomputer, with the number of qubits and the interface described.",
        "Look third for applications papers that report not only a result but also how it was checked against measurement, since that is the purpose of the validation thrust. Look fourth for papers that compare platforms on the same problem, because that would show whether the platform-neutral idea works in practice.",
        "Look finally at funding. The planned $25 million in year one is a start, and whether later years arrive at the planned level depends on appropriations. A center's work can change shape if money is delayed or reduced, and annual reports are where such changes would appear.",
      ],
    },
    {
      heading: "Education and access: what the sources do not say",
      body: [
        "The Oak Ridge release as read does not describe education or workforce programmes, and it does not describe how outside researchers can run jobs on the center's quantum resources. This page therefore makes no claim on either. Other centers' releases do describe such programmes, which makes the silence worth noting rather than filling.",
        "A student or researcher who needs those details should look at the center's website and the laboratory's user programme pages, and should treat any detail seen only in a third-party summary with caution until it is confirmed there.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "QSC: Quantum Science Center. DOE: US Department of Energy. HPC: high-performance computing. QHPC: quantum-accelerated high-performance computing. openQSE: the center's collaborative software thrust. Transmon: a common superconducting qubit circuit. Neutral atom: an uncharged atom held by laser light. Trapped ion: a charged atom held in an electric field. Fault tolerant: able to compute correctly despite errors in components. Topological matter: materials whose properties are protected by their geometry. Appropriations: money approved by the US Congress.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: the Department of Energy announcement of November 2025 and Oak Ridge National Laboratory's news release of 4 November 2025. The Los Alamos release, the University of Tennessee release, a trade report and the sponsored Physics World interview were seen as search excerpts.",
        "Arithmetic marked as this page's own: the consistency of the funding totals and the partner count of 19. General explanations of QHPC are background knowledge and are labelled as such. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "2018", event: "The National Quantum Initiative Act is signed into law." },
    { year: "2020", event: "DOE creates five national quantum research centers; QSC is hosted at Oak Ridge." },
    { year: "2022", event: "Travis Humble becomes QSC director, per the Physics World interview." },
    { year: "4 November 2025", event: "DOE announces $625 million to renew the five centers; Oak Ridge announces $125 million through 2030 for QSC." },
    { year: "6 January 2026", event: "Los Alamos publishes its account of its role in the renewed center." },
  ],
  watch: [
    "Papers behind the more-than-100-qubit nuclear physics simulation.",
    "The first prototype QHPC system and its qubit count.",
    "Releases of the openQSE software and the platforms it supports.",
    "How the center compares transmon, neutral-atom and trapped-ion machines.",
    "Annual appropriations: whether the planned $25 million a year is delivered.",
  ],
  faq: [
    {
      q: "What is QSC?",
      a: "The Quantum Science Center is a US Department of Energy National Quantum Information Science Research Center headquartered at Oak Ridge National Laboratory. It was renewed in November 2025 through 2030 with a planned $125 million.",
    },
    {
      q: "What is quantum-accelerated HPC?",
      a: "It means using quantum processors as accelerators inside supercomputing workflows, so that a program runs mostly on classical hardware and hands specific pieces to a quantum machine.",
    },
    {
      q: "What are the five thrusts?",
      a: "Collaborative software (openQSE), hybrid algorithms, QHPC architectures, scientific applications and experimental baselines for quantum materials.",
    },
    {
      q: "Who are the partners?",
      a: "Oak Ridge's release names 19: Los Alamos and Pacific Northwest national laboratories, eight universities and nine companies and organisations including IBM, IonQ, Quantinuum, QuEra, Infleqtion, IQM, Atom Computing, Riverlane and the Unitary Foundation.",
    },
    {
      q: "Is the $125 million guaranteed?",
      a: "No. The department says selection is not a commitment to fund, and later years depend on congressional appropriations. $25 million is planned for year one.",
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
      title: "ORNL, partners secure $125M renewal for Quantum Science Center",
      url: "https://www.ornl.gov/news/ornl-partners-secure-125m-renewal-quantum-science-center",
      publisher: "Oak Ridge National Laboratory",
      note: "Primary source for thrusts, leaders, partners and results. Dated 4 November 2025.",
    },
    {
      title: "Los Alamos to play key role in renewed Quantum Science Center",
      url: "https://www.lanl.gov/media/news/1209-quantum-science-center",
      publisher: "Los Alamos National Laboratory",
      note: "Dated 6 January 2026. Seen as a search excerpt.",
    },
    {
      title: "Oak Ridge lab bags $125M to bolt quantum onto supercomputers",
      url: "https://www.theregister.com/2025/11/05/oak_ridge_125m_funding/",
      publisher: "The Register",
      note: "Trade report; seen as a search excerpt.",
    },
    {
      title: "Oak Ridge Quantum Science Center prioritizes joined-up thinking, multidisciplinary impacts",
      url: "https://physicsworld.com/a/oak-ridge-quantum-science-center-prioritizes-joined-up-thinking-multidisciplinary-impacts/",
      publisher: "Physics World",
      note: "Dated 8 December 2025. Sponsored by the Quantum Science Center; seen as a search excerpt.",
    },
    {
      title: "University of Tennessee expects $2.3 million from renewed Quantum Science Center funding",
      url: "https://www.eurekalert.org/news-releases/1105763",
      publisher: "EurekAlert",
      note: "Seen as a search excerpt.",
    },
  ],
  links: [
    { label: "National programme: United States", href: "/programmes/usa" },
    { label: "Company: IBM", href: "/companies/ibm" },
    { label: "Company: IonQ", href: "/companies/ionq" },
    { label: "Company: Quantinuum", href: "/companies/quantinuum" },
    { label: "Company: QuEra", href: "/companies/quera" },
    { label: "Jobs: United States", href: "/jobs/united-states" },
    { label: "News: United States", href: "/news/country/united-states" },
  ],
  checkedOn: "December 2026",
};
