export type TrackLink = { label: string; href: string };
export type TrackStage = { key: string; label: string; intro: string; steps: string[] };
export type TrackPhase = { weeks: string; focus: string; do: string[]; links: TrackLink[]; local: string };
export type TrackProgram = { name: string; what: string; howToJoin: string; check: boolean };
export type TrackDeepDive = { title: string; paras: string[]; bullets?: string[] };
export type TrackFunding = { name: string; detail: string; check: boolean };

export type CountryTrack = {
  slug: "india" | "singapore" | "united-states";
  name: string;
  flag: string;
  tagline: string;
  metaDescription: string;
  snapshot: { label: string; value: string }[];
  whyHere: string[];
  programs: TrackProgram[];
  stages: TrackStage[];
  plan: TrackPhase[];
  funding: TrackFunding[];
  careers: string[];
  employers: { name: string; note: string }[];
  practical: string[];
  mistakes: string[];
  courseSlugs: string[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  deepDives: TrackDeepDive[];
  checklist: string[];
  reviewed: string;
};

export const TRACKS_REVIEWED = "November 2026";

export const tracks: CountryTrack[] = [
  /* ───────────────────────────── INDIA ───────────────────────────── */
  {
    slug: "india",
    name: "India",
    flag: "🇮🇳",
    tagline: "How to build a quantum career from India: the national mission, the exams, the institutions and a 12-week plan you can start today.",
    metaDescription:
      "A practical quantum computing track for learners in India: National Quantum Mission, T-Hubs, GATE and JAM routes, IISc M.Tech, free courses, careers and a 12-week plan.",
    snapshot: [
      { label: "National programme", value: "National Quantum Mission (NQM)" },
      { label: "Approved budget", value: "INR 6,003.65 crore (about US$730 million)" },
      { label: "Mission period", value: "2023-24 to 2030-31" },
      { label: "Focus areas", value: "Computing, communication, sensing and metrology, materials and devices" },
      { label: "Thematic hubs (T-Hubs)", value: "4, announced 30 September 2024" },
      { label: "Key entry exams", value: "JEE, GATE, IIT-JAM, CSIR-UGC NET, JEST" },
    ],
    whyHere: [
      "India started late in quantum technology compared with the United States or Europe, but the national mission changed the picture. The Union Cabinet approved the National Quantum Mission with a budget of INR 6,003.65 crore for 2023-24 to 2030-31. It covers four areas: quantum computing, quantum communication, quantum sensing and metrology, and quantum materials and devices. For a learner, the important effect is not the headline number. It is that four national hubs, funded fellowships, startup support and new postgraduate programmes now exist where there was almost nothing a decade ago.",
      "The mission announced four thematic hubs (T-Hubs) on 30 September 2024 after evaluating 384 submissions and selecting 17 proposals. According to the information the government gave Parliament, the hubs are: IISc Bengaluru for quantum computing, IIT Madras together with C-DOT for quantum communication, IIT Bombay for quantum sensing and metrology, and IIT Delhi for quantum materials and devices. If you want to work in Indian quantum research, these four places, and the 40-plus institutions partnered with them, are where the funded positions and projects will cluster.",
      "There are also visible hardware and communication milestones. DRDO and TIFR Mumbai have reported a 6-qubit quantum processor, and the Department of Space has tested free-space quantum key distribution over 300 metres. These are early-stage results compared with the largest machines abroad, and you should read them as proof that Indian groups can build and test real devices, not as evidence that India has a competitive large-scale computer. Our research and hardware pages explain how to judge such claims.",
      "A realistic view helps you plan. Quantum is a small field everywhere. India's postgraduate seats in the subject are limited, and reports on the mission note that it did not come with a large new budget for extra research seats. That makes preparation and a strong foundation more important than speed: the people who get the few places are usually those who show solid mathematics, some hands-on circuit work and a clear reason for choosing a particular group.",
    ],
    programs: [
      {
        name: "IISc Bengaluru: M.Tech in Quantum Technology",
        what: "A two-year, course-based programme with a project, hosted by the Department of Instrumentation and Applied Physics. It totals 64 credits, including 20 project credits. After the first semester you choose a thrust: quantum computation and simulation, quantum communications, quantum measurement and sensing, or materials for quantum technologies. Core courses include a survey of quantum technologies, introduction to quantum computation, quantum communications and cryptography, and a basic quantum technology laboratory. Students may convert to a PhD under IISc rules.",
        howToJoin: "Engineering graduates (B.E. or B.Tech.) and four-year B.S. or M.Sc. science graduates are eligible with a valid GATE score and a strong mathematics background, followed by an interview. The programme page lists accepted GATE papers such as AE, CS, EC, EE, PH and MA. Intake has averaged about 20 students, so competition is real. Confirm the current cycle, dates and papers on the IISc IQTI page.",
        check: false,
      },
      {
        name: "IIT Madras, IIT Bombay, IIT Delhi (T-Hub hosts)",
        what: "Each hosts a national T-Hub in a different theme. For a student the practical meaning is research groups, project positions and seminars in that theme: communication at Madras (with C-DOT), sensing and metrology at Bombay, materials and devices at Delhi.",
        howToJoin: "Routes include M.Tech through GATE, M.Sc. through IIT-JAM, and PhD through institute admissions. Quantum-specific courses and seat availability differ by department and year, so check each department page rather than assuming a dedicated degree exists.",
        check: true,
      },
      {
        name: "TIFR Mumbai, RRI Bengaluru, IISERs and other research institutes",
        what: "Long-standing physics institutes with quantum optics, quantum information and condensed-matter groups. TIFR Mumbai worked with DRDO on the reported 6-qubit processor.",
        howToJoin: "Usually through integrated PhD or PhD programmes that use national tests such as JEST or CSIR-UGC NET, plus interviews. Each institute publishes its own cycle.",
        check: true,
      },
      {
        name: "AICTE-aligned quantum technology curriculum",
        what: "The mission reports a quantum technology curriculum developed with AICTE so that more engineering colleges can offer introductory courses. Adoption varies by college.",
        howToJoin: "Ask your own department whether a quantum elective is offered. If not, the free courses on our Courses page cover similar ground.",
        check: true,
      },
    ],
    stages: [
      {
        key: "school",
        label: "Class 11-12 student",
        intro: "You do not need to decide on quantum now. You need the right base.",
        steps: [
          "Take physics and mathematics seriously, with extra attention to algebra, trigonometry, complex numbers and vectors. These show up in every quantum course.",
          "Read our What is a Qubit and Superposition lessons and run the single-qubit calculators to see the maths move.",
          "Learn basic Python. Ten hours on loops, functions and lists is enough to start running circuits later.",
          "Aim for a B.Tech or B.Sc. physics route through JEE or university entrance, then keep the postgraduate options (GATE, JAM) in mind.",
        ],
      },
      {
        key: "undergrad",
        label: "B.Tech / B.Sc. student",
        intro: "This is the best time to build a record that selection panels can see.",
        steps: [
          "Take or self-study linear algebra, probability and quantum mechanics. Complete the free MIT OpenCourseWare quantum information materials in parallel if you are comfortable with linear algebra.",
          "Build and publish three small projects: a Bell-state circuit, Grover search on four qubits, and a noise experiment on a simulator. Put them on GitHub with a short write-up.",
          "Choose your GATE paper early (PH, EC, CS or EE, depending on your branch) because the IISc programme accepts specific papers.",
          "Look for summer research positions at T-Hub institutions and at TIFR or RRI. Write short, specific emails that mention a paper from the group.",
        ],
      },
      {
        key: "graduate",
        label: "M.Tech / M.Sc. / PhD aspirant",
        intro: "You are choosing a group, not just a degree.",
        steps: [
          "Read two or three recent papers from each target group and write one paragraph on what you would do differently. Use that in your statement of purpose.",
          "Compare the thrust areas: computing needs strong theory and linear algebra, communication needs optics and cryptography, sensing needs experimental physics.",
          "Prepare for GATE, CSIR-UGC NET or JEST as relevant, and keep a clean problem-solving routine in linear algebra and quantum mechanics.",
          "Apply broadly: a PhD abroad and an Indian programme can both be on your list. Our United States and Singapore tracks explain those routes.",
        ],
      },
      {
        key: "professional",
        label: "Working developer or switcher",
        intro: "You can reach practical quantum software without a new degree.",
        steps: [
          "Follow the 12-week plan on this page at 6 to 8 hours a week. Start with the free IBM courses and the Qiskit lessons.",
          "Pick one applied area where your day job helps: optimisation for logistics, finance risk, or post-quantum security migration.",
          "Join open-source quantum software projects. Small documentation and test contributions are accepted and visible.",
          "Be realistic about roles: pure quantum research jobs need a PhD, but quantum software, cloud engineering and security roles accept strong classical engineers.",
        ],
      },
    ],
    plan: [
      {
        weeks: "Weeks 1-3",
        focus: "Maths and the single qubit",
        do: [
          "Revise complex numbers, vectors, matrix multiplication and eigenvalues.",
          "Learn the state of one qubit, the Bloch sphere idea and what measurement does.",
          "Run three single-qubit experiments in a calculator and write what you predicted before you ran each.",
        ],
        links: [
          { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
          { label: "The math of a qubit", href: "/learn/the-math-of-a-qubit" },
          { label: "What is a qubit", href: "/learn/what-is-a-qubit" },
        ],
        local: "Use your college or NPTEL linear algebra material for extra problems. Check NPTEL for a current quantum computing course before enrolling.",
      },
      {
        weeks: "Weeks 4-6",
        focus: "Gates, circuits and Qiskit",
        do: [
          "Learn the common gates and read circuit diagrams without help.",
          "Install Qiskit and build a Bell pair, then measure it a thousand times.",
          "Check how many shots you need before the statistics settle.",
        ],
        links: [
          { label: "Quantum gates", href: "/learn/quantum-gates" },
          { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
          { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
        ],
        local: "IBM Quantum Learning is free and works from India. Check the provider page for current sign-up rules.",
      },
      {
        weeks: "Weeks 7-9",
        focus: "Entanglement and a first algorithm",
        do: [
          "Understand entanglement through the two-qubit calculator and the CHSH test.",
          "Implement Grover search on a small problem and compare with the calculator's prediction.",
          "Write a one-page explanation in your own words. Teaching is the best test.",
        ],
        links: [
          { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" },
          { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
          { label: "Grover search calculator", href: "/calculators/grover-search-calculator" },
        ],
        local: "Post your write-up on GitHub or a blog. Admission panels and employers in India respond well to a visible record.",
      },
      {
        weeks: "Weeks 10-12",
        focus: "Pick a direction",
        do: [
          "Read two research summaries and decide whether you lean to computing, communication or sensing.",
          "Take a prerequisite check on a university-level course and plan the next 6 months.",
          "List five target groups, programmes or employers and the one thing each expects.",
        ],
        links: [
          { label: "Research papers explained", href: "/research" },
          { label: "Quantum learning roadmap", href: "/roadmap" },
          { label: "Courses and prerequisite checks", href: "/courses" },
        ],
        local: "Match your direction to a T-Hub theme and read that hub institution's current research page.",
      },
    ],
    funding: [
      {
        name: "National Quantum Mission fellowships and hub positions",
        detail: "The mission funds research at the four T-Hubs and partner institutions. Positions and fellowships are advertised by the host institutions, not centrally. Check the hub institute's pages and DST announcements.",
        check: true,
      },
      {
        name: "GATE scholarship for M.Tech",
        detail: "M.Tech students admitted through GATE at central institutes typically receive a monthly government stipend under institute rules. Amounts and conditions change, so confirm with the admitting institute.",
        check: true,
      },
      {
        name: "CSIR-UGC NET and JEST fellowships for research",
        detail: "Qualified candidates can receive Junior Research Fellowships for PhD work in physics and related subjects. Eligibility and amounts are set by the agencies each year.",
        check: true,
      },
      {
        name: "Startup support",
        detail: "Reports on the mission say INR 68 crore was allocated to support eight quantum startups, including QuNu Labs, QpiAI India and Dimira Technologies. Treat the figure as reported and check the latest DST statement.",
        check: true,
      },
    ],
    careers: [
      "The Indian quantum job market is small and growing. Three kinds of roles exist today. Research roles at institutes and national labs need a PhD or a strong master's with research output. Startup roles at quantum companies need software, electronics or photonics skills plus willingness to learn. Corporate roles at large IT and global firms with Indian offices are usually in quantum software, cloud, security or research liaison.",
      "Post-quantum cryptography is the nearest large opportunity for Indian engineers. Every bank, telecom and government system will need to migrate to new algorithms, and that work needs people who understand both cryptography and large systems. You can prepare for it without a quantum physics degree.",
      "Salaries vary widely and published figures are often unreliable, so we do not quote one. Use our Salary and Jobs pages for ranges and always compare against postings you can see today.",
    ],
    employers: [
      { name: "QpiAI, QuNu Labs, Dimira Technologies", note: "Indian quantum startups named in reports on the mission's startup support. Check each careers page." },
      { name: "TIFR, IISc, IITs, RRI, IISERs", note: "Research positions, project assistants and PhD programmes." },
      { name: "DRDO, ISRO, C-DOT", note: "Defence, space and telecom organisations working on quantum devices and communication. Some roles are restricted to Indian citizens." },
      { name: "Global technology firms with Indian offices", note: "Quantum-adjacent software, cloud and research roles. Openings vary and change often." },
    ],
    practical: [
      "Language: all major resources are in English. If you are strongest in Tamil, Hindi or another language, use it for first-pass understanding, then confirm terms in English, because exams and papers use English terms.",
      "Compute: you do not need a powerful computer. Simulators run on a basic laptop, and IBM's free access runs jobs on real hardware from India.",
      "Exams: GATE is the main route to M.Tech, IIT-JAM to M.Sc. at IITs, CSIR-UGC NET and JEST for research fellowships in physics. Official brochures give syllabi and dates. Do not rely on coaching forums for dates.",
      "Time zones: live events hosted in the United States often run late at night in India. Most good courses are recorded, so you rarely need to attend live.",
    ],
    mistakes: [
      "Skipping linear algebra and going straight to Qiskit. You can run code but cannot explain what it does, which shows in interviews.",
      "Paying for an expensive certificate before finishing a free course. Certificates do not replace a project record.",
      "Treating press releases about a country's first qubit machine as proof of leadership. Read the paper and the benchmark.",
      "Ignoring GATE paper choice. If your target programme accepts only certain papers, the wrong choice costs a year.",
      "Applying to one programme only. Seats are few, so have both Indian and overseas options.",
    ],
    courseSlugs: ["nptel-iitm-quantum-algorithms-qiskit", "ibm-basics-of-quantum-information", "quantum-country", "qiskit-global-summer-school", "mit-quantum-information-science", "microsoft-quantum-katas"],
    faq: [
      { q: "Can I get into quantum computing from India without a PhD?", a: "Yes for quantum software, cloud, security and applied roles, where strong classical engineering plus quantum fundamentals is accepted. Research roles at institutes generally need a PhD or a master's with research output." },
      { q: "Which exam do I need for the IISc M.Tech in Quantum Technology?", a: "The programme admits through a valid GATE score followed by an interview. The accepted GATE papers include AE, CS, EC, EE, PH and MA. Confirm the current cycle on the IISc IQTI page." },
      { q: "What is the National Quantum Mission?", a: "A government mission approved with INR 6,003.65 crore for 2023-24 to 2030-31, covering quantum computing, communication, sensing and metrology, and materials and devices, with four thematic hubs at IISc, IIT Madras, IIT Bombay and IIT Delhi." },
      { q: "Are free courses enough to get a job?", a: "They are enough to learn the basics and build a portfolio. For hiring, a public project record and mathematical fluency matter more than a paid certificate." },
      { q: "Do I need an expensive laptop?", a: "No. Simulators run on ordinary laptops and cloud access to real hardware runs in the browser." },
    ],
    sources: [
      { label: "DST: National Quantum Mission", url: "https://dst.gov.in/national-quantum-mission-nqm" },
      { label: "DST: T-Hubs announcement", url: "https://dst.gov.in/nqm-landmark-t-hubs-announced-lead-indias-quantum-revolution" },
      { label: "IISc IQTI: Academics (M.Tech Quantum Technology)", url: "https://iqti.iisc.ac.in/academics/" },
      { label: "Wikipedia: National Quantum Mission India", url: "https://en.wikipedia.org/wiki/National_Quantum_Mission_India" },
      { label: "Kashmir Life summary of Parliament information on NQM", url: "https://kashmirlife.net/indias-rs-6003-crore-national-quantum-mission-advances-with-thematic-hubs-and-research-initiatives-387038/" },
    ],
    deepDives: [
    {
      "title": "The entrance exams, decoded",
      "paras": [
        "Four national exams decide most Indian routes into quantum research. They test fundamentals, not quantum computing itself, so your preparation is mostly physics, mathematics and problem solving. Each exam's official brochure sets the syllabus, dates, eligibility and fees, and these change, so treat this section as orientation and confirm everything on the official site.",
        "A good plan is to work backwards from the programme you want. IISc's M.Tech in Quantum Technology admits through GATE and an interview, and it lists accepted papers such as AE, CS, EC, EE, PH and MA. That means an electronics or computer science student can aim for it without switching branches, but should pick the paper where they score best."
      ],
      "bullets": [
        "GATE: the route into M.Tech programmes, including IISc's M.Tech in Quantum Technology. Choose your paper by checking which papers the target programme accepts.",
        "IIT-JAM: entry to M.Sc. programmes at IITs and IISc in subjects such as physics and mathematics. Useful if you want a physics foundation before a PhD.",
        "CSIR-UGC NET: qualifies candidates for junior research fellowships and lectureship in physical sciences, among other subjects.",
        "JEST: a screening test used by many research institutes for physics PhD admissions. Check each institute's own cycle.",
        "What to study for all of them: linear algebra, quantum mechanics basics (states, operators, measurement), probability, and clean problem solving under time limits."
      ]
    },
    {
      "title": "The NPTEL route: free, recognised and local",
      "paras": [
        "NPTEL, the national programme run by the IITs and IISc, hosts free video courses on SWAYAM. Two quantum computing courses are listed there: an IIT Madras course with IBM on quantum algorithms and Qiskit, and a quantum computing course from IIT Kanpur. The IIT Madras course is a four-week programme that includes a linear algebra brush-up, an IBM Quantum Composer and Qiskit lab, Deutsch-Jozsa, Grover and an introduction to error correction and NISQ algorithms.",
        "Watching and doing assignments is free. NPTEL's certificate comes from a proctored exam that carries a fee, and a certificate from an IIT-run programme is widely understood by Indian employers and admission panels. Treat it as a useful signal, not a substitute for a public project record."
      ],
      "bullets": [
        "Enrol at the start of a run so that assignment deadlines work for you.",
        "Do the lab weeks on your own computer rather than only watching.",
        "After the course, rebuild one lab exercise from scratch and publish it."
      ]
    },
    {
      "title": "How to write to a research group",
      "paras": [
        "Most Indian research groups do not advertise every opening. A short, specific email is often the best way to find summer projects or PhD interest. Faculty receive many generic messages, so the ones that stand out are brief and show that you read their work.",
        "A good email has four parts: who you are in one line, a specific paper or result from the group and one question about it, what you can already do, and what you are asking for. Attach a one-page CV and link to your project record. Wait about two weeks before one polite reminder."
      ],
      "bullets": [
        "Do not send the same message to twenty faculty. Choose five groups and customise each.",
        "Mention concrete skills: for example, you built a Bell-state circuit and a noise experiment and wrote a short report.",
        "Be flexible about the project. Groups often need help with simulation, data analysis or experiment setup."
      ]
    },
    {
      "title": "Choosing between computing, communication, sensing and materials",
      "paras": [
        "The four national hubs correspond to four career directions. Quantum computing at IISc suits students strong in mathematics and algorithms. Quantum communication at IIT Madras with C-DOT suits students with optics, networking or cryptography interest and connects to national secure-communication work. Quantum sensing and metrology at IIT Bombay suits experimental physicists and instrumentation engineers. Quantum materials and devices at IIT Delhi suits materials, fabrication and semiconductor students.",
        "If you are unsure, remember that the foundation is shared. A year of solid linear algebra, quantum mechanics and a few circuits projects keeps all four directions open, and you can choose a thrust later, as the IISc M.Tech itself does after the first semester."
      ],
      "bullets": [
        "Computing: algorithms, error correction, compilers, simulation.",
        "Communication: QKD, quantum networks, post-quantum cryptography.",
        "Sensing: atomic clocks, magnetometers, gravimeters, imaging.",
        "Materials and devices: superconducting circuits, photonic chips, spin qubits."
      ]
    }
  ],
  checklist: [
    "I can multiply 2x2 complex matrices and find eigenvalues",
    "I can explain superposition and measurement in my own words",
    "I built a Bell-state circuit and measured it 1,000 times",
    "I know which GATE or JAM paper fits my target programme",
    "I read two papers from a target group and wrote a paragraph on each",
    "I have one public project with a README on GitHub",
    "I shortlisted five groups, programmes or employers",
    "I have a draft email to one research group"
  ],
  reviewed: "November 2026",
  },

  /* ─────────────────────────── SINGAPORE ─────────────────────────── */
  {
    slug: "singapore",
    name: "Singapore",
    flag: "🇸🇬",
    tagline: "Singapore's quantum strategy, the fully funded scholarship route, CQT and how to build a profile that fits it.",
    metaDescription:
      "A quantum computing track for learners in or heading to Singapore: the National Quantum Strategy, CQT at NUS, NQSS scholarships, talent passes and a 12-week plan.",
    snapshot: [
      { label: "National programme", value: "National Quantum Strategy (announced 30 May 2024)" },
      { label: "Funding", value: "About S$300 million over five years, after more than S$400 million over two decades" },
      { label: "Flagship centre", value: "Centre for Quantum Technologies (CQT), NUS" },
      { label: "Talent goal", value: "Up to 100 master's and 100 PhD graduates over five years" },
      { label: "Main initiatives", value: "Processor initiative, sensor programme, computing hub, scholarships" },
      { label: "Talent passes", value: "ONE Pass and Tech.Pass" },
    ],
    whyHere: [
      "Singapore is a small country that treats a few technologies as national priorities, and quantum is one of them. Deputy Prime Minister Heng Swee Keat announced the National Quantum Strategy on 30 May 2024 at Asia Tech x Singapore. It commits about S$300 million over five years, building on more than S$400 million of quantum research investment over the previous two decades. At the time of the announcement the country had around 200 quantum researchers and 150 PhD candidates, which tells you the field is small and a talented newcomer is noticed.",
      "The strategy has four visible pieces. The National Quantum Processor Initiative designs and builds quantum processors, focusing on neutral atom arrays and trapped ions, with a targeted call for photonics and control electronics. The National Quantum Sensor Programme targets positioning, navigation and timing, including GPS-free navigation and optical clocks, plus biomedical and remote-sensing uses such as quantum gravimeters. The National Quantum Computing Hub, led by the director of CQT, aims to expand expertise in applying quantum computing to finance, drug discovery and logistics and to give researchers access to processors. The National Quantum Scholarships Scheme builds the talent pipeline.",
      "The Centre for Quantum Technologies at the National University of Singapore becomes a flagship national research centre under the strategy. Partners named by the government include the National Quantum Office, the National Research Foundation, NUS, other local universities and A*STAR. Existing talent passes, ONE Pass and Tech.Pass, can be used to attract external talent.",
      "For you, the useful point is that Singapore is a compact ecosystem with a clear funded route for graduate students and a clear set of employers. It is also competitive, because the number of positions is small and the world's applicants know it. The plan below focuses on building evidence of ability that a small selection committee can check quickly.",
    ],
    programs: [
      {
        name: "Centre for Quantum Technologies (CQT), NUS",
        what: "The flagship national centre for quantum research. It trains scientists and engineers at PhD and master's level and hosts students supported by the National Quantum Scholarships Scheme. It also leads the National Quantum Computing Hub.",
        howToJoin: "Through NUS graduate admissions and, for scholarship students, through the process run by the National Quantum Office. CQT's Prospective Students page and nqo.sg carry current instructions and deadlines.",
        check: false,
      },
      {
        name: "National Quantum Scholarships Scheme (NQSS)",
        what: "Fully funded master's and PhD scholarships with stipends, research allowances and industry attachments with local quantum startups. The stated goal is up to 100 master's and 100 PhD graduates over five years.",
        howToJoin: "Run by the National Quantum Office. Eligibility criteria and deadlines were not published in the sources we reviewed, so check nqo.sg and the current call before planning around it.",
        check: true,
      },
      {
        name: "NTU, SUTD and A*STAR research groups",
        what: "Other Singapore universities and the A*STAR research agency are named partners in the national strategy, with groups in quantum photonics, devices, communication and computing.",
        howToJoin: "Through each institution's graduate or research attachment pages. Check individual group pages for current openings.",
        check: true,
      },
      {
        name: "Quanta School at Science Centre Singapore",
        what: "A public quantum science exhibition launched on 30 September 2025, designed with CQT, aimed at schools, students and families. Useful for younger learners and for educators.",
        howToJoin: "Visit through Science Centre Singapore. Ticketing details were not in the sources we reviewed, so confirm on their site.",
        check: true,
      },
    ],
    stages: [
      {
        key: "school",
        label: "Secondary or JC student",
        intro: "Build a mathematical base and see quantum in the real world.",
        steps: [
          "Strengthen mathematics and physics, with attention to complex numbers and vectors, then explore Python.",
          "Visit the Quanta School exhibition if you can, then use our qubit and superposition lessons to go deeper.",
          "Read about the national strategy and CQT to see where the careers are.",
          "Plan for undergraduate study in physics, electrical engineering, computer science or mathematics.",
        ],
      },
      {
        key: "undergrad",
        label: "Undergraduate",
        intro: "Your record is small enough to be read closely. Make it specific.",
        steps: [
          "Take quantum mechanics, linear algebra and probability early, and aim for strong grades in them.",
          "Do a final-year project or research attachment with a quantum group. Ask for it a semester ahead.",
          "Publish three projects with clear write-ups: Bell circuit, Grover search, a noise or error study.",
          "Watch for National Quantum Scholarships Scheme calls and prepare your transcript and a short research statement before they open.",
        ],
      },
      {
        key: "graduate",
        label: "Master's or PhD applicant",
        intro: "The scholarship route is attractive and selective. Prepare a clear research story.",
        steps: [
          "Pick a direction that matches the national programmes: processors using atoms or ions, photonic and control hardware, sensing, or applied computing for finance and chemistry.",
          "Read recent CQT group papers and write a one-page note on a question you would investigate.",
          "Prepare references early. Small committees rely on them.",
          "If you are not a citizen, read the current guidance on student passes and, for long-term plans, ONE Pass or Tech.Pass eligibility on official sites.",
        ],
      },
      {
        key: "professional",
        label: "Working professional",
        intro: "Singapore's finance and logistics sectors make applied quantum a realistic target.",
        steps: [
          "Follow the 12-week plan at 6 to 8 hours a week, then choose an applied area: portfolio optimisation, risk, logistics or drug discovery.",
          "Use our optimisation and chemistry research summaries to see what is realistic today and what is still research.",
          "Join local meetups and online groups, and contribute to open-source quantum software.",
          "Watch for roles related to the National Quantum Computing Hub and local startups. Check careers pages directly.",
        ],
      },
    ],
    plan: [
      {
        weeks: "Weeks 1-3",
        focus: "Maths and the single qubit",
        do: [
          "Refresh complex numbers, vectors, matrices and eigenvalues.",
          "Learn one-qubit states and the effect of measurement.",
          "Predict results, run the calculator, and compare.",
        ],
        links: [
          { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
          { label: "The math of a qubit", href: "/learn/the-math-of-a-qubit" },
          { label: "Superposition", href: "/learn/superposition" },
        ],
        local: "Read the National Quantum Strategy summary from the Economic Development Board to see which programmes interest you.",
      },
      {
        weeks: "Weeks 4-6",
        focus: "Gates and your first circuits",
        do: [
          "Learn the standard gates and read circuit diagrams.",
          "Build a Bell pair in Qiskit and measure it repeatedly.",
          "Estimate how many shots give a stable answer.",
        ],
        links: [
          { label: "Quantum gates", href: "/learn/quantum-gates" },
          { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
          { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
        ],
        local: "Compare Qiskit with other frameworks in our framework guide before choosing one for your projects.",
      },
      {
        weeks: "Weeks 7-9",
        focus: "Entanglement and hardware thinking",
        do: [
          "Work through entanglement and the CHSH test.",
          "Read about neutral atoms and trapped ions, the platforms the Singapore processor initiative focuses on.",
          "Write a short comparison of the two platforms.",
        ],
        links: [
          { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" },
          { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
          { label: "Quantum hardware", href: "/learn/quantum-hardware" },
        ],
        local: "Use our Hardware Database to compare real processors from trapped-ion and neutral-atom companies.",
      },
      {
        weeks: "Weeks 10-12",
        focus: "Direction and application",
        do: [
          "Choose between computing, sensing and applied tracks.",
          "Prepare a one-page research or project statement.",
          "List five groups or employers and the next action for each.",
        ],
        links: [
          { label: "Research papers explained", href: "/research" },
          { label: "Learning roadmap", href: "/roadmap" },
          { label: "Courses and prerequisite checks", href: "/courses" },
        ],
        local: "Check the NQO and CQT sites for current scholarship calls and group openings.",
      },
    ],
    funding: [
      {
        name: "National Quantum Scholarships Scheme (NQSS)",
        detail: "Fully funded master's and PhD scholarships with stipends, research allowances and industry attachments with local quantum startups, run by the National Quantum Office. Check nqo.sg for the current call.",
        check: true,
      },
      {
        name: "National Quantum Processor Initiative and targeted grants",
        detail: "Funds processor design and builds, with a targeted call for photonics and control electronics. Mostly relevant to researchers and companies, but it creates positions for students and postdocs.",
        check: true,
      },
      {
        name: "Talent passes for non-citizens",
        detail: "The government says ONE Pass and Tech.Pass can be used to attract external talent. Eligibility depends on your profile and changes over time. Read the current rules on official sites.",
        check: true,
      },
    ],
    careers: [
      "Singapore has three realistic paths. Research careers at CQT, NUS, NTU, SUTD and A*STAR need strong graduate training. Industry careers at startups and large firms are in processor engineering, control electronics, photonics, quantum software and applied computing. Finance and logistics employers explore quantum optimisation and risk, usually with small teams.",
      "Because the ecosystem is small, a good project record and a clear technical story matter. You may meet hiring managers at events and through the scholarship's industry attachments, so presentation counts as much as grades.",
      "We do not quote salary figures. Use official job boards and postings for current ranges and confirm the type of pass or visa required.",
    ],
    employers: [
      { name: "CQT at NUS", note: "Flagship national centre. Research, PhD and master's positions." },
      { name: "A*STAR", note: "National research agency named as a partner in the strategy." },
      { name: "Singapore-based quantum startups", note: "Companies such as Horizon Quantum, SpeQtral and Entropica Labs are active in Singapore. Check each careers page and current status." },
      { name: "Banks, logistics and drug discovery teams", note: "The National Quantum Computing Hub targets these applications." },
    ],
    practical: [
      "Language: English is the working language at universities and companies.",
      "Cost: living costs are high. Scholarship stipends and research allowances matter, so read the terms carefully, including any service obligations.",
      "Visas: rules for students and workers are set by the Singapore government and change. Check official pages before you plan.",
      "Remote learning: everything in the 12-week plan can be done from anywhere. Build your record before you apply.",
    ],
    mistakes: [
      "Waiting for the perfect scholarship call. Build projects and references now so you are ready on the day it opens.",
      "Applying with a generic statement. Small committees notice when you have not read their group's work.",
      "Ignoring applied roles. The national hub targets finance, drug discovery and logistics, so applied skills are valued.",
      "Assuming passes and visas stay the same. Check current rules before each decision.",
    ],
    courseSlugs: ["sit-quantum-foundations-algorithms", "sutd-introduction-to-quantum-computing", "ibm-basics-of-quantum-information", "qiskit-global-summer-school", "quantum-country", "mit-quantum-information-science"],
    faq: [
      { q: "What is Singapore's National Quantum Strategy?", a: "A programme announced on 30 May 2024 with about S$300 million over five years, covering a processor initiative, a sensor programme, a national computing hub, scholarships and CQT as a flagship centre." },
      { q: "Are there fully funded quantum scholarships in Singapore?", a: "Yes, the National Quantum Scholarships Scheme is described as fully funded master's and PhD scholarships with stipends, research allowances and industry attachments. Check nqo.sg for current eligibility and deadlines." },
      { q: "Which platforms does Singapore focus on for processors?", a: "The National Quantum Processor Initiative focuses on neutral atom arrays and trapped ions, with a targeted call for photonics and control electronics." },
      { q: "Can foreigners work in quantum in Singapore?", a: "Many researchers are international. The government says ONE Pass and Tech.Pass can be used to attract talent. Check current rules and your own eligibility on official pages." },
      { q: "Can I start from outside Singapore?", a: "Yes. The 12-week plan works anywhere, and a strong project record helps with applications." },
    ],
    sources: [
      { label: "Singapore EDB: National Quantum Strategy", url: "https://www.edb.gov.sg/en/business-insights/insights/singapore-to-invest-about-s300-million-in-quantum-tech-research-and-talent.html" },
      { label: "CQT: strategy and scholarships", url: "https://www.cqt.sg/?p=15721" },
      { label: "NRF chairman speech at Quanta School launch", url: "https://www.nrf.gov.sg/files/NRF_Chairman_Speech_at_the_Quanta_School_Launch.pdf" },
      { label: "The Quantum Insider: Singapore invests S$300 million", url: "https://thequantuminsider.com/2024/05/30/singapore-invests-s300-million-in-national-quantum-strategy/" },
    ],
    deepDives: [
    {
      "title": "Reading the national strategy as a learner",
      "paras": [
        "A strategy document is only useful if you can map it to your own plan. Singapore's strategy has four programmes, and each rewards a different background. The processor initiative needs people who can build and control atoms, ions, lasers and electronics. The sensor programme needs physicists and engineers in navigation, timing and instrumentation. The computing hub needs people who can translate real problems in finance, drug discovery and logistics into quantum or hybrid algorithms. The scholarships scheme is the main pipeline for graduate students.",
        "The government states a goal of up to 100 master's and up to 100 PhD graduates over five years. Against about 200 researchers and 150 PhD candidates at announcement, that is a large relative expansion, which suggests that a prepared applicant has a real chance, but that the process will be selective."
      ],
      "bullets": [
        "Hardware and control: choose physics, electrical engineering, photonics.",
        "Sensing: choose physics, mechanical or electrical engineering, geoscience.",
        "Applied computing: choose computer science, mathematics, quantitative finance, chemistry.",
        "Policy and ecosystem: choose public policy, economics, technology management."
      ]
    },
    {
      "title": "Short courses and funding: what we verified",
      "paras": [
        "Singapore has several professional short courses. We checked two. SUTD Academy offers a two-day Introduction to Quantum Computing that lists basic mathematics and some computer science understanding as prerequisites. At the time of review the page showed no scheduled dates and did not list fees.",
        "The Singapore Institute of Technology's SITLEARN lists Quantum Foundations and Algorithms, a 60-hour blended course. The run we saw was 14 September to 10 December 2026 with a Certificate of Attainment. The fee was S$7,194 before funding. Singapore citizens under 40 and PRs were listed as 70 percent funded (about S$2,158 to pay), citizens over 40 under a SkillsFuture scheme as 90 percent funded (about S$838), and non-Singapore citizens as not eligible. The page also said there were no upcoming runs, so confirm with SIT."
      ],
      "bullets": [
        "If you are a citizen or PR, compare funded courses before paying full price.",
        "If you are not eligible for funding, free courses from IBM, NPTEL-style university material and Quantum Country cover similar content.",
        "Always ask for the current fee, dates and funding rules in writing."
      ]
    },
    {
      "title": "How to get noticed in a small ecosystem",
      "paras": [
        "When a field has a few hundred people, hiring and admission committees often know each other. That makes reputation and clarity matter more than volume. Applying to many places with the same generic statement is less effective than doing three things well.",
        "First, build a short, public record of your work. Second, ask someone who has seen you work to write a specific reference. Third, learn to explain your interest in one sentence that links to a national programme, such as neutral-atom processors or optical clocks."
      ],
      "bullets": [
        "Attend public talks and seminars from CQT, NUS and other institutions when open to the public.",
        "Write a one-page summary of a recent paper and share it with the group you are interested in.",
        "Practise a two-minute explanation of what you built and why."
      ]
    },
    {
      "title": "For schools and educators",
      "paras": [
        "Quanta School is a quantum science exhibition at Science Centre Singapore launched on 30 September 2025, with exhibits designed with CQT. It targets schools, students and families and is part of the global International Year of Quantum Science and Technology. Teachers can combine a visit with our single-qubit lessons and calculators for classroom follow-up."
      ],
      "bullets": [
        "Pre-visit: introduce qubits and superposition with the single-qubit calculators.",
        "Post-visit: let students explore entanglement and the CHSH test calculator.",
        "Confirm opening hours and bookings with Science Centre Singapore."
      ]
    }
  ],
  checklist: [
    "I can explain what a qubit is without jargon",
    "I built a Bell-state circuit and ran 1,000 shots",
    "I read the Singapore National Quantum Strategy summary",
    "I know which programme (processors, sensors, computing hub, scholarships) fits me",
    "I chose a research direction and wrote a one-page note",
    "I identified one referee who has seen my work",
    "I checked NQO and CQT pages for current calls",
    "I checked fees, dates and funding for any short course I want"
  ],
  reviewed: "November 2026",
  },

  /* ──────────────────────────── UNITED STATES ──────────────────────────── */
  {
    slug: "united-states",
    name: "United States",
    flag: "🇺🇸",
    tagline: "The largest quantum ecosystem: federal centres, university institutes, big employers, visas, and a 12-week plan to stand out.",
    metaDescription:
      "A quantum computing track for learners in or heading to the United States: NQI, DOE centers, NSF institutes, graduate funding, OPT, employers and a 12-week plan.",
    snapshot: [
      { label: "Founding law", value: "National Quantum Initiative Act (2018)" },
      { label: "DOE research centers", value: "5 centers renewed with $625 million (announced November 2025)" },
      { label: "NSF institutes", value: "8 Quantum Leap Challenge Institutes, over $290 million (announced 25 August 2026)" },
      { label: "Reauthorization", value: "House Science Committee reported H.R. 8462 on 29 April 2026; check final status" },
      { label: "Typical PhD funding", value: "Stipend plus tuition, via research or teaching assistantships" },
      { label: "Work after study", value: "OPT and STEM OPT for eligible F-1 students" },
    ],
    whyHere: [
      "The United States has the largest concentration of quantum hardware companies, university groups and government laboratories. The National Quantum Initiative Act of 2018 created the national coordination, and since then several programmes have given the field a stable base. In November 2025 the Department of Energy announced $625 million to renew five National Quantum Information Science Research Centers: C2QA led by Brookhaven, SQMS led by Fermilab, Q-NEXT led by Argonne, the Quantum Systems Accelerator led by Lawrence Berkeley, and the Quantum Science Center led by Oak Ridge. Awards last up to five years, and funding after the first year depends on appropriations.",
      "On the National Science Foundation side, eight Quantum Leap Challenge Institutes were announced on 25 August 2026 with more than $290 million in total, each receiving roughly $28 to $37 million over five years. They include institutes on fault-tolerant systems, hybrid architectures and networks, superconducting systems, quantum error correction, computation, biological sensing, sensing and simulation. Five were renewals and three were new. These institutes are major places for graduate students and postdocs.",
      "Congress is working on a renewal of the 2018 law. A Senate bill, S. 3597, was introduced in January 2026, and on 29 April 2026 the House Science Committee reported H.R. 8462 by voice vote. It covers research coordination, workforce development, allied partnerships and added topics such as post-quantum cryptography transition and regional quantum innovation. We did not confirm final passage, so check congress.gov for the current status before citing it.",
      "The country also has the most employers. Large technology firms, quantum hardware companies and startups hire for research, engineering and software. Competition is strong, and international students should plan early for visas, because some national laboratory and defence-related roles require US citizenship. The plan below is built to make you visible to graduate admissions committees and hiring managers.",
    ],
    programs: [
      {
        name: "DOE National QIS Research Centers (C2QA, SQMS, Q-NEXT, QSA, QSC)",
        what: "Five multi-institution centers led by national laboratories, bringing together universities, companies and labs. They offer research positions, postdoctoral roles and graduate student partnerships.",
        howToJoin: "Through partner universities (for graduate study) and through the labs' own postings. Check each center's website for opportunities and summer programmes.",
        check: false,
      },
      {
        name: "NSF Quantum Leap Challenge Institutes",
        what: "Eight university-based institutes, with five renewed and three new in the August 2026 announcement. They fund graduate students, postdocs and training programmes.",
        howToJoin: "By applying to the partner universities' PhD programmes and contacting institute faculty. Each institute website lists members and training programmes.",
        check: true,
      },
      {
        name: "University graduate programmes",
        what: "Many research universities offer PhDs in physics, electrical engineering, computer science, chemistry and materials with quantum groups. A growing number offer quantum information master's or certificate programmes.",
        howToJoin: "Apply to the home department with GRE requirements set by each programme (many have dropped it). Search programme pages for current rules.",
        check: true,
      },
      {
        name: "Research experiences for undergraduates",
        what: "Short, funded summer research programmes at universities and national laboratories are a common route into graduate school.",
        howToJoin: "Look for NSF REU sites and DOE laboratory programmes. Applications usually open in the autumn or winter before the summer. Citizenship rules differ by programme.",
        check: true,
      },
    ],
    stages: [
      {
        key: "school",
        label: "High school student",
        intro: "Take the maths and programming courses that open doors.",
        steps: [
          "Take calculus, linear algebra if offered, physics and computer science. Online courses count where your school lacks them.",
          "Use our qubit and superposition lessons and calculators to get a first feel.",
          "Join a coding club or build a small Python project. Admissions committees like evidence of initiative.",
          "When choosing colleges, look for faculty and labs in quantum information, not just general rankings.",
        ],
      },
      {
        key: "undergrad",
        label: "Undergraduate",
        intro: "Research experience matters more than any single course.",
        steps: [
          "Take linear algebra, quantum mechanics, probability, algorithms and some experimental or hardware exposure.",
          "Apply to REUs and national laboratory internships each year. Start emailing faculty by the second year.",
          "Publish small projects with write-ups: Bell test, Grover search, noise study, error mitigation experiment.",
          "Prepare for PhD applications: three strong letters, a research statement and evidence of independent work.",
        ],
      },
      {
        key: "graduate",
        label: "Graduate applicant",
        intro: "Pick a group, not just a university.",
        steps: [
          "List 8 to 12 faculty whose recent papers you have read. Note what you would work on in each lab.",
          "Check the funding model. PhD students in physics and engineering are typically funded through assistantships, but confirm with each department.",
          "Research fellowship options such as the NSF Graduate Research Fellowship and the DOE Computational Science Graduate Fellowship, and check eligibility and citizenship rules.",
          "International applicants should read visa and OPT guidance on official US government pages and university international offices.",
        ],
      },
      {
        key: "professional",
        label: "Working engineer or switcher",
        intro: "Industry has more entry points than most people expect.",
        steps: [
          "Follow the 12-week plan and then choose a lane: quantum software, cloud and tooling, hardware control, or security.",
          "Contribute to open-source projects such as Qiskit, Cirq or PennyLane. Small contributions show up on public profiles.",
          "Target roles that value your current skills: infrastructure, compilers, performance engineering, security.",
          "Post-quantum cryptography migration is already funded work in government and large enterprises. It is a practical entry point.",
        ],
      },
    ],
    plan: [
      {
        weeks: "Weeks 1-3",
        focus: "Linear algebra and the single qubit",
        do: [
          "Refresh complex numbers, vectors, matrices and eigenvalues.",
          "Learn the one-qubit state, the Bloch sphere idea and measurement.",
          "Use calculators to test your predictions.",
        ],
        links: [
          { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
          { label: "The math of a qubit", href: "/learn/the-math-of-a-qubit" },
          { label: "What is a qubit", href: "/learn/what-is-a-qubit" },
        ],
        local: "If you are a student, check whether your school offers a quantum information course and ask the instructor about research projects.",
      },
      {
        weeks: "Weeks 4-6",
        focus: "Circuits and a framework",
        do: [
          "Learn gates and circuit diagrams.",
          "Build a Bell pair in Qiskit and run it on a simulator.",
          "Try the same circuit in a second framework to see the differences.",
        ],
        links: [
          { label: "Quantum gates", href: "/learn/quantum-gates" },
          { label: "Choosing your first framework", href: "/learn/choosing-your-first-quantum-framework" },
          { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
        ],
        local: "IBM, Google, Amazon and Microsoft all publish free learning material and cloud access. Compare them on our Frameworks page.",
      },
      {
        weeks: "Weeks 7-9",
        focus: "Entanglement and algorithms",
        do: [
          "Work through entanglement and the CHSH test.",
          "Implement Grover search and compare with the theory.",
          "Write a short explanation and publish it.",
        ],
        links: [
          { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
          { label: "Grover search calculator", href: "/calculators/grover-search-calculator" },
          { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
        ],
        local: "Read one paper from a DOE center or NSF institute that matches your interest and summarize it in your own words.",
      },
      {
        weeks: "Weeks 10-12",
        focus: "Pick a lane and apply",
        do: [
          "Choose research, software, hardware or security.",
          "Draft a one-page statement for graduate school, an internship or a job.",
          "List five targets and one action for each this month.",
        ],
        links: [
          { label: "Research papers explained", href: "/research" },
          { label: "Quantum jobs", href: "/jobs" },
          { label: "Courses and prerequisite checks", href: "/courses" },
        ],
        local: "Check REU, national laboratory and company internship deadlines, which often fall in the autumn and winter.",
      },
    ],
    funding: [
      {
        name: "Graduate assistantships",
        detail: "Many PhD programmes in physics, engineering and computer science fund students through research or teaching assistantships covering tuition and a stipend. Terms differ by department, so confirm in the offer letter.",
        check: true,
      },
      {
        name: "NSF Graduate Research Fellowship Program",
        detail: "A federal fellowship for graduate study in science and engineering. Eligibility rules, including citizenship or permanent residency, and funding amounts change, so check the NSF page for the current year.",
        check: true,
      },
      {
        name: "DOE Computational Science Graduate Fellowship",
        detail: "A federal fellowship for PhD students in computational science. Check the programme page for eligibility and requirements.",
        check: true,
      },
      {
        name: "Internships and REUs",
        detail: "NSF REU sites and DOE laboratory programmes offer paid summer research. Rules on citizenship and residency differ by programme.",
        check: true,
      },
    ],
    careers: [
      "Roles fall into four groups. Research scientists and postdocs work at universities, national laboratories and company research teams. Hardware engineers build and control qubits, cryogenics, lasers, photonics and electronics. Software engineers build compilers, simulators, error-correction decoders and cloud tooling. Applied and security roles cover algorithm use in chemistry, finance and logistics, and post-quantum cryptography migration.",
      "A PhD is the normal route for research and many hardware roles. Software and cloud roles are open to strong engineers with a visible quantum project record. Security roles value experience in cryptography and systems.",
      "We do not quote salary figures because published ranges are unreliable. See our Jobs and Salary pages and compare against current postings.",
    ],
    employers: [
      { name: "IBM, Google Quantum AI, Microsoft, Amazon (AWS)", note: "Large technology firms with quantum research, hardware or cloud services." },
      { name: "IonQ, Rigetti, Quantinuum, QuEra, PsiQuantum, Atom Computing", note: "Hardware companies across trapped ions, superconducting and neutral-atom or photonic platforms. Check each careers page." },
      { name: "National laboratories (Argonne, Brookhaven, Fermilab, Berkeley Lab, Oak Ridge, NIST)", note: "Research and engineering roles. Some positions require US citizenship." },
      { name: "Universities and NSF institutes", note: "PhD, postdoctoral and research staff positions." },
    ],
    practical: [
      "Visas: international students on F-1 can usually work in their field after study through OPT, with a STEM extension for eligible degrees. Rules change, so verify on official US government and university international office pages.",
      "Citizenship rules: some national laboratory, defence and export-controlled roles are limited to citizens or permanent residents. Look at each posting's requirements.",
      "Cost: graduate programmes in research fields are often funded, but master's programmes usually are not. Compare total cost carefully.",
      "Time: application deadlines for PhD programmes are usually in the winter for the following autumn, and summer research deadlines in the winter before.",
    ],
    mistakes: [
      "Choosing a university by overall ranking instead of the quantum group you would join.",
      "Applying for fellowships without checking citizenship rules. Some require US citizenship or permanent residency.",
      "Skipping letters of recommendation planning. Research experience gives you someone who can write a strong one.",
      "Assuming a quantum master's guarantees a job. Employers hire for skills and evidence, not degree names.",
      "Citing the reauthorization bill as law without checking its current status.",
    ],
    courseSlugs: ["ibm-basics-of-quantum-information", "uchicagox-intro-quantum-computing", "aws-braket-learning-plan", "quantum-country", "mit-quantum-information-science", "stanford-quantum-computer-science"],
    faq: [
      { q: "What is the National Quantum Initiative?", a: "A federal programme created by the National Quantum Initiative Act of 2018 to coordinate quantum research and development across agencies such as NSF, DOE, NIST and NASA. A reauthorization is moving through Congress, so check the current status." },
      { q: "Which US centers are funded by DOE?", a: "Five National QIS Research Centers: C2QA (Brookhaven), SQMS (Fermilab), Q-NEXT (Argonne), the Quantum Systems Accelerator (Lawrence Berkeley) and the Quantum Science Center (Oak Ridge). DOE announced $625 million to renew them in November 2025." },
      { q: "Is a PhD required to work in quantum computing in the US?", a: "For research scientist and many hardware roles, usually yes. For software, cloud and security roles, strong engineers with a project record can be hired without one." },
      { q: "Can international students work after studying?", a: "Many F-1 students can use OPT, with a STEM extension for eligible degrees. Verify current rules on official sites, and note that some roles require citizenship." },
      { q: "How do I get research experience as an undergraduate?", a: "Apply to NSF REU sites and national laboratory internships, and contact faculty directly with specific questions about their papers." },
    ],
    sources: [
      { label: "U.S. DOE: $625 million for National QIS Research Centers", url: "https://www.energy.gov/articles/energy-department-announces-625-million-advance-next-phase-national-quantum-information" },
      { label: "NSF: eight Quantum Leap Challenge Institutes, $290M", url: "https://nsf.gov/news/eight-nsf-research-institutes-propel-us-quantum-science-290m" },
      { label: "House Science Committee: NQI Reauthorization Act markup", url: "https://republicans-science.house.gov/2026/4/full-committee-markup-of-the-national-quantum-intiative-reauthorization-act" },
      { label: "Congress.gov: S. 3597 (NQI Reauthorization Act of 2026)", url: "https://www.congress.gov/119/bills/s3597/BILLS-119s3597is.htm" },
    ],
    deepDives: [
    {
      "title": "A typical PhD application timeline",
      "paras": [
        "US PhD applications follow a predictable annual cycle. Exact dates differ by university and department, so check each programme, but the pattern is similar. Starting a year early makes a large difference because research experience and recommendation letters take time to build.",
        "Most programmes in physics, electrical engineering and computer science have deadlines between December and January for admission the following autumn, interviews or visit days in the winter and early spring, and a widely used decision date around mid April. Confirm the dates for each school."
      ],
      "bullets": [
        "Spring and summer before applying: research experience through an REU, national laboratory internship or a university project.",
        "Late summer: choose 8 to 12 faculty and read their recent papers. Draft your statement.",
        "Autumn: ask recommenders early, take any required tests, and email faculty if the programme allows it.",
        "Winter: submit applications and respond to interviews.",
        "Spring: compare funding offers, visit, and decide."
      ]
    },
    {
      "title": "How the federal programmes map to your path",
      "paras": [
        "The programmes in the news correspond to concrete places you can go. DOE's five research centers (C2QA, SQMS, Q-NEXT, QSA and QSC) are led by national laboratories and partner with universities and companies, so they offer lab internships, postdoc positions and graduate collaborations. NSF's Quantum Leap Challenge Institutes are university-based and fund graduate students and postdocs. NIST runs standards work, and finalised its first post-quantum cryptography standards in August 2024, which is why security migration is a growing source of jobs.",
        "If you are an undergraduate, the practical route is an internship or REU at one of these places. If you are a PhD applicant, read the institutes' member lists and target groups there. If you are a working engineer, post-quantum migration and cloud tooling are the most accessible entry points."
      ],
      "bullets": [
        "Undergraduate: REU and laboratory internships.",
        "PhD applicant: faculty in NSF institutes and DOE-centre partner universities.",
        "Postdoc: DOE centres and company research teams.",
        "Engineer: security migration, compilers, simulation and cloud platforms."
      ]
    },
    {
      "title": "Learning on a budget in the United States",
      "paras": [
        "You can reach a strong level without paying. IBM Quantum Learning's courses are free, Quantum Country is free, and Amazon's Braket learning plan and badge are free. If you want a university certificate and can pay, the UChicagoX professional certificate in quantum computing for everyone was listed at $358.20 discounted from $398 for roughly three months at 3 to 5 hours a week.",
        "A sensible budget plan is to finish two free courses, build two projects, and only then decide whether a paid certificate adds anything for your goals. For graduate applications, research experience and letters matter more than certificates."
      ],
      "bullets": [
        "Free: IBM Basics of Quantum Information, Qiskit Global Summer School recordings, Quantum Country.",
        "Low cost: AWS Braket badge for developers on AWS.",
        "Paid: UChicagoX certificate if a university name helps you."
      ]
    },
    {
      "title": "International students: planning around visas and citizenship rules",
      "paras": [
        "Many people in US quantum research are international, but some roles have restrictions. Positions at certain national laboratories and defence-related employers may require US citizenship or permanent residency, and some fellowships have citizenship rules. Read every posting's eligibility section, and ask your university's international office about work authorisation such as OPT before you accept an offer.",
        "Because rules change, avoid relying on forums. Use official government pages and your institution's advisers."
      ],
      "bullets": [
        "Check citizenship requirements before investing time in an application.",
        "Prefer groups with a history of hosting international students.",
        "Keep copies of offer letters and funding terms."
      ]
    }
  ],
  checklist: [
    "I can multiply 2x2 complex matrices and find eigenvalues",
    "I built a Bell-state circuit and ran it on a simulator",
    "I completed one IBM or Quantum Country course",
    "I identified 8 to 12 faculty whose papers I read",
    "I have a draft statement or project write-up",
    "I know the REU or internship deadlines",
    "I checked the citizenship rules for fellowships and internships",
    "I have a recommender who has seen my research"
  ],
  reviewed: "November 2026",
  },
];

export function getTrack(slug: string) {
  return tracks.find((t) => t.slug === slug);
}
