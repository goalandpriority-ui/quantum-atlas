import type { Programme } from "./programmeTypes";

export const singaporeProgramme: Programme = {
  slug: "singapore",
  name: "Singapore: National Quantum Strategy and the National Quantum Office",
  shortName: "Singapore",
  country: "Singapore",
  tagline: "A small state with an early bet on quantum research, now building processors, networks and industry partnerships.",
  metaDescription:
    "Singapore's National Quantum Strategy explained with sources: the S$300 million plan, National Quantum Office, CQT, NQCH, NQSN, NQFF, NQPI, quantum sensing, RIE 2030 funding, the Quantinuum Helios partnership and honest strengths and gaps.",
  summary:
    "Singapore has invested in quantum research since 2002 and launched a National Quantum Strategy in May 2024 with close to S$300 million over five years. The strategy is run by the National Quantum Office, hosted by A*STAR, and spreads across research, engineering, industry and talent. This page explains the programmes, the money, the 2026 funding plan and the partnership with Quantinuum, and records where sources disagree and where independent reviewers see gaps.",
  snapshot: [
    { label: "Strategy launched", value: "30 May 2024, National Quantum Strategy (NQS)" },
    { label: "Funding", value: "Close to S$300 million over five years under the RIE 2025 plan" },
    { label: "Coordinator", value: "National Quantum Office (created 2022), hosted by A*STAR and supported by the NRF" },
    { label: "Flagship centre", value: "Centre for Quantum Technologies (CQT), set up 2007 at NUS, elevated to national centre in January 2025" },
    { label: "National programmes", value: "NQSN, NQCH, NQFF, NQPI and NQSP, plus the Quantum Engineering Programme" },
    { label: "RIE 2030", value: "S$37 billion for 2026 to 2030, announced 12 February 2026, with quantum named a strategic pillar" },
    { label: "Hardware partnership", value: "Quantinuum Helios system expected in Singapore in 2026, per the 6 November 2025 announcement" },
  ],
  sections: [
    {
      heading: "Why a small country has a national quantum strategy",
      body: [
        "Singapore has about the population of a large Indian city and almost no natural resources, which is why its governments have long tried to pick technologies early and build institutions around them. Quantum technology is a recent example. The government decided in the early 2000s to fund quantum research at a time when most countries regarded it as a purely academic subject, and it has kept investing since. The Singapore Economic Development Board's summary of the 2024 announcement says the National Quantum Strategy builds on over S$400 million already invested in quantum research over the past two decades, and the National Quantum Office and National Research Foundation described that history as a strategic advantage.",
        "The Singapore approach differs from the large-country model in an important way. A small country cannot hope to build every part of the quantum stack by itself. The strategy therefore concentrates on a few things: world-class research at the Centre for Quantum Technologies, a national coordination office, shared facilities that researchers and companies can use, a focus on software and hybrid quantum-classical computing, quantum-safe communication, and partnerships with foreign hardware makers. A United Kingdom government analysis of Singapore's quantum ecosystem notes that the National Quantum Computing Hub emphasises middleware and hybrid quantum-classical integration rather than competing in hardware development, and that is a good one-line description of the logic.",
        "Because Singapore publishes plans, budget speeches and ministerial addresses, there is more primary material than for many countries. That makes the country a good case study for readers who want to see how a national quantum policy is built step by step. This page follows those documents and also uses two independent assessments: a one-year review by researchers at the S. Rajaratnam School of International Studies and a 2025 report by the UK government on collaboration opportunities. The independent assessments identify weaknesses as well as strengths, which makes the picture more balanced than a government press release alone.",
      ],
    },
    {
      heading: "From 2002 to 2022: the early bet",
      body: [
        "The Singapore quantum story begins with money. The UK government report says Singapore began quantum investment in 2002. The Centre for Quantum Technologies, or CQT, was established in 2007 at the National University of Singapore as Singapore's first research centre of excellence; the RSIS review says it received S$158 million to fund its first ten years of operation and that the bet has paid off handsomely, with CQT driving Singapore's reputation as a global leader in quantum technology research. A Dutch government report on Singapore's quantum ambitions gives a different, smaller number for the same early period, approximately S$250 million over 15 years for setting up CQT; the figures use different scopes and periods, which is a reminder to check what each number covers.",
        "In 2018 the government created the Quantum Engineering Programme, or QEP, with an initial five-year investment of S$25 million, according to the RSIS review. In 2020 it received an additional S$96.6 million up to 2025. The UK report gives the two-phase total as S$121.6 million, which matches the sum of the two figures. The programme exists to translate research into scalable and commercially viable applications, so it sits between the university research base and companies.",
        "In 2022 several things happened. The National Quantum Office was created, according to the RSIS review and the National Research Foundation chairman's April 2026 speech; one education news site gives 2023, but the government sources agree on 2022. The RSIS review says that through the QEP the office also supports national programmes launched in 2022: the National Quantum-Safe Network, the National Quantum Computing Hub and the National Quantum Federated Foundry. Those three programmes are the foundation of the 2024 strategy.",
      ],
    },
    {
      heading: "The National Quantum Strategy of 2024",
      body: [
        "Singapore announced its National Quantum Strategy on 30 May 2024, on the first day of the ATxSummit, with Deputy Prime Minister Heng Swee Keat launching it, according to a Singapore business news report. The CQT announcement and the NUS Faculty of Science both describe the plan as close to S$300 million invested over five years. Funding comes from the National Research Foundation under the Research, Innovation and Enterprise 2025 plan, and a Dutch government report describes it as a S$300 million top-up. The strategy is overseen by the National Quantum Office, which is hosted by the Agency for Science, Technology and Research, known as A*STAR, and supported by the National Research Foundation.",
        "The RSIS review lists four strategic thrusts: scientific excellence, engineering capabilities, innovation and enterprise partnerships, and talent. An NUS announcement describes the funding in terms of four initiatives: CQT, the Quantum Engineering Programme 3.0, the National Quantum Processor Initiative and the National Quantum Scholarship Scheme. An ASEAN business briefing summarises the thrusts as scientific excellence, engineering skills, talent development, and innovation and industrial partnerships. The labels differ but the content is consistent.",
        "Each thrust has concrete programmes behind it. Scientific excellence means elevating CQT to a national research centre. Engineering capabilities means building processors, sensors and fabrication capacity. Innovation and enterprise means working with industry, including local start-ups and international companies, so that research becomes products. Talent means scholarships and training. The sections below take these in turn.",
      ],
    },
    {
      heading: "The national programmes in detail",
      body: [
        "Singapore's national quantum programmes have abbreviations that can be confusing, so it helps to separate them by purpose.",
        "The National Quantum-Safe Network, NQSN, was launched in 2022 and supports trials of quantum-safe communication technologies, according to the RSIS review. The CQT announcement says it will evolve into a testbed for continued scientific and engineering research in quantum communications by public and private sector end users, and that it complements the NQSN+ initiative run by the Infocomm Media Development Authority. The UK report lists NQSN as one of the programmes overseen by the National Quantum Office, with NQSN+ run by IMDA. The idea is to give banks, telecom operators and government agencies a place to test quantum-safe links on real networks.",
        "The National Quantum Computing Hub, NQCH, also launched in 2022, aims to build domestic quantum computing capability and develop use cases in finance, drug discovery and logistics. The UK report says it is home to a programme called HQCC 1.0, launched in March 2025 and funded by the National Research Foundation at about S$25 million, though the same report gives S$24.5 million in one section and S$25 million elsewhere. The report describes the hub as emphasising middleware and hybrid integration. It also says, in its gaps section, that the first phase of the programme remains largely in the planning phase with limited demonstrated results. The CQT director is the hub's lead principal investigator, according to NUS and CQT announcements.",
        "The National Quantum Federated Foundry, NQFF, launched in 2022, builds design and fabrication capability for quantum devices. The UK report places it at A*STAR's Institute of Materials Research and Engineering. A foundry in this sense is a shared facility where researchers and companies can make devices without building their own cleanroom, which matters for a country that wants a domestic supply of quantum chips.",
        "The National Quantum Processor Initiative, NQPI, launched in 2024, aims to strengthen processor design and manufacturing. According to a CQT highlight, the processors expected to result will be made accessible to researchers and collaborators through the National Quantum Computing Hub, in addition to access to superconducting and other systems the hub already provides.",
        "The National Quantum Sensor Programme, NQSP, was launched in August 2024 and focuses on positioning, navigation and timing, biomedical sensing and imaging, and remote sensing, per the RSIS review. The UK government report adds that Singapore's national programme includes an ambition to identify and adapt quantum sensors for defence. The review and the UK report both treat sensing as a weaker area, as discussed below.",
      ],
    },
    {
      heading: "CQT and the research institutions",
      body: [
        "The Centre for Quantum Technologies is the research core. The UK report describes it as established in 2007, with more than 260 staff and students and eight spin-off companies, spanning the National University of Singapore, Nanyang Technological University, the Singapore University of Technology and Design and A*STAR. The RSIS review says that in January 2025 CQT was elevated to a flagship national research centre managing nodes at those four institutions. The same UK report says CQT's research quality is on par with that of major international centres including Cambridge and Oxford; that is the report's assessment, not a ranking.",
        "A*STAR plays several roles. It hosts the National Quantum Office, the Quantum Innovation Centre known as Q.InC, and the Institute of High Performance Computing's quantum computing research, and its Institute of Materials Research and Engineering hosts the federated foundry. This is a notable feature of the Singapore model: one agency both coordinates the strategy and houses several of its main facilities, which can speed up decisions but also concentrates risk.",
        "The Economic Development Board's summary of the 2024 announcement says there are around 200 quantum researchers and 150 PhD candidates in the field in Singapore. That is a small community by global standards and helps explain the strategy's emphasis on talent and partnerships.",
      ],
    },
    {
      heading: "Talent: scholarships and pipelines",
      body: [
        "The talent thrust is built around the National Quantum Scholarship Scheme. The RSIS review says it targets up to 100 PhD and 100 master's graduates over five years, that 14 PhD students from five countries had joined CQT under the scheme by mid-2025, and that the first cohort of sponsored master's students was expected later that year. The UK report confirms the target and the 14 students, and notes a global shortage of qualified quantum researchers.",
        "The RSIS review also raises a concern: the strategy's talent attraction relies entirely on the PhD and master's scholarships, with no alternative entry pathways for people who might want to move into quantum from other technical fields. It compares this with the United States, whose quantum workforce plan the review says broadens access to quantum careers. For readers, that comparison is a reminder that scholarship-led pipelines produce specialists but may not produce the broader technical workforce that a quantum industry needs.",
        "For international students, the scheme is itself an opportunity, because the CQT cohort already draws from several countries. For Singapore residents, the sponsored master's route is new. The scheme details, eligibility and deadlines are on the National Quantum Office and CQT websites and should be checked there, because this page cannot track changing application windows.",
      ],
    },
    {
      heading: "Industry, start-ups and money from investors",
      body: [
        "The UK report lists the main Singapore quantum companies by segment. SpeQtral works on satellite-based quantum key distribution, and S-Fifteen Instruments sells quantum security products already used within government infrastructure. Horizon Quantum Computing and Entropica Labs work on software. Atomionics is described as the only start-up developing quantum sensors into products. AQSolotl and Anyon Technologies work on hardware that is largely pre-commercial.",
        "The report quotes funding amounts for several companies: US$13.9 million for SpeQtral in mixed private and government-linked funding, US$21.3 million raised by Horizon Quantum Computing including from Tencent, and US$6.5 million raised by Entropica Labs including from State Farm Ventures. It says Singapore captures 58 per cent of ASEAN venture funding and mentions Startup SG Equity, a S$440 million co-investment scheme administered by Enterprise Singapore and the Economic Development Board. These figures come from one report and have not been independently confirmed for this page.",
        "The report is candid about weaknesses. It says quantum software start-ups have limited commercial traction beyond initial funding, hardware ventures remain largely pre-commercial, and sensing relies on a single start-up with limited field trials. The RSIS review similarly says the start-up ecosystem may need consolidation, along with attention to its value and supply chains. The Quantum Computing Report's coverage of the 2026 budget mentions a Horizon Quantum hardware testbed launched in Singapore, and an education news site says it was inaugurated in 2026; this page did not open the original announcement.",
      ],
    },
    {
      heading: "International partnerships: Quantinuum, the UK and others",
      body: [
        "Partnerships are central to Singapore's model. On 6 November 2025, A*STAR announced that its National Quantum Office and Quantinuum had formed a strategic partnership. The press release says Quantinuum would bring its Helios quantum computer to Singapore in 2026 and establish a research and development and operations centre to advance talent development and commercial innovation. Quantum Computing Report, in February 2026, described Singapore as the first country outside the United States to host Helios and said installation was expected to complete by late 2026; that is secondary reporting and this page did not find a confirmation that installation is finished. Helios is a trapped-ion system; our Quantinuum company page and hardware pages describe the company's earlier machines.",
        "The UK government report lists collaboration links between the two countries: a 2022 memorandum between the National University of Singapore and the University of Strathclyde on satellite quantum communications, a September 2023 UK-Singapore strategic partnership joint declaration, a joint satellite mission called SpeQtre with £10 million of joint government funding, and a March 2025 agreement between SES and SpeQtral on quantum key distribution between Asia and Europe. It recommends that the UK's National Quantum Computing Centre and Singapore's hub form institutional partnerships.",
        "The Minister for Digital Development and Information, Josephine Teo, said in an address at the IBM Quantum Summit Asia-Pacific in 2025 that Singapore worked closely with international partners such as the French National Centre for Scientific Research. An eWeek report says IBM and the Singapore Institute of Technology announced plans on 18 August 2026 to establish a Quantum-Safe Centre by the end of 2026 to help organisations prepare for post-quantum cryptography. These are examples of a general pattern: Singapore is positioning itself as a place where foreign technology can be tested and where regional customers can access it.",
      ],
    },
    {
      heading: "RIE 2030: the next funding cycle",
      body: [
        "The 2024 strategy is funded from the Research, Innovation and Enterprise 2025 plan, which ended in 2025. The question after that was how quantum would be treated in the next plan. On 12 February 2026, in his Budget speech, Prime Minister Lawrence Wong announced the Research, Innovation and Enterprise 2030 plan, committing a record S$37 billion over five years, according to Quantum Computing Report and several other outlets. The RSIS paper of March 2026 says the plan is backed by S$37 billion from April 2026, which is S$9 billion more than the S$28 billion allocated for RIE 2025, a 32 per cent increase per Quantum Computing Report.",
        "Quantum Computing Report and The Quantum Insider both report that quantum technology was identified as a strategic priority in the plan, and a Quantum Zeitgeist report says the plan points to the early bet on CQT in 2007 as an example of the approach. A trade report notes that about 29 per cent of the total, or S$10.8 billion, goes to four domains unchanged from the prior plan: human health, manufacturing and trade, urban solutions and the digital economy. This page did not find a published, quantum-specific sub-budget for RIE 2030, so it cannot state how much of the S$37 billion goes to quantum. The sources opened do not say.",
        "That gap is worth noting. The RSIS review in 2025 said the new plan might signal changes to quantum funding priorities and that a full strategy refresh, NQS 2.0, was likely a few years away. In April 2026 the National Research Foundation's chairman, Heng Swee Keat, spoke at the third Quantum Industry Day, restating the role of the National Quantum Office and the strategy. Until a specific quantum allocation is published, readers should treat the S$300 million as the most reliable quantum figure.",
      ],
    },
    {
      heading: "How the pieces fit together: three example users",
      body: [
        "The programme names are easier to remember when you follow a user through them. Take a university researcher first. A PhD student at CQT can apply for a national scholarship, work on research funded under the scientific excellence thrust, and use processors or access made available through the National Quantum Computing Hub. If the work leads to a device design, the federated foundry at A*STAR's materials institute is the place where prototypes can be fabricated, and the Quantum Engineering Programme is meant to help turn the results into something an industrial partner can use.",
        "Now take a bank or a telecom operator. For this user the entry point is the quantum-safe network. The National Quantum-Safe Network and its IMDA-run extension provide testbeds so that the organisation can try quantum-safe links, and the IBM and Singapore Institute of Technology centre announced for the end of 2026 is aimed at helping organisations prepare for post-quantum cryptography. A financial institution may also be a partner in a use-case project at the computing hub, which names finance as a target area alongside drug discovery and logistics.",
        "Finally, take a start-up. A company working on quantum software can use access to hardware through the hub and the Quantinuum partnership, may receive co-investment through national schemes described in the UK report, and can recruit from the scholarship cohorts. A hardware start-up depends more on the foundry and the processor initiative. The independent reviewers worry that these start-ups have limited commercial traction so far, which is why they argue for consolidation and clearer milestones.",
        "This walk-through is this page's own illustration based on the programme descriptions in the sources; it is not an official user journey, and eligibility, funding and access rules are set by each programme.",
      ],
    },
    {
      heading: "Where the numbers disagree",
      body: [
        "Singapore's sources are generally consistent, but a few disagreements are worth recording. The UK government report gives two different totals for Singapore's quantum investment: over S$400 million since 2002 in one section and around S$700 million to date in its executive summary. The Economic Development Board says over S$400 million in two decades, which matches the first. The Dutch report gives about S$250 million for CQT's first 15 years and says the strategy is a S$300 million top-up out of a S$25 billion budget allocated in 2020, while the RSIS review says the 2025 plan was S$28 billion; the two figures may describe different things or different dates, and this page uses the RSIS figure for the previous plan.",
        "The HQCC 1.0 budget appears as S$24.5 million and S$25 million in different places in the same report. The creation date of the National Quantum Office is 2022 in government sources and 2023 in one education news site. The Quantinuum installation date is given as 2026 in the partnership announcement and as late 2026 in the trade report; completion has not been confirmed in the sources opened.",
        "None of these discrepancies changes the overall picture, but they illustrate why this site prefers primary sources and flags secondary ones. If a figure matters for a decision, open the primary document.",
      ],
    },
    {
      heading: "Strengths and gaps according to independent reviewers",
      body: [
        "The UK report names Singapore a global leader in quantum networking, especially space-based quantum key distribution, and says CQT's research quality is on par with major international centres. The RSIS review notes progress across the four thrusts and credits the early investment.",
        "The same documents list weaknesses plainly. The UK report says quantum sensing is a relative weakness, with only one company developing sensors and limited field trials, and says published demonstrations outside laboratories are limited and engineering maturity for field operations is minimal. It says the first national computing hub programme remains largely in the planning phase with limited demonstrated results. The RSIS review lists the absence of concrete, measurable milestones or targets to assess progress or returns on the S$300 million, the reliance on scholarships for talent, the lack of attention to social and ethical implications, the need to consolidate the start-up ecosystem, and the likelihood that a full strategy refresh is a few years away.",
        "The review contrasts Singapore with other countries: the UK strategy includes measurable targets, Japan adjusts course while maintaining continuity, Australia links indicators of success to action points, and the Netherlands has a centre for quantum and society researching ethics and law. For readers, the lesson is that a well-funded strategy can still be hard to evaluate from outside if it does not publish measurable goals. By contrast, India's National Quantum Mission publishes numerical communication and computing targets, though with wide ranges.",
      ],
    },
    {
      heading: "Singapore's regional role in Southeast Asia",
      body: [
        "The RSIS review identifies opportunities that follow from Singapore's size and position. It suggests the country could lead regional standards and governance, possibly through the ASEAN Consultative Committee for Standards and Quality or through regional adoption of ISO and IEC standards. It argues there may be a long-term regional market for quantum computing as a service and quantum-safe communication, because not every Southeast Asian country can build its own quantum computers, and that Singapore's status as a regional cloud computing hub may help it benefit from quantum cloud offerings.",
        "A March 2026 RSIS paper on Southeast Asia's rising quantum ecosystem lists national efforts elsewhere in the region. It names, for example, an Indonesian National Quantum Security Roadmap for 2025 to 2030 and a research centre for quantum physics at Indonesia's national research agency, and Malaysian efforts including a National Quantum Policy for 2026 to 2035 reported as in development and a National Quantum Intelligence Centre launched in February 2025. This page reports those as listed in the paper and did not verify them independently.",
        "The strategic picture is a small leader with strong research and governance capacity in a region where others are beginning to build programmes. How Singapore uses that position, as a hub, a standards setter or a service provider, will matter more than the headline S$300 million.",
      ],
    },
    {
      heading: "What this means for students, professionals and companies",
      body: [
        "For students, Singapore offers a clear route in the form of CQT's PhD programme, the national scholarship scheme and the university quantum courses. The research base is small but internationally connected. If you are considering it, read the scholarship rules on the official sites and check the research groups' pages for topics.",
        "For engineers, the visible needs are in software, hybrid quantum-classical systems, cryptography, and the fabrication and control side that supports the foundry and processor programmes. Roles will often be at A*STAR institutes, university centres and the small number of quantum companies, with multinational technology firms adding positions as their Singapore centres grow.",
        "For companies, the strategy is a chance to test applications through the national hub and access hardware without owning it. The partnership with Quantinuum, the IBM post-quantum centre and the sandbox-style national network programmes are the entry points. Financial institutions, which the hub names as a target for use cases, are natural early adopters.",
        "For readers following the Asia-Pacific picture, Singapore is a test of whether a focused, partnership-driven strategy in a small country can produce commercial results, and the independent reviewers are right that clearer milestones would make that easier to judge.",
      ],
    },
    {
      heading: "How to read Singapore quantum news",
      body: [
        "Singapore news can be misleading in a few specific ways. Many announcements are about access, such as a company agreeing to bring a machine to the country, rather than about something built in Singapore. Both are valuable but they are different achievements. Many budget numbers describe a plan rather than spending; a S$300 million strategy is spread over five years. And a record national research budget may mention quantum in passing without a quantum-specific line, as the 2026 plan did in the sources opened.",
        "Also remember that some figures are reported in Singapore dollars and some in US dollars after conversion; the conversions in news reports are about US$222 million for S$300 million at the time of the 2024 announcement. When you compare countries, convert at a consistent date or compare shares of research budgets instead of raw numbers.",
      ],
    },
    {
      heading: "Glossary of acronyms used on this page",
      body: ["Singapore's programme names use long acronyms that often appear in news without explanation."],
      bullets: [
        "NQS: National Quantum Strategy, launched 30 May 2024.",
        "NQO: National Quantum Office, hosted by A*STAR.",
        "CQT: Centre for Quantum Technologies, set up in 2007 at NUS.",
        "NQSN and NQSN+: National Quantum-Safe Network, and the IMDA-run extension.",
        "NQCH: National Quantum Computing Hub.",
        "NQFF: National Quantum Federated Foundry.",
        "NQPI: National Quantum Processor Initiative.",
        "NQSP: National Quantum Sensor Programme.",
        "QEP: Quantum Engineering Programme.",
        "RIE: Research, Innovation and Enterprise, Singapore's recurring five-year research plan.",
        "A*STAR, NUS, NTU, SUTD, NRF, IMDA: the agencies and universities named above.",
      ],
    },
    {
      heading: "What this page is based on, and what it is not",
      body: [
        "This page was written from sources opened in November and December 2026: the Economic Development Board's summary of the National Quantum Strategy, CQT and NUS announcements, the A*STAR press release on the Quantinuum partnership, the National Research Foundation chairman's April 2026 speech, ministerial addresses, an RSIS review of the strategy's first year, a March 2026 RSIS paper on Southeast Asia, a UK government report on collaboration opportunities and trade reporting on the 2026 Budget. The UK report excerpt opened covers the first 100,000 of about 140,000 characters, so its appendices were not read.",
        "It is not an official record. It did not open the National Quantum Office's own strategy document or the RIE 2030 breakdown, and it did not find a quantum-specific RIE 2030 figure. It reports company funding amounts as stated in one government report. Corrections are welcome through the contact page.",
      ],
    },
  ],
  timeline: [
    { year: "2002", event: "Singapore begins investing in quantum research, per a UK government report." },
    { year: "2007", event: "Centre for Quantum Technologies established at NUS with S$158 million for its first ten years." },
    { year: "2018", event: "Quantum Engineering Programme created with an initial S$25 million over five years." },
    { year: "2020", event: "QEP receives an additional S$96.6 million up to 2025." },
    { year: "2022", event: "National Quantum Office created; NQSN, NQCH and NQFF launched." },
    { year: "30 May 2024", event: "National Quantum Strategy announced: close to S$300 million over five years." },
    { year: "August 2024", event: "National Quantum Sensor Programme launched; NQPI launched in the same year." },
    { year: "January 2025", event: "CQT elevated to a flagship national research centre." },
    { year: "March 2025", event: "HQCC 1.0 launched under the National Quantum Computing Hub." },
    { year: "6 November 2025", event: "NQO and Quantinuum announce a partnership to bring Helios to Singapore in 2026." },
    { year: "12 February 2026", event: "RIE 2030 plan announced: S$37 billion for 2026 to 2030, with quantum a strategic priority." },
    { year: "23 April 2026", event: "Third Quantum Industry Day, with a speech by the NRF chairman." },
    { year: "18 August 2026", event: "IBM and Singapore Institute of Technology announce plans for a Quantum-Safe Centre by end 2026." },
  ],
  watch: [
    "Confirmation that the Quantinuum Helios installation is complete and what access researchers receive.",
    "A published quantum-specific allocation within RIE 2030, and any NQS 2.0 refresh.",
    "Whether the National Quantum Office publishes measurable milestones for the S$300 million.",
    "Results from HQCC 1.0 and the National Quantum Processor Initiative.",
    "Growth of sensing capability beyond a single start-up and into field trials.",
    "Regional standards or governance work through ASEAN bodies.",
  ],
  faq: [
    {
      q: "How much is Singapore investing in quantum technology?",
      a: "The National Quantum Strategy of May 2024 commits close to S$300 million over five years under the RIE 2025 plan, building on over S$400 million invested since about 2002 according to the Economic Development Board. One UK report gives S$700 million for total investment to date in its summary, which conflicts with its own detailed section.",
    },
    {
      q: "Who runs Singapore's quantum strategy?",
      a: "The National Quantum Office, created in 2022 and hosted by A*STAR, supported by the National Research Foundation. The Centre for Quantum Technologies is the flagship research centre.",
    },
    {
      q: "What are NQSN, NQCH, NQFF, NQPI and NQSP?",
      a: "They are national quantum programmes: the Quantum-Safe Network (trials of quantum-safe communication), the Quantum Computing Hub (computing and use cases), the Quantum Federated Foundry (device design and fabrication), the Quantum Processor Initiative (processor design and manufacturing) and the Quantum Sensor Programme (sensing and metrology).",
    },
    {
      q: "Is a Quantinuum computer in Singapore yet?",
      a: "The November 2025 announcement said Helios would arrive in 2026, and a February 2026 trade report expected installation to complete by late 2026. This page did not find confirmation that installation is finished.",
    },
    {
      q: "Does RIE 2030 include a quantum budget?",
      a: "RIE 2030 is S$37 billion for 2026 to 2030 and names quantum as a strategic priority, according to Quantum Computing Report and others. This page did not find a published quantum-specific amount.",
    },
    {
      q: "What are the main criticisms of the strategy?",
      a: "An RSIS review says there are no concrete, measurable milestones to assess returns, talent attraction relies on scholarships alone, social and ethical implications are not addressed, and the start-up ecosystem may need consolidation. A UK report adds that quantum sensing is a weakness and that several programmes have limited demonstrated results.",
    },
    {
      q: "Can international students apply to the national scholarship scheme?",
      a: "The scheme supports PhD and master's students, and 14 PhD students from five countries had joined CQT under it by mid-2025, according to RSIS and the UK report. Check the National Quantum Office and CQT websites for current eligibility and deadlines.",
    },
    {
      q: "Which Singapore figures are the most reliable to quote?",
      a: "The close-to-S$300 million over five years for the National Quantum Strategy appears in government, CQT and NUS sources and is the safest figure. The S$158 million for CQT's first ten years and the S$25 million plus S$96.6 million for the Quantum Engineering Programme come from the RSIS review. Totals for investment to date vary between S$400 million and S$700 million across sources, so state which source you use.",
    },
    {
      q: "How does Singapore compare with India or the United States?",
      a: "Singapore is much smaller in funding and population but has a concentrated, well-coordinated strategy with strong international partnerships. India has a larger, single-mission outlay with published numerical targets, and the United States has many agency programmes. Direct comparisons of money are rough because each country counts differently.",
    },
  ],
  refs: [
    { title: "Singapore to invest about S$300 million in quantum tech research and talent", url: "https://www.edb.gov.sg/en/news-and-insights/insights/singapore-to-invest-about-s300-million-in-quantum-tech-research-and-talent", publisher: "Singapore Economic Development Board" },
    { title: "Singapore announces National Quantum Strategy", url: "https://www.cqt.sg/?p=15721", publisher: "Centre for Quantum Technologies", note: "30 May 2024" },
    { title: "Singapore's National Quantum Strategy Turns One", url: "https://rsis.edu.sg/rsis-publication/idss/ip25069-singapores-national-quantum-strategy-turns-one/", publisher: "S. Rajaratnam School of International Studies", note: "30 June 2025" },
    { title: "Quantum in Singapore: opportunities for collaboration to drive mutual growth", url: "https://www.gov.uk/government/publications/quantum-in-singapore-opportunities-for-collaboration/quantum-in-singapore-opportunities-for-collaboration-to-drive-mutual-growth", publisher: "UK Government", note: "First 100,000 characters read; funding figures are internally inconsistent." },
    { title: "A strong boost for quantum research and innovation at NUS", url: "https://www.science.nus.edu.sg/?p=65383", publisher: "NUS Faculty of Science" },
    { title: "Singapore's National Quantum Office and Quantinuum Forge Strategic Partnership to Accelerate Quantum Computing", url: "https://www.a-star.edu.sg/ihpc/news/news/press-release/nqo-and-quantinuum-forge-strategic-partnership-on-quantum-computing", publisher: "A*STAR", note: "6 November 2025" },
    { title: "Speech by Mr Heng Swee Keat at the 3rd Quantum Industry Day", url: "https://www.nrf.gov.sg/files/GOH_Speech_at_3rd_Quantum_Industry_Day_GOH__23_Apr_2026_.pdf", publisher: "National Research Foundation", note: "23 April 2026" },
    { title: "Southeast Asia's Rising Quantum Ecosystem: Implications for Singapore", url: "https://rsis.edu.sg/wp-content/uploads/2026/03/IP26032.pdf", publisher: "S. Rajaratnam School of International Studies", note: "2 March 2026" },
    { title: "Singapore Budget 2026: S$37 Billion RIE 2030 Plan Anchors Quantum as a Strategic Pillar", url: "https://quantumcomputingreport.com/singapore-budget-2026-s37-billion-us29-3-billion-rie-2030-plan-anchors-quantum-as-a-strategic-pillar/", publisher: "Quantum Computing Report", note: "Trade report; secondary." },
    { title: "Opening Address by Minister Josephine Teo at the IBM Quantum Summit APAC 2025", url: "https://www.mddi.gov.sg/newsroom/opening-address-by-minister-josephine-teo-at-the-ibm-quantum-summit-apac-2025/", publisher: "Ministry of Digital Development and Information" },
    { title: "Singapore Details S$37B RIE2030 Plan: Quantum Computing Moves Toward Industry", url: "https://www.eweek.com/news/singapore-rie2030-quantum-computing-strategy-apac/", publisher: "eWeek", note: "Secondary report; IBM and SIT announcement." },
  ],
  links: [
    { label: "Companies: Quantinuum", href: "/companies/quantinuum" },
    { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    { label: "Learn: post-quantum cryptography and NIST standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "Algorithms: BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Future: QKD outlook", href: "/future/qkd-future" },
    { label: "Jobs: Singapore", href: "/jobs/singapore" },
    { label: "News: Singapore", href: "/news/country/singapore" },
  ],
  checkedOn: "December 2026",
};
