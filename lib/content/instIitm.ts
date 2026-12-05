import type { Programme } from "./programmeTypes";

export const iitmInstitution: Programme = {
  slug: "iit-madras-quantum-communication-hub",
  name: "IIT Madras and the National Hub for Quantum Communication",
  shortName: "IIT Madras",
  country: "India",
  tagline: "How IIT Madras and C-DOT run India's quantum communication hub, who is funded alongside them, and what is and is not known about results.",
  metaDescription:
    "IIT Madras, the IITM C-DOT Samgnya Technologies Foundation and the Center for Quantum Information, Communication and Computing: the quantum communication hub of India's National Quantum Mission, sanctioned funding by institution, QKD context and how to study there.",
  summary:
    "IIT Madras hosts the quantum communication thematic hub of India's National Quantum Mission through a not-for-profit company, the IITM C-DOT Samgnya Technologies Foundation, set up with the Centre for Development of Telematics. It also runs its own research centre in quantum information. This page uses official sanction tables, ministry pages and launch reports to show what the hub is, how much money is attached to it and its partners, and where the evidence is thin.",
  snapshot: [
    { label: "Hub", value: "IITM C-DOT Samgnya Technologies Foundation, National Hub for Quantum Communication" },
    { label: "Inaugurated", value: "10 December 2025, virtually, by the Secretary of the Department of Science and Technology" },
    { label: "Sanctioned to the communication hub", value: "Rs 614.31 crore across 20 institutions plus the Foundation, till March 2031 (annexure sub-total)" },
    { label: "Foundation row", value: "Rs 162.93 crore, the largest single row in the communication table" },
    { label: "IIT Madras rows, all hubs", value: "Rs 127.19 crore across communication, computing, materials and sensing (this page's sum)" },
    { label: "Named leaders", value: "Anil Prabhakar, Project Director; Ravindra Barlingay, CEO; Bhaskar Ramamurthi, Chairman of the governing board" },
    { label: "Focus areas", value: "Quantum cryptography, post-quantum security, QKD networks, quantum memory, repeaters, satellite-based quantum communication" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "IIT Madras, the Indian Institute of Technology in Chennai, appears in India's National Quantum Mission in two ways that are easy to confuse. It hosts the national hub for quantum communication, which is run through a separate not-for-profit company. And it is itself an institution with its own research centre, its own startups and its own rows in the mission's sanction tables, in all four of the mission's verticals, not only communication.",
        "This page is built from documents that were opened and read: Department of Science and Technology pages, two undated annexures with institution-level sanctions on the Press Information Bureau document server, the IIT Madras research centre website, a page from IIT Madras's innovation office, a Department of Science and Technology profile of a startup incubated at IIT Madras, and several launch reports about the hub. The hub's own website was not reachable from this workspace, so anything that only the hub site would say, such as its technical group list, is marked as not confirmed.",
        "The page does not rank IIT Madras against other institutions, because no public source compares them on a common measure. It does not claim that the hub has deployed a particular network or achieved a particular key rate, because none of the opened documents reports such a result for the hub itself. Where a result is attached to a company or a lab, the page names the source and says what kind of claim it is.",
        "Dates matter here. The hub was inaugurated in December 2025, so at the time of this review in December 2026 it is about a year old. Public documentation of a one-year-old hub is necessarily limited, and this page treats that as a fact about the stage of the programme, not as a criticism.",
      ],
    },
    {
      heading: "Quantum communication in plain language",
      body: [
        "Quantum communication is the use of quantum properties of light to protect or move information. The best known application is quantum key distribution, usually shortened to QKD. In QKD, two parties exchange single photons or very faint pulses of light to agree on a secret key. The laws of quantum physics mean that an eavesdropper who measures the photons disturbs them, which the two parties can detect. The key is then used with ordinary encryption. The BB84 protocol, described on the algorithms pages of this site, is the standard starting point.",
        "QKD does not by itself carry your messages. It produces keys. It also has practical limits. Photons are lost in optical fibre, so the distance over which a link can run without help is limited to some hundreds of kilometres at most, and key rates fall quickly with distance. A common workaround is the trusted node, a secured station that receives and re-sends keys. Trusted nodes extend range but add points that must be physically secured. Quantum repeaters, which could extend range without trusting the middle stations, are still a research topic, which is why the hub lists quantum memory and repeaters among its focus areas.",
        "Satellite links are another route. A satellite can send photons to ground stations far apart, avoiding fibre loss. China's Micius satellite demonstrated this in 2017, and the research section of this site covers that experiment. India's mission targets satellite-based secure communication between ground stations over 2,000 kilometres, according to the cabinet approval summarised on the India programme page.",
        "A separate approach, post-quantum cryptography, uses ordinary maths and software that quantum computers are not expected to break. It does not need special hardware. The hub lists post-quantum security next to QKD, which reflects a common view that both approaches will be used together. The lesson on NIST post-quantum standards on this site explains the standards.",
        "This background is general knowledge and not a claim about IIT Madras. It is included because the hub's name and focus list assume a reader who already knows these terms.",
      ],
    },
    {
      heading: "The hub: what the launch reports say",
      body: [
        "Several reports describe the hub's launch. They agree that the IITM C-DOT Samgnya Technologies Foundation was virtually inaugurated by Prof. Abhay Karandikar, Secretary of the Department of Science and Technology, on Wednesday 10 December 2025, and that it is located at the IIT Madras Research Park. A Chronicle India summary gives the date, a Millennium Post report names the people present, and a New Indian Express item in Chennai confirms the same event.",
        "Named people include Prof. V. Kamakoti, Director of IIT Madras, Prof. Bhaskar Ramamurthi as Chairman of the hub governing board, Prof. Anil Prabhakar as Project Director, and Ravindra Barlingay as chief executive. These names come from news reports; the hub's own site could not be opened to confirm titles, so check it before quoting them.",
        "The reports say the Foundation will lead India's initiatives in quantum-secure communication technologies and national-scale testbeds and pilot deployments through collaboration with academia, industry and global partners, and that it will support deep-tech startups, co-development programmes and capacity building. The key areas listed are quantum cryptography, post-quantum security, QKD networks, quantum memory, quantum repeaters and satellite-enabled quantum communication.",
        "A regional news item reports that Prof. Karandikar described the quantum communication hub as one of the best-funded under the mission and said liberal funding guidelines would let the hub support promising startups. That is a quotation reported by a secondary source. The sanction table, discussed below, is consistent with a large hub, since the Foundation's own row is the largest in the communication table, but the two should not be treated as the same evidence.",
        "The same reports mention live demonstrations of QKD systems and startup innovations at the launch event. They do not describe the systems, their range or their key rates, so the demonstrations are noted here only as an event, not as a technical result.",
      ],
    },
    {
      heading: "Where the hub sits in the mission structure",
      body: [
        "The Department of Science and Technology lists the four thematic hubs with their websites: the Foundation for QC Innovation at IISc for computing, the IITM C-DOT Samgnya Technologies Foundation at IIT Madras for communication, the Qmet Tech Foundation at IIT Bombay for sensing and metrology, and the QMD Foundation at IIT Delhi for materials and devices. It also lists startup calls tied to the hubs, including a call for startup innovation in quantum communication on the Samgnya site.",
        "A Parliament answer found in the digital library says the four hubs were established in financial year 2024-25 and comprise 14 technical groups with 17 project teams across 43 institutions, and that the hubs were incorporated as Section 8 companies by their host institutions. A Department of Science and Technology page for a research call says the hubs involve 152 researchers from 43 institutes. These numbers describe all four hubs together, not the communication hub alone, and the opened sources do not break them down by hub.",
        "The Department's original announcement says the call for proposals opened in January 2024 and drew 384 submissions, of which 17 were selected. That page did not render when opened, so those details come from search excerpts and should be checked against the original. The excerpt also describes a hub, spoke and spike model, where a hub coordinates, spokes are clusters of projects and spikes are individual groups.",
        "A recruitment advertisement published by C-DOT for senior roles at Samgnya describes the Foundation as a nonprofit entity established as the designated thematic hub for quantum communication. It mentions project management for initiatives such as QKD network deployments and quantum-secure satellite communications. This is useful as a description of the work the hub expects to manage, but a job advertisement is not a status report, so it is not treated as evidence that such deployments exist.",
      ],
    },
    {
      heading: "C-DOT and why it is paired with IIT Madras",
      body: [
        "The Centre for Development of Telematics, known as C-DOT, is an Indian government telecom research and development centre. The mission documents describe the communication hub as being at IIT Madras in association with C-DOT in New Delhi. The pairing makes sense on paper. A university is strong at research and training, while a telecom development centre has experience in building and deploying network equipment for operators. A quantum communication hub needs both.",
        "The sanction table shows C-DOT as its own row in the communication hub, with Rs 29.03 crore sanctioned. Two C-DAC centres, a different organisation called the Centre for Development of Advanced Computing, also appear: Bangalore at Rs 44.12 crore and Thiruvananthapuram at Rs 11.82 crore. Readers often mix up C-DOT and C-DAC. C-DOT works on telecom, while C-DAC works on high-performance computing and electronics, and both are public institutions.",
        "The opened sources do not describe how responsibilities are divided between IIT Madras and C-DOT inside the Foundation, for example who owns intellectual property or who runs field trials. The governance details may be on the hub website, which could not be opened. For anyone planning a collaboration, those terms are among the first things to ask.",
        "C-DOT has also been named in other Indian quantum communication news, such as trials of QKD over fibre, which the India programme page on this site summarises. This page does not repeat those claims because they are not specific to the hub.",
      ],
    },
    {
      heading: "The money: the communication hub table",
      body: [
        "The most concrete public numbers come from an undated annexure on the Press Information Bureau document server. It has no title other than Annexure and does not say whether it was a Parliament answer. Its columns are the total sanctioned amount till March 2031, funds released and utilised in 2024-25, and funds released and utilised in 2025-26 till November 2025, in crore of rupees. One crore is ten million.",
        "The communication hub sub-total is Rs 614.31 crore. The table lists 20 institutions plus the Foundation. The largest rows are the Foundation itself at Rs 162.93 crore, IIT Delhi at Rs 105.23 crore, IIT Madras at Rs 83.48 crore, Raman Research Institute at Rs 59.74 crore, C-DAC Bangalore at Rs 44.12 crore, C-DOT at Rs 29.03 crore, IIT Tirupati at Rs 25.28 crore, IIT Roorkee at Rs 17.84 crore, IISc Bangalore at Rs 16.83 crore, IIT Hyderabad at Rs 14.50 crore and C-DAC Thiruvananthapuram at Rs 11.82 crore.",
        "Smaller rows include IIT Patna at Rs 10.90 crore, SETS at Rs 10.05 crore, IIT Indore at Rs 6.70 crore, IIT Kharagpur at Rs 4.61 crore, Harish Chandra Research Institute at Rs 3.02 crore, IIT Jammu at Rs 2.60 crore, IISER Mohali at Rs 1.87 crore, IIT Bhilai at Rs 1.81 crore, IISER Bhopal at Rs 1.14 crore and IIT Kanpur at Rs 0.81 crore.",
        "Two features stand out. The Foundation and IIT Madras together account for Rs 246.41 crore, about 40 per cent of the sub-total, which is this page's own arithmetic. And IIT Delhi's row is larger than IIT Madras's own row, which shows that the hub funds partners substantially rather than keeping most money at the host.",
        "The cautions from the other hub pages apply here too. A sanction is an approved ceiling over the mission period and not money spent. The table is a snapshot. A row for an institution is shared among its own groups. And the mission's own technical group structure, which would explain who does what, is not in the table.",
      ],
      bullets: [
        "Communication hub sub-total: Rs 614.31 crore, from the annexure.",
        "Foundation row: Rs 162.93 crore. IIT Madras row: Rs 83.48 crore. IIT Delhi row: Rs 105.23 crore.",
        "Next partners: Raman Research Institute, C-DAC Bangalore, C-DOT, IIT Tirupati.",
        "All figures are sanctions till March 2031, not spending to date.",
      ],
    },
    {
      heading: "IIT Madras across all four hubs",
      body: [
        "IIT Madras is in all four hub tables. In the communication table its row is Rs 83.48 crore. In the computing table it has Rs 2.08 crore, in the materials and devices table Rs 3.83 crore, and in the sensing and metrology table Rs 37.80 crore. Adding these four institute rows gives Rs 127.19 crore, and adding the Samgnya Foundation row makes Rs 290.12 crore. Both sums are this page's own, and the second mixes an institute with a company, so it is only a rough indication of how much of the mission's sanctioned money touches IIT Madras and its hub.",
        "The sensing row is worth a note. At Rs 37.80 crore it is much larger than the computing and materials rows, and it is the largest institute row for IIT Madras outside communication. The opened sources do not say which groups it supports. This page does not link a specific project to that row because no document opened for this guide does so.",
        "Across all four hub tables the grand total is Rs 2,169.62 crore. The rest of the numbers in that table are discussed on the IISc page on this site, which explains how the sub-totals relate to each other and why the comparison with the mission's headline outlay is not straightforward.",
        "For a student, the practical meaning is that IIT Madras has funded groups in all four areas, so a student who prefers photonics, devices, networks or algorithms could find a funded group on the same campus. That does not guarantee openings in any specific group.",
      ],
    },
    {
      heading: "Released and utilised: how far along is the money",
      body: [
        "The annexure shows released and utilised money. For the communication hub as a whole, the sub-total is Rs 5.16 crore released and Rs 3.25 crore utilised in 2024-25, and Rs 101.28 crore released and Rs 18.86 crore utilised in 2025-26 up to November 2025. For the Foundation row, the figures are Rs 0.93 crore released and Rs 0.93 crore utilised in 2024-25, and Rs 8.88 crore released with Rs 4.61 crore utilised in 2025-26. For the IIT Madras institute row in the communication table, 2025-26 shows Rs 15.60 crore released and Rs 0.51 crore utilised.",
        "These figures show a hub in its set-up phase. The Foundation was inaugurated in December 2025, after the cut-off date of the utilisation data, so the first full period of operations is not yet in the table. The much larger release in 2025-26 compared with 2024-25 is what one would expect when a programme moves from approvals to funding. The low utilisation at some partners, such as Rs 0.51 crore against Rs 15.60 crore released for the IIT Madras institute row, does not by itself indicate a problem. Equipment-heavy projects often place orders first and book payments later.",
        "The data do not say how the Department defines utilised. They do not say whether the figures include commitments. They do not cover the period after November 2025. The honest summary is that a lot of money has been released and a smaller share had been reported as used by that date.",
        "Rows within the same table differ widely. In the sensing table, for example, IIT Madras shows Rs 9.19 crore released and Rs 8.05 crore utilised, a much higher ratio than in the communication table. That illustrates why a single ratio for a hub or an institute can mislead. Always look at the row and read the date.",
      ],
    },
    {
      heading: "The Center for Quantum Information, Communication and Computing",
      body: [
        "Separate from the hub, IIT Madras runs the Center for Quantum Information, Communication and Computing, shortened to CQuICC. Its website describes it as a center of excellence under IIT Madras, set up to develop applications of quantum technologies in secure quantum communications, including quantum key delivery and quantum random number generation, as well as quantum sensing and metrology and quantum computing related innovations. The site is organised under sections for quantum information, quantum communication and quantum computing, along with education, projects, facilities, people and seminars. Most of those sub-pages point to other pages that could not be read in full, so this page does not describe the people or facilities.",
        "An earlier page from IIT Madras's Institute of Eminence project listing describes a proposed centre with the same name. It lists two focus areas, quantum networks and quantum computing and simulations, names Prof. Anil Prabhakar as principal investigator, and mentions that the startup QNu Labs was incubated at IIT Madras. It also lists a connection to an IBM quantum hub. These details come from a project description whose date is not shown, so they may be out of date.",
        "A news item on IIT Madras's alumni and corporate relations site reports that, before the hubs were announced, the institute had submitted a proposal for a thematic quantum communication hub, and that Prof. Prabhakar gave a tour of a Rs 21 crore quantum lab funded by Mphasis on campus. The article is undated in the extract, but its content places it before the hub decision. It describes the lab as aiming to accelerate fundamental and applied research in quantum computing. This is useful for context: the hub did not start from nothing.",
        "The centre and the Foundation are different entities. The centre is part of the institute and does research and teaching. The Foundation is a separate not-for-profit company that coordinates a national network. A student looking for courses or advisors will mostly deal with the centre and departments such as electrical engineering and physics, while a startup looking for national-scale testbeds will deal with the Foundation.",
      ],
    },
    {
      heading: "QNu Labs and the IIT Madras startup route",
      body: [
        "One of the best-documented Indian quantum communication companies came out of IIT Madras. The Department of Science and Technology published a profile saying that QNu Labs was incubated at the IIT Madras Research Park in 2016, launched a QKD product in 2018, built a hub-and-spoke QKD network under a national cyber security grant, received a large order from the Indian Armed Forces for quantum secure wireline networks over existing fibre, introduced a quantum secure VPN using its QRNG product and a NIST-shortlisted post-quantum algorithm in 2023, and delivered 25 QKD systems to the Indian Navy in 2024.",
        "The same department describes QNu winning the iDEX Open Challenge in 2022, developing a 150 kilometre QKD system with trusted nodes and completing trials with the Army, and being selected as one of the startups under the National Quantum Mission. These statements are in a ministry profile of the company, which means they are the company's account as published by the ministry and not an independent audit. The page here reports them as claims with a government source.",
        "A trade publication also reports that QNu Labs and the SRM Institute of Science and Technology set up a quantum communications lab and trained a first cohort of faculty. That report is secondary and is mentioned only to show that the company has academic partnerships beyond IIT Madras.",
        "Why this matters for the hub: the hub's startup support is one way a university spin-out can scale, and QNu is an example of a company that grew at the IIT Madras Research Park, which is also where the hub sits. This page does not claim that the hub funded QNu, because the opened sources do not say so. The India programme page on this site has more on QNu and other Indian companies.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only from opened sources, several strengths stand out. The first is size. A sanction of Rs 614.31 crore for communication, with a Foundation row of Rs 162.93 crore, shows a serious financial commitment to one vertical. Only the sensing hub's Foundation row is larger.",
        "The second is the pairing with C-DOT. A hub that includes an organisation with experience in telecom equipment has a better chance of moving from laboratory demonstrations to field equipment than a hub made only of academic groups.",
        "The third is a link to a working company ecosystem. The IIT Madras Research Park already hosts a company with deployed QKD products according to a ministry profile, and the hub's launch event included live QKD demonstrations by startups.",
        "The fourth is breadth in the focus list. By naming QKD networks, post-quantum security, quantum memory, repeaters and satellite communication, the hub covers both near-term deployment and longer-term research. That mix is sensible, since QKD networks are being deployed today in several countries while repeaters remain a research topic.",
        "The fifth is the national spread. Rows from IIT Tirupati, IIT Jammu, IIT Bhilai, IISER Mohali and others show that funding reaches smaller and newer institutions as well as the big names.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "The opened sources leave important questions unanswered. No document gives a technical milestone for the hub, such as a network length, a key rate or a field trial completed under hub funding. The mission's own communication targets, including inter-city QKD over 2,000 kilometres and satellite-based links, are described on the India programme page, but this page found no hub-level progress report against them.",
        "The hub's technical groups are not listed in the opened documents. Without that list, it is hard to know which institutions are working on which problem, for example repeaters versus QKD protocols versus satellite payloads.",
        "The governance of the Foundation is only partly visible. A chairman and a chief executive are named in news reports, but the composition of the governing board, decision rules for funding partners and intellectual property terms are not.",
        "The relative roles of QKD and post-quantum cryptography are also a matter of debate in the field, since QKD needs special hardware and has practical limits, as described earlier on this page. The hub's list includes both approaches. This page opened no source on that debate, so it does not characterise any agency's position.",
        "Finally, talent flows are not measured. The sources do not report how many students or engineers the hub has trained or employed.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "Several mismatches are worth flagging. The first is the roster. An excerpt of the ministry's announcement lists ISRO Ahmedabad and the ISRO Satellite Centre next to institutions that match the communication roster, such as IIT Bhilai, IIT Jammu and IIT Tirupati, and the February 2026 roster lists the ISRO Satellite Center under communication, but the December 2025 sanction table has no ISRO row. The simplest reading is that the table reflects only institutions with sanctioned amounts at that date, but the sources do not explain it.",
        "The second is the way the hub is named. Reports call it the National Hub for Quantum Communication, the IITM C-DOT Samgnya Technologies Foundation, Samgnya, the communication T-Hub and a quantum communication thematic hub. A Department startup call page spells the name with different letters. All appear to refer to the same body.",
        "The third is the count of institutions and researchers. Different pages cite 43 institutions and 152 researchers for all four hubs, while the sensing hub's kick-off statement cites 16 institutes and 40 researchers for that hub alone. These figures are not contradictory, but they are easy to mix up.",
        "The fourth is the status of the funding comment. The statement that this is one of the best-funded hubs comes from a regional news report of a speech. The table supports a large Foundation row but the sensing hub's Foundation row at Rs 288.41 crore is larger, so check the primary source before repeating the phrase.",
        "When a figure matters for a decision, go to the primary document and read its date.",
      ],
    },
    {
      heading: "For students: how to approach IIT Madras and the hub",
      body: [
        "This is general guidance and not an admissions statement. Entry rules change, so read IIT Madras's own admission pages. The hub's programmes and calls are separate from normal admissions.",
        "If you are early in your studies, the preparation that helps most for quantum communication is a mix of quantum mechanics at an introductory graduate level, optics and photonics, probability and information theory, and either networking and cryptography or experimental physics, depending on your preference. Python is useful for simulation. The BB84 and QKD key rate material on this site gives a first hands-on feel, including a key rate calculator.",
        "If you prefer cryptography, learn the post-quantum standards and how key management works in real systems, since quantum-safe migration is a large engineering task regardless of which hardware wins. If you prefer hardware, study single-photon sources and detectors, fibre optics and timing electronics.",
        "Use the sanction table as a map. The rows tell you where the mission funds communication work, from IIT Delhi and Raman Research Institute to C-DAC and smaller IITs. Before writing to a professor, read two or three of their recent papers and say specifically what you want to work on.",
        "Do not rely on this page for placement or salary claims. None of the opened sources reports them for the hub.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers outside academia can engage in three ways. The first is startup support. The Department of Science and Technology lists a call for startup innovation in quantum communication on the hub site, and says rolling calls are open through all hubs. The second is testbeds and pilots: the hub says it will support national-scale testbeds and pilot deployments with industry. The third is hiring and partnership with institutions in the roster.",
        "Skills that are likely to matter are optical engineering, fibre network design, timing and synchronisation, FPGA and embedded programming, cryptographic key management, standards such as those for post-quantum migration, and secure hardware. This is a general observation about the field, not a published skills list from the hub.",
        "A practical tip: ask early about standards. Network equipment has to interoperate with existing telecom systems and be assessed against security requirements. Teams that plan for evaluation and certification from the start save time later.",
        "The jobs pages on this site collect roles for India and other countries. The post-quantum migration material on this site is also relevant to anyone in a security role.",
      ],
    },
    {
      heading: "How to read news about IIT Madras and quantum communication",
      body: [
        "News about quantum communication in India mixes launches, funding announcements, product deliveries and scientific demonstrations. A launch means an organisation was set up. A funding announcement means money was approved. A product delivery means a company sold hardware. A scientific demonstration means something worked in an experiment. Only the last is a research result, and even then the conditions matter.",
        "When a headline gives a distance, check whether it is the length of fibre, the straight-line distance, the span between trusted nodes or the free-space path. When it gives a key rate, check the distance at which it was measured, since rates fall steeply with distance. When it says unhackable, remember that QKD protects key exchange under assumptions about the equipment, and that real systems can have implementation weaknesses.",
        "When a news item quotes a government official, treat it as a statement of intent unless it also gives a verifiable figure. Prefer the ministry's own pages, the Press Information Bureau and the institute's pages, and treat aggregator sites as pointers.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "QKD: quantum key distribution, a way to agree on a secret key using quantum states of light. QRNG: quantum random number generator. Trusted node: a secured station that relays keys in a QKD network. Quantum repeater: a device that could extend quantum links without trusting the middle stations. Quantum memory: a device that stores quantum states for a time. Post-quantum cryptography: classical algorithms designed to resist quantum attacks. Section 8 company: a not-for-profit company form under Indian company law. C-DOT: Centre for Development of Telematics. C-DAC: Centre for Development of Advanced Computing. Crore: ten million. Sanctioned: approved up to a ceiling. Released: transferred. Utilised: reported as spent.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: two annexures on the Press Information Bureau document server, the Department of Science and Technology pages on the mission, the Rs 720 crore facilities and a QNu Labs profile, the IIT Madras centre website, an IIT Madras project listing and an alumni relations news item. Launch reports of the hub from Millennium Post, Chronicle India, GKToday, Skill Outlook, ForumIAS, Dinamalar and the New Indian Express were read as search excerpts. Secondary or aggregator sources are labelled in the sources list.",
        "Arithmetic marked as this page's own: sums of IIT Madras rows and the share of the communication sub-total. The hub's own website and the Department's original announcement page could not be rendered, so details that only they would carry are not stated here. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "April 2023", event: "India's Union Cabinet approves the National Quantum Mission with an outlay of Rs 6,003.65 crore." },
    { year: "January 2024", event: "Call for proposals for thematic hubs opens, according to the Department of Science and Technology excerpt." },
    { year: "2024-25", event: "Hubs established and incorporated as Section 8 companies, according to a Parliament answer excerpt." },
    { year: "2024", event: "QNu Labs delivers 25 QKD systems to the Indian Navy, as described in a Department of Science and Technology profile." },
    { year: "24 November 2025", event: "Minister announces four fabrication and central facilities worth Rs 720 crore, as reported by PTI and IANS." },
    { year: "10 December 2025", event: "The IITM C-DOT Samgnya Technologies Foundation is virtually inaugurated by the Secretary of the Department of Science and Technology." },
  ],
  watch: [
    "A newer annexure with released and utilised figures covering the period after the December 2025 launch.",
    "A published list of the hub's technical groups and their lead institutions.",
    "Field trial or testbed reports with distance, key rate and conditions stated.",
    "Results of the startup calls: who was funded, how much and for what.",
    "Governance details of the Foundation, including board composition and intellectual property terms.",
  ],
  faq: [
    {
      q: "What is the IITM C-DOT Samgnya Technologies Foundation?",
      a: "It is a not-for-profit company at the IIT Madras Research Park that serves as India's national hub for quantum communication under the National Quantum Mission, set up in association with C-DOT. It was virtually inaugurated on 10 December 2025.",
    },
    {
      q: "How much money is sanctioned to the communication hub?",
      a: "An undated annexure on the Press Information Bureau server gives a sub-total of Rs 614.31 crore till March 2031, with Rs 162.93 crore on the Foundation's own row. It is a sanction, not money already spent.",
    },
    {
      q: "Is C-DOT the same as C-DAC?",
      a: "No. C-DOT is the Centre for Development of Telematics, a telecom research centre. C-DAC is the Centre for Development of Advanced Computing. Both appear in the communication hub table as separate rows.",
    },
    {
      q: "Has the hub deployed a quantum network?",
      a: "None of the opened sources reports a hub-funded network deployment or key rate. Launch reports mention live QKD demonstrations by startups, without technical details.",
    },
    {
      q: "Where did QNu Labs start?",
      a: "A Department of Science and Technology profile says QNu Labs was incubated at the IIT Madras Research Park in 2016. The profile is the company's account as published by the ministry.",
    },
  ],
  refs: [
    {
      title: "National Quantum Mission (NQM)",
      url: "https://dst.gov.in/national-quantum-mission-nqm",
      publisher: "Department of Science and Technology",
      note: "Lists the four hubs, their websites and startup calls.",
    },
    {
      title: "Annexure: sanctioned, released and utilised amounts by hub and institute",
      url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc2025123716301.pdf",
      publisher: "Press Information Bureau document server",
      note: "Undated and untitled; utilisation till November 2025. Source of all rupee figures on this page.",
    },
    {
      title: "Annexure I: institutions by thematic hub",
      url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc202624779701.pdf",
      publisher: "Press Information Bureau document server",
      note: "Undated; roster without amounts.",
    },
    {
      title: "IIT Madras launches National Hub for Quantum Communication",
      url: "https://www.millenniumpost.in/k-reers/iit-madras-launches-national-hub-for-quantum-communication-639138",
      publisher: "Millennium Post",
      note: "News report of the launch; names attendees. Seen as a search excerpt.",
    },
    {
      title: "National Hub for Quantum Communication Launched",
      url: "https://www.chronicleindia.in/online-magazine/archive-csce-february-2026/national-hub-for-quantum-communication-launched",
      publisher: "Chronicle India",
      note: "Gives the inauguration date of 10 December 2025. Secondary.",
    },
    {
      title: "DST Secretary inaugurates National Hub for Quantum Communication at IIT Madras",
      url: "https://www.dinamalar.com/amp/news/kalvimalar-news-en/dst-secretary-inaugurates-national-hub-for-quantum-communication-at-iit-madras/58255",
      publisher: "Dinamalar",
      note: "Secondary report; source of the funding remark and the named CEO.",
    },
    {
      title: "IIT Madras Launches National Hub for Quantum Communication",
      url: "https://www.gktoday.in/iit-madras-launches-national-hub-for-quantum-communication",
      publisher: "GKToday",
      note: "Secondary; lists the key areas of work.",
    },
    {
      title: "Center for Quantum Information, Communication and Computing",
      url: "https://quantum.iitm.ac.in/",
      publisher: "IIT Madras",
      note: "Centre website; most sub-pages not readable.",
    },
    {
      title: "Quantum Information, Communication and Computing",
      url: "https://ioe.iitm.ac.in/project/quantum-information-communication-and-computing",
      publisher: "IIT Madras Institute of Eminence",
      note: "Project listing; date not shown.",
    },
    {
      title: "IITM plans to set up quantum hub in Chennai",
      url: "https://acr.iitm.ac.in/iitm_in_news/iitm-plans-to-set-up-quantum-hub-in-chennai",
      publisher: "IIT Madras Alumni and Corporate Relations",
      note: "Undated news item from before the hub decision; mentions a Rs 21 crore Mphasis-funded lab.",
    },
    {
      title: "Quantum Startup: QNu Labs working to build and deploy world's first end-to-end quantum-safe heterogeneous network",
      url: "https://dst.gov.in/quantum-startup-qnu-labs-working-build-and-deploy-worlds-first-end-end-quantum-safe-heterogeneous",
      publisher: "Department of Science and Technology",
      note: "Company profile published by the ministry; claims are the company's.",
    },
    {
      title: "Parliament answer on the National Quantum Mission",
      url: "https://eparlib.sansad.in/bitstream/123456789/2994685/1/AU2939_NuhKD4.pdf",
      publisher: "Parliament of India digital library",
      note: "Seen as a search excerpt only.",
    },
    {
      title: "Union Minister announces Rs 720 crore quantum fabrication and central facilities",
      url: "https://dst.gov.in/union-minister-dr-jitendra-singh-announces-rs-720-crore-quantum-fabrication-central-facilities-iit",
      publisher: "Department of Science and Technology",
      note: "Page last updated 3 December 2025.",
    },
  ],
  links: [
    { label: "National programme: India", href: "/programmes/india" },
    { label: "Algorithms: BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Calculator: QKD key rate against distance", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "Learn: post-quantum cryptography and NIST standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "Research: satellite-to-ground QKD, 2017", href: "/research/liao-satellite-to-ground-qkd-2017" },
    { label: "Jobs: India", href: "/jobs/india" },
  ],
  checkedOn: "December 2026",
};
