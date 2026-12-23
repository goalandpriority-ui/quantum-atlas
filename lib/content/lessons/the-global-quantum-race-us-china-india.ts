import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const theGlobalQuantumRaceUsChinaIndiaLesson: Lesson = {
  slug: "the-global-quantum-race-us-china-india",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "The US, China and India in the Quantum Race",
  seoTitle: "The Global Quantum Race Explained: US National Quantum Initiative, DARPA QBI, China’s Micius and Zuchongzhi, India’s ₹6,003.65 Crore Mission, EU and UK Budgets Compared",
  description:
    "A plain-English, source-by-source look at what the United States, China and India have actually put on the record in quantum technology: the 2018 National Quantum Initiative Act and its funding limits, US federal quantum R&D spending from FY2019 to FY2025, DARPA’s Quantum Benchmarking Initiative, China’s Micius intercontinental key-sharing and Zuchongzhi 3.0 experiments, India’s National Quantum Mission targets and hubs, and the EU and UK programmes, with a budget table that explains why the figures cannot simply be compared.",
  intro: [
    "News stories often describe quantum technology as a race between countries. That word hides a lot. A race needs a finish line, a set of runners and a clock, and quantum research has none of those in a simple form. What countries do have are laws, budgets, research centres, test programmes and published experiments, and those can be read and checked.",
    "This lesson does that checking for three countries that appear in almost every such headline, the United States, China and India, plus brief notes on the European Union and the United Kingdom. For each, it reports what an official page or a primary research paper states, with the date and the source named in the text. Where a figure could not be found on an official page, the lesson says so and leaves the gap visible rather than filling it with a guess.",
    "Along the way you will practise the arithmetic that turns a headline number into something meaningful: per-year amounts, growth rates, ceilings versus actual spending, and why a budget in rupees, dollars, euros and pounds over different periods cannot be lined up in a single ranking. No country is ranked here and no winner is predicted. The aim is to help you read the next headline with your own calculator.",
  ],
  youWillLearn: [
    "What people usually mean by a “quantum race”, and what the word does not mean.",
    "How to read a government budget figure: authorised limits, actual spending, requests, and the period and currency behind each number.",
    "What the US National Quantum Initiative Act of 2018 set up, and what the US reports it spent on quantum R&D from FY2019 to FY2023.",
    "How DARPA’s Quantum Benchmarking Initiative tests company plans for a useful quantum computer by 2033, stage by stage.",
    "What two Chinese experiments reported: intercontinental key sharing through the Micius satellite and the 105-qubit Zuchongzhi 3.0 processor.",
    "The budget, period, targets and four hubs of India’s National Quantum Mission, as stated by the Government of India.",
    "What the EU Quantum Flagship and the UK National Quantum Strategy say about their own funding.",
    "Why stated budgets from different countries cannot be compared directly, shown with worked numbers.",
  ],
  prerequisites: [
    { slug: "quantum-computing-explained-simply", title: "Quantum Computing Explained Simply" },
  ],
  next: [
    { slug: "india-national-quantum-mission-explained", title: "India’s National Quantum Mission Explained" },
    { slug: "quantum-startups-explained", title: "Quantum Startups Explained" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, worked examples and arithmetic on this page were written and computed for this site; growth rates, per-year amounts, ceilings and the other calculations were checked in NumPy 2.5.3 (QuantumAtlas calculation). There are no circuit widgets on this page. Each reference below was opened on 23 December 2026, and its note says what was checked there. Budget figures are each government’s own stated figures in its own currency, for the period it names. Experimental figures are the authors’ reported values at the date of their paper, and company or agency expectations are labelled as theirs.",
  sections: [
    {
      id: "what-race-means",
      heading: "What a “quantum race” means, and what it does not",
      blocks: [
        p("When a newspaper says countries are racing in quantum technology, it usually means four things at once. Governments are passing laws and writing national plans. They are putting money into research centres, test programmes and training. Laboratories are publishing experiments that set new records. And companies are being funded to build machines and products. Each of these can be measured, but each measures something different, and none of them crowns a winner."),
        p("A few words need defining before we go further. Quantum technology is the umbrella term used by most national plans. It covers quantum computing (machines that process information stored in qubits, the quantum version of bits), quantum communication (sending information or secret keys using single particles of light, called photons), quantum sensing (instruments that use quantum effects to measure time, magnetic fields or gravity very precisely) and quantum materials (the special materials these devices are built from). The lesson Quantum Computing Explained Simply covers what a qubit is, if you need a refresher."),
        table(
          ["What gets counted", "What it tells you", "Why it is an imperfect measure"],
          [
            ["A law or national strategy", "That a government has made quantum a stated priority", "A plan is a promise, not a result"],
            ["A budget figure", "How much public money is set aside or spent", "Periods, currencies and what is included all differ"],
            ["Research centres and hubs", "Where people and equipment are concentrated", "Size and quality vary a lot between centres"],
            ["Record-setting experiments", "What a lab could do on a given day", "Records are often on narrow tasks chosen to be hard for classical computers"],
            ["Companies and test programmes", "Who is trying to build products", "Company statements are claims until tested"],
            ["Qubit counts", "How large a processor is", "Quality (error rates) matters as much as quantity"],
          ],
          "Six common yardsticks in “race” stories, and the catch in each. Written for this site."
        ),
        callout("What “race” does not mean", "There is no single finish line in quantum technology. A country does not “win” when a lab sets a record, because records on one task do not transfer to others, and classical computing methods often improve after a record is announced. Science is also deeply international: the Chinese satellite experiment discussed later in this lesson was a joint project with Austrian institutions, and the US defence research agency’s test programme includes companies based in Australia. Treat the word “race” as shorthand for “several countries are investing heavily”, not as a contest with a result."),
        p("This lesson takes a deliberately narrow approach. For each country it reports what an official government page or a primary research paper states, in the source’s own currency and for the source’s own period, and names the source in the text. It does not repeat estimates of national spending made by consultancies or news outlets, because those mix different definitions. Where no official figure was found, the lesson says so."),
      ],
    },
    {
      id: "reading-budgets",
      heading: "How to read a government budget figure",
      blocks: [
        p("Almost every comparison between countries starts with a money figure, so it is worth knowing the four kinds of number a government document can contain. They sound similar and are often mixed up in headlines."),
        ul(
          "An authorisation is a legal ceiling. A law says an agency may spend up to a certain amount on an activity. It does not guarantee that the money will actually be given.",
          "An appropriation, or enacted budget, is money that a legislature has actually approved for a year.",
          "A request is what a government asks its legislature for. It may be cut or increased.",
          "Actual expenditure is what was really spent, reported after the year ends. It is the most reliable number but always arrives late.",
        ),
        p("On top of that, every figure has a period (one year, five years, eight years, ten years), a currency, and a scope, meaning what is included. A national mission budget may count only the money for that mission, while a total research figure may add up quantum work across dozens of agencies. A good habit is to rewrite any headline figure as “amount, currency, period, kind, scope” before using it."),
        math([
          "per-year amount = total ÷ number of years",
          "growth from year A to year B = (value_B − value_A) ÷ value_A",
          "average yearly growth over n years = (value_end ÷ value_start)^(1/n) − 1",
        ], "Three formulas used throughout this lesson. The last one is the steady yearly rate that would take the start value to the end value in n steps."),
        example(
          "Turning a total into a per-year figure",
          "Suppose a plan states 600 units of currency over 8 years. Per year, that is 600 ÷ 8 = 75 units.",
          "A different plan states 1,000 units over 10 years: 1,000 ÷ 10 = 100 units per year.",
          "The second total is 1.67 times the first, but per year it is only 100 ÷ 75 = 1.33 times larger. The period alone changed the comparison by a quarter.",
          "These are illustrative numbers chosen for this example, not any country’s budget.",
        ),
        callout("Why this lesson does not convert currencies", "Converting rupees, dollars, euros and pounds into one currency looks tidy, but the result depends on which day’s exchange rate you pick, and a rupee or a yuan buys a different amount of researcher time or lab equipment at home than its dollar value suggests. Later in the lesson there is a worked example of how much a 10% currency move changes a comparison. Every figure here stays in the currency its source used."),
      ],
    },
    {
      id: "us-law",
      heading: "United States: the National Quantum Initiative Act of 2018",
      blocks: [
        p("The backbone of the US federal effort is a law. The US Code’s chapter on the National Quantum Initiative records it as Public Law 115–368, enacted on 21 December 2018. The quantum.gov “About” page says the Initiative was established by that Act and later amended by the National Defense Authorization Act for fiscal year 2022 and by the CHIPS and Science Act of 2022."),
        p("According to quantum.gov, the Act did three main things. It created the National Quantum Coordination Office to run day-to-day coordination between agencies. It routed that coordination through two subcommittees of the National Science and Technology Council: one on quantum information science, and one on the economic and security implications of quantum science. And it called on the National Science Foundation (NSF) and the Department of Energy (DOE) to set up new research centres. The same page refers to 14 National QIS Centers, which it describes as teams linking universities, national laboratories and industry. (QIS stands for quantum information science, the field covering quantum computing, communication and sensing.)"),
        h3("The funding limits written into the law"),
        p("The US Code text spells out ceilings for three lines of funding, each for fiscal years 2019 through 2023. A US fiscal year runs from October to September and is named after the year it ends in, so FY2019 began in October 2018."),
        table(
          ["Line in the Act", "Number of centres", "Ceiling stated in the law", "Duration"],
          [
            ["NIST quantum activities", "Not applicable", "Up to $80 million per year, FY2019–FY2023", "Five fiscal years"],
            ["NSF Multidisciplinary Centers for Quantum Research and Education", "At least 2, not more than 5", "Up to $10 million per centre per year, FY2019–FY2023", "Five years per centre"],
            ["DOE National Quantum Information Science Research Centers", "At least 2, not more than 5", "Up to $25 million per centre per year, FY2019–FY2023", "Five years per centre"],
          ],
          "Ceilings from 15 U.S.C. chapter 114 as published by the US Government Publishing Office (2019 edition). NIST is the National Institute of Standards and Technology. These are authorisations: upper limits, not money guaranteed to be spent."
        ),
        example(
          "What the ceilings add up to",
          "If DOE ran the maximum of 5 centres at the maximum $25 million each, that line could reach 5 × 25 = $125 million per year.",
          "NSF at 5 centres × $10 million = $50 million per year. NIST’s ceiling is $80 million per year.",
          "Together: 125 + 50 + 80 = $255 million per year, or 255 × 5 = $1,275 million over FY2019–FY2023.",
          "With the minimum of 2 centres each, the three lines total 2 × 25 + 2 × 10 + 80 = $150 million per year.",
          "These are the most the law allowed for these three lines, computed for this site. They are not what was spent; the next section shows that the government’s reported total quantum spending was much larger, because it includes long-running research programmes that existed before the Act.",
        ),
        callout("What this does not mean", "A law with funding ceilings is not a cheque. In the US system, Congress authorises activities in one kind of law and provides money in separate annual appropriations. So “the Act provides $1.275 billion” would be a wrong headline: the Act allows up to that much on three lines, and the money actually spent is reported separately."),
      ],
    },
    {
      id: "us-spending",
      heading: "United States: what the government reports it spent",
      blocks: [
        p("Each year the NSTC Subcommittee on Quantum Information Science publishes a supplement to the President’s budget that adds up quantum R&D across federal agencies. Its December 2024 edition, the National Quantum Initiative Supplement to the President’s FY 2025 Budget, gives actual expenditures for FY2019 to FY2023, a figure for FY2024 and the request for FY2025. The quantum.gov announcement of that report, dated 18 December 2024, describes the same three kinds of figure."),
        table(
          ["Fiscal year", "US federal QIS R&D", "Kind of figure", "Change from previous year"],
          [
            ["FY2019", "$456 million", "Actual expenditure", "—"],
            ["FY2020", "$690 million", "Actual expenditure", "+51.3%"],
            ["FY2021", "$851 million", "Actual expenditure", "+23.3%"],
            ["FY2022", "$1,041 million", "Actual expenditure", "+22.3%"],
            ["FY2023", "$1,036 million", "Actual expenditure", "−0.5%"],
            ["FY2024", "$1,006 million", "Enacted (summary text) or estimated (figure caption)", "−2.9%"],
            ["FY2025", "$998 million", "Request", "−0.8%"],
          ],
          "Dollar figures from the NQI Supplement to the President’s FY 2025 Budget (December 2024). Percentage changes computed for this site. The report’s summary calls the FY2024 figure enacted budget authority, while its Figure 2.1 caption calls it estimated expenditure; both labels are shown."
        ),
        example(
          "Growth from FY2019 to FY2023",
          "Start: $456 million. End: $1,036 million.",
          "Ratio: 1,036 ÷ 456 = 2.27, so spending rose by 127% over four steps.",
          "Average yearly growth: 2.27^(1/4) − 1 = 0.228, about 22.8% per year.",
          "But the yearly changes were uneven: +51.3%, +23.3%, +22.3%, then −0.5%. Most of the growth came in the first three years after the Act, and spending was roughly flat from FY2022 onward. QuantumAtlas arithmetic from the report’s figures.",
        ),
        example(
          "Comparing the law’s ceilings with reported spending",
          "Five years of actual spending, FY2019–FY2023: 456 + 690 + 851 + 1,041 + 1,036 = $4,074 million, an average of $814.8 million per year.",
          "The maximum possible under the three Act lines in the previous section was $1,275 million over the same five years.",
          "1,275 ÷ 4,074 = 0.313. Even if every Act ceiling had been fully used, those lines would be about 31% of the reported total.",
          "The report itself explains why: its figure caption says the NQI portion of each bar is funding for Act-authorised activities on top of the budgets for baseline QIS research. In plain words, the Act added new centres to quantum research that many agencies were already doing.",
        ),
        p("Two cautions apply to these figures. First, they are nominal dollars, meaning they are not adjusted for inflation, so a flat line in dollars is a slight fall in what the money buys. Second, they cover federal civilian and defence research that the agencies chose to report as QIS. Private company spending, state government programmes and university endowment money are not in these totals."),
      ],
    },
    {
      id: "darpa-qbi",
      heading: "United States: DARPA’s Quantum Benchmarking Initiative",
      blocks: [
        p("A different kind of US programme tests claims rather than funding research centres. DARPA, the Defense Advanced Research Projects Agency, runs the Quantum Benchmarking Initiative (QBI). Its programme page says QBI seeks to find out whether an industrially useful quantum computer can be built by 2033, and whether any approach can reach what it calls utility-scale operation, meaning a machine whose computational value exceeds its cost."),
        p("The programme page describes three stages and the most a performer (a company taking part) can be awarded in each. The page describes QBI’s own role as unbiased third-party verification and validation of each organisation’s path to such a machine: the companies develop the designs and prototypes, and the government team checks them."),
        table(
          ["Stage", "What the performer does, per DARPA’s page", "Maximum award per performer", "Performers listed as of 8 Oct 2026"],
          [
            ["A", "Describe a utility-scale concept and a plausible path to it", "Up to $1 million", "2"],
            ["B", "Develop a research plan, its risks and prototypes", "Up to $15 million", "7"],
            ["C", "Work with the government to verify and validate the design", "Up to $300 million", "6"],
          ],
          "From DARPA’s Quantum Benchmarking Initiative programme page. The page says QBI launched in mid-2024 and has evaluated over 20 organisations; its list of 15 active companies is stated as current as of 8 October 2026."
        ),
        p("DARPA’s news release of 7 October 2026 announced that Atom Computing (neutral atoms, Boulder, Colorado), Diraq (silicon spin qubits, Sydney, Australia), IBM (superconducting processors, New York) and IonQ (trapped ions, Maryland) had entered Stage C, joining Microsoft and PsiQuantum, which the release says had advanced earlier through a pilot programme. That makes six Stage C teams using several different qubit technologies. The release says Stage B lasted a year. It also quotes a DARPA official saying the agency increasingly expects that someone will build a utility-scale quantum computer by 2033, while adding that it is unclear which teams or approaches will get there. That is DARPA’s stated expectation, not a forecast made by this site."),
        example(
          "What the stage ceilings imply",
          "One company passing all three stages could receive at most 1 + 15 + 300 = $316 million.",
          "Each stage ceiling is a big step up: Stage B’s is 15 times Stage A’s, and Stage C’s is 20 times Stage B’s.",
          "If all six Stage C performers received the full $300 million, that would be 6 × 300 = $1,800 million, about 1.74 times the whole FY2023 federal QIS figure of $1,036 million.",
          "This is a ceiling calculation for illustration. DARPA’s pages opened for this lesson do not say how much has actually been awarded, or over how many years Stage C money would be paid.",
          "From QBI’s launch in mid-2024 to its 2033 target is about 8.5 years.",
        ),
        callout("Why a US programme includes non-US companies", "Diraq is listed by DARPA as based in Sydney, Australia. A test programme’s job is to find out whether any approach works, so limiting it by the company’s home country would defeat the purpose. This is one concrete reason the “race” picture is too simple: a US agency is evaluating hardware designed in several countries."),
      ],
    },
    {
      id: "china-micius",
      heading: "China: key sharing between continents through the Micius satellite",
      blocks: [
        p("For China this lesson leans on primary research papers, because they state exactly what was done and can be checked. The first is “Satellite-relayed intercontinental quantum network”, published in Physical Review Letters in 2018 by Sheng-Kai Liao and 35 co-authors, with Jian-Wei Pan as the last author and Anton Zeilinger of the Austrian Academy of Sciences among them. The arXiv page lists all 36 authors."),
        p("The experiment used quantum key distribution (QKD). In QKD, two parties build a shared secret key, a long random string of bits, from single photons. Any eavesdropper who measures the photons disturbs them in a way the parties can detect. The key is then used with ordinary encryption to protect messages. The lessons on the quantum internet and on quantum networking explain the physics; here we look at what was reported."),
        h3("What the paper reports"),
        ul(
          "The abstract describes QKD between the low-Earth-orbit satellite Micius and ground stations at Xinglong and Nanshan in China and Graz in Austria, at roughly a kilohertz key rate per satellite pass.",
          "The satellite acted as a trusted relay: it held a key with each station and combined them so that stations in China and Europe, about 7,600 km apart according to the abstract, ended up sharing a secret key.",
          "The full text reports two photographs sent with one-time-pad encryption: a 5.34 kB picture of Micius from Beijing to Vienna and a 4.9 kB picture of Schrödinger from Vienna to Beijing, using about 10 kB taken from a 100 kB quantum key.",
          "It also reports a 75-minute video conference on 29 September 2017 between the Chinese Academy of Sciences and the Austrian Academy of Sciences, encrypted with AES-128 (a standard classical cipher) whose 128-bit seed key was refreshed every second. About 2 GB of data was sent, using about 70 kB of quantum key.",
          "The full text gives the time of each satellite pass as about 300 seconds.",
        ),
        example(
          "Checking the video-conference key figure",
          "A new 128-bit seed every second for 75 minutes means 75 × 60 = 4,500 seeds.",
          "4,500 × 128 = 576,000 bits. Divide by 8 bits per byte: 72,000 bytes, or 72 kB.",
          "The paper reports about 70 kB of quantum key consumed, which agrees with our estimate to within rounding.",
          "The ratio of data protected to key used is 2 GB ÷ 70 kB ≈ 28,600. One-time-pad encryption of the same 2 GB would have needed 2 GB of key, which is why the photographs (about 10 kB in total) used the one-time pad but the video used AES with quantum-delivered seeds. QuantumAtlas arithmetic.",
        ),
        callout("What “trusted relay” means here", "In this design the satellite itself knows both keys while it combines them. The security therefore depends on trusting the satellite, not only on the laws of physics. The abstract itself calls the satellite a trusted relay, and this is a normal step on the way to longer-distance quantum networks. It is not the same as an end-to-end quantum internet, which would need quantum repeaters that do not yet exist at this scale."),
        p("This experiment is also a good example of why “race” is the wrong word for much of the science. The paper’s full text lists 13 numbered affiliations in two countries, China and Austria, and the Graz station is in Austria. The result belonged to both teams."),
      ],
    },
    {
      id: "china-zuchongzhi",
      heading: "China: the Zuchongzhi superconducting processors",
      blocks: [
        p("The second Chinese line of work is superconducting quantum processors named Zuchongzhi. Superconducting qubits are tiny electrical circuits cooled to near absolute zero; the lesson on superconducting qubits explains how they work. Earlier experiments, including previous Zuchongzhi processors and the photonic Jiuzhang experiment of 2020, are covered with their numbers in the lesson Quantum Advantage vs Supremacy, so this lesson looks at the newest version."),
        p("In December 2024, a team posted “Establishing a New Benchmark in Quantum Computational Advantage with 105-qubit Zuchongzhi 3.0 Processor” on arXiv. Their abstract reports:"),
        table(
          ["Quantity", "Value reported by the authors", "What it means in plain words"],
          [
            ["Qubits on the chip", "105", "Number of superconducting qubits on the processor"],
            ["Single-qubit gate fidelity", "99.90%", "About 1 error in 1,000 single-qubit operations"],
            ["Two-qubit gate fidelity", "99.62%", "About 38 errors in 10,000 two-qubit operations"],
            ["Readout fidelity", "99.18%", "About 8 wrong readings in 1,000"],
            ["Benchmark circuit", "83 qubits, 32 cycles", "Random circuit sampling on 83 of the 105 qubits"],
            ["Time on the processor", "One million samples in a few hundred seconds", "Measured run"],
            ["Classical estimate", "About 6.4 × 10⁹ years on the Frontier supercomputer", "The authors’ estimate for classical simulation"],
          ],
          "Values as stated in the arXiv abstract of arXiv:2412.11924 (posted 16 December 2024). The plain-words column was computed for this site: an error rate is 100% minus the fidelity."
        ),
        p("Random circuit sampling is a test task. The processor runs a circuit of randomly chosen gates and records the output bit strings. It has no practical use by itself; it was chosen because it is believed to be extremely hard for ordinary computers to imitate. The abstract also says the classical cost is six orders of magnitude beyond two earlier Google experiments it names, SYC-67 and SYC-70."),
        example(
          "Why fidelity matters as much as qubit count",
          "With a two-qubit fidelity of 99.62%, each two-qubit gate succeeds with probability 0.9962 in a simple model where errors are independent.",
          "After 100 such gates: 0.9962^100 = 0.683. After 500: 0.9962^500 = 0.149. After 1,000: 0.9962^1,000 = 0.022.",
          "So a circuit with a thousand two-qubit gates would run without any two-qubit error only about 2% of the time. That is why useful algorithms are expected to need quantum error correction, and why qubit count alone says little.",
          "This is a simplified illustration computed for this site; real devices have other error sources and benchmarks are designed to cope with noisy output.",
        ),
        example(
          "How big is the claimed gap?",
          "6.4 × 10⁹ years × 365.25 days × 24 hours × 3,600 seconds = 2.02 × 10¹⁷ seconds.",
          "If we take “a few hundred seconds” as 300 s for illustration, the ratio is about 2.02 × 10¹⁷ ÷ 300 ≈ 6.7 × 10¹⁴.",
          "Treat this as the authors’ claim at the time. Classical simulation methods often improve after such papers appear, and the lesson Judging Quantum Advantage Claims explains how to read estimates like this. QuantumAtlas arithmetic.",
        ),
        h3("What about China’s government budget?"),
        p("For this lesson we looked for an official Chinese government page that states a budget figure specifically for quantum technology, and found none that we could read and quote. Large figures circulate in news reports and consultancy studies, but they are estimates built on different assumptions. Rather than repeat them, the comparison table later in this lesson leaves China’s budget cell empty. A missing number is more honest than a borrowed one."),
      ],
    },
    {
      id: "india-nqm",
      heading: "India: the National Quantum Mission in brief",
      blocks: [
        p("India’s programme is a single, time-bound mission with a stated budget, which makes it easier to describe than the US mix of laws and agency budgets. The Press Information Bureau backgrounder “National Quantum Mission: India’s Quantum Leap”, issued by the Ministry of Science and Technology on 17 March 2025, says the Union Cabinet approved the mission on 19 April 2023 with a budget allocation of ₹6,003.65 crore, running from 2023–24 to 2030–31. The lesson India’s National Quantum Mission Explained goes through it in detail; here are the essentials, all from that backgrounder."),
        table(
          ["Area", "Target stated by the Government of India"],
          [
            ["Quantum computers", "20–50 physical qubits within 3 years, 50–100 within 5 years, 50–1,000 within 8 years"],
            ["Satellite communication", "Secure quantum communication between two ground stations over 2,000 km within India"],
            ["Inter-city QKD", "Secure communication over 2,000 km using trusted nodes on existing optical fibre"],
            ["Networks", "A network of 2–3 nodes with quantum memories and repeaters"],
            ["Magnetometers", "1 fT/√Hz in atomic systems; better than 1 pT/√Hz with NV centres"],
            ["Gravity sensors", "Better than 100 nm/s²"],
            ["Atomic clocks", "Fractional instability of 10⁻¹⁹"],
          ],
          "Targets from the PIB backgrounder of 17 March 2025. fT and pT are femtotesla and picotesla, units of magnetic field; NV centres are defects in diamond used as sensors."
        ),
        p("The mission is organised around four Thematic Hubs, called T-Hubs, for quantum computing, quantum communication, quantum sensing and metrology, and quantum materials and devices. The backgrounder names the host institutions as IISc Bengaluru, IIT Madras in association with the Centre for Development of Telematics (C-DoT), IIT Bombay and IIT Delhi, and says the hubs bring together 152 researchers from 43 institutions in 14 technical groups across 17 states and 2 union territories."),
        example(
          "Reading India’s budget figure",
          "1 crore = 10⁷ (ten million). So ₹6,003.65 crore = 6,003.65 × 10⁷ = ₹60,036,500,000, about ₹60 billion.",
          "From 2023–24 to 2030–31 is 8 financial years. Per year: 6,003.65 ÷ 8 = ₹750.46 crore, about ₹7.5 billion.",
          "This is an even split for illustration. Real yearly allocations of a mission usually start small and grow, so the actual amount in any one year will differ.",
          "The figure is a mission allocation: it covers this mission, not every rupee India spends on quantum research through other channels. QuantumAtlas arithmetic.",
        ),
        example(
          "Putting the targets next to the papers",
          "India’s 8-year computing target spans 50 to 1,000 physical qubits, a factor of 1,000 ÷ 50 = 20 between the ends of the range.",
          "The Zuchongzhi 3.0 paper reports 105 qubits. But as the fidelity example above showed, qubit count alone is not a measure of usefulness, and the mission backgrounder states counts, not error rates.",
          "India’s satellite target is 2,000 km between two ground stations within India. The Micius intercontinental link spanned about 7,600 km, 3.8 times further, but used a trusted satellite relay between continents. The two goals are different engineering problems, so the distances are not a scoreboard.",
        ),
        callout("What this does not mean", "A stated target is a plan, not a result. The backgrounder lists what the mission aims to deliver by stated years; it is not a report that those things exist. For what has been announced since, see the India lesson, which keeps its own dated sources."),
      ],
    },
    {
      id: "others",
      heading: "Others in brief: the European Union and the United Kingdom",
      blocks: [
        p("Many other countries and blocs have quantum programmes. Two are summarised here because their official pages state clear figures."),
        h3("European Union: the Quantum Technologies Flagship"),
        p("The European Commission’s page on the Quantum Technologies Flagship says it was launched in 2018, following the 2016 Quantum Manifesto, to support researchers over 10 years with an expected budget of €1 billion from the EU. It describes a ramp-up phase from 2018 to 2022 with €152 million, 24 projects and over 1,600 researchers, and a Horizon Europe phase with a total budget of over €400 million and more than twenty new projects. The Commission says over 2,000 European quantum experts contributed to the Flagship’s Strategic Research Agenda."),
        h3("United Kingdom: the National Quantum Strategy"),
        p("The UK Department for Science, Innovation and Technology published its National Quantum Strategy on 15 March 2023, describing it as a 10-year vision. The strategy’s text sets out a ten-year £2.5 billion quantum research and innovation programme from 2024 to 2034 and says the programme will aim to generate an additional £1 billion of private investment. It notes that this follows a £1 billion investment in research and development from 2014 under the earlier national programme. The government page records that the strategy’s missions were published on 22 November 2023."),
        example(
          "Per-year figures for the EU and UK",
          "EU Flagship: €1,000 million ÷ 10 years = €100 million per year on average.",
          "Ramp-up phase: €152 million ÷ 24 projects ≈ €6.3 million per project, over five years (2018–2022), so about €30.4 million per year.",
          "Ramp-up plus Horizon Europe phase: 152 + 400 = at least €552 million, or at least 55% of the €1 billion, stated so far on the page.",
          "UK: £2,500 million ÷ 10 years = £250 million per year, 2.5 times the earlier programme’s £1,000 million ÷ 10 = £100 million per year.",
          "The private-investment aim of £1 billion is 40% of the public £2.5 billion. It is an aim, not money already committed. QuantumAtlas arithmetic.",
        ),
        callout("Programmes inside programmes", "The EU Flagship is not the whole of European quantum spending. The Commission’s figure is the EU’s own contribution to the Flagship. Any national programme that a member country runs with its own money sits outside that €1 billion, and adding such programmes would need each government’s own figures, which this lesson does not attempt."),
      ],
    },
    {
      id: "comparison",
      heading: "The budget table, and why it is not a ranking",
      blocks: [
        p("Here is every budget figure from this lesson in one place, each in its own currency and with its period, kind and scope. Read the columns before the numbers."),
        table(
          ["Programme", "Stated figure", "Period", "Kind", "What it covers", "Source"],
          [
            ["US federal QIS R&D", "$1,036 million (FY2023)", "One fiscal year", "Actual expenditure", "All federal agencies’ reported quantum R&D", "NQI Supplement, Dec 2024"],
            ["US NQI Act, three lines", "Up to $255 million per year", "FY2019–FY2023", "Authorisation ceiling", "NIST, NSF centres, DOE centres", "15 U.S.C. ch. 114"],
            ["DARPA QBI", "Up to $316 million per company", "From mid-2024; goal year 2033", "Award ceiling", "One test programme", "DARPA QBI page"],
            ["China", "No official figure found for this lesson", "—", "—", "—", "—"],
            ["India NQM", "₹6,003.65 crore", "2023–24 to 2030–31 (8 years)", "Mission budget allocation", "The National Quantum Mission", "PIB backgrounder, Mar 2025"],
            ["EU Quantum Flagship", "€1 billion (expected)", "10 years from 2018", "Expected EU budget", "The Flagship only, not member states", "European Commission page"],
            ["UK", "£2.5 billion", "2024–2034", "Programme commitment", "The national quantum programme", "UK National Quantum Strategy"],
          ],
          "Figures exactly as stated by each source. Per-year averages are in the examples above. The table is ordered as the lesson is, not by size."
        ),
        table(
          ["Programme", "Average per year, own currency"],
          [
            ["US federal QIS R&D, FY2019–FY2023 actual", "$814.8 million"],
            ["India NQM, even split", "₹750.46 crore"],
            ["EU Flagship, even split", "€100 million"],
            ["UK programme 2024–2034, even split", "£250 million"],
          ],
          "Averages computed for this site. They still cannot be compared row against row, for the reasons below."
        ),
        h3("Four reasons the rows do not line up"),
        ol(
          "Different kinds of number. The US row is money actually spent; the India, EU and UK rows are allocations or commitments for future years. A promise and a receipt are different things.",
          "Different scope. The US total gathers quantum work across many agencies, including programmes that existed long before 2018. The India, EU and UK figures cover one named programme each. Other quantum spending in those places is outside their rows.",
          "Different periods. One fiscal year, eight financial years and ten calendar years cannot be compared without dividing, and even then early and late years of a programme differ.",
          "Different currencies and costs. Converting at an exchange rate ignores how much a researcher’s salary or a cryostat costs in each country, and the rate itself moves.",
        ),
        example(
          "How much a currency move changes a comparison",
          "Take two budgets that are exactly equal on the day you convert them: 100 and 100 in a common currency.",
          "Now let the exchange rate move 10% in one direction for one of them: it becomes 100 × 1.1 = 110. Had it moved 10% the other way, it would be 100 ÷ 1.1 = 90.9.",
          "Depending on the day, the same pair of budgets could show one as 10% larger or about 9% smaller than the other. The spread between those two outcomes, 110 against 90.9, is about 21%.",
          "Exchange rates between major currencies can move by that much over a few years. Illustrative numbers computed for this site.",
        ),
        callout("The fair way to use this table", "Use it to see what each government has committed to, in its own terms. Do not use it to say which country is “ahead”. A cheaper country can do more research per unit of currency, a programme counted narrowly looks smaller than one counted broadly, and money is only one input. People, equipment, long-term stability and international collaboration all matter, and none of them shows up in a single column."),
      ],
    },
    {
      id: "reading-headlines",
      heading: "Reading the next headline: a checklist and common questions",
      blocks: [
        ol(
          "Find the source. Is the number from a government page, a research paper, a company release or a market-research firm? Only the first two were used in this lesson.",
          "Write it as amount, currency, period, kind and scope before comparing it with anything.",
          "For an experiment, ask what task was run. A record on random circuit sampling is not a record on chemistry or code-breaking.",
          "Look for error rates next to qubit counts.",
          "Check the author list. Many headline results have authors from several countries.",
          "Label forecasts. A market-size forecast or a “by 2033” expectation belongs to whoever made it.",
        ),
        h3("Is any country ahead?"),
        p("This lesson does not say, because the measures disagree and none captures usefulness. The US has the longest published record of actual spending among the sources used here, Chinese labs have published experiments their authors describe as new benchmarks, and India has a time-bound mission with explicit targets. Each is a different kind of fact."),
        h3("Can quantum computers break today’s encryption yet?"),
        p("No device described in the sources for this lesson claims to. The lesson Post-Quantum Cryptography Explained Simply explains the threat and the new standards designed to resist it."),
        h3("Does a national mission mean a country will build a quantum computer by a certain date?"),
        p("It means the government has set that as a goal and allocated money. Targets are plans. DARPA’s own release, for example, says it is unclear which teams or approaches will reach utility scale."),
        h3("Where do startups fit in?"),
        p("QBI’s performers are companies, from long-established firms such as IBM to much younger ones. The lesson Quantum Startups Explained covers how they are funded and how to read their claims."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["The US reported $690 million of QIS R&D in FY2020 and $851 million in FY2021. What was the percentage growth?", "(851 − 690) ÷ 690 = 161 ÷ 690 = 0.233, so about 23.3%."],
          ["The NQI Act allows NSF between 2 and 5 centres at up to $10 million each per year. What range of yearly ceilings does that give for the NSF line?", "Minimum: 2 × 10 = $20 million per year. Maximum: 5 × 10 = $50 million per year. These are ceilings, not spending."],
          ["A headline says “US Act gives $1.275 billion to quantum”. What is wrong with it?", "$1.275 billion is the most the three Act lines could reach over five years if every centre got its maximum: (125 + 50 + 80) × 5. It is an authorisation ceiling, not money given, and it is not the total spent, which the government reports as $4,074 million over FY2019–FY2023."],
          ["What is the most one company could be awarded across DARPA QBI’s three stages, and how many such maximum awards would match $1,036 million?", "1 + 15 + 300 = $316 million. 1,036 ÷ 316 = 3.3, so a little over three companies’ full ceilings. Ceilings are not actual awards."],
          ["Convert ₹6,003.65 crore into rupees and into an even per-year figure over 2023–24 to 2030–31.", "1 crore = 10⁷, so the total is 6,003.65 × 10⁷ = ₹60,036,500,000. Eight financial years: 6,003.65 ÷ 8 = ₹750.46 crore per year, about ₹7.5 billion. Real yearly amounts will not be even."],
          ["In the Micius video conference, a 128-bit seed was refreshed every second for 75 minutes. How much key is that, and how does it compare with the paper’s figure?", "75 × 60 = 4,500 seeds; 4,500 × 128 = 576,000 bits = 72,000 bytes = 72 kB. The paper reports about 70 kB, which matches to within rounding."],
          ["Zuchongzhi 3.0’s authors report a two-qubit fidelity of 99.62%. In a simple model with independent errors, what is the chance that 500 two-qubit gates all succeed?", "0.9962^500 = 0.149, about 15%. With 1,000 gates it drops to about 2%. This is why error rates matter as much as qubit counts."],
          ["Why does the satellite in the 2018 intercontinental experiment count as a trusted relay, and why does that matter?", "The satellite held a key with each ground station and combined them, so it knew both keys. Security then depends on trusting the satellite, not only on physics. It is a step towards long-distance networks, not an end-to-end quantum internet."],
          ["The UK programme is £2.5 billion over 2024–2034 and the earlier one was £1 billion from 2014. Compare them per year.", "£2,500 million ÷ 10 = £250 million per year; £1,000 million ÷ 10 = £100 million per year. The new programme is 2.5 times larger per year, in nominal pounds."],
          ["Give two reasons the US FY2023 figure and India’s mission budget should not be compared directly, even per year.", "Any two of: the US figure is actual spending while India’s is a future allocation; the US figure covers quantum R&D across many agencies while India’s covers one mission; the periods differ (one fiscal year versus eight financial years); currencies and local costs differ, and exchange rates move."],
          ["Two equal budgets are converted on a day when one currency then moves 10%. What range of apparent differences can result?", "One budget can appear as 100 × 1.1 = 110 or 100 ÷ 1.1 = 90.9 relative to the other’s 100: from 10% larger to about 9% smaller, a spread of about 21% between the two outcomes."],
          ["Name one concrete example from this lesson that shows quantum research crossing borders.", "Either: the 2018 Micius intercontinental paper, with 13 affiliations in China and Austria and a ground station in Graz; or DARPA’s US test programme, whose Stage C includes Diraq, based in Sydney, Australia."],
        ),
      ],
    },
  ],
  refs: [
    { title: "About the National Quantum Initiative", url: "https://www.quantum.gov/about/", publisher: "National Quantum Coordination Office, quantum.gov", note: "Opened 23 December 2026. Checked: the Initiative was established by the National Quantum Initiative Act in 2018 and amended by the FY2022 NDAA and the CHIPS and Science Act of 2022; the Act created the National Quantum Coordination Office; coordination runs through two NSTC subcommittees (QIS, and economic and security implications); NSF and DOE were called on to establish centres; the page refers to 14 National QIS Centers." },
    { title: "15 U.S.C. Chapter 114 — National Quantum Initiative (2019 edition)", url: "https://www.govinfo.gov/content/pkg/USCODE-2019-title15/html/USCODE-2019-title15-chap114.htm", publisher: "US Government Publishing Office, United States Code", note: "Opened 23 December 2026. Checked: Pub. L. 115–368, 21 December 2018; NIST up to $80,000,000 for each of fiscal years 2019 through 2023; NSF at least 2 and not more than 5 Multidisciplinary Centers for Quantum Research and Education, up to $10,000,000 per centre per year, five-year periods; DOE at least 2 and not more than 5 National QIS Research Centers, up to $25,000,000 per centre per year, five-year periods." },
    { title: "National Quantum Initiative Supplement to the President’s FY 2025 Budget", url: "https://bidenwhitehouse.archives.gov/wp-content/uploads/2025/01/NQI-Annual-Report-FY2025.pdf", publisher: "NSTC Subcommittee on Quantum Information Science (December 2024)", note: "Opened 23 December 2026 (full PDF, executive summary and Figure 2.1 caption). Checked: US federal QIS R&D of $456M (FY2019), $690M (FY2020), $851M (FY2021), $1,041M (FY2022), $1,036M (FY2023) actual; $1,006M for FY2024, called enacted in the summary and estimated in the figure caption; $998M FY2025 request; the caption’s statement that the NQI portion is on top of baseline QIS budgets." },
    { title: "Quantum Benchmarking Initiative (QBI)", url: "https://www.darpa.mil/research/programs/quantum-benchmarking-initiative", publisher: "DARPA", note: "Opened 23 December 2026. Checked: goal of determining whether an industrially useful quantum computer can be built by 2033; utility-scale defined as computational value exceeding cost; Stage A up to $1M, Stage B up to $15M, Stage C up to $300M per performer; launch in mid-2024; over 20 organisations evaluated; 15 active companies (2 in Stage A, 7 in Stage B, 6 in Stage C) current as of 8 October 2026; QBI described as unbiased third-party verification and validation." },
    { title: "Four more teams enter Quantum Benchmarking Initiative final stage", url: "https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage", publisher: "DARPA news release, 7 October 2026", note: "Opened 23 December 2026. Checked: Atom Computing (Boulder), Diraq (Sydney, Australia), IBM and IonQ entered Stage C, joining Microsoft and PsiQuantum for six in total; Stage B lasted a year; a DARPA official’s quoted expectation that someone will build a utility-scale quantum computer by 2033 and that it is unclear which approaches will get there. No funding amounts are given." },
    { title: "National Quantum Mission: India’s Quantum Leap", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025318521601.pdf", publisher: "Press Information Bureau, Ministry of Science and Technology, Government of India (17 March 2025)", note: "Opened 23 December 2026. Checked: Cabinet approval on 19 April 2023 with a budget allocation of ₹6,003.65 crore for 2023–24 to 2030–31; computing targets of 20–50, 50–100 and 50–1,000 physical qubits in 3, 5 and 8 years; 2,000 km satellite and inter-city QKD targets; 2–3 node network; sensor and clock targets (1 fT/√Hz, better than 1 pT/√Hz, better than 100 nm/s², 10⁻¹⁹); the four domains; hosts IISc Bengaluru, IIT Madras with C-DoT, IIT Bombay, IIT Delhi; 152 researchers, 43 institutions, 14 technical groups, 17 states and 2 union territories." },
    { title: "Satellite-relayed intercontinental quantum network", url: "https://arxiv.org/abs/1801.04418", publisher: "S.-K. Liao et al., Phys. Rev. Lett. 120, 030501 (2018), arXiv:1801.04418", note: "Opened 23 December 2026, abstract page and full text (arxiv.org/pdf/1801.04418). Abstract: 36 authors; QKD between Micius and Xinglong, Nanshan and Graz at about a kHz rate per pass; trusted-relay key sharing between China and Europe about 7,600 km apart; image transfers and a videoconference. Full text: 5.34 kB and 4.9 kB images using about 10 kB of a 100 kB key; 75-minute videoconference on 29 September 2017 with AES-128 seeds refreshed every second, about 2 GB sent using about 70 kB of key; passes of about 300 s; 13 affiliations in China and Austria." },
    { title: "Establishing a New Benchmark in Quantum Computational Advantage with 105-qubit Zuchongzhi 3.0 Processor", url: "https://arxiv.org/abs/2412.11924", publisher: "arXiv:2412.11924 (posted 16 December 2024)", note: "Opened 23 December 2026 (abstract). Checked: 105 qubits; 99.90% single-qubit, 99.62% two-qubit and 99.18% readout fidelity; 83-qubit, 32-cycle random circuit sampling with one million samples in a few hundred seconds; authors’ estimate of about 6.4 × 10⁹ years on Frontier; classical cost six orders of magnitude beyond Google’s SYC-67 and SYC-70." },
    { title: "Quantum Technologies Flagship", url: "https://digital-strategy.ec.europa.eu/en/policies/quantum-technologies-flagship", publisher: "European Commission, Shaping Europe’s digital future", note: "Opened 23 December 2026. Checked: launched in 2018 after the 2016 Quantum Manifesto; support over 10 years with an expected EU budget of €1 billion; ramp-up phase 2018–2022 with €152 million, 24 projects and over 1,600 researchers; Horizon Europe phase with over €400 million and more than twenty projects; over 2,000 experts contributed to the Strategic Research Agenda." },
    { title: "National Quantum Strategy (accessible webpage)", url: "https://www.gov.uk/government/publications/national-quantum-strategy/national-quantum-strategy-accessible-webpage", publisher: "UK Department for Science, Innovation and Technology", note: "Opened 23 December 2026, together with the publication page (gov.uk/government/publications/national-quantum-strategy). Checked: published 15 March 2023 as a 10-year vision; a ten-year £2.5 billion quantum research and innovation programme from 2024 to 2034; aim of an additional £1 billion of private investment; £1 billion invested in R&D from 2014 under the earlier programme; missions published 22 November 2023." },
  ],
};
