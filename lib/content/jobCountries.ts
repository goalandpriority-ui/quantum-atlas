export type JobCountry = {
  slug: string;
  name: string;
  flag: string;
  adzuna: string;
  currency: string;
  indeedHost: string;
  linkedinLocation: string;
  tagline: string;
  metaDescription: string;
  snapshot: { label: string; value: string }[];
  overview: string[];
  hubs: { place: string; note: string }[];
  roles: { title: string; note: string }[];
  employers: { name: string; note: string }[];
  steps: string[];
  credentials: string[];
  practical: string[];
  links: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  reviewed: string;
};

export const JOBS_REVIEWED = "November 2026";

const COMMON_ROLES = {
  research: { title: "Research scientist or postdoctoral researcher", note: "Usually needs a PhD in physics, computer science, mathematics or engineering, plus publications." },
  software: { title: "Quantum software engineer", note: "Builds compilers, simulators, SDKs and cloud tooling. Strong classical engineers with quantum fundamentals can enter without a PhD." },
  hardware: { title: "Hardware, control and cryogenic engineer", note: "Works on qubit devices, control electronics, lasers, photonics and cryogenic systems. Electrical, mechanical and physics backgrounds all fit." },
  applied: { title: "Applications and algorithms developer", note: "Maps problems in chemistry, finance, logistics or machine learning to quantum or hybrid algorithms." },
  security: { title: "Post-quantum security engineer", note: "Plans and executes migration to new cryptographic standards. Needs cryptography and systems experience, not quantum physics." },
};

