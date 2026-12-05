import type { Programme } from "./programmeTypes";

export const ntuInstitution: Programme = {
  slug: "ntu-singapore-quantum",
  name: "NTU Singapore: Quantum Science and Engineering Centre and Nanyang Quantum Hub",
  shortName: "NTU Singapore",
  country: "Singapore",
  tagline: "Nanyang Technological University's quantum chip centre and research hub: what each is, what its labs have reported and what the public record leaves out.",
  metaDescription:
    "Nanyang Technological University's Quantum Science and Engineering Centre (QSec) and Nanyang Quantum Hub: photonic chips, 2D-material emitters, links to CQT and the national processor initiative, and how to study there.",
  summary:
    "Nanyang Technological University in Singapore runs two named quantum bodies: the Quantum Science and Engineering Centre, launched in December 2021 with a focus on chips made with semiconductor methods, and the Nanyang Quantum Hub, a collaborative research platform with lab and office space on campus. NTU is also a node of the national Centre for Quantum Technologies. This page uses NTU's own pages and press releases to describe what each does and what remains unreported.",
  snapshot: [
    { label: "Centre", value: "Quantum Science and Engineering Centre (QSec), launched 7 December 2021, housed in NTU's College of Engineering" },
    { label: "Co-directors at launch", value: "Liu Ai Qun (School of Electrical and Electronic Engineering) and Kwek Leong Chuan (a CQT principal investigator)" },
    { label: "Hub", value: "Nanyang Quantum Hub: 1,100 sqm of lab space on levels 1 and 2 and 504 sqm of office space on level 3" },
    { label: "Research areas (hub)", value: "Applied quantum technologies and engineered quantum systems" },
    { label: "National role", value: "NTU is one of four nodes of the national Centre for Quantum Technologies" },
    { label: "Processor project", value: "Neutral-atom work for the National Quantum Processor Initiative is split between NUS and NTU" },
    { label: "Funding stated", value: "NTU's president said in 2021 that the National Research Foundation had invested over S$120 million in quantum engineering since 2018" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "Nanyang Technological University, called NTU, is one of Singapore's main research universities. Its quantum work is easy to miss because the country's best known quantum centre, CQT, sits at the National University of Singapore. But NTU has its own centre, its own hub and a place in the national structure, and this page explains how they fit together.",
        "The page is built from documents that were opened and read: NTU's news article on the launch of its Quantum Science and Engineering Centre, a speech by NTU's president at the launch, press coverage collected on NTU's corporate communications server, NTU's page for the Nanyang Quantum Hub, an NTU press summary of four research results from April 2025, a news item from the Centre for Quantum Technologies and a policy commentary. Several of these were read as search excerpts, which the sources list marks.",
        "Some things are not in the opened sources. The NTU news page on the centre does not name directors, facilities, projects beyond photonic chips, partners or funding amounts. The hub page does not name its principal investigators, partners or founding date. This page therefore uses press coverage for names and treats it as secondary. It does not rank NTU against other institutions and it does not claim any milestone for NTU's role in national programmes beyond what the sources say.",
        "A note on language. The word quantum in this page's title covers several fields, including quantum computing, communication and sensing, and materials that behave in quantum ways. NTU's work as described in the sources leans toward chips and photonics, meaning the use of light, and toward materials, so the page spends time explaining those terms.",
      ],
    },
    {
      heading: "Quantum chips and photonics in plain language",
      body: [
        "A quantum chip is a device built on a small piece of semiconductor or similar material that handles quantum information. NTU's centre emphasises chips made with semiconductor fabrication methods, the same family of processes used to make ordinary electronics. The case for this approach is that it could allow devices to be made in volume and at consistent quality, which is hard when each device is built by hand.",
        "A photonic chip uses particles of light, called photons, as carriers of quantum information. Light travels fast and does not interact strongly with its surroundings, which makes it suitable for communication and for some forms of computing. The difficulty is that photons do not interact with each other easily, so two-photon operations need special tricks, and photons are lost in components. NTU's page says the centre's key research area is photonic chips that exploit quantum properties of light, and that the centre is working on fabricating them at scale.",
        "Several of the sources use terms worth defining. A single-photon emitter is a device that sends out one photon at a time on demand. Quantum efficiency is the fraction of excitations that produce a useful photon. Backscattering is light being scattered backward in a chip, which wastes signal. Boson sampling is a task in which photons pass through an interferometer and the output pattern is sampled, which is hard for classical computers in general and is used as a test of photonic hardware.",
        "This is general background and not a claim about NTU. The statements about what NTU teams did come from NTU's own press materials and are attributed below.",
      ],
    },
    {
      heading: "The Quantum Science and Engineering Centre",
      body: [
        "NTU's news article, dated 7 December 2021, says the university launched the Quantum Science and Engineering Centre, known as QSec, to develop devices and technologies based on quantum science, with an emphasis on quantum chips made using semiconductor fabrication. The article calls it the first of its kind in Singapore. It says the chips underpin quantum computing, communication, cryptography, cybersecurity and sensor technology, and that the aim is to build engineering capability for chip-based quantum communication and computing, with better potential for commercialisation.",
        "The opening ceremony was attended by Chan Chun Sing, then Minister for Education, and NTU president Subra Suresh. The centre is housed at NTU's College of Engineering. Press coverage collected on NTU's server names two co-directors: Professor Liu Ai Qun of the School of Electrical and Electronic Engineering and Associate Professor Kwek Leong Chuan, who is also a principal investigator at CQT. Those names come from the press releases, not from the NTU news page itself, which does not list directors.",
        "The press coverage lists research areas for the centre: quantum key distribution chips, quantum computation, quantum and classical neural networks, cluster state computation and quantum sensing. It says the centre aims to train skilled manpower for quantum engineering, to promote and develop Singapore's quantum industry, and to collaborate with CQT on research and engineering application and an international platform with overseas partners.",
        "A local newspaper article in the same collection reports that microchips smaller than fingernails had been developed at the centre that could predict stock performance, encrypt data and model networks such as Covid-19 clusters. Those are the newspaper's descriptions of demonstrations, and the opened sources do not give technical details. This page treats them as claims made at a launch and not as measured results.",
      ],
    },
    {
      heading: "What NTU said about money in 2021",
      body: [
        "The only funding statement in the opened launch materials is in the speech by NTU's president. He said that since 2018 the National Research Foundation had invested more than S$120 million in the Quantum Engineering Programme to translate leading edge science and technologies into engineering devices and capabilities that meet industry and societal needs, and that NTU would play an important role in Singapore's quantum engineering efforts. The local newspaper repeated the S$120 million figure.",
        "That figure is a national programme total, not the centre's budget. A later policy commentary says the Quantum Engineering Programme began in 2018 with S$25 million over five years and was topped up with S$96.6 million in 2020 up to 2025, which sums to S$121.6 million. That is this page's own sum and is consistent with the president's figure of more than S$120 million. The sources do not say how much of it, if any, went to QSec.",
        "The NTU news page does not give a budget for QSec, and the hub page gives none either. So this page does not state one. If you need a figure, ask NTU or look for the centre's own annual reports.",
        "For the national strategy that followed in 2024, the budget is close to S$300 million over five years for the whole strategy, and it is discussed on the CQT page of this site. The sources opened do not say how much of it reaches NTU.",
      ],
    },
    {
      heading: "The Nanyang Quantum Hub",
      body: [
        "NTU's page describes the Nanyang Quantum Hub, NQH, as a world-class collaborative research platform focused on quantum technologies. It says the hub serves as a central meeting point for students and researchers from physics, computer science, mathematics and engineering, and that its main goal is to encourage cross-disciplinary exchange and innovation. It says the hub gives NTU a unified presence in quantum research, helping the university pursue opportunities from what it calls the second quantum revolution in both government and industry.",
        "The page gives two details about space: lab space of 1,100 square metres on levels 1 and 2, and office space of 504 square metres on level 3. It does not say which building houses the hub, although it lists three NTU addresses. It lists two research areas. Applied quantum technologies covers quantum computing, quantum sensors, quantum communication and quantum algorithms. Engineered quantum systems covers quantum photonic systems, quantum many-body systems, solid-state materials, cold atoms and superconducting resonators.",
        "The page says the hub has principal investigators with extensive quantum research experience, but it does not name them. It says the hub collaborates with universities and agencies without naming them. It has sections on publications, news, events and careers, and says it offers research opportunities for students that connect academic work with real applications. It gives no founding date.",
        "The relation between the centre and the hub is not explained in the opened pages. The most natural reading is that the centre is a chip and engineering centre, while the hub is a broader research platform, but the sources do not say how they divide work or whether they share staff. This page does not guess.",
      ],
    },
    {
      heading: "Research reported in April 2025",
      body: [
        "An NTU press summary published in April 2025, carried by a photonics news site, reports four results from NTU teams. The article does not name a journal for any of them or give funding sources, so this page treats each as a claim in a press summary and not as a verified result, and the underlying papers should be read to check.",
        "The first is single-photon emitters from a one-atom-thick layer of tungsten diselenide placed on an array of gold pillars, built by a team led by Professor Gao Weibo. The summary says the average quantum efficiency was 76.4 per cent and some devices exceeded 90 per cent, and calls it the first near-unity efficiency reported in two-dimensional materials. It notes that near-unity means the probability of non-radiative decay is close to zero, and that the average was not 100 per cent. The technique involved electric-field charge separation to suppress non-radiative decay.",
        "The second is a photonic chip that slows light across a broad frequency range without backscattering, using a design called a photonic Chern insulator, co-led by Professor Zhang Baile. The design strategy was proposed in 2021 and the chip was developed in 2025, according to the summary. The third is a room-temperature observation of ultra-strong coupling between excitons in tungsten disulfide and surface plasmons, by a team co-led by Professor Wang Qi Jie and Associate Professor Wei Lei, which the summary calls a first. It involved transferring the material onto gold nanostructures on a flexible polymer and tuning the coupling by strain.",
        "The fourth is an integrated photonic chip that calculates molecular vibronic spectra, built by Professor Kwek Leong Chuan, Professor Liu Ai Qun, who was an NTU researcher at the time of the study according to the summary, and an international team. It was demonstrated on formic acid and thymine using scattershot boson sampling. The summary calls it a proof of concept and says the team is working on complex molecules and excited-state transitions, without reporting results for them.",
        "Two cautions apply. The room-temperature coupling result is presented as a way to reduce cooling needs for quantum computers, but a coupling observation is not a working computer. And a proof of concept on two small molecules does not show an advantage over classical methods. The summary itself does not claim one.",
      ],
    },
    {
      heading: "NTU in the national structure",
      body: [
        "NTU is one of four nodes of the Centre for Quantum Technologies, along with the National University of Singapore, the Singapore University of Technology and Design and A*STAR, according to the centre's own page and a policy commentary. That means CQT principal investigators can be based at NTU, and PhD students in the national scholarship scheme can matriculate at NUS, NTU or SUTD, according to a conference page.",
        "A June 2025 CQT news item adds a concrete example. The neutral-atom project of the National Quantum Processor Initiative, which uses caesium atoms, is distributed between NUS and NTU, and its leader, David Wilkowski, holds an associate professor appointment at NTU. That project is one of the first two under the initiative, and the other, a trapped-ion project, is based wholly at NUS.",
        "The national initiative is described in the Economic Development Board's article as focusing on neutral atom arrays and trapped ions. So NTU is positioned in one of the two chosen platforms. The sources do not say how much of the project's resources are at NTU or what milestones it has.",
        "A speech published by the National Research Foundation in April 2026 on national quantum programmes does not mention NTU, according to the text read. That does not mean NTU has no role, only that the speech was a summary of national programmes and did not list institutions. This page notes it so that readers do not assume more public documentation exists than does.",
        "NTU is also named in the national quantum-safe network. The centre's page lists NTU among the partners of that testbed, with NUS and public-private partners, though the opened extract gives no detail.",
      ],
    },
    {
      heading: "How Singapore's quantum system fits together",
      body: [
        "Because NTU's role only makes sense inside the national structure, it helps to lay that structure out. At the top, the National Research Foundation funds research and the National Quantum Office, set up in 2022 and hosted by A*STAR, coordinates the strategy. The National Quantum Strategy, announced in May 2024, names four initiatives: CQT, the Quantum Engineering Programme 3.0, the National Quantum Processor Initiative and the National Quantum Scholarship Scheme.",
        "Beneath those sit programme platforms. The National Quantum Computing Hub works on software and applications, the National Quantum Federated Foundry offers design, fabrication and characterisation services, the National Quantum-Safe Network is a communication testbed, the processor initiative builds machines, and a sensor programme targets navigation, timing and imaging. Each is led by named people at CQT, A*STAR or a university, according to CQT's June 2025 item.",
        "Universities supply people and labs. NUS hosts CQT, and the trapped-ion processor project is based wholly there. NTU hosts QSec and the Nanyang Quantum Hub, and shares the neutral-atom project. SUTD and A*STAR are the other two CQT nodes. This arrangement means a researcher at NTU can be a CQT principal investigator, and a project can have members at two universities.",
        "Why this matters for a reader: the separate NTU labels, such as QSec and the hub, are not competing with the national programmes. They are the university-level homes of people who also take part in them. If you are trying to find who to contact, the national programme pages tell you the leads, and the university pages tell you where the labs are.",
        "The structure also helps to read news. A headline that says Singapore built something may refer to a national programme, a CQT group, an NTU lab or a company. Checking which body is named usually tells you how far along the work is.",
      ],
    },
    {
      heading: "Reading the 2021 launch claims critically",
      body: [
        "Launch events produce confident language, and the 2021 coverage is no exception. A local newspaper said microchips smaller than fingernails had been developed that could predict stock performance, encrypt data and model networks such as Covid-19 clusters. Those three examples correspond to three different kinds of quantum task: a machine-learning or simulation task, a key distribution task and a network simulation task. A single chip doing all three would be remarkable. More likely, different chips or setups were shown for different tasks, but the coverage does not say.",
        "Questions worth asking about such demonstrations are simple. How many qubits or photonic modes were involved? Was the task one that a laptop could also do? Was the result compared with a classical method? Was it published in a peer-reviewed paper? The opened sources answer none of these, which is normal for newspaper coverage and does not mean the work was weak. It means the coverage cannot be used to judge it.",
        "The same applies to the stated aim of better commercialisation potential. That is a goal. The sources opened give no list of products, licences or spin-offs from QSec. CQT's pages name spin-offs from CQT, but no source opened names one from NTU's centre.",
        "A reader can still take some information from the launch. The centre was set up with a focus on chips, with a government minister present, a university president publicly committing to quantum engineering and a stated link to CQT. Those facts show institutional intent. They do not show results.",
      ],
    },
    {
      heading: "What to check before relying on an NTU press result",
      body: [
        "University press offices write for a general audience, and the April 2025 summary shows the usual pattern. The headline results are real findings described in the most favourable terms. To judge them, follow a short checklist.",
        "First, find the paper. The summary names no journal, so search the lead authors' names with the topic. Second, read the abstract for the actual numbers. An average quantum efficiency of 76.4 per cent is a good result in a hard material, and the best devices above 90 per cent are better still, but the abstract will say how many devices were measured and under what conditions. Third, check whether the claim of a first is qualified, for example first in a particular material class or at a particular temperature.",
        "Fourth, ask what the next step is. A single-photon emitter in a two-dimensional material still has to be integrated into a chip, coupled to a waveguide and made reproducible across a wafer. A slow-light chip has to be shown to work with real quantum states. A room-temperature coupling result has to be turned into a device. The summary describes each result as a step, and the honest reading is that each is a component-level result.",
        "Fifth, look for independent confirmation. In fast-moving fields several groups work on the same problems, and a result gains weight when others reproduce it or build on it. For the material and photonics topics here, that checking can be done by reading citing papers.",
      ],
    },
    {
      heading: "NTU and NUS: how the two Singapore centres relate",
      body: [
        "Readers often ask which Singapore university to choose for quantum study. The sources opened do not rank them, and this page does not. They do show how the two relate. CQT is hosted by NUS and has existed since 2007, with a national coordinating role since January 2025. NTU's centre was launched in 2021 and focuses on chips. CQT lists NTU as a node, and the QSec co-director is a CQT principal investigator, so the two are linked by people as well as structure.",
        "On platforms, the national processor initiative places trapped-ion work at NUS and neutral-atom work across NUS and NTU. On engineering, the federated foundry sits at A*STAR. On communication, the quantum-safe network involves CQT, NUS and NTU. So a student interested in atoms may find work on both campuses, and a student interested in chips and light may look at NTU's centre first.",
        "For a prospective PhD student, the national scholarship scheme described by CQT allows matriculation at NUS, NTU or SUTD, so the choice of campus can follow the choice of supervisor. That is a practical point: pick the project and the person first, and then the campus.",
        "None of this should be read as a recommendation. It is a map of what the opened sources say, and you should check each institution's own pages for current programmes.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "From the opened sources, several strengths stand out. The first is a clear niche. Many quantum centres try to cover everything. NTU's centre states a focus on chip-based devices made with semiconductor methods, and its reported results in 2025 concentrate on photonics and two-dimensional materials. A focused niche can make it easier to build a recognisable strength.",
        "The second is a link to the national centre. Because NTU is a node of CQT, its researchers can join national programmes, and the centre's co-director is also a CQT principal investigator, which helps coordination.",
        "The third is space and structure. The hub has about 1,100 square metres of laboratory space and 504 square metres of office space, which is a concrete commitment, even though the page does not list equipment.",
        "The fourth is breadth within materials and photonics. The April 2025 summary covers emitters, slow-light chips, room-temperature coupling and molecular simulation, which shows a range of capability from materials to circuits.",
        "The fifth is a link to engineering and training. The 2021 materials describe an aim to train skilled manpower and promote Singapore's quantum industry, which fits the national talent goals.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "The opened sources leave several questions unanswered. There is no budget for QSec or the hub. There is no list of the hub's principal investigators. The 2021 launch materials are five years old, and the opened pages give no update on the centre's current staff, projects or facilities, so the co-director names should be checked.",
        "The April 2025 summary gives no journal names or funding sources, which makes the results harder to verify without searching for the papers. The claim of a first for near-unity efficiency in two-dimensional materials, and the claim of a first for room-temperature ultra-strong coupling in the described system, are claims by NTU's press office that should be checked against the literature.",
        "NTU's role in the national processor initiative is described only in a single sentence in a CQT item, with no milestones. The relation between NTU's centre and the national foundry, the quantum-safe network and the sensor programme is not described.",
        "The talent picture is also not reported. The sources give no count of NTU students or graduates in quantum, and no placement data.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "A few places do not line up. The first is how the centre's directors are described. The press releases name Liu Ai Qun and Kwek Leong Chuan as co-directors, and the NTU news page itself names none. The April 2025 summary calls Kwek the co-director of QSec but describes Liu as an NTU researcher at the time of the study, which suggests his status may have changed. The sources do not say.",
        "The second is names. The centre appears as QSec, the Quantum Science and Engineering Centre and, in one press item, the Center for Quantum Science and Engineering. The hub appears as the Nanyang Quantum Hub and NQH. Press items also use S$ or plain dollar signs for amounts, and the S$120 million figure is given as a dollar figure in a local paper.",
        "The third is the launch date. The NTU news page is dated 7 December 2021, which matches the speech, while press items are dated 8 December 2021 and later. The ceremony took place on the afternoon of 7 December, so the dates are consistent.",
        "The fourth is the extent of the hub. The page lists addresses at three campuses without saying which one houses the hub.",
        "When a figure matters for a decision, go back to the primary page and read its date.",
      ],
    },
    {
      heading: "For students: how to approach NTU",
      body: [
        "This is general guidance and not an admissions statement. Rules change, so read NTU's own admissions pages and the pages of the school you are interested in. The hub page says it offers research opportunities for students, but gives no details, so ask the hub directly.",
        "For the photonics and materials work described here, a useful preparation is quantum mechanics at an introductory graduate level, electromagnetism and optics, solid-state physics and a programming language such as Python for simulation and data analysis. For device work, learn about semiconductor fabrication, thin films and optical measurement. For the computing side, the lessons on this site on qubits and gates are a starting point.",
        "Because NTU is a node of CQT, students interested in the national scholarship should read the CQT pages as well. The national scheme's PhD students can matriculate at NUS, NTU or SUTD.",
        "Read a group's recent papers before writing to a professor, and say specifically what interests you. None of the opened sources reports placement or salary data for NTU, so this page does not either.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers outside academia can engage with NTU's quantum work in several ways. The 2021 materials say the centre aims to promote and develop Singapore's quantum industry. The hub page says it collaborates with universities and agencies and offers collaboration opportunities. National programmes such as the federated foundry and the quantum-safe network, led from other institutions, also involve NTU researchers.",
        "Skills that are likely to matter are photonic chip design and measurement, semiconductor and thin-film fabrication, cryogenic and optical engineering, and software for control and simulation. This is a general observation about the field and not a published skills list.",
        "A practical tip: if you plan a project involving chips, ask about fabrication access and design rules at the start, because the process determines what can be built. The opened sources do not describe NTU's fabrication facilities.",
        "The jobs pages on this site collect roles for Singapore and other countries, and the hardware pages describe the platforms NTU's work relates to.",
      ],
    },
    {
      heading: "How to read news about NTU and Singapore's quantum plans",
      body: [
        "Singapore's quantum news mixes launches, funding figures, partnerships and research results. A launch means a body was set up. A funding figure means money was approved, often for a bundle of programmes. A partnership means an agreement was signed. A research result is evidence that something works, but only under stated conditions.",
        "When a university press release says a result is a first, check the specific claim and the comparison. When it gives an efficiency, check whether it is an average or the best device. When it describes a chip that can predict stock performance or encrypt data, ask what the demonstration actually was. When it says a result could reduce cooling needs, remember that this is an expected benefit and not a deployed one.",
        "Prefer primary sources, such as the university's own pages, the National Research Foundation and the underlying papers. Treat press summaries and trade sites as pointers.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "NTU: Nanyang Technological University. QSec: Quantum Science and Engineering Centre. NQH: Nanyang Quantum Hub. CQT: Centre for Quantum Technologies. Photonic chip: a chip that guides and processes light. Single-photon emitter: a device that emits one photon at a time. Quantum efficiency: the fraction of excitations that produce a useful photon. 2D material: a crystal one or a few atoms thick. Exciton: a bound pair of an electron and a hole in a material. Plasmon: a collective oscillation of electrons at a metal surface. Chern insulator: a material or structure with a topologically protected edge behaviour. Boson sampling: a task in which photons pass through an interferometer and the output is sampled. Vibronic spectrum: a spectrum that arises from coupled electronic and vibrational transitions in a molecule. NQPI: National Quantum Processor Initiative.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: NTU's news article on QSec, NTU's Nanyang Quantum Hub page and an NTU press summary of April 2025. Press coverage of the 2021 launch, a speech by NTU's president at the launch and the Centre for Quantum Technologies' June 2025 news item were read as search excerpts or extracts. A policy commentary from the S. Rajaratnam School of International Studies and an Economic Development Board article provided national context.",
        "The page does not claim any milestone beyond what these sources say. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "2018", event: "Singapore's Quantum Engineering Programme is set up; NTU's president later says more than S$120 million has been invested since then." },
    { year: "7 December 2021", event: "NTU launches the Quantum Science and Engineering Centre at an event with the Minister for Education." },
    { year: "May 2024", event: "Singapore announces its National Quantum Strategy with close to S$300 million over five years." },
    { year: "January 2025", event: "CQT is elevated to a flagship national centre with nodes including NTU." },
    { year: "April 2025", event: "NTU press summary reports four photonics and materials results." },
    { year: "June 2025", event: "CQT reports a neutral-atom processor project split between NUS and NTU." },
  ],
  watch: [
    "Current directors, staff and projects of QSec and the Nanyang Quantum Hub.",
    "A budget or facility list for the hub, which the opened page does not give.",
    "Peer-reviewed papers behind the April 2025 claims, and independent replication.",
    "Milestones from the neutral-atom processor project that involves NTU.",
    "Scholarship intake and graduate counts across the national nodes.",
  ],
  faq: [
    {
      q: "What is QSec?",
      a: "The Quantum Science and Engineering Centre is an NTU centre launched on 7 December 2021 to develop quantum devices, with an emphasis on chips made using semiconductor fabrication, including photonic chips.",
    },
    {
      q: "What is the Nanyang Quantum Hub?",
      a: "It is a collaborative research platform at NTU with 1,100 square metres of lab space and 504 square metres of office space, covering applied quantum technologies and engineered quantum systems.",
    },
    {
      q: "Is NTU part of CQT?",
      a: "NTU is one of four nodes of the Centre for Quantum Technologies, along with NUS, SUTD and A*STAR. CQT is hosted by NUS, and NTU keeps its own centre and hub.",
    },
    {
      q: "Did NTU build a quantum computer?",
      a: "None of the opened sources reports a quantum computer built at NTU. The sources report chip components and proofs of concept, and a neutral-atom processor project shared with NUS under a national initiative.",
    },
    {
      q: "How much money does NTU receive for quantum research?",
      a: "The opened sources give no budget for NTU's centre or hub. The only figure is a 2021 statement that the National Research Foundation had invested over S$120 million in the Quantum Engineering Programme since 2018.",
    },
  ],
  refs: [
    {
      title: "New quantum engineering centre to unleash chip-based technologies",
      url: "https://www.ntu.edu.sg/news/detail/quantum-engineering-centre-seeks-to-unleash-quantum-based-chip-technologies",
      publisher: "Nanyang Technological University",
      note: "Primary source for the centre's purpose and launch; names no directors.",
    },
    {
      title: "Speech by Professor Subra Suresh on the Quantum Science and Engineering Centre launch",
      url: "https://www.ntu.edu.sg/news/detail/detail/quantum-engineering-centre-seeks-to-unleash-quantum-based-chip-technologies/speech-by-professor-subra-suresh-on-quantum-science-and-engineering-centre-launch",
      publisher: "Nanyang Technological University",
      note: "Dated 7 December 2021; seen as a search excerpt.",
    },
    {
      title: "NTU Singapore launches Quantum Science and Engineering Centre",
      url: "https://www.eurekalert.org/news-releases/937252",
      publisher: "NTU via EurekAlert",
      note: "Press release naming the two co-directors; seen as a search excerpt.",
    },
    {
      title: "NTU launches centre for quantum research and chip development",
      url: "https://www3.ntu.edu.sg/CorpComms2/Documents/2021/12_Dec/ST_211208_QSec.pdf",
      publisher: "The Straits Times, hosted by NTU",
      note: "Newspaper coverage; descriptions of demonstrations are the paper's.",
    },
    {
      title: "NTU Singapore Launches Quantum Science and Engineering Centre",
      url: "https://www3.ntu.edu.sg/CorpComms2/Documents/2021/12_Dec/Opengov_211218_QSec.pdf",
      publisher: "OpenGov Asia, hosted by NTU",
      note: "Lists the centre's research areas; seen as a search excerpt.",
    },
    {
      title: "Nanyang Quantum Hub",
      url: "https://ntu.edu.sg/nqh",
      publisher: "Nanyang Technological University",
      note: "Primary source for space, research areas and mission; no founding date or named investigators.",
    },
    {
      title: "NTU researchers achieve major leap in quantum tech with light-driven breakthroughs",
      url: "https://www3.ntu.edu.sg/corpcomms2/Documents/2025/04_Apr/GoPhotonics_250418_quantum.pdf",
      publisher: "NTU press summary via GoPhotonics, 18 April 2025",
      note: "Four results reported; no journal or funding named.",
    },
    {
      title: "CQT updates roles in national quantum programmes",
      url: "https://www.cqt.sg/?p=20697",
      publisher: "Centre for Quantum Technologies",
      note: "News item dated 17 June 2025; source for the NUS and NTU neutral-atom project.",
    },
    {
      title: "The Centre for Quantum Technologies: what we do",
      url: "https://www.cqt.sg/?p=987",
      publisher: "Centre for Quantum Technologies",
      note: "Lists the four nodes and national programmes.",
    },
    {
      title: "Singapore's National Quantum Strategy Turns One",
      url: "https://rsis.edu.sg/rsis-publication/idss/ip25069-singapores-national-quantum-strategy-turns-one/",
      publisher: "S. Rajaratnam School of International Studies",
      note: "Policy commentary dated 30 June 2025; Quantum Engineering Programme funding history.",
    },
    {
      title: "Singapore to invest about S$300 million in quantum tech research and talent",
      url: "https://www.edb.gov.sg/en/news-and-insights/insights/singapore-to-invest-about-s300-million-in-quantum-tech-research-and-talent",
      publisher: "Economic Development Board",
      note: "Seen as a search excerpt.",
    },
    {
      title: "Speech at the 3rd Quantum Industry Day, 23 April 2026",
      url: "https://www.nrf.gov.sg/files/GOH_Speech_at_3rd_Quantum_Industry_Day_GOH__23_Apr_2026_.pdf",
      publisher: "National Research Foundation",
      note: "Does not mention NTU.",
    },
  ],
  links: [
    { label: "National programme: Singapore", href: "/programmes/singapore" },
    { label: "Institution: CQT, Singapore", href: "/institutions/cqt-singapore" },
    { label: "Hardware: Quantinuum H2 (trapped ion)", href: "/hardware/quantinuum-h2" },
    { label: "Jobs: Singapore", href: "/jobs/singapore" },
    { label: "News: Singapore", href: "/news/country/singapore" },
  ],
  checkedOn: "December 2026",
};
