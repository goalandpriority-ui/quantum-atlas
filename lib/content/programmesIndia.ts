import type { Programme } from "./programmeTypes";

export const indiaProgramme: Programme = {
  slug: "india",
  name: "India: National Quantum Mission and State Programmes",
  shortName: "India",
  country: "India",
  tagline: "One cabinet-approved mission, four thematic hubs and a fast-moving state-level push, measured against targets that can be checked.",
  metaDescription:
    "India's National Quantum Mission explained with sources: Rs 6,003.65 crore outlay, four thematic hubs, 2,000 km communication target, qubit targets, startups, Amaravati Quantum Valley, C-DOT products and what the numbers do and do not show.",
  summary:
    "India's National Quantum Mission was approved by the Union Cabinet on 19 April 2023 with an outlay of Rs 6,003.65 crore for 2023-24 to 2030-31. It is organised around four thematic hubs and sets targets in computing, communication, sensing and materials. This page walks through the design, the money, the milestones reported so far, the places where sources disagree, and what the mission means for students, engineers and startups.",
  snapshot: [
    { label: "Approved", value: "19 April 2023, Union Cabinet chaired by the Prime Minister" },
    { label: "Outlay", value: "Rs 6,003.65 crore, 2023-24 to 2030-31 (about US$730 million at the 2023 rate reported by IBEF)" },
    { label: "Implementer", value: "Department of Science and Technology, with ISRO, DAE, DRDO and MeitY as lead partners" },
    { label: "Thematic hubs", value: "Four: computing (IISc Bengaluru), communication, sensing and metrology, materials and devices" },
    { label: "Computing target", value: "Intermediate-scale machines with 50 to 1,000 physical qubits within eight years" },
    { label: "Communication target", value: "Satellite-based and inter-city QKD over 2,000 km; 1,000 km milestone reported April 2026" },
    { label: "Budget 2026-27", value: "Rs 900 crore for the mission, up from Rs 600 crore in 2025-26 estimates" },
  ],
  sections: [
    {
      heading: "What the National Quantum Mission is",
      body: [
        "India's National Quantum Mission, usually shortened to NQM, is the country's first dedicated national programme for quantum technology. The Union Cabinet, chaired by Prime Minister Narendra Modi, approved it on 19 April 2023. The Press Information Bureau release, the Department of Science and Technology and the Office of the Principal Scientific Adviser all give the same headline numbers: a total cost of Rs 6,003.65 crore, spread over the eight years from 2023-24 to 2030-31. The stated aim is to seed, nurture and scale up scientific and industrial research and development and to create a vibrant and innovative ecosystem in quantum technology.",
        "The idea was not new in 2023. A Business Standard report on the approval noted that the government first announced a quantum programme in the 2020 Budget, with a commitment of about Rs 8,000 crore at that time, and that the programme was approved after a delay of two years and at a lower outlay. That history is worth knowing because it explains why the mission is sometimes described as a reset rather than a first announcement. It also shows that the final outlay was a negotiated figure, not the original ambition.",
        "NQM sits inside a broader set of national priorities. The government release links it to Digital India, Make in India, Skill India, Startup India and Self-reliant India. In plain terms, the mission is meant to do three things at once: build research capability in universities and national laboratories, create a domestic supply of devices and components so that India is not wholly dependent on imports, and support startups that can turn laboratory results into products.",
        "This page uses the mission's own documents wherever possible and marks the places where it relies on press reporting. India is moving quickly, so some details, especially counts of startups and technical milestones, change from month to month. The page was last checked in December 2026.",
      ],
    },
    {
      heading: "How to read the money",
      body: [
        "Indian budget figures use the unit crore. One crore is ten million, so Rs 6,003.65 crore is Rs 60,036.5 million, or about Rs 60 billion. At the time of approval, the Indian Brand Equity Foundation converted the outlay to about US$729.99 million, and some outlets rounded it to US$725 million or US$750 million. Exchange rates move, so treat any dollar figure as approximate and tied to a date.",
        "The outlay is for eight years, not one. Dividing by eight gives an average of roughly Rs 750 crore per year, which is this page's own arithmetic rather than a published figure; actual yearly spending is uneven, as schemes start slowly and ramp up. A report on the Union Budget for 2026-27 says the budget allocated Rs 900 crore to the mission, compared with Rs 600 crore in the 2025-26 budget estimates. That tells us the allocation rose in the most recent year. It does not tell us how much has been released or spent, and this page did not find a source with cumulative expenditure.",
        "It also helps to compare scale carefully. Singapore's National Quantum Strategy commits close to S$300 million over five years, and the United States spends on the order of US$1 billion a year across agencies according to one policy briefing. Those comparisons are only rough, because the countries count different things, have different cost structures and different starting points. Our Singapore and USA pages describe each in its own terms.",
        "Finally, mission money is not the only money. State governments, public sector companies, private investors and universities add their own funding. The Amaravati Quantum Valley initiative, discussed below, is a state government programme that aligns itself with the mission. Private funding, such as the Series A round of the startup QpiAI, includes mission participation. When someone says India invests a certain amount in quantum, check whether they mean the mission outlay or a broader total.",
      ],
    },
    {
      heading: "The design: four thematic hubs",
      body: [
        "The mission's central structural idea is the thematic hub, or T-Hub. The Press Information Bureau release says four hubs will be set up in top academic and national research and development institutes, in the areas of quantum computing, quantum communication, quantum sensing and metrology, and quantum materials and devices. The Department of Science and Technology launched a call for pre-proposals for the hubs on 20 January 2024, with the deadline extended to 12 April 2024. A reply by the minister in the upper house of Parliament, reported in February 2026, said the four hubs were established in the financial year 2024-25.",
        "The host institutions, according to the Office of the Principal Scientific Adviser, a monthly current-affairs magazine and a technology news report, are the Indian Institute of Science in Bengaluru for computing, the Indian Institute of Technology Madras for communication, the Indian Institute of Technology Bombay for sensing and metrology, and the Indian Institute of Technology Delhi for materials and devices. The Office of the Principal Scientific Adviser's page names a host only for the computing hub: the Foundation for QC Innovation, a not-for-profit Section 8 company set up by the Indian Institute of Science. The Department of Science and Technology page lists the materials and devices hub as the QMD Foundation at IIT Delhi. For the other two hubs, this page relies on the secondary sources for the host names.",
        "Around the hubs, the mission follows what one magazine called a hub, spoke and spike model: hubs coordinate, member institutions contribute specialised work, and specific topics receive concentrated effort. The Office of the Principal Scientific Adviser reports 152 researchers from 43 institutions across 17 states and two Union Territories, involved in 14 groups the page abbreviates as TGs without expanding the term. It breaks the 43 institutions down as 32 lead institutions, 7 member institutions and the 4 hubs themselves.",
        "Governance is spread across ministries. The Office of the Principal Scientific Adviser lists the Department of Science and Technology as implementer and names the Indian Space Research Organisation, the Department of Atomic Energy, the Defence Research and Development Organisation and the Ministry of Electronics and Information Technology as lead partners. A conference document from the Office of the Principal Scientific Adviser also describes a Mission Governing Board and an Executive Council. The Department of Science and Technology's page also lists a Quantum Technology Cell with a named Mission Director, which suggests a dedicated office for the mission, though the page does not describe its duties.",
      ],
    },
    {
      heading: "The targets in the cabinet approval",
      body: [
        "The Press Information Bureau release lists deliverables that make the mission unusually measurable. This page quotes them as stated and notes where they are vague.",
        "The computing target is intermediate-scale quantum computers with 50 to 1,000 physical qubits within eight years, using platforms such as superconducting and photonic technology. The range is very wide. Fifty qubits is a machine that exists in many laboratories today; 1,000 qubits is far beyond what most groups have shown. A target stated as a range can be met at the low end and still be described as achieved, so readers should watch which number future announcements actually report.",
        "The communication targets are more specific. The release lists satellite-based secure quantum communication between ground stations over 2,000 kilometres within India, long-distance secure links with other countries, inter-city quantum key distribution over 2,000 kilometres, and a multi-node quantum network with quantum memories. Quantum key distribution, or QKD, is a way of sharing encryption keys using the properties of quantum states so that eavesdropping can be detected. Our dictionary and the BB84 lab explain it in more depth.",
        "The sensing and metrology targets are described in words only: highly sensitive magnetometers based on atomic systems and atomic clocks for precision timing, communications and navigation. The release gives no numerical sensitivity or accuracy target for these devices, so it is hard for an outsider to judge success. The materials target covers superconductors, novel semiconductor structures and topological materials for quantum devices, and the photonics target covers single-photon sources and detectors and entangled-photon sources.",
        "The release names sectors that could benefit, including communication, health, finance and energy, as well as drug design and space applications. These are expected impacts, not measurable deliverables, so this page does not treat them as targets.",
      ],
    },
    {
      heading: "Quantum computing: the hub, QpiAI and early machines",
      body: [
        "Of the four verticals, computing attracts the most attention and also has the most mixed picture. The mission's computing hub is hosted at the Indian Institute of Science through the Foundation for QC Innovation. Reports in 2025 and 2026 identify several hardware milestones from different parts of the ecosystem rather than one national machine.",
        "A Business Today feature published in July 2026 refers to work on a 6-qubit processor and to the private-sector milestone of a 25-qubit system from QpiAI. The Office of the Principal Scientific Adviser's conference document likewise credits QpiAI with developing India's first 25-qubit quantum computer in 2025. QpiAI is a Bengaluru startup; TechCrunch reported that it raised a US$32 million Series A round co-led by the National Quantum Mission and Avataar Ventures at a post-money valuation of US$162 million, and described it as one of eight startups selected by the mission, each receiving an initial grant of up to US$3.5 million. Those are reported figures that should be confirmed with company and mission announcements.",
        "In August 2026, as reported by Analytics India Magazine, QpiAI inaugurated an eight-inch quantum processing unit fabrication facility in Jakkur, Bengaluru. The report says the second phase can produce flip-chip superconducting processors with up to 128 physical qubits, and that a third phase, targeted for 2027, aims at processors with 10,000 qubits. The 10,000-qubit figure is a company aim, not an achievement. Readers should keep a clear line between a facility that exists and a processor that has been demonstrated.",
        "Other institutions are building capacity as well. Manipal Academy of Higher Education opened a quantum hub in Bengaluru in March 2026, starting with a 25-qubit dilution refrigeration system, in partnership with C-DAC, with a stated aim of training 100 quantum engineers. A group at BITS Pilani Goa worked with IBM Research to run an algorithm for the strong nuclear force on IBM's 120-qubit processor; a Parliament answer cited 20 seconds for the quantum run versus about two hours on a classical computer. That comparison is a claim about one specific problem and set-up, and says little about general advantage.",
        "A July 2026 article asked whether India can secure a place in quantum computing and described the 6-qubit and 25-qubit steps as important. One expert quoted in the article makes a comparison with global leaders; the excerpt this page opened was cut off at that point, so the comparison is not repeated here. The honest summary is that India has demonstrated small machines and is building fabrication and testing infrastructure, while the mission's 50-to-1,000-qubit window is still open.",
      ],
    },
    {
      heading: "Quantum communication: from 1,000 km to free-space links",
      body: [
        "Communication is where India reports the clearest numerical progress. According to Analytics India Magazine's 2026 review, India reached a 1,000 kilometre quantum-secure communication milestone in April 2026 under the mission, using technology from the Bengaluru startup QNu Labs. The mission's own page lists the same milestone, saying it was reached in under three years since launch. The mission's target is 2,000 kilometres, so the milestone is halfway, though the sources opened do not describe how the 1,000 kilometres were composed, for example whether it was one continuous link or a chain of nodes.",
        "Other communication results in the same review are more concrete. In October 2026 QNu Labs, with BISAG-N and IIT Gandhinagar, demonstrated what the article calls India's first free-space QKD link over 5.56 kilometres, generating keys at 230 to 260 bits per second with a quantum bit error rate below 5 per cent, and integrating the keys with a post-quantum cryptography platform. The key rate is low, which is normal for early free-space demonstrations, but the numbers are published and can be compared with other work. An IIT Madras Quantum Communication Hub group linked 17 secure nodes between Chennai and Bengaluru over existing BSNL fibre, combining QKD with post-quantum cryptography, and released a 50-picosecond timing synchronisation solution as open-source software.",
        "On the products side, C-DOT unveiled 14 indigenous quantum security products in August 2026, according to the same review, covering QKD and post-quantum cryptography. Named examples include Q-AKSHAY CD and Q-AKSHAY MD (QKD systems), Q-MAHASETU for up to 40 Gbps and Q-AMOGH for optical encryption up to 200 Gbps. Those specifications come from the vendor announcement as reported and should be read as claims.",
        "For learners, this thread is the most useful to study because it combines physics and engineering and can be verified. Our lessons on QKD and the BB84 protocol, and our key-rate calculator, show how rates fall with distance and why trusted nodes and satellites matter. China's operational network, described on the China page, gives a point of comparison for what a national build-out looks like.",
      ],
    },
    {
      heading: "Sensing, materials and photonics",
      body: [
        "The sensing and materials verticals receive less public attention but are central to the mission's aim of building domestic capability. The mission's page says the sensing work focuses on magnetometers with high sensitivity in atomic systems and atomic clocks for precision timing, communications and navigation. Atomic clocks matter far beyond physics: satellite navigation, telecom synchronisation and financial timestamping all depend on precise time.",
        "On the photonics side, IIT Madras launched a Silicon Photonics Process Design Kit with more than 50 verified components in April 2026, plus a universal programmable photonic integrated circuit test engine, according to the review cited above. A process design kit is the set of verified building blocks that a chip designer uses to design circuits for a particular fabrication process; having one lowers the barrier for other groups to design photonic chips. It is a sign of ecosystem building rather than a headline experiment, and it is the type of step that can pay off slowly.",
        "The materials vertical, centred on IIT Delhi's QMD Foundation, aims at superconductors, novel semiconductor structures and topological materials. Materials progress is hard to report in headlines because it appears as better samples, higher coherence times or improved yields. Readers following this vertical should look for peer-reviewed papers and fabrication milestones rather than press releases.",
        "One reason these verticals matter is supply chains. A feature article headline in Swarajya refers to lasers that India's quantum mission still imports. This page did not open the full article and does not repeat its claims, but the underlying issue is real and widely discussed: quantum experiments rely on specialised lasers, cryogenic equipment, electronics and detectors, and a country that wants to be self-reliant has to build or source them. The mission's emphasis on devices, photonics and materials is partly a response to that.",
      ],
    },
    {
      heading: "Startups and industry",
      body: [
        "The mission includes a startup track. The Office of the Principal Scientific Adviser says that dedicated guidelines for onboarding startups have been issued, that 17 startups have been supported, including nine deep-tech ventures, and that rolling calls for startup support are open through the four hubs. A government reply reported in February 2026 described funding, access to national infrastructure and mentorship as the support offered.",
        "A different number appears in a September 2026 report, which says the mission's startup support grew from 17 to 26 companies, with nine new ones announced at an event called PRAGATI Q-Foundry 2026. The mission page this site opened still gave 17, even though its page date was in December 2026. The most likely explanation is that the page lags behind announcements, but this page has not confirmed that, so it states both numbers and their sources.",
        "Companies named in the sources include QpiAI for superconducting hardware, QNu Labs for quantum-secure communication, and the research arm of larger groups. IBM and Tata Consultancy Services appear as partners in the Amaravati Quantum Valley project, according to an IBM press release. A Business Standard article on the approval noted that the programme could provide a fillip for Indian firms such as TCS and Tech Mahindra pursuing quantum research and development, though that is commentary rather than a commitment.",
        "For founders, the practical points are that mission support is routed through the hubs, that infrastructure access is part of the offer, and that government co-investment, as in QpiAI's round, can accompany private capital. Readers considering a quantum startup in India should consult the mission's startup guidelines and the individual hub pages for current calls.",
      ],
    },
    {
      heading: "Amaravati Quantum Valley and state-level programmes",
      body: [
        "India's quantum push is not only central. The Andhra Pradesh government announced plans in 2025 for a Quantum Valley in Amaravati. An Observer Research Foundation commentary says the Amaravati Quantum Valley Declaration was adopted in June 2025 and the state launched the initiative in November 2025. Business Today reported that Andhra Pradesh launched Amaravati Quantum Valley on 7 February 2026 as a planned integrated quantum technology hub, aligned with the national mission, and an IBM release dated 13 February 2026 said construction had begun on a Quantum Valley Tech Park, with the state's chief minister crediting IBM and TCS as collaborators.",
        "Deccan Herald's report on the foundation ceremony describes the project as coming up on 50 acres in Uddandarayunipalem and as India's first comprehensive quantum ecosystem, with hardware deployed, software developed and algorithms optimised on site. A September 2025 report said the state had announced a quantum reference facility with an outlay of Rs 40 crore to support domestic quantum computer manufacturing. In April 2026 two open-access reference facilities, Amaravati 1S at SRM University-AP and Amaravati 1Q at Medha Towers, developed by the Bengaluru startup Qbit Force, were launched for testing components and running experiments.",
        "One current-affairs source states that the project aims to establish India's first 133-qubit quantum computer by 2026. This page treats that as a reported target, not a verified milestone: none of the sources opened confirms a working machine of that size. Anyone following the project should look for company or government statements that give specifics such as hardware vendor, installation date and benchmark results.",
        "A December 2025 NITI Aayog roadmap on turning India into a leading quantum-powered economy was also reported, per a current-affairs summary; this page did not open the roadmap itself and does not describe its contents.",
        "The Amaravati project is useful as a case study of how state governments can move faster than a central mission, by offering land, infrastructure and partnerships, and also of the risk that an announcement outpaces delivery. The Observer Research Foundation commentary describes this risk with the phrase valley of death, meaning the gap between laboratory results and commercially viable products.",
      ],
    },
    {
      heading: "Talent and education",
      body: [
        "Programmes depend on people, and the mission has a skills component. The Office of the Principal Scientific Adviser's news list reports that in March 2026 the mission approved quantum teaching facilities or laboratories in 23 academic institutions, with 100 more under consideration. If those facilities open, they would put hands-on instrumentation into a much wider set of colleges than the elite institutes that dominate research today.",
        "The research base is already broad: 152 researchers from 43 institutions across 17 states and two Union Territories take part in the mission's thematic groups. That is a coordination achievement in itself, since quantum research in India was previously concentrated in a handful of centres.",
        "For learners, India's challenge is that the number of people who can build and operate quantum hardware is still small compared with those who can write quantum software. Our learning centre covers the maths, the algorithms and the programming frameworks, and the India lesson in the learning centre summarises the mission for beginners. For hardware roles, a degree in physics or electrical engineering with experience in cryogenics, microwave engineering, photonics or fabrication is the practical route, and the hub institutes and their partner colleges are the natural first contacts.",
      ],
    },
    {
      heading: "Post-quantum security in India",
      body: [
        "Quantum computing threatens widely used public-key cryptography in the long run, and India's mission includes security work as well as computing. The Department of Science and Technology's mission page links to a document titled Quantum-Safe Ecosystem in India, which this page did not open. The Office of the Principal Scientific Adviser's conference document says that efforts are under way to develop quantum-safe encryption using classical high-performance computers rather than quantum computers, which is the idea behind post-quantum cryptography.",
        "The communication results described above show the two approaches side by side. QKD uses quantum physics to distribute keys; post-quantum cryptography uses new mathematical algorithms that run on ordinary computers. The free-space QKD demonstration integrated its keys with a platform that uses post-quantum cryptography, and the IIT Madras hub's Chennai to Bengaluru link combined the two. Combining approaches is a common recommendation because each has different strengths and costs. Our lessons on the difference between QKD and post-quantum cryptography go deeper.",
        "For Indian organisations, the practical question is migration timing. India has no published equivalent in the sources opened of the United States' NIST timeline that deprecates algorithms in 2030 and disallows them in 2035. Many Indian organisations, especially those that serve American customers or follow international standards, are likely to follow NIST in practice, but that is an expectation, not a legal requirement.",
      ],
    },
    {
      heading: "Where the sources disagree",
      body: [
        "A careful reader should know where the numbers do not line up. Four examples came up while preparing this page.",
        "First, how many countries had dedicated quantum missions before India. Business Standard's coverage says India is the seventh country with a dedicated quantum mission, after the United States, Austria, Finland, France, Canada and China, while the Indian Brand Equity Foundation says India joined the United States, Austria, Finland, France and China as the sixth. The difference comes from whether Canada is counted. Neither claim is an official statistic, and the count is of limited use.",
        "Second, startup numbers: 17 supported according to the mission page, 26 according to a September 2026 report. Third, the original 2020 announcement of about Rs 8,000 crore versus the 2023 approval of Rs 6,003.65 crore, which reflects a changed scheme rather than a contradiction. Fourth, the 133-qubit target for Amaravati by 2026, which comes from one current-affairs magazine and is not confirmed by a primary source.",
        "These disagreements are normal in a young programme, and the way to handle them is to prefer the mission's own pages and Parliament replies, note the date of each figure, and treat press summaries as secondary.",
      ],
    },
    {
      heading: "Strengths and gaps",
      body: [
        "Judged from the sources opened, India's strengths are clear. There is a single, funded, approved mission with hubs at strong institutions and a defined time frame. The communication vertical shows concrete, checkable progress and a domestic product base through C-DOT and startups. State governments are adding infrastructure, and the mission explicitly supports startups rather than treating them as an afterthought.",
        "The gaps are equally clear. The computing target range is wide and the demonstrated machines are small; the sensing targets have no numbers; cumulative spending is not published in the sources opened; and some of the headline numbers come from press reports rather than mission documents. The Singapore commentary by the S. Rajaratnam School of International Studies makes a point that applies here as well: without concrete, measurable milestones, it is hard to judge returns on public money. India's communication targets are measurable; its computing and sensing targets are less so.",
        "There is also a structural risk common to all national missions: eight years is long enough for the technology, the competition and the political priorities to change. The mission will be judged in practice by whether the hubs produce working devices, trained people and companies that survive after grants end.",
      ],
    },
    {
      heading: "What this means for students, professionals and founders",
      body: [
        "For students, the mission means more research positions, more teaching laboratories and more reasons for Indian universities to hire in quantum. Follow the four hubs' own websites for fellowships and internships, and watch for the teaching laboratory approvals reported in March 2026. If you are early in your studies, strengthening linear algebra, probability and basic quantum mechanics is the best preparation, and our learning centre has levels for each.",
        "For working engineers, the most accessible entry points are quantum software and security. Python-based frameworks are covered in our frameworks section, and post-quantum migration is a skill in demand regardless of when large quantum computers arrive. For hardware engineers in photonics, RF, cryogenics or semiconductor fabrication, the mission's emphasis on devices and fabrication creates a genuine opening.",
        "For founders, the mission offers money, infrastructure access and mentorship, but also scrutiny. Support is routed through the hubs and the startup guidelines, so the first step is to read those and talk to the relevant hub. Expect milestones to be checkable, in line with the mission's own emphasis on deliverables.",
        "For readers outside India, the mission is worth following as a case study in how a large country with limited legacy hardware capacity structures a national programme: with hubs, with measurable communication targets, with state-level experiments and with explicit startup support.",
      ],
    },
    {
      heading: "How to read Indian quantum news",
      body: [
        "Announcements in this area often mix several kinds of claim. A good habit is to sort each item into one of four boxes: a government approval, a funded programme, a demonstrated technical result, or a company aim. The cabinet approval of the mission is the first; the Rs 900 crore budget line is the second; the 5.56 kilometre free-space link with published key rates is the third; the 10,000-qubit fabrication target is the fourth.",
        "Check units and baselines. A 1,000 kilometre milestone may refer to fibre links, trusted nodes or a mix; a qubit count says nothing about error rates; a speed-up cited from a Parliament answer applies to one problem on one device. Ask for the paper, the technical report or the dataset.",
        "Finally, watch dates. Several items on this page changed within a few months, and the mission's own page, even with a December 2026 date, did not match a September 2026 report on startup counts. When in doubt, use the most recent primary source and say which date you used.",
      ],
    },
    {
      heading: "Glossary of terms used on this page",
      body: ["Indian programme documents use many acronyms and Indian numbering units. This list covers the ones used above."],
      bullets: [
        "NQM: National Quantum Mission.",
        "T-Hub: thematic hub, one of four mission centres for computing, communication, sensing and metrology, and materials and devices.",
        "DST: Department of Science and Technology, the mission's implementing department.",
        "PSA: Principal Scientific Adviser to the Government of India.",
        "Crore: ten million; Rs 6,003.65 crore is about Rs 60 billion.",
        "QKD: quantum key distribution.",
        "PQC: post-quantum cryptography.",
        "C-DOT: Centre for Development of Telematics, a government telecom research centre.",
        "QPU: quantum processing unit.",
        "BISAG-N: Bhaskaracharya National Institute for Space Applications and Geo-informatics, named in the free-space QKD report.",
        "IISc and IIT: Indian Institute of Science and Indian Institutes of Technology.",
      ],
    },
    {
      heading: "What this page is based on, and what it is not",
      body: [
        "This page was written from sources opened in November and December 2026: the Press Information Bureau release on the cabinet approval, the Department of Science and Technology and Office of the Principal Scientific Adviser mission pages, the Government's reply reported by KNN in February 2026, a 2026 review by Analytics India Magazine, Business Standard, IBEF, TechCrunch, Business Today, the Observer Research Foundation, an IBM press release and current-affairs summaries. Press and magazine sources are marked as secondary where they appear.",
        "It is not a complete account of Indian quantum research. It does not cover individual research groups, all startups or all state programmes, and it did not open the NITI Aayog roadmap, the Quantum-Safe Ecosystem in India document or the full text of the mission's detailed project report. It reports company aims as aims. Corrections from readers are welcome through the contact page.",
      ],
    },
  ],
  timeline: [
    { year: "2020", event: "A national quantum programme is announced in the Union Budget with a commitment of about Rs 8,000 crore, per Business Standard." },
    { year: "19 April 2023", event: "Union Cabinet approves the National Quantum Mission at Rs 6,003.65 crore for 2023-24 to 2030-31." },
    { year: "20 January 2024", event: "DST launches the call for pre-proposals to set up the four thematic hubs (deadline extended to 12 April 2024)." },
    { year: "2024-25", event: "Four thematic hubs established, per a government reply to Parliament reported in February 2026." },
    { year: "2025", event: "QpiAI reported to have developed India's first 25-qubit quantum computer; Amaravati Quantum Valley Declaration adopted in June." },
    { year: "November 2025", event: "Andhra Pradesh launches the Amaravati Quantum Valley initiative, per the Observer Research Foundation." },
    { year: "7 February 2026", event: "Amaravati Quantum Valley launched; IBM reports construction beginning on the Quantum Valley Tech Park." },
    { year: "March 2026", event: "Mission approves quantum teaching laboratories in 23 academic institutions, with 100 more under consideration." },
    { year: "April 2026", event: "1,000 km quantum-secure communication milestone reported; IIT Madras releases a silicon photonics design kit; two Amaravati reference facilities launched." },
    { year: "August 2026", event: "C-DOT unveils 14 quantum security products; QpiAI inaugurates a quantum processor fabrication facility in Bengaluru." },
    { year: "September 2026", event: "Startup support reported to grow from 17 to 26 companies." },
    { year: "October 2026", event: "First free-space QKD link over 5.56 km reported, with keys at 230 to 260 bits per second." },
  ],
  watch: [
    "Whether the 1,000 km communication milestone grows towards the 2,000 km target and how the distance is composed.",
    "Whether any Indian machine demonstrates meaningful results in the 50 to 1,000 qubit window, with error rates published.",
    "Published cumulative spending and utilisation against the Rs 6,003.65 crore outlay.",
    "Outcome of the 23 approved and 100 proposed teaching laboratories.",
    "Whether the Amaravati Quantum Valley delivers working hardware and published benchmarks.",
    "Any national post-quantum migration timeline from Indian regulators.",
  ],
  faq: [
    {
      q: "What is India's National Quantum Mission?",
      a: "It is a national programme approved by the Union Cabinet on 19 April 2023 at Rs 6,003.65 crore for 2023-24 to 2030-31, aimed at scaling up research and industry in quantum computing, communication, sensing and materials through four thematic hubs.",
    },
    {
      q: "How much is Rs 6,003.65 crore in dollars?",
      a: "About US$730 million at the April 2023 rate reported by IBEF. Exchange rates change, so treat the figure as approximate. One crore equals ten million rupees.",
    },
    {
      q: "Which institutions host the four hubs?",
      a: "The Indian Institute of Science in Bengaluru hosts computing, through the Foundation for QC Innovation. Secondary sources name IIT Madras for communication, IIT Bombay for sensing and metrology, and IIT Delhi for materials and devices; the mission's own page lists the QMD Foundation at IIT Delhi.",
    },
    {
      q: "Has India built a quantum computer?",
      a: "Small machines have been reported: work on a 6-qubit processor and a 25-qubit system from the startup QpiAI in 2025. The mission target is 50 to 1,000 physical qubits within eight years, which has not been demonstrated in the sources opened.",
    },
    {
      q: "What was the 1,000 km milestone?",
      a: "The mission and a 2026 review report a 1,000 kilometre quantum-secure communication milestone in April 2026 using technology from QNu Labs, against a mission target of 2,000 kilometres. The sources opened do not describe how the distance was composed.",
    },
    {
      q: "How many startups does the mission support?",
      a: "The mission page gives 17, including nine deep-tech ventures. A September 2026 report says 26 after nine new additions. The two numbers differ and may reflect timing.",
    },
    {
      q: "What is Amaravati Quantum Valley?",
      a: "A planned quantum technology hub by the Andhra Pradesh government, aligned with the mission, launched in 2026 with IBM and TCS as collaborators and open-access reference facilities. A 133-qubit machine by 2026 was reported as a target in one source but is not confirmed.",
    },
    {
      q: "Can I join the mission as a student or researcher?",
      a: "The mission works through the four hubs and partner institutions. Check each hub's website for fellowships, projects and calls. Teaching laboratories approved in 23 institutions in March 2026 may open more access over time.",
    },
  ],
  refs: [
    { title: "Cabinet approves National Quantum Mission to scale-up scientific and industrial R&D for quantum technologies", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1917888", publisher: "Press Information Bureau, Government of India", note: "19 April 2023" },
    { title: "National Quantum Mission (NQM)", url: "https://dst.gov.in/node/7223", publisher: "Department of Science and Technology" },
    { title: "National Quantum Mission", url: "https://psa.gov.in/national-quantum-mission", publisher: "Office of the Principal Scientific Adviser" },
    { title: "Call for Pre-Proposals for Setting up Thematic Hubs under National Quantum Mission", url: "https://dst.gov.in/callforproposals/call-pre-proposals-setting-thematic-hubs-t-hubs-under-national-quantum-mission-last", publisher: "Department of Science and Technology" },
    { title: "India's Quantum Revolution in 2026 Wasn't Just About Computing", url: "https://analyticsindiamag.com/ai-features/indias-quantum-revolution-in-2026-wasnt-just-about-computing", publisher: "Analytics India Magazine", note: "Secondary review; milestones attributed to their organisations." },
    { title: "Rs 6,000-crore National Quantum Mission gets Union Cabinet approval", url: "https://business-standard.com/technology/tech-news/cabinet-approves-national-quantum-mission-with-an-outlay-of-rs-6000cr-123041900972_1.html", publisher: "Business Standard", note: "Secondary" },
    { title: "Cabinet approves National Quantum Mission, allocates nearly US$729.99 million", url: "https://ibef.org/news/cabinet-approves-national-quantum-mission-allocates-nearly-us-729-99-million-rs-6-003-crore", publisher: "India Brand Equity Foundation", note: "Dollar conversion at 2023 rates" },
    { title: "NQM Operationalises Four Quantum Hubs, Supports Eight Startups", url: "https://knnindia.co.in/news/newsdetails/sectors/electronics/nqm-operationalises-four-quantum-hubs-supports-eight-startups-dr-jitendra-singh", publisher: "KNN India", note: "Reports a reply in the Rajya Sabha, February 2026" },
    { title: "India eyes global quantum computer push, and QpiAI is its chosen vehicle", url: "https://techcrunch.com/?p=3028580", publisher: "TechCrunch", note: "Funding figures as reported" },
    { title: "India's state-led initiatives in quantum technology", url: "https://www.orfonline.org/expert-speak/india-s-state-led-initiatives-in-quantum-technology", publisher: "Observer Research Foundation" },
    { title: "Andhra Pradesh launches Amaravati Quantum Valley in push to become global quantum hub", url: "https://www.businesstoday.in/technology/news/story/andhra-pradesh-launches-amaravati-quantum-valley-in-push-to-become-global-quantum-hub-515110-2026-02-07", publisher: "Business Today" },
    { title: "Andhra CM Naidu lays foundation for AQV, India's largest planned quantum ecosystem", url: "https://www.deccanherald.com/amp/story/india/andhra-pradesh/andhra-cm-naidu-lays-foundation-for-aqv-indias-largest-planned-quantum-ecosystem-3890534", publisher: "Deccan Herald" },
    { title: "IBM: Breaking Ground on India's Quantum Future", url: "https://www.hpcwire.com/?p=188241", publisher: "HPCwire (company press release)", note: "13 February 2026" },
  ],
  links: [
    { label: "Learn: India's National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
    { label: "Learn: post-quantum cryptography and NIST standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "Calculator: QKD key rate against distance", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "Algorithms: BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Jobs: India", href: "/jobs/india" },
    { label: "News: India", href: "/news/country/india" },
    { label: "Research: satellite-to-ground QKD, 2017", href: "/research/liao-satellite-to-ground-qkd-2017" },
  ],
  checkedOn: "December 2026",
};