export const jobCountries: JobCountry[] = [
  {
    slug: "united-states",
    name: "United States",
    flag: "🇺🇸",
    adzuna: "us",
    currency: "USD",
    indeedHost: "www.indeed.com",
    linkedinLocation: "United States",
    tagline: "The largest quantum job market: hardware companies, big tech, national laboratories and universities.",
    metaDescription: "Quantum computing jobs in the United States: live openings, hiring hubs, employers, roles, how to apply and visa notes, updated automatically.",
    snapshot: [
      { label: "National programme", value: "National Quantum Initiative (Act of 2018)" },
      { label: "DOE centers", value: "5 centers renewed with $625 million (Nov 2025)" },
      { label: "NSF institutes", value: "8 Quantum Leap Challenge Institutes, over $290 million (Aug 2026)" },
      { label: "Typical employers", value: "Big tech, hardware startups, national labs, universities" },
    ],
    overview: [
      "The United States has the broadest range of quantum jobs in the world. Large technology companies run quantum research and cloud platforms, a dense group of hardware startups builds machines on every major qubit platform, national laboratories run federally funded research centers, and universities host institutes funded by the National Science Foundation. That variety means there is a route for researchers, software engineers, hardware engineers and applied specialists.",
      "Public funding supports the demand. The Department of Energy announced $625 million in November 2025 to renew five National Quantum Information Science Research Centers, and the National Science Foundation announced more than $290 million for eight Quantum Leap Challenge Institutes in August 2026. These centers hire postdocs, research engineers and technicians, and they train the graduate students who later move to industry.",
      "Competition is real. Many roles ask for a PhD, and software roles often ask for a record of quantum projects as well as strong engineering. Some positions at national laboratories and defence-related employers are restricted to citizens or permanent residents, so international candidates should read each posting's eligibility section before applying.",
    ],
    hubs: [
      { place: "San Francisco Bay Area", note: "Hardware startups, Google Quantum AI research and many software roles." },
      { place: "Boston and Cambridge", note: "University spinouts, neutral-atom and photonic companies, quantum chemistry and pharma." },
      { place: "Chicago", note: "Argonne National Laboratory (Q-NEXT), the University of Chicago and a growing industry cluster." },
      { place: "Seattle", note: "Microsoft's quantum work and Amazon's quantum cloud service." },
      { place: "Maryland and Washington DC", note: "Government labs, NIST and university research with a strong trapped-ion presence." },
      { place: "Colorado and New Mexico", note: "Atomic physics, NIST Boulder and national laboratory partnerships." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.software, COMMON_ROLES.hardware, COMMON_ROLES.applied, COMMON_ROLES.security],
    employers: [
      { name: "IBM, Google Quantum AI, Microsoft, Amazon", note: "Large firms with research, hardware and cloud roles." },
      { name: "IonQ, Rigetti, Quantinuum, QuEra, PsiQuantum, Atom Computing", note: "Hardware companies on trapped-ion, superconducting, neutral-atom and photonic platforms. Check each careers page." },
      { name: "Argonne, Brookhaven, Fermilab, Berkeley Lab, Oak Ridge, NIST", note: "Research and engineering roles with federal funding." },
      { name: "Universities and NSF institutes", note: "PhD, postdoctoral and research staff positions." },
    ],
    steps: [
      "Pick a lane: research, software, hardware, applications or security. Each lane has different expectations.",
      "Build two public projects with write-ups, for example a Bell-state experiment and a small algorithm on a simulator and real hardware.",
      "For research roles, aim for internships or REUs, then a PhD at a group in your area.",
      "For software roles, contribute to open-source quantum software and show strong engineering fundamentals.",
      "Apply to company careers pages directly as well as job boards, and ask your network for referrals.",
    ],
    credentials: [
      "Research roles: PhD in physics, computer science, mathematics or engineering.",
      "Software roles: BS or MS in computer science with quantum fundamentals and projects.",
      "Hardware roles: BS, MS or PhD in physics or electrical or mechanical engineering with lab experience.",
      "Certificates such as the IBM Qiskit developer certification help for software roles but do not replace projects.",
    ],
    practical: [
      "International students on F-1 can usually work after study through OPT, with a STEM extension for eligible degrees. Verify on official US government and university pages.",
      "Some national laboratory and defence-related roles require US citizenship or permanent residency.",
      "Salaries vary widely by role and city. Use the salary data shown on live postings and compare several sources.",
    ],
    links: [
      { label: "United States learning track", href: "/tracks/united-states" },
      { label: "Quantum hardware companies", href: "/companies" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "Do I need a PhD to work in quantum computing in the US?", a: "For research scientist and many hardware roles, usually yes. For software, cloud, tooling and security roles, strong engineers with a visible quantum project record are hired without one." },
      { q: "Which US cities have the most quantum jobs?", a: "The Bay Area, Boston and Cambridge, Chicago, Seattle, Maryland and Washington DC, and Colorado are common hubs. The live list on this page shows where openings are right now." },
      { q: "Can international students work in US quantum jobs?", a: "Many do, often through OPT after study and then employer sponsorship. Some roles require citizenship. Check each posting and official visa pages." },
    ],
    sources: [
      { label: "U.S. DOE: $625 million for National QIS Research Centers", url: "https://www.energy.gov/articles/energy-department-announces-625-million-advance-next-phase-national-quantum-information" },
      { label: "NSF: eight Quantum Leap Challenge Institutes", url: "https://nsf.gov/news/eight-nsf-research-institutes-propel-us-quantum-science-290m" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "india",
    name: "India",
    flag: "🇮🇳",
    adzuna: "in",
    currency: "INR",
    indeedHost: "in.indeed.com",
    linkedinLocation: "India",
    tagline: "A small but growing market shaped by the National Quantum Mission, research institutes, startups and global offices.",
    metaDescription: "Quantum computing jobs in India: live openings, National Quantum Mission context, institutes, startups, how to apply, updated automatically.",
    snapshot: [
      { label: "National programme", value: "National Quantum Mission, INR 6,003.65 crore, 2023-24 to 2030-31" },
      { label: "Hubs (T-Hubs)", value: "IISc, IIT Madras with C-DOT, IIT Bombay, IIT Delhi" },
      { label: "Startup support", value: "INR 68 crore reported for eight startups" },
      { label: "Typical employers", value: "Research institutes, startups, global tech offices" },
    ],
    overview: [
      "India's quantum job market is early-stage but moving. The National Quantum Mission has a budget of INR 6,003.65 crore for 2023-24 to 2030-31 and four thematic hubs at IISc Bengaluru (computing), IIT Madras with C-DOT (communication), IIT Bombay (sensing and metrology) and IIT Delhi (materials and devices). Funded research positions and projects are concentrated in and around these institutions and their partners.",
      "Startups are an important source of industry roles. Reports on the mission list support for eight quantum startups, including QpiAI India, QuNu Labs and Dimira Technologies. Large technology companies with Indian offices also hire for quantum software, cloud and research roles, though openings change often and many roles are remote or hybrid with global teams.",
      "Be realistic about the numbers. The count of dedicated quantum openings in India is much smaller than in the United States, so many people combine strong classical skills with quantum projects. Post-quantum security migration is a nearer-term opportunity that does not require a physics degree.",
    ],
    hubs: [
      { place: "Bengaluru", note: "IISc, RRI, many tech companies and startups." },
      { place: "Mumbai", note: "TIFR, IIT Bombay and finance-sector interest in applications." },
      { place: "Chennai", note: "IIT Madras, which hosts the quantum communication hub with C-DOT." },
      { place: "Delhi NCR", note: "IIT Delhi (materials and devices) and government agencies." },
      { place: "Hyderabad and Pune", note: "Technology companies and research institutes with quantum-adjacent teams." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.software, COMMON_ROLES.hardware, COMMON_ROLES.security, { title: "Project assistant or research associate", note: "Common entry role at institutes under funded projects. Good for building a research record before a PhD." }],
    employers: [
      { name: "QpiAI, QuNu Labs, Dimira Technologies", note: "Indian quantum startups named in reports on the mission's startup support." },
      { name: "TIFR, IISc, IITs, RRI, IISERs", note: "Research positions, project roles and PhD programmes." },
      { name: "DRDO, ISRO, C-DOT", note: "Defence, space and telecom organisations. Some roles are restricted to Indian citizens." },
      { name: "Global technology firms with Indian offices", note: "Quantum-adjacent software, cloud and research roles. Check careers pages." },
    ],
    steps: [
      "Decide whether you want research (PhD route) or industry (software, security, hardware).",
      "For research, plan GATE, IIT-JAM, CSIR-UGC NET or JEST as relevant, and read the institute's own admission pages.",
      "Build public projects on GitHub and write short explanations. Recruiters and professors check them.",
      "Write specific emails to research groups and startups. Mention a paper or a product detail and what you can do.",
      "Watch DST, institute and startup pages for project positions and fellowships.",
    ],
    credentials: [
      "Research roles: M.Tech, M.Sc. or PhD, often through GATE, JAM, NET or JEST routes.",
      "Software roles: B.Tech or M.Tech in computer science or electronics, with quantum projects.",
      "Security roles: cryptography and systems experience.",
      "NPTEL certificates from IIT courses are widely understood by Indian employers as a supporting signal.",
    ],
    practical: [
      "Many Indian quantum roles are remote or hybrid with global teams. Check time zone expectations.",
      "Pay information on postings can be sparse or estimated. Treat estimates with care.",
      "Some defence and space roles require Indian citizenship.",
    ],
    links: [
      { label: "India learning track", href: "/tracks/india" },
      { label: "Courses (NPTEL and IBM)", href: "/courses" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "Are there quantum jobs in India for freshers?", a: "A few, mainly project positions at institutes, startup internships and quantum-adjacent software roles. Building a public project record and a strong mathematics base helps most." },
      { q: "Do I need a PhD for quantum jobs in India?", a: "For research scientist roles, generally yes. Software, security and some startup roles accept strong engineers with projects." },
      { q: "Which Indian institutions are central to the National Quantum Mission?", a: "The four T-Hubs are at IISc Bengaluru, IIT Madras with C-DOT, IIT Bombay and IIT Delhi, with dozens of partner institutions." },
    ],
    sources: [
      { label: "DST: National Quantum Mission", url: "https://dst.gov.in/national-quantum-mission-nqm" },
      { label: "Wikipedia: National Quantum Mission India", url: "https://en.wikipedia.org/wiki/National_Quantum_Mission_India" },
      { label: "Kashmir Life: Parliament information on NQM", url: "https://kashmirlife.net/indias-rs-6003-crore-national-quantum-mission-advances-with-thematic-hubs-and-research-initiatives-387038/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "singapore",
    name: "Singapore",
    flag: "🇸🇬",
    adzuna: "sg",
    currency: "SGD",
    indeedHost: "sg.indeed.com",
    linkedinLocation: "Singapore",
    tagline: "A compact, well-funded ecosystem around CQT at NUS, the national strategy and a handful of startups.",
    metaDescription: "Quantum computing jobs in Singapore: live openings, National Quantum Strategy, CQT, employers, scholarships and how to apply, updated automatically.",
    snapshot: [
      { label: "National programme", value: "National Quantum Strategy (30 May 2024)" },
      { label: "Funding", value: "About S$300 million over five years" },
      { label: "Flagship centre", value: "Centre for Quantum Technologies, NUS" },
      { label: "Talent passes", value: "ONE Pass and Tech.Pass" },
    ],
    overview: [
      "Singapore announced its National Quantum Strategy on 30 May 2024 with about S$300 million over five years, after more than S$400 million of quantum research investment over two decades. The strategy includes a National Quantum Processor Initiative focused on neutral atom arrays and trapped ions, a National Quantum Sensor Programme, a National Quantum Computing Hub, and a scholarship scheme for master's and PhD students.",
      "The field is small. At the time of the announcement Singapore had around 200 quantum researchers and 150 PhD candidates, so the number of openings at any time is limited and competition from international applicants is strong. A clear technical profile and strong references matter. The government says its existing talent passes, ONE Pass and Tech.Pass, can be used to attract external talent.",
      "Applied roles are an important area. The computing hub targets finance, drug discovery and logistics, which suits Singapore's economy. Software and data professionals in those sectors who add quantum skills can find a path without moving to a pure research career.",
    ],
    hubs: [
      { place: "Kent Ridge and one-north", note: "NUS and the Centre for Quantum Technologies, A*STAR research institutes and technology companies." },
      { place: "Jurong and NTU area", note: "NTU research groups and engineering firms." },
      { place: "Central business district", note: "Banks and finance teams exploring quantum optimisation and risk." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.hardware, COMMON_ROLES.applied, COMMON_ROLES.software],
    employers: [
      { name: "CQT at NUS", note: "Flagship national research centre." },
      { name: "A*STAR, NTU, SUTD", note: "Research agency and universities named in the national strategy." },
      { name: "Horizon Quantum, SpeQtral, Entropica Labs", note: "Singapore-based quantum startups. Check each careers page and current status." },
      { name: "Banks and logistics firms", note: "Applied teams exploring quantum algorithms." },
    ],
    steps: [
      "Decide between research, hardware and applied tracks and match them to the national programmes.",
      "For graduate study, watch the National Quantum Office for scholarship calls and prepare references early.",
      "Build a concise public record of projects and a one-page statement.",
      "Network at public talks and through the scholarship's industry attachments.",
      "Apply to startups and companies directly and check pass requirements for your situation.",
    ],
    credentials: [
      "Research: PhD or master's with research output.",
      "Applied: degree in computer science, mathematics, finance or chemistry with quantum skills.",
      "Short professional courses exist, such as SUTD's two-day introduction and SIT's 60-hour course.",
    ],
    practical: [
      "Work pass rules change. Check official Singapore government pages for your situation.",
      "Cost of living is high, so compare package components, not only salary.",
      "Scholarship terms may include service obligations. Read them carefully.",
    ],
    links: [
      { label: "Singapore learning track", href: "/tracks/singapore" },
      { label: "Courses (SUTD and SIT)", href: "/courses" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "How many quantum jobs are there in Singapore?", a: "Few at any time. The government cited around 200 researchers and 150 PhD candidates when it announced the strategy. The live list shows current openings." },
      { q: "Can foreigners work in quantum in Singapore?", a: "Many researchers are international. The government says ONE Pass and Tech.Pass can be used to attract talent. Check eligibility on official pages." },
      { q: "Is there a scholarship for quantum study?", a: "The National Quantum Scholarships Scheme offers fully funded master's and PhD places. Check nqo.sg for the current call." },
    ],
    sources: [
      { label: "Singapore EDB: National Quantum Strategy", url: "https://www.edb.gov.sg/en/business-insights/insights/singapore-to-invest-about-s300-million-in-quantum-tech-research-and-talent.html" },
      { label: "CQT: strategy and scholarships", url: "https://www.cqt.sg/?p=15721" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    flag: "🇬🇧",
    adzuna: "gb",
    currency: "GBP",
    indeedHost: "uk.indeed.com",
    linkedinLocation: "United Kingdom",
    tagline: "Government-backed growth around Harwell, Oxford, Cambridge, Bristol and Edinburgh.",
    metaDescription: "Quantum computing jobs in the UK: live openings, £2 billion commitment, Harwell Quantum Cluster, employers and how to apply, updated automatically.",
    snapshot: [
      { label: "March 2026 commitment", value: "Up to £2 billion for quantum computing infrastructure by the early 2030s" },
      { label: "Procurement", value: "£1 billion programme to buy quantum computers (ProQure)" },
      { label: "Harwell Quantum Cluster", value: "Launched 14 November 2025; NQCC is the anchor facility" },
      { label: "10-year cluster targets", value: "1,000+ jobs, £1 billion+ investment, 100+ companies" },
    ],
    overview: [
      "The UK government announced on 17 March 2026 a commitment of £2 billion to build large-scale quantum computing infrastructure by the early 2030s, including £1 billion for a procurement programme, ProQure, to buy quantum computers directly from manufacturers, and more than £1 billion over four years for technology, skills and facilities. Application areas named include pharmaceuticals, finance, sensing and navigation, networking, medical diagnostics and secure communications.",
      "The Harwell Quantum Cluster launched on 14 November 2025 at the Harwell Science and Innovation Campus, led by the Science and Technology Facilities Council with the National Quantum Computing Centre as its anchor facility. Its ten-year targets are more than 1,000 skilled jobs, more than £1 billion of public and private investment and more than 100 quantum-focused companies. Targets are goals, not guarantees, but they show the direction of hiring.",
      "The UK also has long-established university strengths in Oxford, Cambridge, Bristol, Edinburgh, Glasgow and London, and a dense start-up scene. International candidates should check visa routes for skilled workers and researchers on official government pages.",
    ],
    hubs: [
      { place: "Harwell and Oxford", note: "National Quantum Computing Centre and the new quantum cluster." },
      { place: "Cambridge", note: "University groups, software and hardware startups." },
      { place: "London", note: "Finance-sector applications, startups and UCL and Imperial groups." },
      { place: "Bristol", note: "Photonics and quantum technology research." },
      { place: "Edinburgh", note: "Quantum Software Lab and strong algorithms research." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.software, COMMON_ROLES.hardware, COMMON_ROLES.applied],
    employers: [
      { name: "National Quantum Computing Centre", note: "National facility at Harwell. It hosted a 100-qubit system from Infleqtion, according to industry reporting." },
      { name: "Quantinuum, Oxford Quantum Circuits, Riverlane, Phasecraft, Quantum Motion", note: "UK-based or UK-active quantum companies. Check each careers page." },
      { name: "Universities and national research hubs", note: "Postdoc and research staff roles." },
      { name: "Banks and pharma", note: "Applied teams exploring quantum methods." },
    ],
    steps: [
      "Look at the Harwell and NQCC pages for current opportunities and events.",
      "Choose a lane and build projects. UK employers often value PhD research output for hardware and algorithms roles.",
      "Check UK visa routes if you are not a resident, using official government pages.",
      "Apply directly to companies and watch university job boards for research positions.",
    ],
    credentials: [
      "Research: PhD in physics, computer science, mathematics or engineering.",
      "Software: strong engineering degree with quantum projects.",
      "Hardware: physics or engineering degree with lab or cleanroom experience.",
    ],
    practical: [
      "Visa and sponsorship rules change. Use official UK government pages.",
      "Compare total package including pension, holidays and relocation help.",
    ],
    links: [
      { label: "Quantum companies", href: "/companies" },
      { label: "Hardware database", href: "/hardware" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "What is ProQure?", a: "A UK programme launched in 2026 to evaluate and buy quantum computers from manufacturers, backed by about £1 billion according to industry reporting of the March 2026 announcement." },
      { q: "Where is the National Quantum Computing Centre?", a: "At the Harwell Science and Innovation Campus in Oxfordshire. It is the anchor of the Harwell Quantum Cluster." },
      { q: "Do I need a PhD to work in UK quantum?", a: "Research and many hardware roles need one. Software and operations roles accept strong engineers." },
    ],
    sources: [
      { label: "Quantum Computing Report: UK commits £2 billion", url: "https://quantumcomputingreport.com/uk-government-commits-2-billion-2-67-billion-usd-to-national-quantum-scaling-and-procurement/" },
      { label: "UKRI: Harwell Quantum Cluster", url: "https://www.ukri.org/news/quantum-cluster-aims-to-create-jobs-and-attract-investment/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    adzuna: "ca",
    currency: "CAD",
    indeedHost: "ca.indeed.com",
    linkedinLocation: "Canada",
    tagline: "Home-grown quantum companies in Toronto, Sherbrooke, Montreal and Vancouver, backed by the Quantum Champions Program.",
    metaDescription: "Quantum computing jobs in Canada: live openings, Quantum Champions Program, Waterloo, Toronto, employers and how to apply, updated automatically.",
    snapshot: [
      { label: "Quantum Champions Program", value: "Phase 1 announced 15 December 2025, up to $92 million" },
      { label: "Phase 1 firms", value: "Anyon Systems, Nord Quantique, Photonic, Xanadu (up to $23 million each)" },
      { label: "Budget 2025", value: "$334.3 million over five years for quantum technologies" },
      { label: "Hubs", value: "Waterloo, Toronto, Sherbrooke, Montreal, Vancouver area" },
    ],
    overview: [
      "Canada has an unusual strength: several of its quantum companies are headquartered at home. On 15 December 2025 the government announced Phase 1 of the Canadian Quantum Champions Program, with up to $92 million and up to $23 million each for Anyon Systems, Nord Quantique, Photonic and Xanadu Quantum Technologies. It is part of a $334.3 million, five-year investment in quantum announced in Budget 2025, and the firms must stay headquartered in Canada and show a path to a logical qubit.",
      "That stability matters for job seekers. Companies in the program are expected to keep building in Canada, and the National Research Council will benchmark their progress. Later phases have not been announced, so funding for future rounds is uncertain.",
      "Canadian universities, especially around Waterloo, Toronto, Sherbrooke and Montreal, supply graduate talent. Roles span photonics, superconducting and spin hardware, software, and error correction. International candidates should check immigration pathways for skilled workers and graduates on official pages.",
    ],
    hubs: [
      { place: "Waterloo", note: "Institute for Quantum Computing and a dense technology ecosystem." },
      { place: "Toronto", note: "Xanadu and several startups, plus strong universities." },
      { place: "Sherbrooke", note: "Nord Quantique and Université de Sherbrooke research." },
      { place: "Montreal", note: "Anyon Systems and university research." },
      { place: "Vancouver area", note: "Photonic in Coquitlam and D-Wave in Burnaby." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.software, COMMON_ROLES.hardware, COMMON_ROLES.applied],
    employers: [
      { name: "Xanadu, Nord Quantique, Photonic, Anyon Systems", note: "The four Phase 1 Quantum Champions." },
      { name: "D-Wave", note: "Annealing-based quantum computing, with a presence in Burnaby." },
      { name: "University of Waterloo IQC, University of Toronto, Sherbrooke, Montreal", note: "Research and postdoc roles." },
      { name: "National Research Council of Canada", note: "Runs the benchmarking platform for the program." },
    ],
    steps: [
      "Pick a lane. Photonics, superconducting and software are all active in Canada.",
      "Check the careers pages of the four champion firms and D-Wave regularly.",
      "Look at university job boards for postdoc roles and research assistants.",
      "Check French-language expectations for Quebec roles.",
    ],
    credentials: [
      "Research: PhD for scientist roles.",
      "Software and engineering: relevant degree with quantum projects.",
      "Hardware: physics or electrical engineering with lab experience.",
    ],
    practical: [
      "Immigration pathways for skilled workers and graduates change. Use official Canadian government pages.",
      "Quebec roles may expect French. Check each posting.",
      "Funding for later phases of the Champions Program has not been announced.",
    ],
    links: [
      { label: "Xanadu company profile", href: "/companies/xanadu" },
      { label: "D-Wave company profile", href: "/companies/d-wave" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "What is the Canadian Quantum Champions Program?", a: "A federal programme announced on 15 December 2025 that funds Anyon Systems, Nord Quantique, Photonic and Xanadu with up to $23 million each in Phase 1, to help them build fault-tolerant quantum computers while staying in Canada." },
      { q: "Where are most Canadian quantum jobs?", a: "Around Waterloo and Toronto, Sherbrooke, Montreal and the Vancouver area." },
      { q: "Do I need French?", a: "For many Quebec roles, yes or it is an asset. Check each posting." },
    ],
    sources: [
      { label: "Government of Canada: Quantum Champions Program announcement", url: "https://www.canada.ca/en/innovation-science-economic-development/news/2025/12/minister-solomon-announces-major-new-quantum-initiative.html" },
      { label: "The Logic: Canada Quantum Champions Program", url: "https://thelogic.co/news/canada-quantum-champions-program/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "germany",
    name: "Germany",
    flag: "🇩🇪",
    adzuna: "de",
    currency: "EUR",
    indeedHost: "de.indeed.com",
    linkedinLocation: "Germany",
    tagline: "Strong public funding, DLR centres in Ulm and Hamburg, and a Munich-based startup cluster.",
    metaDescription: "Quantum computing jobs in Germany: live openings, the federal action concept, DLR Quantum Computing Initiative, employers and how to apply, updated automatically.",
    snapshot: [
      { label: "Federal action concept", value: "About €3 billion, 2023 to 2026" },
      { label: "DLR Quantum Computing Initiative", value: "€740 million over four years, about 80% to industry" },
      { label: "DLR innovation centres", value: "Ulm and Hamburg" },
      { label: "Hubs", value: "Munich, Ulm, Hamburg, Jülich, Berlin" },
    ],
    overview: [
      "Germany's federal government announced an action concept for quantum technologies worth about €3 billion for 2023 to 2026, including about €1.37 billion to the research ministry and around €800 million in the budgets of state-financed research institutes. The goals include building market-ready quantum products, training and attracting skilled workers and applying quantum technologies to climate, energy, health, mobility and security.",
      "The German Aerospace Center (DLR) runs the DLR Quantum Computing Initiative with €740 million over four years from the economics ministry, about 80 percent of it going to industry. It operates innovation centres in Ulm and Hamburg that provide cleanrooms and laboratories for joint development with companies. The page does not name specific companies, so check qci.dlr.de for partners and current openings.",
      "Budgets can change between years. Press reports in 2026 discussed reductions in parts of the quantum computing funding, so check the current federal budget position before relying on a specific programme. Job seekers should also expect German-language requirements at some employers, while research groups and startups often work in English.",
    ],
    hubs: [
      { place: "Munich", note: "Munich Quantum Valley, university groups and startups." },
      { place: "Ulm and Hamburg", note: "DLR innovation centres for quantum computing." },
      { place: "Jülich and Aachen", note: "Research centre and university groups in computing and technology." },
      { place: "Berlin", note: "Startups and software." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.hardware, COMMON_ROLES.software, COMMON_ROLES.applied],
    employers: [
      { name: "DLR Quantum Computing Initiative", note: "Research and engineering at Ulm and Hamburg." },
      { name: "IQM (Munich office), planqc, eleQtron", note: "Hardware startups active in Germany. Check each careers page." },
      { name: "Fraunhofer, Max Planck, Helmholtz centres, universities", note: "Research positions and PhD roles." },
      { name: "Industry R&D teams", note: "Automotive, chemicals and engineering firms exploring applications." },
    ],
    steps: [
      "Check DLR QCI, Munich Quantum Valley and university pages for openings.",
      "For PhD roles, many positions are advertised directly by research groups.",
      "Learn basic German for daily life even if work is in English.",
      "Check the federal funding position for programmes you rely on.",
    ],
    credentials: [
      "Research: master's and PhD in physics, engineering or computer science.",
      "Engineering and software: degree with quantum fundamentals and projects.",
    ],
    practical: [
      "EU and non-EU visa rules differ. Check official German pages for skilled worker and researcher routes.",
      "Many research roles are fixed-term. Check contract length and renewal terms.",
    ],
    links: [
      { label: "Quantum companies", href: "/companies" },
      { label: "Hardware database", href: "/hardware" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "Do I need German for quantum jobs in Germany?", a: "Research groups and startups often work in English, but some employers expect German. Check each posting." },
      { q: "What is the DLR Quantum Computing Initiative?", a: "A DLR programme to build an industrial base for quantum computers, funded with €740 million over four years from the federal economics ministry, with innovation centres in Ulm and Hamburg." },
      { q: "Is German quantum funding secure?", a: "The €3 billion action concept covers 2023 to 2026. Check current budget decisions for later years." },
    ],
    sources: [
      { label: "The Quantum Insider: Germany's €3 billion action plan", url: "https://thequantuminsider.com/2023/05/03/germany-announces-3-billion-euro-action-plan-for-a-universal-quantum-computer/" },
      { label: "DLR: Quantum Computing Initiative", url: "https://www.dlr.de/en/research-and-transfer/featured-topics/quantum-technologies/the-dlr-quantum-computing-initiative-qci" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    adzuna: "au",
    currency: "AUD",
    indeedHost: "au.indeed.com",
    linkedinLocation: "Australia",
    tagline: "Silicon-qubit expertise, the PsiQuantum build in Brisbane and a national quantum strategy.",
    metaDescription: "Quantum computing jobs in Australia: live openings, PsiQuantum Brisbane, national strategy, employers and how to apply, updated automatically.",
    snapshot: [
      { label: "National strategy", value: "Launched May 2023" },
      { label: "PsiQuantum commitment", value: "A$940 million from federal and Queensland governments (April 2024)" },
      { label: "Quantum businesses (Aug 2024)", value: "38, of which 25 headquartered in Australia" },
      { label: "Universities teaching quantum", value: "24, with 6 offering specialised degrees" },
    ],
    overview: [
      "Australia's quantum sector combines strong university research with a growing company base. The government report on the sector counted 38 quantum businesses as at August 2024, 25 headquartered in Australia and 13 overseas firms with a local presence. 24 universities teach quantum subjects, 6 of them with specialised quantum degrees, and 26 organisations pursue quantum research.",
      "The largest single commitment is to PsiQuantum. In April 2024 the Australian and Queensland governments jointly committed A$940 million to the company, which plans to build a utility-scale fault-tolerant quantum computer and set up its Asia-Pacific headquarters in Brisbane. Large projects like this create demand for engineers across photonics, cryogenics, manufacturing and software, though timelines are ambitious and subject to change.",
      "Australia has long-standing strength in silicon spin qubits and quantum control software, with companies in Sydney and across the east coast. Visa and sponsorship rules for international candidates should be checked on official Australian government pages.",
    ],
    hubs: [
      { place: "Sydney", note: "Silicon Quantum Computing, Diraq, Q-CTRL and UNSW and University of Sydney groups." },
      { place: "Brisbane", note: "PsiQuantum's Asia-Pacific headquarters and University of Queensland." },
      { place: "Melbourne", note: "University research and companies." },
      { place: "Canberra", note: "ANU, defence and government research." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.hardware, COMMON_ROLES.software, COMMON_ROLES.applied],
    employers: [
      { name: "PsiQuantum (Brisbane)", note: "Photonic quantum computing build in Queensland." },
      { name: "Silicon Quantum Computing, Diraq, Q-CTRL, Quantum Brilliance", note: "Australian quantum companies. Check each careers page." },
      { name: "UNSW, University of Sydney, University of Queensland, ANU", note: "Research and PhD roles." },
      { name: "Defence and government research", note: "Some roles are restricted to citizens." },
    ],
    steps: [
      "Look at the city and company combination you prefer, since opportunities cluster.",
      "Check PsiQuantum and local startup careers pages for engineering roles.",
      "For research, look at university and ARC Centre pages.",
      "Check visa options through official sources.",
    ],
    credentials: [
      "Research: PhD in physics, engineering or computer science.",
      "Engineering: degree in electrical, mechanical or photonics engineering.",
      "Software: computer science with quantum projects.",
    ],
    practical: [
      "Defence-linked roles often require citizenship and security clearance.",
      "Check sponsorship expectations before accepting relocations.",
    ],
    links: [
      { label: "Hardware database", href: "/hardware" },
      { label: "Companies", href: "/companies" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "What is PsiQuantum doing in Australia?", a: "In April 2024 the Australian and Queensland governments committed A$940 million to PsiQuantum, which will build a utility-scale fault-tolerant quantum computer and set up its Asia-Pacific headquarters in Brisbane." },
      { q: "How many quantum companies are there in Australia?", a: "The government's 2024 report counted 38 businesses, 25 of them headquartered in Australia." },
      { q: "Where can I study quantum in Australia?", a: "24 universities teach quantum subjects and 6 offer specialised degrees, according to the 2024 report." },
    ],
    sources: [
      { label: "Australian Government: State of the Australian Quantum Report 2024", url: "https://www.industry.gov.au/publications/state-australian-quantum-report-2024/glance-australias-quantum-ecosystem" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    flag: "🇳🇱",
    adzuna: "nl",
    currency: "EUR",
    indeedHost: "nl.indeed.com",
    linkedinLocation: "Netherlands",
    tagline: "A tightly connected ecosystem around QuTech in Delft, Amsterdam, Leiden, Eindhoven and Twente.",
    metaDescription: "Quantum computing jobs in the Netherlands: live openings, Quantum Delta NL, QuTech, employers and how to apply, updated automatically.",
    snapshot: [
      { label: "National programme", value: "Quantum Delta NL, €615 million from the National Growth Fund (2021)" },
      { label: "Four pillars", value: "R&D, talent, market creation, societal impact" },
      { label: "Industry projection", value: "30,000 high-tech jobs (programme projection)" },
      { label: "Research centre", value: "QuTech, Delft" },
    ],
    overview: [
      "The Netherlands announced €615 million from its National Growth Fund for Quantum Delta NL in April 2021, organised around four pillars: research and development, talent development, market creation and societal impact. The programme describes the country's main quantum clusters as lying within about an hour's drive of each other and working as one connected ecosystem. It projects 30,000 high-tech jobs, though projections are not guarantees.",
      "Delft is the best-known hub because of QuTech, a research institute of TU Delft and TNO. Startups spun out of the ecosystem build qubit chips, control electronics, photonic devices and software. Many Dutch employers use English as a working language, which makes the country accessible to international candidates.",
      "Check each company's own careers page for current roles, because a small ecosystem means individual postings matter more than aggregate statistics.",
    ],
    hubs: [
      { place: "Delft", note: "QuTech and several hardware and control-electronics startups." },
      { place: "Amsterdam", note: "University research and the QuSoft ecosystem." },
      { place: "Leiden", note: "University research and theory groups." },
      { place: "Eindhoven", note: "Technical university and high-tech industry." },
      { place: "Twente", note: "Photonics research and spinouts." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.hardware, COMMON_ROLES.software, COMMON_ROLES.applied],
    employers: [
      { name: "QuTech (TU Delft and TNO)", note: "Research institute with PhD, postdoc and engineering roles." },
      { name: "QuantWare, Qblox, Orange Quantum Systems, QuiX Quantum", note: "Dutch quantum hardware and control companies. Check each careers page and current status." },
      { name: "Universities in Amsterdam, Leiden, Eindhoven and Twente", note: "Research positions." },
    ],
    steps: [
      "Pick a lane and look at which city fits it: Delft for qubits and control, Twente for photonics.",
      "Check QuTech and company careers pages and university PhD vacancy lists.",
      "Plan the move: housing is tight in several cities, so start early.",
    ],
    credentials: [
      "Research: master's plus PhD for scientist roles.",
      "Engineering: electrical engineering, applied physics or computer science.",
    ],
    practical: [
      "Check Dutch immigration rules for highly skilled migrants and researchers on official pages.",
      "Housing is competitive in the main university cities.",
    ],
    links: [
      { label: "TU Delft hardware course", href: "/courses/delft-hardware-of-a-quantum-computer" },
      { label: "Quantum internet course", href: "/courses/delft-quantum-internet-and-quantum-computers" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "What is Quantum Delta NL?", a: "A national quantum programme awarded €615 million from the Dutch National Growth Fund in April 2021, covering research, talent, market creation and societal impact." },
      { q: "Is English enough for quantum jobs in the Netherlands?", a: "Often yes, since many research groups and startups work in English. Check each posting." },
      { q: "What is QuTech?", a: "A quantum research institute in Delft that is a collaboration between TU Delft and TNO." },
    ],
    sources: [
      { label: "QuTech: Quantum Delta NL awarded €615 million", url: "https://qutech.nl/2021/04/09/quantum-delta-nl-awarded-615-million-euro-from-netherlands-national-growth-fund-to-accelerate-quantum-technology/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "france",
    name: "France",
    flag: "🇫🇷",
    adzuna: "fr",
    currency: "EUR",
    indeedHost: "fr.indeed.com",
    linkedinLocation: "France",
    tagline: "A national strategy with fresh funding and home-grown champions such as Pasqal, Quandela and Alice & Bob.",
    metaDescription: "Quantum computing jobs in France: live openings, national quantum strategy, PROQCIMA, employers and how to apply, updated automatically.",
    snapshot: [
      { label: "National strategy", value: "Launched 2021 with €1.8 billion for 2021 to 2025" },
      { label: "Additional funding", value: "€1 billion announced 26 May 2026 through France 2030" },
      { label: "PROQCIMA", value: "€500 million over five years for quantum public procurement, to be extended 2026 to 2032" },
      { label: "Champions cited", value: "Pasqal, Quandela, Alice & Bob" },
    ],
    overview: [
      "France launched its national quantum strategy in 2021 with €1.8 billion for 2021 to 2025. On 26 May 2026 President Emmanuel Macron announced an additional €1 billion through France 2030, to strengthen research and talent development alongside sensors, communications and support for European supercomputer acquisitions. Part of the funding will extend PROQCIMA, a public procurement programme launched with €500 million over five years, to 2026 to 2032.",
      "Pasqal, Quandela and Alice & Bob are cited as French quantum champions whose growth prompted the new funding. They cover neutral-atom, photonic and superconducting cat-qubit approaches respectively. For job seekers this means a growing base of hardware, software and research roles in and around Paris and other research hubs.",
      "French-language skills help, especially in public research. Startups and some research groups work in English. Check each posting, and use official French government pages for visa and talent passport information.",
    ],
    hubs: [
      { place: "Paris and Île-de-France (Saclay)", note: "Many startups and research institutes." },
      { place: "Grenoble", note: "Research and microelectronics ecosystem." },
      { place: "Other university cities", note: "Research groups and spinouts." },
    ],
    roles: [COMMON_ROLES.research, COMMON_ROLES.hardware, COMMON_ROLES.software, COMMON_ROLES.applied],
    employers: [
      { name: "Pasqal, Quandela, Alice & Bob", note: "French quantum companies cited as national champions." },
      { name: "CNRS, CEA and universities", note: "Research positions, PhD and postdoc roles." },
      { name: "Large French industry and banks", note: "Applied teams exploring quantum algorithms. Check each careers page." },
    ],
    steps: [
      "Choose a lane and check the careers pages of the champions.",
      "For research, look at CNRS, CEA and university offers.",
      "Learn basic French and check visa routes on official pages.",
    ],
    credentials: [
      "Research: master's and PhD, often in physics, engineering or computer science.",
      "Engineering: degree in electronics, photonics or computer science.",
    ],
    practical: [
      "Public research positions often follow formal recruitment calendars. Check them early.",
      "Salary scales in public research are set by grade. Compare with industry packages.",
    ],
    links: [
      { label: "Pasqal profile", href: "/companies/pasqal" },
      { label: "Alice & Bob profile", href: "/companies/alice-bob" },
      { label: "Salary guide", href: "/salary" },
    ],
    faq: [
      { q: "How much is France investing in quantum?", a: "The 2021 strategy allocated €1.8 billion for 2021 to 2025, and President Macron announced an additional €1 billion on 26 May 2026 through France 2030." },
      { q: "What is PROQCIMA?", a: "A French public procurement programme for quantum computing launched with €500 million over five years, and part of the new funding extends it for 2026 to 2032." },
      { q: "Do I need French?", a: "Startups and some research groups work in English, but French helps, especially in public research." },
    ],
    sources: [
      { label: "Maddyness: Macron announces an additional €1 billion", url: "https://www.maddyness.com/uk/2026/05/26/macron-announces-an-additional-e1-billion-for-the-quantum-sector/" },
    ],
    reviewed: "November 2026",
  },
];

export function getJobCountry(slug: string) {
  return jobCountries.find((c) => c.slug === slug);
}
