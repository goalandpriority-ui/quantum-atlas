import type { Programme } from "./programmeTypes";

export const chinaProgramme: Programme = {
  slug: "china",
  name: "China: Five-Year Plans, Hefei and the Push from Research to Industry",
  shortName: "China",
  country: "China",
  tagline: "A state-directed programme with the world's largest operational quantum communication network and many claims that outsiders cannot yet verify.",
  metaDescription:
    "China's quantum programme explained with sources: the 14th and 15th Five-Year Plans, the National Venture Guidance Fund, Hefei National Laboratory, Micius and the quantum network, Zuchongzhi and Jiuzhang, Origin Quantum, export controls, and which claims are verified.",
  summary:
    "China treats quantum technology as a national strategic priority. The 15th Five-Year Plan for 2026 to 2030 lists it first among seven future industries and shifts public money from research grants towards commercialisation. China operates a very large quantum communication network and reports computing results that rival those of Western companies, but many of the computing claims have not been independently verified. This page sets out what the sources say, labels claims as claims, and explains the main numbers.",
  snapshot: [
    { label: "Policy anchor", value: "14th Five-Year Plan (2021-2025) and 15th Five-Year Plan (2026-2030)" },
    { label: "Plan status", value: "15th Plan adopted at the National People's Congress in March 2026; quantum named among future industries" },
    { label: "Main hub", value: "Hefei, Anhui, with the Hefei National Laboratory for Quantum Information Sciences and USTC" },
    { label: "Communication network", value: "Over 12,000 km combined fibre and satellite network, per CSIS" },
    { label: "Regional funds", value: "Three regional funds totalling about 121.8 billion yuan under the National Venture Guidance Fund" },
    { label: "Computing claims", value: "Zuchongzhi 3.0 (105 qubits) and Tianyan-504 reported; third-party verification not completed, per CSIS" },
    { label: "Outside pressure", value: "US Entity List additions in 2021 and 2024 and US export controls in 2024" },
  ],
  sections: [
    {
      heading: "How to read a page about China's quantum programme",
      body: [
        "Information about China's quantum work comes through channels that differ from those for the United States, India or Singapore. Policy is published in Five-Year Plans and ministry documents, results appear in journals and state media, and company information is often released through press events. Independent verification is rarer: Western agencies cannot audit Chinese programmes the way they can follow a United States Department of Energy award or a Singapore budget line, and Chinese groups sometimes report results first in press statements before papers are fully reviewed.",
        "This page therefore uses a simple convention. A statement that a government document exists or that a company was listed on a stock exchange is treated as a fact. A statement that a team has achieved something technical is labelled as a claim by that team unless an independent party has confirmed it. When a source says verification is incomplete, this page says so. The main sources are a CSIS commentary by Hideki Tomoshige and Phillip Singerman, a timeline maintained by the MERICS China Tech Observatory that separates facts, claims and reports, a China Briefing analysis of the 15th Five-Year Plan, a Jamestown Foundation analysis of provincial policy, and trade reporting. Chinese primary documents were not opened for this page, and that is a real limit.",
        "None of this implies that the results are false. The Chinese quantum community is large, well-funded and scientifically serious, and some outputs, such as the quantum satellite programme, have been published and replicated in parts. The aim is to help a reader see which claims rest on published evidence and which on announcements.",
      ],
    },
    {
      heading: "The policy backbone: from the 13th to the 15th Five-Year Plan",
      body: [
        "China's long-term economic policy is organised in Five-Year Plans, and quantum technology has risen through successive plans. The MERICS timeline records that a quantum megaproject was launched in 2016. The CSIS commentary reports that the 2006 to 2020 national science and technology development outline named quantum technology as one of four major research areas. A 2020 Politburo study session, reported by MERICS, called quantum an important front in global science and technology competition and triggered a surge in official mentions.",
        "The 14th Five-Year Plan, published in 2021, identified quantum communications, quantum computing, quantum simulators and quantum precision measurement as priority areas and called for annual research and development spending increases of more than 7 per cent, according to CSIS. A Quantum Insider analysis says the plan tripled the number of references to quantum compared with the 13th plan and expanded the role of quantum beyond communications to computing and sensing. It also called for national laboratories in areas including quantum information.",
        "In June 2024, CSIS reports, President Xi Jinping reaffirmed the goal of making China a science and technology powerhouse by 2035, describing five foundational elements of a national strategy. The Central Committee's recommendations for the 15th Five-Year Plan covering 2026 to 2030 explicitly mention quantum technology alongside six other emerging fields, per CSIS and China Briefing. China Briefing says the recommendations identify quantum technology as the first among seven future industries positioned as new economic growth points, and that they treat quantum as an industrial policy priority on par with semiconductors and artificial intelligence. A Jamestown analysis describes the plan outline, published in March 2026, as listing quantum computing, communication and sensing as the second of eight key frontier technologies to tackle, which is a different list from the future industries. Both framings show high priority, and they illustrate how the same plan can rank quantum differently in different lists.",
        "The plan was approved by the National People's Congress on 12 March 2026, according to a postquantum.com analysis, which also says Xi Jinping personally headed the drafting group established in January 2025. That detail comes from a single secondary source and should be treated with caution. The more robust point is the shift in emphasis: China Briefing says that during the 14th Plan period most quantum programmes were funded mainly through university research grants, while the 15th Plan shifts resource allocation towards commercialisation support, including government procurement, manufacturing subsidies and application deployments.",
      ],
    },
    {
      heading: "Money: the guidance fund and the regional funds",
      body: [
        "Chinese quantum funding is hard to total, because it comes from central budgets, provincial and city funds, state-owned enterprises and private investors. The CSIS commentary gives the most detailed breakdown this page found. In March 2025, it reports, the National Development and Reform Commission's director announced a National Venture Guidance Fund with quantum technology as one of its focuses. The fund is financed through ultra-long-term special government bonds, has a three-tier structure of national, regional and sub-fund levels, and is expected to approach 1 trillion yuan, about US$138 billion, in total scale, with at least 70 per cent going to seed and early-stage companies.",
        "Three regional funds sit under it: Beijing-Tianjin-Hebei with 29.646 billion yuan, the Yangtze River Delta with 47.1 billion yuan, and the Guangdong-Hong Kong-Macao Greater Bay Area with 45.05 billion yuan, each aiming to reach 50 billion yuan in investments. Adding the three figures gives 121.796 billion yuan, which matches the 121.8 billion yuan, about US$17.5 billion, that a postquantum.com analysis reports for the three quantum-focused regional funds. In December 2025, CSIS says, the regional funds signed intent agreements for 49 sub-funds and announced 27 direct investments, with a plan to establish over 600 sub-funds.",
        "Older and smaller programmes provide context. Anhui Province launched a US$1.4 billion Quantum Science and Technology Industry Development Fund in 2017, and Hefei's angel and seed funds set risk tolerance at 40 per cent and 50 per cent, CSIS reports. Peking University's International Center for Quantum Materials received 350 million yuan, about US$48 million, in government research funding in 2019. A Quantum Insider report estimates that the Hefei National Laboratory campus of 37 hectares absorbed about US$10 billion; that is an estimate attributed to the outlet and not an official figure.",
        "Market activity is another signal. The MERICS timeline records that quantum investment in the first quarter of 2026 reached 3.2 billion yuan, exceeding all of 2025, and that Origin Quantum raised nearly 3 billion yuan in a pre-IPO round on 8 June 2026 at a pre-money valuation of 21 billion yuan. The Quantum Insider reported two start-ups closing rounds of about US$145 million within days of each other after the Five-Year Plan was adopted.",
        "A caution is needed. A fund's headline size is not the same as money invested in quantum companies, and the funds cover many sectors. The 1 trillion yuan figure is the expected size of the whole guidance fund; the quantum-specific part is not given in the sources opened. Treat comparisons between this and, for example, the United States' roughly US$1 billion per year across agencies as indicative rather than like for like.",
      ],
    },
    {
      heading: "Institutions: Hefei, Beijing and the national laboratory",
      body: [
        "Chinese quantum research has a distinctive geography. The CSIS commentary says quantum innovation clusters are concentrated in Beijing, Anhui, Jiangsu, Guangdong, Zhejiang and Hubei. Within Anhui, Hefei is the centre. The commentary reports that in 2001 the 973 Program funded research and the Chinese Academy of Sciences Key Laboratory of Quantum Information was established in Hefei, described as the first provincial-level laboratory dedicated solely to quantum research. Its founder Guo Guangcan, quoted by CSIS, described early quantum researchers as lonely and helpless in a field once dismissed as pseudoscience. The laboratory received China's first National Natural Science Award in quantum information in 2003.",
        "A postquantum.com analysis narrates how this grew into a national laboratory. It says Xi Jinping visited USTC's Advanced Technology Research Institute in Hefei on 26 April 2016 and listened to physicist Pan Jianwei describe the future of the field, and that on 10 January 2017 the National Development and Reform Commission and the Ministry of Science and Technology approved the Hefei Comprehensive National Science Center. Within a few years China had its first new-generation national laboratory, according to the same analysis, which says Hefei has about 70 quantum companies along a road locals call Quantum Avenue. CSIS gives a similar count of over 70 upstream and downstream quantum companies and says Hefei's patents account for 12.1 per cent of China's national total, second only to Beijing.",
        "In Beijing, CSIS lists the Peking University International Center for Quantum Materials, established in 2010 with 17 experimental laboratories and more than 900 papers as of 2019, and the Beijing Academy of Quantum Information Sciences, established in 2017 with the Beijing municipal government, Peking University, Tsinghua University and the Chinese Academy of Sciences. Baidu Quantum donated a quantum computing laboratory to the academy in 2024. Other key institutions named include the University of Science and Technology of China, Tsinghua University and the Chinese Academy of Sciences centre of excellence in quantum information and quantum physics.",
        "Provinces run their own plans. A Jamestown analysis tabulates provincial policies, including Shanghai policies from 2024 and 2025 covering algorithms and topological quantum computing, and a Sichuan policy in July 2025 covering communication, computing and measurement with quantum operating system verification programmes. MERICS records that Shandong accelerated its bid to become a quantum hub in April 2025. The pattern is central direction combined with provincial competition for projects and companies.",
      ],
    },
    {
      heading: "Quantum communication: the strongest verified area",
      body: [
        "If one area of Chinese quantum technology stands out for scale and publication record, it is communication. According to CSIS, China launched Micius, described as the world's first quantum satellite, in 2016, and completed a fibre-optic quantum network of more than 2,000 kilometres in 2017. The Beijing-Shanghai backbone network of 4,600 kilometres, which combines fibre and satellite, together with the China Quantum Communication Network forms a network of over 12,000 kilometres, described as the world's largest quantum network. CSIS adds that the national network includes 145 fibre backbone nodes, 6 ground station nodes, 20 metropolitan networks and an operations and maintenance centre across 17 provinces and 80 cities. A postquantum.com analysis mentions a wider national network of more than 12,000 kilometres and a satellite that took over China's satellite QKD service after Micius re-entered the atmosphere in January 2026; that last claim comes from one source and this page did not confirm it.",
        "Satellite links reach beyond China's borders. MERICS records that China and Russia established quantum communication over satellite across 3,800 kilometres in January 2024, noting that earlier tests were with Austria; Micius was developed in cooperation with the University of Vienna. CSIS reports that in March 2025 a team from USTC and the Chinese Academy of Sciences with Stellenbosch University set up a 12,900 kilometre intercontinental quantum satellite link between Beijing and South Africa. The successor satellite Jinan-1 was launched in July 2022, according to MERICS. Pan Jianwei says teams are developing quantum repeaters for networks spanning thousands of kilometres and expects to launch a high-orbit quantum communication satellite in 2027, per CSIS; that is a stated plan, not an achievement.",
        "Usage figures should be read as company claims. CSIS quotes China Telecom Quantum Group's Lu Guiqing as reporting hundreds of QKD applications, over 5.5 million users and 3,000 service providers across public administration, emergency response and finance. These numbers have not been independently audited in the sources opened. QuantumCTek, a company founded in 2009 by Pan's team, became in 2020 the first A-share listed quantum company, and China Telecom Quantum Group became its controlling shareholder in January 2025, per CSIS and MERICS.",
        "The scale of this network is the reason China's example is often cited in India and Singapore. India's mission target of 2,000 kilometres of quantum networks and Singapore's emphasis on space-based QKD are modest by comparison with China's existing deployment. At the same time, researchers debate how much practical security a QKD network adds compared with post-quantum cryptography; our lessons on that topic explain the debate.",
      ],
    },
    {
      heading: "Quantum computing: claims, machines and the verification gap",
      body: [
        "China's computing programme has two main families of experiment and a growing group of commercial machines. In photonics, the University of Science and Technology of China's Jiuzhang machine used 76 photons and was said in October 2020 to beat traditional computers, a claim of what some call quantum supremacy made by the Chinese researchers, per MERICS. CSIS says Jiuzhang 2.0 followed in 2021 and Jiuzhang 3.0 in 2024. These are special-purpose photonic sampling machines, not general computers.",
        "In superconducting qubits, CSIS reports that the Zuchongzhi series progressed from 62 qubits in 2021 to 105 qubits for Zuchongzhi 3.0 and 107 qubits for version 3.2 in 2025, and that Origin Quantum's Wukong, introduced in 2024, has 72 qubits, while the commercial Tianyan-504 from 2024 has 504 qubits. MERICS lists Zuchongzhi-3 in March 2025 as said to be 15 orders of magnitude faster than the fastest supercomputer on current benchmarks, and the 105-qubit chip unveiled in April 2025 as said to break Google's record, both marked as claims by Chinese researchers. The sources differ on dates and on Wukong's size: MERICS says that in February 2024 Origin Quantum presented a 24-qubit Wukong, which may refer to an earlier version.",
        "CSIS is clear about the evidence gap. The commentary reports that Tianyan-504 and Zuchongzhi 3.0 are described as rivalling IBM's and Google's Willow, but it states that third-party verification has not been completed. That is a statement about the evidence, not about the machines themselves. A superconducting chip with 105 qubits is a major engineering achievement, but a qubit count alone does not show performance. Error rates, gate fidelities and the benchmark used decide whether the machine is useful, and independent groups have to test them.",
        "Commercial deployments have begun. MERICS records that in October 2025 China deployed a commercial superconducting quantum computer, built by China Telecom Quantum Group and QuantumCTek and based on Zuchongzhi 3.0. CSIS says that Hanyuan-1, a 100-qubit neutral-atom system, began its first commercial deployment in October 2025 with sales above 40 million yuan, about US$5.6 million, including a unit for a China Mobile subsidiary and an order for export to Pakistan. MERICS adds that in October 2025 Pakistan and China signed a quantum memorandum with CETC helping to set up a National Centre for Quantum Computing in Pakistan. Tsinghua University reported a 300-qubit trapped-ion quantum simulator, and the Tianyan Quantum Cloud reports over 12 million visits from users in more than 50 countries, per CSIS.",
        "The 2026 entries in the MERICS timeline show the pace of announcements: a neutral-atom computer called Qinghe No. 1 designed to fit a standard server rack, announced by a company in July 2026, and a neutral-atom quantum AI foundation model called Q Cub in the same month, both marked as company claims, and a Huawei agreement with a Greater Bay Area quantum centre in August 2026. This page does not repeat technical details for these because the sources opened give only the headlines.",
        "On supply chains, CSIS reports that Origin Quantum's co-founder Guo Guoping said Chinese suppliers made 80 per cent of Origin Wukong's hardware, chips, operating system and application software, and that Anhui's centre and QuantumCTek announced mass production of dilution refrigerators, which China previously imported. Dilution refrigerators cool qubits to a few thousandths of a degree above absolute zero, and being able to build them domestically is strategically important. The commentary also notes that public information suggests Chinese research on integrating quantum computers with high-performance computers appears limited.",
      ],
    },
    {
      heading: "Quantum sensing, metrology and materials",
      body: [
        "Sensing receives less coverage than communication and computing but has clear industrial uses. CSIS counts 13 national-level policy measures for quantum precision measurement and four or more sensing funding or investment deals totalling an estimated US$37.5 million. MERICS records a 2030 action plan to strengthen national metrology capability, announced in June 2025, covering advanced semiconductors, quantum and rare earth measurement.",
        "Examples of products and research in the CSIS commentary include a bio-imaging microscope called Qumi-2000 from Photon Technology that uses superconducting nanowire detectors, an ultrafast photon-number-resolving detector from the Shanghai Institute of Microsystem and Information Technology that can distinguish up to 61 simultaneous photons at 5 GHz, and a four-channel single-photon detector announced for mass production in October 2025 by an Anhui engineering centre that is one ninth the size of comparable single-channel products. The commentary also notes that some Chinese lasers are priced at one third the cost of German, American or Swiss competitors. These are product claims as reported.",
        "In materials, CSIS names the Peking University centre and the Beijing Academy as the main hubs. The commentary says the academy stored light information for 4,035 seconds in 2025, a claimed world record for quantum memory. As with other results, publication in a peer-reviewed journal is the test to look for.",
      ],
    },
    {
      heading: "Standards and post-quantum cryptography",
      body: [
        "China's work on standards runs in parallel with the American work. MERICS records that in August 2023 a standardisation committee, TC578, issued the first national quantum communication standard, and that in October 2024 the International Organization for Standardization accepted China's proposal to explore a protocol resisting quantum decryption. CSIS says the Institute of Commercial Cryptography Standards launched a 2025 call for post-quantum algorithm proposals, separate from NIST's effort, and warns that this could split global cybersecurity standards. The warning is the commentary's assessment, and it is a significant risk: if different regions standardise different algorithms, products sold internationally may need to support several.",
        "A Chinese STDaily report cited by MERICS says the first integrated post-quantum security platform was launched in July 2026. This page did not open the report. The key point for readers is that the world's two largest technology blocs are building separate post-quantum standards processes, and organisations that operate in both will have to watch both.",
      ],
    },
    {
      heading: "International dimension: controls, entity lists and partnerships",
      body: [
        "Outside pressure has shaped the programme. MERICS records that in November 2021 the United States added QuantumCTek to its Entity List, which restricts access to American technology; in May 2024 it added 22 Chinese organisations, including Origin Quantum, USTC and Chinese Academy of Sciences institutes; and in November 2024 it added QuantumCTek again. In September 2024 the United States published export controls on quantum computing items, described on the USA page of this site. The Quantum Insider has reported that US export controls have accelerated domestic supply chain development in China.",
        "China has also built partnerships abroad. Beyond the Russia, Austria and South Africa satellite links described above, MERICS records an October 2025 agreement between Origin Quantum and a company to set up a joint quantum centre in Malaga, Spain, and the Pakistan centre and sale described earlier. These show Chinese firms seeking export markets and countries that want access outside the American ecosystem.",
        "For readers, the main implication is that quantum is becoming a supply-chain and standards contest as well as a science race. That affects who can buy what, which standards products must meet and where talent moves.",
      ],
    },
    {
      heading: "Defence and security statements",
      body: [
        "Quantum technology is also discussed in a security context. MERICS records a May 2025 white paper titled National Security in the New Era that calls quantum a double-edged sword, and a January 2026 claim by the People's Liberation Army that it had tested more than ten quantum warfare weapons covering intelligence, navigation, air defence and battlefield data. The second is marked as a claim by the PLA; this page has no independent confirmation and does not describe it further.",
        "The reason this belongs on an education site is that readers should understand that quantum communication, sensing and computing are dual-use. The same technologies that support secure banking or precise navigation have military uses, which explains the export controls on one side and the national programmes on the other.",
      ],
    },
    {
      heading: "Claims, reports and facts: a quick sorting guide",
      body: [
        "To help readers apply the convention used on this page, here is how some major items sort. This is a reading aid, not a verdict on any of the results.",
      ],
      bullets: [
        "Fact (document or corporate event): the 15th Five-Year Plan lists quantum among future industries; QuantumCTek listed in July 2020; China Telecom Quantum Group became its controlling shareholder in January 2025; US Entity List additions in 2021 and 2024.",
        "Fact with published evidence: Micius launch in 2016 and satellite-to-ground QKD experiments, which appear in the scientific literature; our research section has a paper on satellite-to-ground QKD from 2017.",
        "Claim by the researchers: Jiuzhang quantum supremacy in 2020; Zuchongzhi-3 being 15 orders of magnitude faster than the fastest supercomputer on current benchmarks; 105-qubit chip breaking Google's record; 4,035 second quantum memory; the 7 km non-local gate in 2024.",
        "Company or user statistics: 5.5 million QKD users and 3,000 service providers; Tianyan cloud visits; Hanyuan-1 sales above 40 million yuan.",
        "Reports not confirmed elsewhere in the sources opened: Micius re-entering the atmosphere in January 2026; hollow-core fibre transmission over 101.6 kilometres in November 2025; a photonic chip said to speed up calculations a thousandfold.",
        "Plans: a high-orbit quantum satellite in 2027; the 10 billion dollar estimate for the Hefei campus is an estimate from one outlet.",
      ],
    },
    {
      heading: "Where the sources disagree",
      body: [
        "Several details differ between sources. The Zuchongzhi 3.0 chip appears as 2024 in the CSIS commentary and as March and April 2025 in the MERICS timeline, which may reflect first reporting versus formal publication. The MERICS page attributes the Zuchongzhi-3 claim to Hefei University of Science and Technology in one entry although elsewhere the work is attributed to USTC. The Origin Wukong machine is described as 72 qubits in one source and 24 qubits in another. The number of Chinese quantum computing firms is given as rising from 93 in 2023 to 153 in 2024 by one Chinese industry body, while a global census cited in the same analysis counted 107 Chinese quantum information companies of any kind; the two counts use different definitions.",
        "The 15th Five-Year Plan is described both as listing quantum first among seven future industries and as listing it second among eight key frontier technologies, which are different lists. Finally, funding totals depend on what is counted; the 1 trillion yuan guidance fund is not a quantum-only figure.",
        "None of these discrepancies undermines the overall picture of heavy state support, but they show why a single headline number should not be trusted without its source.",
      ],
    },
    {
      heading: "Strengths and weaknesses",
      body: [
        "Strengths, according to the sources, include sustained state commitment across several five-year plans, an integrated pipeline from national laboratories to listed companies, the world's largest operational quantum communication network, a growing domestic supply chain including dilution refrigerators and detectors, and a large research community. The shift in the 15th Plan towards procurement and manufacturing subsidies may help companies scale.",
        "Weaknesses and open questions include the verification gap on computing performance noted by CSIS, limited public evidence of research on integrating quantum and high-performance computing, historic reliance on imported components, exposure to export controls and Entity List restrictions, and the risk that commercial announcements outrun technical substance. CSIS also warns of potential fragmentation in cryptographic standards. Whether the shift from grants to commercialisation produces durable companies will take years to judge.",
        "A fair summary is that China is strong and verified in communication, strong and credible but less independently verified in computing, and fast-moving in sensing and industry. The pace of the programme means this assessment will need revision.",
      ],
    },
    {
      heading: "What this means for students, professionals and investors",
      body: [
        "For students, China's research base offers a large number of groups and courses, and many results are published in international journals; reading those papers is the best way to separate claims from evidence. Language can be a barrier for primary policy documents, and translations vary in quality.",
        "For engineers and security professionals, the main practical issue is standards. Systems that serve both Western and Chinese markets may need to support multiple post-quantum algorithm sets, so follow both NIST and Chinese standards bodies. For hardware engineers, the domestic supply chain of cryogenics, detectors and lasers is a sign of where the industry is heading.",
        "For investors and analysts, the caution is double. Funding announcements are large but not all are quantum-specific, and technical claims are mixed with promotional ones. The MERICS fact, claim and report categories are a good model for note-taking. This page is not investment advice.",
        "For readers in India and Singapore, China is both a benchmark and a comparison. Its communication network shows what scale looks like. Its computing claims show the need for independent benchmarks, which is the role DARPA plays in the United States and a gap India and Singapore have also been told to fill with measurable milestones.",
      ],
    },
    {
      heading: "How to read Chinese quantum news",
      body: [
        "A few habits help. Ask whether a headline reports a government document, a published paper, a company announcement or a state media claim. Check whether a qubit count comes with error rates. Look for the benchmark behind a speed-up claim and who ran it. Be careful with sales and user numbers from companies that benefit from high figures. And remember that translations and conversions, such as yuan to dollars, depend on dates: CSIS's 1 trillion yuan to US$138 billion conversion is one example, and rates change.",
        "Also watch for repeated stories. The same achievement can appear in several outlets with slightly different numbers, as with the Zuchongzhi chip. When in doubt, go back to the paper or the company's own release and note the date.",
      ],
    },
    {
      heading: "Glossary of terms used on this page",
      body: ["Chinese policy and technology terms are often abbreviated without explanation."],
      bullets: [
        "FYP: Five-Year Plan, China's recurring national planning document.",
        "NDRC: National Development and Reform Commission.",
        "USTC: University of Science and Technology of China, in Hefei.",
        "BAQIS: Beijing Academy of Quantum Information Sciences.",
        "ICQM: International Center for Quantum Materials at Peking University.",
        "CN-QCN: China Quantum Communication Network.",
        "CTQG: China Telecom Quantum Group.",
        "QKD: quantum key distribution.",
        "Entity List: a United States Commerce Department list that restricts exports to named organisations.",
        "Yuan: Chinese currency; 1 trillion yuan was about US$138 billion in the CSIS conversion.",
      ],
    },
    {
      heading: "What this page is based on, and what it is not",
      body: [
        "This page was written from sources opened in November and December 2026: a CSIS commentary, the MERICS China Tech Observatory quantum timeline, China Briefing and Jamestown Foundation analyses, postquantum.com and Quantum Insider reporting, and the Hefei laboratory history as told by postquantum.com. The sources are mainly English-language analyses by think tanks and trade outlets, not Chinese primary documents. Several claims are repeated by one source only and are marked as such.",
        "It is not a full survey of Chinese quantum research. It does not cover individual research papers in detail, military programmes, or the many provincial initiatives. It does not make any assessment of political systems. It reports numbers as the sources state them, with their caveats. Corrections and better primary sources are welcome through the contact page.",
      ],
    },
  ],
  timeline: [
    { year: "2001", event: "CAS Key Laboratory of Quantum Information founded in Hefei, described as the first provincial-level laboratory focused solely on quantum research." },
    { year: "2016", event: "Quantum megaproject launched; Micius quantum satellite launched; Xi Jinping visits USTC's Hefei institute in April." },
    { year: "2017", event: "Fibre quantum network of over 2,000 km completed; Beijing Academy of Quantum Information Sciences established; Hefei science centre approved." },
    { year: "July 2020", event: "QuantumCTek listed on the Shanghai Stock Exchange, the first A-share listing of a quantum company." },
    { year: "October 2020", event: "USTC reports Jiuzhang, a 76-photon machine said to beat classical computers (a claim by the researchers)." },
    { year: "2021", event: "14th Five-Year Plan names quantum communication, computing, simulation and precision measurement as priorities; Origin Quantum becomes China's first quantum unicorn (November); US adds QuantumCTek to the Entity List." },
    { year: "July 2022", event: "Jinan-1 launched as successor to Micius." },
    { year: "January 2024", event: "China and Russia establish quantum communication over satellite across 3,800 km." },
    { year: "May 2024", event: "United States adds 22 Chinese organisations, including Origin Quantum and USTC, to trade restrictions." },
    { year: "March 2025", event: "NDRC announces the National Venture Guidance Fund; Zuchongzhi-3 performance claim; Beijing to South Africa quantum satellite link of over 12,900 km reported." },
    { year: "October 2025", event: "Commercial deployments of a Zuchongzhi 3.0-based superconducting machine and the 100-qubit neutral-atom Hanyuan-1." },
    { year: "12 March 2026", event: "15th Five-Year Plan approved at the National People's Congress; quantum named among future industries." },
    { year: "8 June 2026", event: "Origin Quantum reported to raise nearly 3 billion yuan pre-IPO at a 21 billion yuan pre-money valuation." },
  ],
  watch: [
    "Independent verification of Zuchongzhi 3.0 and Tianyan-504 performance, with error rates and benchmark details.",
    "How the 15th Plan's procurement and subsidy measures translate into company revenue.",
    "Whether China's separate post-quantum standards process diverges from NIST's.",
    "Launch of the high-orbit quantum communication satellite planned for 2027.",
    "Further US export control and Entity List actions, and Chinese responses.",
    "The quantum-specific share of the National Venture Guidance Fund and its regional sub-funds.",
  ],
  faq: [
    {
      q: "Is China ahead of the United States in quantum technology?",
      a: "It depends on the area. China operates the world's largest quantum communication network according to CSIS, and reports computing machines of comparable size to Western ones, but CSIS says third-party verification of key computing claims is incomplete. The United States leads in private-sector computing companies and benchmark programmes such as DARPA's QBI. No single ranking is reliable.",
    },
    {
      q: "What does the 15th Five-Year Plan say about quantum?",
      a: "The Central Committee recommendations list quantum technology first among seven future industries, per China Briefing, and the plan outline lists quantum computing, communication and sensing among key frontier technologies, per Jamestown. The plan was approved in March 2026 and shifts resources towards commercialisation.",
    },
    {
      q: "What is the National Venture Guidance Fund?",
      a: "A fund announced in March 2025, financed through special government bonds, expected to approach 1 trillion yuan and directing at least 70 per cent to seed and early-stage companies. Three regional funds worth about 121.8 billion yuan include quantum technology among their focuses.",
    },
    {
      q: "What was Micius?",
      a: "Micius was a Chinese quantum satellite launched in 2016, described by CSIS as the world's first. It was used for satellite-based quantum communication experiments, including links to Austria and later Russia. A successor, Jinan-1, was launched in July 2022.",
    },
    {
      q: "How big is China's quantum communication network?",
      a: "CSIS reports a combined network of over 12,000 km, including a 4,600 km Beijing-Shanghai backbone, with 145 fibre backbone nodes and 6 ground stations across 17 provinces and 80 cities. Usage statistics come from the operator and have not been audited.",
    },
    {
      q: "Are Chinese quantum computing results verified?",
      a: "Some are published, but CSIS notes third-party verification of Tianyan-504 and Zuchongzhi 3.0 has not been completed. Treat headline speed-up claims as claims by the researchers until independent groups reproduce them.",
    },
    {
      q: "Why did the United States restrict Chinese quantum organisations?",
      a: "The United States added QuantumCTek in November 2021 and 22 organisations including Origin Quantum and USTC in May 2024 to trade restrictions, per MERICS, and published export controls on quantum items in September 2024. Quantum is treated as dual-use technology with security implications.",
    },
    {
      q: "Where does China stand on post-quantum cryptography standards?",
      a: "China's Institute of Commercial Cryptography Standards launched a call for post-quantum algorithm proposals in 2025, separate from NIST's process, and ISO accepted a Chinese proposal on a quantum-resistant protocol in October 2024. CSIS warns this could split global standards.",
    },
  ],
  refs: [
    { title: "Understanding China's Quest for Quantum Advancement", url: "https://www.csis.org/analysis/understanding-chinas-quest-quantum-advancement", publisher: "Center for Strategic and International Studies", note: "Commentary by Hideki Tomoshige and Phillip Singerman; attributes claims and notes incomplete verification." },
    { title: "China Tech Observatory: Quantum", url: "https://merics.org/index%2Ephp/en/china-tech-observatory/quantum", publisher: "MERICS", note: "Timeline that separates facts, claims and reports." },
    { title: "China's Quantum Technology and the 15th Five-Year Plan: Commercialization", url: "https://www.china-briefing.com/news/chinas-quantum-technology-15th-fyp-commercialization/", publisher: "China Briefing" },
    { title: "Decade of Policy Support Drives Quantum Breakthroughs", url: "https://jamestown.org/decade-of-policy-support-drives-quantum-breakthroughs/", publisher: "Jamestown Foundation" },
    { title: "China's Quantum Ambition: China's 15th Five-Year Plan", url: "https://postquantum.com/sovereignty-geopolitics/china-quantum-ambition/china-15th-five-year-plan-quantum", publisher: "postquantum.com", note: "Secondary analysis; several single-source claims are flagged on this page." },
    { title: "China's Quantum Ambition: Hefei National Laboratory", url: "https://postquantum.com/china-quantum-ambition/china-hefei-quantum/", publisher: "postquantum.com", note: "Secondary analysis." },
    { title: "As China's 15th Five-Year Plan designates quantum a top future industry, start-ups close rounds", url: "https://thequantuminsider.com/?p=2386436", publisher: "The Quantum Insider", note: "Trade report; Hefei campus cost is an outlet estimate." },
    { title: "Quantum, AI and the 2035 Innovation State", url: "https://thequantuminsider.com/2025/10/31/quantum-ai-and-the-2035-innovation-state-a-deep-dive-into-chinas-five-year-deep-tech-vision/", publisher: "The Quantum Insider", note: "14th Five-Year Plan analysis." },
  ],
  links: [
    { label: "Hardware: Origin Wukong", href: "/hardware/origin-wukong" },
    { label: "Companies: Origin Quantum", href: "/companies/origin-quantum" },
    { label: "Research: satellite-to-ground QKD, 2017", href: "/research/liao-satellite-to-ground-qkd-2017" },
    { label: "Algorithms: BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Future: quantum export controls and supply chains", href: "/future/quantum-export-controls-supply-chain-future" },
    { label: "Learn: post-quantum cryptography and NIST standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "By Country: jobs and careers overview", href: "/countries" },
  ],
  checkedOn: "December 2026",
};
