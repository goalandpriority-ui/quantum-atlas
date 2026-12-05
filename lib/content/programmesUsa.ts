import type { Programme } from "./programmeTypes";

export const usaProgramme: Programme = {
  slug: "usa",
  name: "United States: National Quantum Initiative and Federal Quantum Programmes",
  shortName: "USA",
  country: "United States",
  tagline: "A layered system of laws, agencies, research centres and defence programmes, not a single national mission.",
  metaDescription:
    "How the United States funds and governs quantum technology: the National Quantum Initiative Act, DOE research centres, NSF, NIST, DARPA's Quantum Benchmarking Initiative, export controls and post-quantum cryptography deadlines, with sources.",
  summary:
    "The United States does not run one quantum programme. It runs many, spread across the Department of Energy, the National Science Foundation, NIST, DARPA, the Department of Defense, NASA and others, tied together by the National Quantum Initiative Act of 2018 and its reauthorization bills. This page explains who does what, what the opened sources say about money and milestones, where the numbers conflict, and what changes in 2026.",
  snapshot: [
    { label: "Founding law", value: "National Quantum Initiative Act, signed December 2018" },
    { label: "Lead agencies", value: "DOE, NSF, NIST, with DARPA, DoD, NASA and NIH" },
    { label: "Federal QIS spend", value: "About US$1 billion a year, per one university policy briefing" },
    { label: "DOE centres", value: "Five, renewed with US$625 million announced 4 November 2025" },
    { label: "DARPA QBI goal", value: "Test whether a utility-scale quantum computer is possible by 2033" },
    { label: "Reauthorization", value: "S. 3597 and H.R. 8462 introduced in 2026; check congress.gov for current status" },
    { label: "PQC deadline", value: "Quantum-vulnerable algorithms deprecated after 2030, disallowed after 2035 (NIST IR 8547)" },
  ],
  sections: [
    {
      heading: "Why the United States is not one programme",
      body: [
        "Readers who come to this page after reading about India's National Quantum Mission or Singapore's National Quantum Strategy often expect to find a single document, a single budget line and a single director. The United States works differently. There is no one agency that owns quantum. Instead, a small number of federal laws and strategy documents assign pieces of the work to existing agencies, and each agency runs its own programmes with its own budget, its own peer review and its own reporting.",
        "This has consequences that matter for anyone trying to understand the country's position. First, the total spending figure depends on what you count. A university policy briefing that this page used for budget context says the federal government invests about US$1 billion per year in quantum information science, with the National Science Foundation, the Department of Energy and the Department of Defense providing most of the research funding and smaller amounts coming from NIST and NASA. That is a rounded figure from a secondary document, not an audited total, and it excludes much classified work. Second, progress is reported agency by agency. A press release from the Department of Energy tells you about energy-lab research centres; it does not tell you what the Department of Defense is doing. Third, policy changes arrive as many separate documents: a statute here, an agency solicitation there, an export rule from the Commerce Department somewhere else.",
        "The sections below follow the main threads in turn: the founding law and its 2026 reauthorization bills; the Department of Energy research centres; the National Science Foundation; NIST and the post-quantum cryptography transition; DARPA's Quantum Benchmarking Initiative; the smaller agency programmes; export controls; and finally what all of this means for a student, an engineer or a company. Wherever a number comes from a source this site opened, the source is named. Where two sources disagree, the disagreement is stated rather than hidden.",
      ],
    },
    {
      heading: "The National Quantum Initiative Act of 2018",
      body: [
        "The legal backbone is the National Quantum Initiative Act, signed into law by President Trump in December 2018, according to the Department of Energy's own announcements about its quantum centres. The Department of Energy described the Act as having established a coordinated multiagency programme to support research and training in quantum information science, covering activities at the National Institute of Standards and Technology, the Department of Energy and the National Science Foundation. The same announcement said the Act called for a total of between four and ten competitively awarded quantum information science research centres. Press coverage of the later centre renewal described the Act as allocating about US$1.2 billion to the new research centres and other quantum efforts; that figure comes from news reporting rather than from the statute text, which this page did not read in full, so treat it as an approximate headline number.",
        "In practice the Act did three things that still shape the system. It created a coordination layer, with a National Quantum Coordination Office and interagency subcommittees, so that agencies would not run duplicate programmes without knowing about each other. It authorised the funding of research centres, which is why the Department of Energy and the National Science Foundation each run a family of centres today. And it set up advisory and consortium structures so that industry and academia would have a seat. One of those structures, the Quantum Economic Development Consortium, was established by NIST and is managed by SRI International, according to the university briefing.",
        "The Act did not create a single pot of money that agencies draw from. Each agency still receives its quantum funding through the normal annual appropriations process. That is why you will see headlines about a bill being authorised at one level and then funded at another. An authorisation says Congress permits spending up to an amount; an appropriation is the money actually made available. When this page reports an authorisation, it says so.",
      ],
    },
    {
      heading: "The lapse and the 2026 reauthorization bills",
      body: [
        "The authorities in the 2018 Act were written with an end date, and they ran out. The university policy briefing states that the National Quantum Initiative Act lapsed in September 2023, and that reauthorization bills in the 118th Congress, including H.R. 6213 in the House and S. 5411 and S. 579 in the Senate, did not become law. A December 2024 Senate press release introduced the National Quantum Initiative Reauthorization Act of 2024 and said it would authorise US$2.7 billion in federal funding for quantum research and development at federal science agencies over five years. That bill also did not pass.",
        "In 2026 the effort was restarted in the 119th Congress. According to a Senate Commerce Committee release and the committee's section summary, Senators Maria Cantwell and Todd Young introduced the National Quantum Initiative Reauthorization Act of 2026, S. 3597, on 8 January 2026, with a bipartisan group of co-sponsors. Senator Young's office reported that the Senate Commerce Committee passed it unanimously on 14 April 2026, which a trade publication noted was World Quantum Day. A companion bill, H.R. 8462, was introduced in the House on 23 April 2026 by Representatives Weber, Babin and Obernolte, and the House Science Committee's own page says the committee favourably reported it by voice vote.",
        "The Senate section summary is useful because it lists what the bill would do. It extends the Initiative through 31 December 2034. It broadens the definition from quantum information science to quantum information science, engineering and technology, signalling a shift from pure research towards applications, workforce and supply chains. It authorises US$85 million per year for five years for NIST quantum research and consortium activities, and US$18 million per year for five years to establish up to three new NIST quantum centres. It authorises US$25 million per year for five years for NASA quantum research, including satellite communications and sensing. It would increase the number of National Science Foundation quantum centres from five to ten and create a quantum workforce coordination hub and testbeds. It extends National Science Foundation grant eligibility to post-quantum cryptography research. It directs an international cooperation strategy to coordinate research with allies, requires prize competitions, and asks the Office of Science and Technology Policy to review regulatory barriers. Section 21 would terminate the National Nanotechnology Program 180 days after enactment, with a transition plan to Congress, which is a detail many summaries leave out.",
        "As of the last sources this page opened, the bills had cleared their committees but this page did not find a source confirming enactment. Congressional status changes quickly, so the honest instruction is to check congress.gov for S. 3597 and H.R. 8462 before relying on anything here as current law. If the bills have passed by the time you read this, the authorisation figures above become the working numbers; if they have not, the 2018 structure continues to operate through ongoing appropriations.",
      ],
      bullets: [
        "Authorisation means permission to spend up to an amount. Appropriation means money actually provided.",
        "All dollar figures in the Senate section summary are authorisations per year, not guaranteed spending.",
        "A Senate amendment reported by a trade publication would direct the White House Office of Science and Technology Policy to coordinate a national strategy for moving federal systems to post-quantum cryptography.",
      ],
    },
    {
      heading: "Department of Energy: five national quantum research centres",
      body: [
        "The Department of Energy is the most visible funder of centre-scale quantum research. On 4 November 2025 it announced US$625 million to renew its five National Quantum Information Science Research Centers, which were originally established under the 2018 Act. The announcement was made at the Chicago Quantum Summit by Under Secretary for Science Darío Gil. Several outlets reported that the renewed awards would last up to five years, with US$125 million per centre over that period, and that fiscal year 2025 funding was set at US$125 million with later funding dependent on congressional approval. A federal technology news site noted that the amount matched the investment that launched the centres in 2020.",
        "The five centres and their lead laboratories, as named in the Department of Energy and laboratory announcements, are the Co-design Center for Quantum Advantage at Brookhaven National Laboratory, the Superconducting Quantum Materials and Systems Center at Fermi National Accelerator Laboratory, Q-NEXT at Argonne National Laboratory, the Quantum Systems Accelerator at Lawrence Berkeley National Laboratory, and the Quantum Science Center at Oak Ridge National Laboratory. Each has a different research emphasis. The Fermilab centre works on scaling quantum devices built from superconducting microwave cavities and on infrastructure for cryogenic data centres. The Oak Ridge centre is described as pioneering quantum-accelerated high-performance computing and open-source software for combining quantum and classical workflows. The Berkeley centre works on large-scale quantum computers through improved error correction using neutral atoms, ions and superconducting circuits.",
        "Outside the five centres, the Department of Energy's budget documents show more activity. The university briefing reports that the department requested US$328 million for quantum information science programmes in the Office of Science for fiscal year 2026, an increase of US$50 million over the previous request, and also cites US$329 million in another place; the small difference is a reminder to check the original budget tables. The same briefing lists seven quantum Energy Frontier Research Centers funded at US$2 million to US$4 million per year over four years, a planned US$100 million Energy Frontier Research Centers solicitation in which quantum is expected to be a priority topic, and an US$80 million recapitalisation of the Nanoscale Science Research Centers begun in March 2022 and expected to finish in 2027.",
        "A pending Senate bill, the Department of Energy Quantum Leadership Act of 2025 (S. 579), would reauthorise department quantum research at US$775 million over five years, authorise US$250 million for a quantum instrumentation and foundry programme, and authorise US$875 million for the five research centres, according to a Senate office one-pager. The briefing described the centre funding in the bill as a rise to US$30 million per year per centre. These are proposals, and their status should be checked.",
        "For readers, the key point is that these centres are not companies and do not sell products. They fund fundamental research, tools, instrumentation and training, and they act as a bridge between national laboratories, universities and industry. When a company announces a collaboration with a national laboratory, a centre like these is often the vehicle.",
      ],
    },
    {
      heading: "National Science Foundation: centres, testbeds and training",
      body: [
        "The National Science Foundation funds the university side of the US system. According to the university briefing, five Quantum Leap Challenge Institutes were selected in September 2020 and 2021, and full proposals for a rerun competition were due on 17 September 2025. The foundation also runs the National Quantum Virtual Laboratory programme, whose first four teams were funded in September 2025 with a further proposal deadline of 7 April 2026. The programme is aimed at shared experimental facilities that researchers across the country can use, which matters because building a quantum experiment from scratch is expensive.",
        "The budget picture for the foundation in the briefing is mixed, and it shows why headline funding numbers need care. For fiscal year 2026 the briefing says quantum information science funding at the foundation was requested flat at US$231 million, while the foundation's overall budget would have been cut by more than 55 per cent from the previous enacted level under the request. In other words, quantum was protected in a request that cut the agency heavily. The request is not the final appropriation, and this page did not open the final numbers.",
        "The 2026 reauthorization bills would expand the foundation's role by doubling the number of its multidisciplinary quantum centres from five to ten, adding a workforce coordination hub with the name Quantum Reskilling, Education, and Workforce Coordination Hub in the House version according to the briefing, and funding testbeds for applications research. The workforce emphasis is notable. A recurring complaint in the field is that there are more open roles than trained people, and a coordination hub is an attempt to align degree programmes, short courses and reskilling pathways.",
      ],
    },
    {
      heading: "NIST: standards, measurement and the post-quantum transition",
      body: [
        "The National Institute of Standards and Technology occupies two quite different positions in the system. One is metrology: measuring quantum systems accurately, developing standards and supporting industry through consortia such as the Quantum Economic Development Consortium. The other is cryptography, where NIST sets the standards the rest of the United States, and much of the world, follows.",
        "NIST's own project page says that in August 2024 it released its principal post-quantum cryptography standards as Federal Information Processing Standards, specifying key establishment and digital signature schemes selected through a multi-year public process. Secondary sources identify them as FIPS 203 (ML-KEM, for key encapsulation), FIPS 204 (ML-DSA, for digital signatures) and FIPS 205 (SLH-DSA, for stateless hash-based signatures). NIST says it expects ML-DSA, SLH-DSA and ML-KEM to provide the foundation for most deployments and that they can and should be put into use now. NIST also states that the Falcon signature algorithm and the HQC key encapsulation mechanism were selected for further standardisation; a cloud-security research note dates the HQC selection to March 2025.",
        "The timeline matters more than the algorithm names. NIST's page says that under the transition timeline in NIST IR 8547, quantum-vulnerable algorithms will be deprecated and ultimately removed from NIST standards by 2035, with high-risk systems moving much earlier. Three security-industry sources dated the final publication of IR 8547 to 27 October 2026, almost two years after the November 2024 draft. They report that the final version deprecates quantum-vulnerable signature and key-establishment algorithms after 2030 and disallows them after 2035, and that it removed a distinction in the draft that had left larger parameter sets such as RSA-3072, P-256 and Ed25519 acceptable until 2035. They also report that NIST recommends ML-KEM-768 as the default parameter set and accepts hybrid key establishment where at least one component is NIST-approved. Because these details come from commentary on the document rather than from the document itself, which this page did not open, use them as a guide and verify them against NIST before making engineering decisions.",
        "Why does this belong on a page about national programmes? Because a standards deadline is a policy instrument as strong as a funding line. Once a federal agency says it will stop approving an algorithm in a given year, every vendor selling to the government, and every company that wants to stay compatible with it, has a date on its roadmap. Our lesson on NIST post-quantum standards and our migration explainers cover the engineering side; this page is about the policy mechanism.",
      ],
    },
    {
      heading: "DARPA's Quantum Benchmarking Initiative",
      body: [
        "If the Department of Energy centres represent the long-term research arm, DARPA's Quantum Benchmarking Initiative represents the sceptical audit arm. DARPA's programme page states the goal plainly: to determine whether it is possible to build an industrially useful quantum computer by 2033. It defines utility-scale operation as a machine whose computational value exceeds its cost. A trade publication reported that the programme began in July 2024 as an outgrowth of earlier DARPA work, and quoted the programme lead as saying the opening position was scepticism.",
        "The structure has three stages. In Stage A, companies describe a utility-scale concept with a plausible path to realisation. DARPA announced in April 2025 that nearly 20 companies had been chosen to enter Stage A, later adding QuEra to the list, and in September 2025 announced that Google Quantum AI had joined. In Stage B, which DARPA describes as year-long, the programme team examines the research and development plans in depth. On 6 November 2025 DARPA announced that 11 companies had advanced to Stage B; named among them in trade coverage were Atom Computing, IBM, IonQ and Quantinuum. In Stage C, a government verification and validation team determines whether the concept can be built as designed and operated as intended. DARPA's news page dated 7 October 2026 says four more organisations advanced to Stage C, and notes that new entrants are being invited into Stage A through a fresh solicitation.",
        "Two earlier threads feed into this programme. Microsoft and PsiQuantum entered the third and final phase of DARPA's Underexplored Systems for Utility-Scale Quantum Computing programme in February 2025, according to trade coverage, and that programme is the ancestor of the new initiative. Quantinuum, in a company press release, said it delivered a concept design called Lumos during Stage A; that is a company statement and should be read as such.",
        "For the reader, the key point is what QBI does not do. It does not hand out large production contracts for finished machines. It is an evaluation process, with government-appointed reviewers who can say a concept does not hold up. That makes it a useful independent signal in a field where almost every company announcement is a company's own claim. The briefing also reports that both the House and Senate versions of the fiscal year 2026 defence authorisation bill would authorise US$59.9 million for the initiative.",
      ],
    },
    {
      heading: "Other agencies: Defense, NASA, NIH and the rest",
      body: [
        "The Department of Defense funds quantum work through several routes. The university briefing lists a Laboratory for Physical Sciences qubit collaboratory call open through April 2026, Office of Naval Research proposals accepted through 30 September 2026, and a Multidisciplinary University Research Initiative programme that has included quantum topics since fiscal year 2024. It also reports that a Department of Defense Inspector General report dated 25 September 2025 found that the quantum information science programme mandated by the 2019 defence authorisation act had not been fully formalised. That is an example of the kind of oversight finding that never appears in a promotional press release but matters for understanding programme maturity.",
        "NASA has a long-standing quantum effort. The briefing says its Quantum Artificial Intelligence Laboratory was established in 2012 at NASA Ames. The 2026 reauthorization bill would formally bring NASA into the national initiative with US$25 million per year for five years for quantum research including satellite communications and space-based sensing. The National Institutes of Health, through the National Center for Advancing Translational Sciences, launched a Quantum Biomedical Innovations Technologies programme in 2024, per the same briefing.",
        "The briefing also notes that quantum information science was listed as the second-highest emerging technology priority after artificial intelligence in the fiscal year 2027 research and development priorities memo of September 2025. A priorities memo is a signal to agencies about what to emphasise in budget requests, not a funding commitment, but it shows where quantum sits among competing technologies in the executive branch.",
      ],
    },
    {
      heading: "Export controls and the security dimension",
      body: [
        "Quantum policy in the United States is also security policy. On 5 September 2024 the Commerce Department's Bureau of Industry and Security announced an interim final rule, published in the Federal Register on 6 September 2024, implementing export controls on several advanced technologies including quantum computing. The agency's press release describes controls on quantum computers, related equipment, components, materials, software and technology. Law firm and trade summaries report that the rule added 18 new export control classification numbers and revised nine existing ones across all the technologies it covered, created a licence exception for countries that implemented equivalent controls, and created general licences for certain deemed exports to foreign nationals. The Federal Register notice invited comments until 5 November 2024.",
        "An American Physical Society news report on the rule said that entities must be licensed to export key components and must disclose when certain foreign nationals are working on controlled technology in the United States, with the strictest treatment aimed at countries subject to arms embargoes. A physics policy newsletter quoted an interviewee saying the rule was deliberately focused so that it would not inhibit research collaboration. Both are secondary accounts; the Federal Register text is the primary source and should be read by anyone whose work is affected.",
        "Export controls interact with the entity list, which restricts specific organisations. The China page on this site records the American additions of Chinese quantum organisations. Together these measures define the American position that the technology is dual-use: valuable for science and industry, and potentially important for cryptography, sensing and military applications.",
      ],
    },
    {
      heading: "Industry link: who builds what, and how government shapes it",
      body: [
        "Most American quantum hardware is built by companies, not by government. The government's role is to fund fundamental research, buy access, evaluate claims and set standards. Companies named in the sources this page opened include IBM, IonQ and Quantinuum in DARPA's Stage B, Google Quantum AI in Stage A, Microsoft and PsiQuantum in the earlier utility-scale programme, and Atom Computing and QuEra among the neutral-atom efforts. Our company and hardware sections describe the technology of several of these firms, including IBM, Google, IonQ and Quantinuum.",
        "The relationship is not a simple subsidy. A company that enters DARPA's process accepts independent scrutiny of its roadmap. A company that works with a national laboratory gains access to people, facilities and sometimes funding, but also accepts reporting obligations. And an export-controlled product may face restrictions on who can buy it. For investors, students choosing employers and journalists, it is worth asking which of these relationships a given announcement actually involves.",
      ],
    },
    {
      heading: "Strengths and weaknesses of the American approach",
      body: [
        "Based on the sources opened, the strengths are easy to list. The system has multiple independent funders, so no single decision can switch off the field. It has strong national laboratories and universities, a large private sector, and a government that is willing to benchmark claims through programmes like QBI. Congress has repeatedly shown bipartisan support: the 2026 Senate committee vote was unanimous and the House committee acted by voice vote.",
        "The weaknesses are equally visible. The lapse of the 2018 authorities between 2023 and at least early 2026, as reported by the briefing, shows that legislative coordination can stall even when support is broad. The split across agencies makes a single national total hard to state and makes strategy harder to read from outside. The Inspector General finding about formalising the defence programme shows that internal management can lag behind announcements. And the dependence of centre funding on annual appropriations, with later years subject to congressional approval, means announced figures are ceilings rather than guarantees.",
        "A fair reading is that the American system trades coherence for resilience. It is harder to describe in one paragraph than a single national mission, but harder to switch off as well.",
      ],
    },
    {
      heading: "What this means for students, professionals and companies",
      body: [
        "For students, the American system offers many entry points but no single gate. Research opportunities come through university groups connected to the Department of Energy and National Science Foundation centres, national laboratory internships, and industry roles at the companies above. The workforce provisions in the 2026 bills suggest more structured pathways may follow, but those are proposals. Check the individual programme pages of each centre and laboratory for current opportunities, because this page cannot list openings reliably.",
        "For software and security professionals, the most concrete action is the post-quantum transition. The NIST timeline gives a hard date after which classical public-key algorithms will no longer be approved. Inventory where your systems use RSA and elliptic-curve cryptography, prioritise long-lived data, and follow NIST's published guidance. Our post-quantum lessons and calculators are a starting point.",
        "For companies selling to the American government, the combination of export controls, standards deadlines and DARPA-style evaluation means that claims will be tested. A product roadmap that can survive independent scrutiny is now a commercial asset, not only a technical one.",
        "For readers outside the United States, such as readers of this site in India, the American system matters for three reasons: it sets cryptographic standards that Indian organisations will likely follow in practice, it shapes the export environment for equipment and components, and it is the largest source of commercial quantum computing services used internationally. Our India and Singapore pages describe how those countries position themselves in relation to it.",
      ],
    },
    {
      heading: "How to read American quantum news critically",
      body: [
        "Because so many agencies announce so many things, a few habits help. First, ask whether a number is an authorisation, a request, an appropriation or an award. They are very different and headlines often mix them. Second, ask whether a milestone is a claim by the company, a finding by an independent evaluator or a statement by a government agency about its own programme. DARPA's staged selections are an example of an evaluator's decision; a company press release about its own roadmap is not. Third, ask about time: an award of up to five years is not five years of guaranteed payments.",
        "Fourth, watch for double counting. The same dollars can be described by the funding agency, by the laboratory that receives them and by the university partner, each in its own press release. Adding them up produces a larger number than the real total. Fifth, remember that classified spending is not visible. Any article that claims to give the full American total should be treated with caution.",
      ],
    },
    {
      heading: "Glossary of acronyms used on this page",
      body: [
        "United States quantum policy is full of acronyms, and the same programme often appears under two or three names. This short glossary covers the ones that appear above.",
      ],
      bullets: [
        "NQI: National Quantum Initiative, the multiagency programme created by the 2018 Act.",
        "QIS and QISET: quantum information science, and the broader quantum information science, engineering and technology wording proposed in 2026.",
        "NQISRC: National Quantum Information Science Research Center, the Department of Energy's centre programme.",
        "QLCI: Quantum Leap Challenge Institute, a National Science Foundation institute programme.",
        "NQVL: National Quantum Virtual Laboratory, a National Science Foundation shared-facility programme.",
        "QBI: Quantum Benchmarking Initiative, DARPA's staged evaluation programme.",
        "US2QC: Underexplored Systems for Utility-Scale Quantum Computing, the earlier DARPA programme.",
        "QED-C: Quantum Economic Development Consortium, an industry consortium established by NIST.",
        "FIPS: Federal Information Processing Standard.",
        "PQC: post-quantum cryptography.",
        "BIS and ECCN: the Bureau of Industry and Security and its export control classification numbers.",
      ],
    },
    {
      heading: "What this page is based on, and what it is not",
      body: [
        "This page was written from sources opened in November and December 2026: Department of Energy and laboratory announcements on the centre renewal; the Senate Commerce Committee section summary of the 2026 reauthorization bill and related Senate and House pages; DARPA's programme and news pages; NIST's post-quantum project page; the Bureau of Industry and Security press release and Federal Register notice; and a 2025 university policy briefing. Several secondary sources are used for context and are labelled as such.",
        "It is not a legal summary. It did not read the full text of S. 3597 or H.R. 8462, the final text of NIST IR 8547, or final fiscal year 2026 appropriations tables. It cannot see classified programmes. Figures such as the US$1 billion annual federal total are rounded estimates from secondary documents. If you need to rely on a number for a decision, open the linked primary source.",
      ],
    },
  ],
  timeline: [
    { year: "December 2018", event: "National Quantum Initiative Act signed, creating a coordinated multiagency programme across NIST, DOE and NSF." },
    { year: "2020", event: "DOE establishes its first five National QIS Research Centers; NSF selects its first Quantum Leap Challenge Institutes (selections continued in 2021)." },
    { year: "July 2024", event: "DARPA's Quantum Benchmarking Initiative begins, building on the earlier utility-scale programme." },
    { year: "August 2024", event: "NIST releases its first post-quantum cryptography standards (FIPS 203, 204 and 205)." },
    { year: "5-6 September 2024", event: "Commerce Department's BIS publishes an interim final rule with export controls on quantum computing items." },
    { year: "April 2025", event: "DARPA selects nearly 20 companies for QBI Stage A." },
    { year: "September 2025", event: "NSF funds the first four National Quantum Virtual Laboratory teams; Google Quantum AI joins QBI Stage A." },
    { year: "4 November 2025", event: "DOE announces US$625 million to renew its five quantum research centres." },
    { year: "6 November 2025", event: "DARPA advances 11 companies to QBI Stage B." },
    { year: "8 January 2026", event: "National Quantum Initiative Reauthorization Act of 2026 (S. 3597) introduced in the Senate." },
    { year: "14 April 2026", event: "Senate Commerce Committee passes S. 3597 unanimously." },
    { year: "23 April 2026", event: "H.R. 8462 introduced in the House; House Science Committee reports it by voice vote." },
    { year: "7 October 2026", event: "DARPA announces four more teams entering QBI Stage C." },
    { year: "27 October 2026", event: "Final NIST IR 8547 reported published, setting 2030 deprecation and 2035 disallowance dates for quantum-vulnerable algorithms." },
  ],
  watch: [
    "Whether S. 3597 and H.R. 8462 are enacted, and in what form, including the final dollar authorisations.",
    "Fiscal year appropriations for the Department of Energy centres, the National Science Foundation and DARPA.",
    "Which companies advance through DARPA's QBI stages and which are not selected.",
    "Final NIST guidance on HQC and on hybrid key establishment.",
    "Any change to export controls on quantum items, including treatment of allied countries.",
    "Outcomes of the National Science Foundation's rerun of the Quantum Leap Challenge Institute competition.",
  ],
  faq: [
    {
      q: "Does the United States have a national quantum mission like India's?",
      a: "Not in the same single-document sense. The United States runs a coordinated set of agency programmes under the National Quantum Initiative Act of 2018, with separate budgets at the Department of Energy, the National Science Foundation, NIST, DARPA and others. India's National Quantum Mission, by contrast, is one cabinet-approved mission with one outlay of Rs 6,003.65 crore.",
    },
    {
      q: "How much does the United States spend on quantum?",
      a: "A 2025 university policy briefing put federal quantum information science investment at about US$1 billion per year, mostly from NSF, DOE and the Department of Defense. That is a rounded secondary figure and excludes classified work. For a decision, use the agency budget tables.",
    },
    {
      q: "Has the National Quantum Initiative been reauthorized?",
      a: "Reauthorization bills were introduced in 2026 (S. 3597 in the Senate and H.R. 8462 in the House) and both cleared their committees in April 2026, according to the committee pages opened. This page did not find confirmation of enactment. Check congress.gov for current status.",
    },
    {
      q: "What is DARPA's Quantum Benchmarking Initiative?",
      a: "It is a staged evaluation programme that asks whether any quantum computing approach can reach utility-scale operation, meaning computational value exceeding cost, by 2033. Companies pass through Stage A (concept), Stage B (year-long review of research and development plans) and Stage C (government verification and validation).",
    },
    {
      q: "When must organisations stop using RSA and elliptic-curve cryptography?",
      a: "NIST's transition timeline says quantum-vulnerable algorithms will be deprecated and then removed from its standards by 2035. Secondary reports on the final IR 8547 say deprecation starts after 2030 and disallowance after 2035. This applies to federal standards; other organisations are not legally bound by it, but many follow NIST.",
    },
    {
      q: "Are there US export controls on quantum computers?",
      a: "Yes. The Bureau of Industry and Security published an interim final rule on 6 September 2024 that adds controls on quantum computers, related equipment, components, materials, software and technology, with some licence exceptions for countries that adopt equivalent controls.",
    },
    {
      q: "Which companies are involved in DARPA's QBI?",
      a: "Trade coverage of the November 2025 Stage B selections named Atom Computing, IBM, IonQ and Quantinuum among the 11 companies. Google Quantum AI joined Stage A in September 2025. DARPA's own pages are the authority for the current list.",
    },
    {
      q: "Where can a student find quantum opportunities in the United States?",
      a: "Common routes are university research groups attached to the DOE and NSF centres, national laboratory internships and industry roles. Individual centre and laboratory pages list openings; this site's jobs page for the United States gives a wider overview.",
    },
  ],
  refs: [
    { title: "Energy Department Announces $625 Million to Advance the Next Phase of National Quantum Information Science Research Centers", url: "https://www.energy.gov/articles/energy-department-announces-625-million-advance-next-phase-national-quantum-information", publisher: "U.S. Department of Energy", note: "4 November 2025" },
    { title: "National Quantum Initiative Reauthorization Act of 2026: Section Summary", url: "https://www.commerce.senate.gov/services/files/C286164B-8514-44FB-BF92-41DA920854C8", publisher: "Senate Commerce Committee" },
    { title: "S. 3597, National Quantum Initiative Reauthorization Act of 2026", url: "https://www.congress.gov/119/bills/s3597/BILLS-119s3597is.htm", publisher: "Congress.gov" },
    { title: "Full Committee Markup of H.R. 8462", url: "https://republicans-science.house.gov/2026/4/full-committee-markup-of-the-national-quantum-intiative-reauthorization-act", publisher: "House Committee on Science, Space, and Technology" },
    { title: "Quantum Benchmarking Initiative", url: "https://www.darpa.mil/research/programs/quantum-benchmarking-initiative", publisher: "DARPA" },
    { title: "Four more teams enter Quantum Benchmarking Initiative's final stage", url: "https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage", publisher: "DARPA", note: "7 October 2026" },
    { title: "Post-Quantum Cryptography project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography", publisher: "NIST" },
    { title: "Department of Commerce Implements Controls on Quantum Computing and Other Advanced Technologies Alongside International Partners", url: "https://www.bis.gov/press-release/department-commerce-implements-controls-quantum-computing-other-advanced-technologies-alongside", publisher: "Bureau of Industry and Security", note: "5 September 2024" },
    { title: "Commerce Control List Additions and Revisions; Implementation of Controls on Advanced Technologies", url: "https://www.federalregister.gov/documents/2024/09/06/2024-19633/commerce-control-list-additions-and-revisions-implementation-of-controls-on-advanced-technologies", publisher: "Federal Register" },
    { title: "Emerging Technology Series: Quantum Information Science Landscape 2025", url: "https://www.sc.edu/about/offices_and_divisions/provost/docs/emerging-technology-series-quantum-information-science-landscape-2025.pdf", publisher: "University of South Carolina", note: "Secondary policy briefing used for budget context; verify figures against agency documents." },
    { title: "US Puts Export Controls on Quantum Computers", url: "https://www.aps.org/apsnews/2024/10/export-quantum-computer", publisher: "APS News", note: "Secondary report, 15 October 2024" },
    { title: "NIST IR 8547 Final: Post-Quantum Deadlines Become Vendor Requirements", url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ir8547-pqc-transition-20261030-csa-st/", publisher: "Cloud Security Alliance", note: "Secondary commentary on the final IR 8547; verify against NIST." },
  ],
  links: [
    { label: "Learn: NIST post-quantum cryptography standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "Future: quantum export controls and supply chains", href: "/future/quantum-export-controls-supply-chain-future" },
    { label: "Future: post-quantum migration engineering", href: "/future/pqc-migration-engineering-future" },
    { label: "Companies: IBM", href: "/companies/ibm" },
    { label: "Companies: IonQ", href: "/companies/ionq" },
    { label: "Companies: Quantinuum", href: "/companies/quantinuum" },
    { label: "Jobs: United States", href: "/jobs/united-states" },
    { label: "News: United States", href: "/news/country/united-states" },
  ],
  checkedOn: "December 2026",
};
