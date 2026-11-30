export const PATENTS_REVIEWED = "November 2026";

export const jurisdictions = [
  {
    name: "United States",
    office: "USPTO",
    term: "20 years from the filing date",
    note: "Applications are normally published 18 months after the earliest filing date. Courts have limited patents on abstract ideas (Alice Corp. v. CLS Bank, 2014), so claims on quantum software are usually written around a concrete technical implementation.",
    search: "Google Patents, USPTO Patent Public Search",
  },
  {
    name: "Europe",
    office: "European Patent Office (EPO)",
    term: "20 years from the filing date",
    note: "Mathematical methods are excluded “as such”, but inventions that apply them to a technical problem, such as controlling qubits or correcting errors in hardware, can be patentable.",
    search: "Espacenet",
  },
  {
    name: "China",
    office: "CNIPA",
    term: "20 years for invention patents; 10 years for utility models",
    note: "China has a very large number of patent filings overall, so raw counts across countries need careful reading. Utility models are a cheaper, faster form with a shorter term.",
    search: "Google Patents, Espacenet, CNIPA search",
  },
  {
    name: "India",
    office: "Indian Patent Office",
    term: "20 years from the filing date",
    note: "Section 3(k) of the Patents Act excludes mathematical methods, business methods and computer programmes “per se”. Quantum hardware, control methods and communication systems can be patentable when they show a technical effect. A provisional application can be filed first and completed within 12 months. Fee concessions exist for startups and small entities, so check the current fee schedule.",
    search: "Indian Patent Office public search (InPASS), Google Patents",
  },
  {
    name: "Singapore",
    office: "Intellectual Property Office of Singapore (IPOS)",
    term: "20 years from the filing date",
    note: "A common base for companies and research institutions that want to file in Southeast Asia. Singapore also takes part in the PCT system.",
    search: "IPOS search, Google Patents",
  },
  {
    name: "International (PCT)",
    office: "WIPO, Patent Cooperation Treaty",
    term: "A filing route, not a patent",
    note: "One international application keeps the option to file in many countries open. National phase entry is generally due about 30 months after the earliest filing date.",
    search: "WIPO PATENTSCOPE",
  },
];

export const areas = [
  {
    area: "Quantum computing in general",
    cpc: "G06N 10/00",
    note: "The main class for quantum computing models and algorithms. Newer subdivisions cover models, physical realisations, algorithms and error handling.",
    players: "IBM, Google, Microsoft and many others",
  },
  {
    area: "Superconducting qubits and devices",
    cpc: "H10N 60 (formerly H01L 39), with G06N 10/40",
    note: "Josephson-junction circuits, resonators, couplers and the chips themselves.",
    players: "IBM, Google, Rigetti, IQM",
  },
  {
    area: "Trapped ions and neutral atoms",
    cpc: "G06N 10/40, with H05H 3 and G21K 1",
    note: "Traps, laser control, optical tweezers and shuttling of atoms or ions.",
    players: "IonQ, Quantinuum, QuEra, Pasqal, Atom Computing",
  },
  {
    area: "Photonic quantum computing",
    cpc: "G06N 10/40, with G02F and G02B",
    note: "Sources, detectors, waveguides and photonic circuits.",
    players: "Xanadu, PsiQuantum",
  },
  {
    area: "Quantum key distribution and communication",
    cpc: "H04L 9/0852 (quantum cryptography), with H04B 10/70",
    note: "Protocols such as BB84 as implemented in transmitters, receivers and networks.",
    players: "Toshiba, ID Quantique, many Chinese institutions",
  },
  {
    area: "Quantum annealing",
    cpc: "G06N 10/00 and G06N 7",
    note: "Annealer hardware, embedding methods and hybrid solvers.",
    players: "D-Wave",
  },
  {
    area: "Error correction and mitigation",
    cpc: "G06N 10/70",
    note: "Codes, decoders and noise-reduction methods.",
    players: "IBM, Google, Riverlane and others",
  },
];

export const whyCountsMislead = [
  { title: "Applications versus grants", text: "A filing is a request. A grant is a decision by an office that may take years. Counts that mix the two are not comparable." },
  { title: "Families", text: "One invention is often filed in several countries, producing several documents. Counting each one inflates the total, and counting families removes that." },
  { title: "Publication lag", text: "Applications are normally published about 18 months after filing. The most recent year is always undercounted." },
  { title: "Classification is fuzzy", text: "A patent about a cryogenic amplifier may or may not be labelled quantum. Different analysts draw the line in different places." },
  { title: "Names are messy", text: "The same company can appear under many assignee names, and subsidiaries or research institutes complicate attribution." },
  { title: "Quantity is not quality", text: "A few strong, broad patents can matter more than hundreds of narrow ones. Some filings are defensive, meant to prevent others from claiming the same ground." },
  { title: "Country of the filer versus country of filing", text: "A Chinese company may file in the US, and a US company in China. A table by country can mean either." },
];

export const lifecycle = [
  { step: "Invention and notebook records", text: "The inventors document what was made, when, and how." },
  { step: "Priority filing", text: "A first application sets the priority date. In India and elsewhere this can be a provisional application." },
  { step: "12 months to convert or extend", text: "Within a year, the applicant can file abroad or through the PCT, claiming the earlier date." },
  { step: "Publication at about 18 months", text: "The application becomes public in most systems, which is when researchers can find it." },
  { step: "Examination", text: "An examiner searches earlier work and issues objections. This back-and-forth can take years." },
  { step: "Grant or rejection", text: "If granted, the patent runs up to 20 years from filing in most countries, subject to renewal fees." },
];

export const readingTips = [
  { title: "Start with the claims", text: "The claims, not the abstract or title, define what is protected. Everything else is background." },
  { title: "Check the date and status", text: "Look for the priority date, whether it is granted or only an application, and whether renewal fees are being paid." },
  { title: "Find the family", text: "Related documents in other countries tell you where the owner wants protection." },
  { title: "Look at the cited work", text: "Citations show which earlier ideas the inventors say they build on, and they help you find other relevant patents." },
  { title: "Do not confuse a patent with a working product", text: "Patents describe ideas the inventors want to protect. They do not prove the device was built or that it performs as described." },
];

export const faq = [
  {
    q: "Can you patent a quantum algorithm?",
    a: "In many countries an algorithm as pure mathematics is not patentable. A method that applies it to a specific technical problem, or a device that implements it, may be. The rules differ by country, and a patent attorney should be consulted for any real filing.",
  },
  {
    q: "Which company has the most quantum patents?",
    a: "Published rankings differ because analysts count and classify differently, and we have not found a single authoritative figure. IBM, Google and Microsoft are among the large holders in the United States, and Chinese companies and universities file in large numbers too. Use the search steps on this page to check current numbers yourself.",
  },
  {
    q: "Do patents slow down quantum computing?",
    a: "There are arguments on both sides. Patents can fund research and protect investment, while overlapping claims can create licensing complexity. Many software tools, including IBM’s Qiskit, are released as open source under licences such as Apache 2.0, which includes a patent licence for users.",
  },
  {
    q: "Is this legal advice?",
    a: "No. This page is general education. For a filing, an infringement question or a licence, ask a registered patent attorney or agent.",
  },
];
