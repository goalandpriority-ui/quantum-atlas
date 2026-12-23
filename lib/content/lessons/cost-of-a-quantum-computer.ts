import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const costQcLesson: Lesson = {
  slug: "cost-of-a-quantum-computer",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "How Much Does a Quantum Computer Cost?",
  seoTitle: "How Much Does a Quantum Computer Cost? Official System Prices, Cloud Prices per Minute and per Shot, and a Buy-or-Rent Sketch",
  description:
    "What a quantum computer costs, using only official figures: four European public procurements (EUR 8.5 million to EUR 25 million), a company’s USD 22 million deal and a USD 900,000 processor kit, IBM’s cloud plans ($96, $72 and $48 per minute, plus a free plan), Amazon Braket’s per-task and per-shot prices, and a buy-versus-rent calculation with every step shown.",
  intro: [
    "There is no price tag on a quantum computer the way there is on a laptop. Most machines are sold through contracts that are never published, and the few figures that are public cover very different things: a whole system with installation and support, two systems in one deal, or only the chip and its wiring. This page collects figures from official pages that I opened, says exactly what each one covers, and works through the arithmetic so you can see what the numbers do and do not tell you.",
    "The page has three parts. The first looks at buying: four public procurements by the European High Performance Computing Joint Undertaking, a deal announced by IonQ, and the launch price of Rigetti’s Novera processor kit. The second looks at renting time through the cloud, using IBM’s published plans and Amazon Braket’s published prices, including how the time you pay for is measured. The third compares the two, with an ownership sketch whose assumptions are clearly marked as mine.",
    "Every price here is the source’s own figure, in the source’s own currency, at the date of the source. I do not convert euros to dollars, because exchange rates move and none of the sources gives one. Read each figure as a snapshot, and check the source before you budget.",
  ],
  youWillLearn: [
    "What official procurement pages say four quantum computers cost, and what each total includes.",
    "Why a headline price and a price per qubit can mislead, shown with real figures.",
    "What IBM lists for cloud access, and how its free plan, Pay-As-You-Go, Flex and Premium compare in yearly cost.",
    "How IBM measures the processor time you pay for, and how to estimate a job’s time from the number of shots.",
    "How Amazon Braket’s per-task and per-shot prices work, and why splitting shots into many tasks costs more.",
    "Why error rates matter as much as price when comparing machines.",
    "How to sketch the cost of owning a machine per minute actually used, and why utilisation decides buy versus rent.",
  ],
  prerequisites: [{ slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" }],
  next: [
    { slug: "why-quantum-computers-must-be-so-cold", title: "Why Quantum Computers Must Be So Cold" },
    { slug: "the-global-quantum-race-us-china-india", title: "The US, China and India in the Quantum Race" },
    { slug: "quantum-startups-explained", title: "Quantum Startups, Explained" },
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site; every product, quotient, break-even point, share and probability was checked in NumPy 2.5.3. There are no circuit widgets or code listings on this page. Each reference below was opened on 23 December 2026, and the note on each says what was checked there. Prices, procurement totals and deal values are the sources’ own figures, in their own currencies, at the date of each source; hardware figures such as qubit counts are the reported values at the date of the source. Numbers chosen by me for illustration, such as running costs and utilisation in the ownership sketch, are labelled as illustrations.",
  sections: [
    {
      id: "range",
      heading: "The short answer: what official pages actually disclose",
      blocks: [
        p("A good way to start is with the figures that organisations have put on their own official pages. They are few, but they are firm: each one is a total that a public body or a company chose to publish, with a date. Here are the six I found and opened, in date order."),
        table(
          ["Date", "What was bought or launched", "Figure on the official page", "What the figure covers"],
          [
            ["6 December 2023", "Rigetti Novera processor kit (a 9-qubit chip and a 5-qubit test chip)", "Starting at USD 900,000", "Only the hardware that sits below the coldest plate of a refrigerator; the buyer integrates it with a refrigerator and control system"],
            ["10 July 2024", "EuroQCS-Poland, a trapped-ion machine from AQT with 20-plus qubits", "EUR 12.28 million total acquisition cost", "The system for the Poznan Supercomputing and Networking Center; installation from mid-2025"],
            ["26 September 2024", "Lucy, a photonic machine from Quandela and attocube with 12 physical qubits", "Around EUR 8.5 million total", "The system for France’s national computing centre TGCC; installation from 2025"],
            ["15 October 2024", "Euro-Q-Exa, two superconducting systems from IQM (54 qubits, then 150 qubits)", "EUR 25 million for the two systems", "Both systems, hosted at the Leibniz Supercomputing Centre and integrated with its supercomputers"],
            ["28 January 2025", "MareNostrum Ona, a quantum annealer from Qilimanjaro with at least 10 qubits", "EUR 8.5 million total acquisition cost", "The system for the Barcelona Supercomputing Center; installation from 2025"],
            ["25 April 2025", "IonQ and the utility EPB in Chattanooga", "USD 22 million deal (headline figure)", "An IonQ Forte Enterprise machine shared by both companies, a local IonQ office, training, and joint work on energy-grid algorithms"],
          ],
          "Figures as stated on the official pages: the EuroHPC Joint Undertaking’s procurement announcements, IonQ’s investor-relations release and Rigetti’s investor-relations release. Currencies as the pages give them; not converted."
        ),
        p("So the honest short answer is this. A processor kit, without the refrigerator and electronics needed to run it, was offered from about USD 900,000 at launch. Complete machines bought by public supercomputing centres in Europe have published totals between EUR 8.5 million and EUR 25 million. A company deal that bundles a machine with an office, training and joint research was announced at USD 22 million."),
        p("A few simple statistics on the four European totals give a feel for the middle of that range. The four totals are 8.5, 8.5, 12.28 and 25 million euros. They add up to EUR 54.28 million. Their average is 54.28 ÷ 4 = EUR 13.57 million. Their median, the middle value, is the average of the two middle numbers when sorted: (8.5 + 12.28) ÷ 2 = EUR 10.39 million. The average is higher than the median because one large total, Euro-Q-Exa, pulls it up, and Euro-Q-Exa is two machines, not one."),
        callout("What this does not mean", "Four procurements are not a market survey. They were bought by one public body under its own rules, with installation, integration and maintenance written into each contract in ways the pages do not fully spell out. They tell you the order of magnitude of a complete machine for a national computing centre, not what the next buyer will pay."),
      ],
    },
    {
      id: "covers",
      heading: "What a headline figure covers, and why price per qubit misleads",
      blocks: [
        p("Each figure in the table covers something different, and this matters more than the size of the number. Three questions sort them out."),
        ol(
          "Is it one machine or several? Euro-Q-Exa’s EUR 25 million buys two systems, a 54-qubit machine in the second half of 2025 and a 150-qubit machine by the end of 2026, according to the EuroHPC page.",
          "Is it a whole machine or a part? Rigetti’s release says the Novera includes all the hardware below the mixing chamber plate of a dilution refrigerator, and that it is designed to be integrated with commercially available refrigerators and control systems. The refrigerator and control electronics are not in the USD 900,000.",
          "What else is bundled? IonQ’s release puts the USD 22 million in its headline, and the body describes a shared machine, a new local office for support and training, and joint algorithm work. The release gives no breakdown, so you cannot tell how much of the 22 million is hardware."
        ),
        p("A dilution refrigerator is the cooling system that superconducting chips run in, and the mixing chamber plate is the part from which, in Rigetti’s description, a tower hangs down carrying cables and cooling to the chips. How such refrigerators work, and why the chips need them, is explained in Cryogenics and Dilution Refrigerators and in Why Quantum Computers Must Be So Cold. Here the point is only about money: a kit that stops at that plate leaves the buyer to supply the refrigerator and the electronics."),
        h3("Dividing by the number of qubits"),
        p("It is tempting to divide a price by the number of qubits and call the result the cost per qubit. Here is that arithmetic for two of the procurements, done honestly, followed by the reasons not to trust it."),
        example(
          "Euro-Q-Exa: price per qubit",
          "The EuroHPC page gives EUR 25 million for two systems, of 54 and 150 qubits.",
          "Total qubits across both systems: 54 + 150 = 204.",
          "Price per qubit: 25,000,000 ÷ 204 = about EUR 122,549.",
          "But the 54-qubit machine is delivered first and the 150-qubit machine later, so at no moment does the buyer have 204 qubits in one computer. Counting only the larger machine gives 25,000,000 ÷ 150 = about EUR 166,667 per qubit, and that wrongly charges the first machine to the second."
        ),
        example(
          "Lucy: price per qubit",
          "The EuroHPC page gives around EUR 8.5 million for a photonic machine with 12 physical qubits.",
          "Price per qubit: 8,500,000 ÷ 12 = about EUR 708,333.",
          "This is almost six times the Euro-Q-Exa figure (708,333 ÷ 122,549 = 5.8). That does not mean photonic qubits are six times dearer in any useful sense, for the reasons listed below."
        ),
        ul(
          "Qubits are not the same unit across technologies. A photonic qubit, a trapped-ion qubit, a superconducting qubit and an annealer’s qubit are built differently, connected differently and used differently. EuroHPC describes MareNostrum Ona as an analogue quantum computer in the form of an annealer, unlike the digital machines in the table, so its qubits cannot be compared one for one with theirs.",
          "Qubit quality differs. Two machines with the same count can have very different error rates, and the section on quality below shows how much that changes what a machine can run.",
          "The contracts cover different things: installation dates, integration with a supercomputer, maintenance and support are bundled in ways the pages do not itemise.",
          "A phrase like ‘20-plus qubits’ gives only a lower bound. For EuroQCS-Poland, 12,280,000 ÷ 20 = EUR 614,000 is an upper limit on the price per qubit; with more qubits the figure would be lower."
        ),
        callout("Not a ranking", "None of these divisions ranks vendors or technologies. They are shown so you can see why a single ‘price per qubit’ figure, which often appears in headlines, cannot carry the weight people put on it."),
      ],
    },
    {
      id: "where",
      heading: "Where the money goes inside a machine",
      blocks: [
        p("The pages I opened do not itemise any machine’s cost. They do tell you what the parts are, and that is enough to see why a complete machine costs far more than a chip."),
        table(
          ["Part", "What the official pages say about it"],
          [
            ["The processor chip", "Rigetti’s Novera contains a 9-qubit chip arranged as a 3 × 3 grid, plus a separate 5-qubit chip for testing single-qubit operations."],
            ["Hardware at the bottom of the refrigerator", "The Novera also includes a mounting puck with circuit boards, a tower that carries cables and cooling down to the chips, shields against infrared light and stray magnetic fields, and a signal chain of isolators, filters and optional amplifiers."],
            ["The refrigerator and control electronics", "Not included in the Novera; the release says it is designed to be integrated with commercially available refrigerators and control systems."],
            ["Integration with a computing centre", "Euro-Q-Exa will be integrated into the Leibniz Supercomputing Centre’s supercomputer architecture, including SuperMUC-NG; each EuroHPC page also gives an installation start in 2025, so installation is part of the purchase."],
            ["Servicing and maintenance", "IBM’s On-Prem plan is described as a dedicated system that is serviced and maintained by IBM Quantum, with the price given only on request."],
            ["People and training", "IonQ’s deal with EPB includes a local office for support and training."],
          ],
          "What each part is, as described on the official pages listed in the references. None of these pages gives a separate price for any part except the Novera kit as a whole."
        ),
        p("Read the table from top to bottom. The chip is a small object; around it sits a stack of cold hardware, a refrigerator, racks of electronics, a connection to a classical computing centre, and people to keep it running. Only the first two rows are in the Novera’s USD 900,000. The complete European machines, which include delivery, installation and integration, have published totals roughly 9 to 28 times that figure (8.5 million and 25 million against 0.9 million), although the currencies differ and the machines are different designs, so this is a rough sense of scale only."),
        p("Different technologies need different supporting equipment; the lesson Why Quantum Computers Must Be So Cold explains which need extreme cold. None of the pages I opened gives a price for a refrigerator, a laser system or a rack of control electronics, so I give none."),
        callout("A note on running costs", "A purchase price is paid once; a machine also has to be powered, cooled, calibrated, repaired and staffed every year. The official pages I opened mention maintenance and support as part of contracts but give no yearly figure. The ownership sketch later on this page therefore uses running costs that I chose as illustrations, and says so."),
      ],
    },
    {
      id: "who-pays",
      heading: "Who pays: shared machines and public money",
      blocks: [
        p("Most of the complete machines in the first table were not bought by a single company for its own use. They were bought by a public body, the EuroHPC Joint Undertaking, together with national governments, and placed in national supercomputing centres so that many researchers can use them. The pages state how the cost is split."),
        table(
          ["Machine", "Total", "Who pays, per the official page", "Each half (my arithmetic)"],
          [
            ["EuroQCS-Poland", "EUR 12.28 million", "EuroHPC JU 50%, Poland’s Ministry of Digital Affairs 50%", "12.28 ÷ 2 = EUR 6.14 million each"],
            ["Lucy (France)", "Around EUR 8.5 million", "EuroHPC JU 50%, France 50%", "8.5 ÷ 2 = EUR 4.25 million each"],
            ["MareNostrum Ona (Spain)", "EUR 8.5 million", "EuroHPC JU 50%, Spain’s Ministry for Digital Transformation and the Civil Service 50%", "EUR 4.25 million each"],
            ["Euro-Q-Exa (Germany)", "EUR 25 million", "Co-funded by EuroHPC JU, Germany’s federal research ministry and the Bavarian science ministry", "The page gives no split, so I give none"],
          ],
          "Cost shares as stated on the EuroHPC pages. The halves are my arithmetic from the stated percentages."
        ),
        p("The pages also say who owns the result. Euro-Q-Exa, EuroQCS-Poland and MareNostrum Ona are each described as owned by the EuroHPC Joint Undertaking and hosted by a national centre. This sharing is part of why the purchase figures, while large, are spread over many users."),
        p("Governments elsewhere fund quantum work too, mostly through multi-year programmes that pay for research, people and laboratories rather than one machine. Those programme budgets are covered, from official pages, in The US, China and India in the Quantum Race, and India’s programme in detail in India’s National Quantum Mission Explained. A programme budget is not a machine price, so I keep the two apart on this page. How private companies raise money for hardware is covered in Quantum Startups, Explained."),
      ],
    },
    {
      id: "ibm-plans",
      heading: "Renting time: what IBM lists",
      blocks: [
        p("Most people who run programs on real quantum hardware never buy a machine. They rent processor time through the cloud. IBM’s Quantum pricing page lists five plans."),
        table(
          ["Plan", "Listed price", "Minimum or allowance", "Terms on the page"],
          [
            ["Open", "Free", "Up to 10 minutes of runtime per month", "Active users may be eligible to request more time"],
            ["Pay-As-You-Go", "Starts at USD 96 per minute", "1-second minimum purchase", "Billed per second of usage"],
            ["Flex", "Starts at USD 72 per minute", "400-minute minimum purchase", "Prepaid; requires a contract"],
            ["Premium", "Starts at USD 48 per minute", "5,200-minute minimum purchase", "Subscription on a rolling window; requires a contract"],
            ["On-Prem", "Contact for a quote", "Not stated", "A dedicated system serviced and maintained by IBM Quantum"],
          ],
          "From IBM’s pricing page as opened on 23 December 2026. Flex and Premium are ‘starting’ prices, so the final price under contract is not stated."
        ),
        p("The prices are per minute of quantum processor time, not per minute of your own time. Writing and testing a program on your laptop costs nothing; you pay only while the processor is busy with your job. The arithmetic below turns the listed prices into amounts. It is mine, not IBM’s."),
        math(
          [
            "Pay-As-You-Go per second = 96 ÷ 60 = 1.60 dollars",
            "Flex minimum = 400 × 72 = 28,800 dollars",
            "Premium minimum = 5,200 × 48 = 249,600 dollars",
          ],
          "Yearly or per-second amounts from IBM’s listed starting prices. Checked in NumPy."
        ),
        p("Notice the shape. A bigger commitment brings a lower price per minute, from 96 to 72 to 48 dollars, but you must commit to more minutes. Premium’s minimum is 13 times Flex’s in minutes (5,200 ÷ 400 = 13) at two-thirds of the price per minute (48 ÷ 72 = 0.667)."),
        h3("When does Flex beat Pay-As-You-Go?"),
        example(
          "The Flex break-even point",
          "Flex costs at least USD 28,800 for 400 minutes, paid up front. Pay-As-You-Go costs USD 96 for each minute you actually use.",
          "Pay-As-You-Go reaches 28,800 dollars at 28,800 ÷ 96 = 300 minutes.",
          "So if you will use fewer than 300 minutes in the year, Pay-As-You-Go is cheaper; above 300 minutes, the prepaid Flex block is cheaper, provided you really use the minutes.",
          "At the full 400 minutes, Pay-As-You-Go would cost 400 × 96 = USD 38,400, so Flex saves 38,400 − 28,800 = USD 9,600, which is 25% of the Pay-As-You-Go cost."
        ),
        p("IBM’s plans documentation gives a matching rule of thumb in words: it recommends Flex if you expect at least 400 minutes in the next year and suggests Pay-As-You-Go below that. My break-even of 300 minutes is lower because it treats the 400-minute block as bought and partly unused; IBM’s rule simply describes who each plan suits."),
        h3("When does Premium beat Flex?"),
        p("The same method works one step up. Premium’s minimum of USD 249,600 buys 5,200 minutes. At the Flex starting price, 249,600 dollars buys 249,600 ÷ 72 = about 3,467 minutes. So if you need more than about 3,467 minutes a year, Premium’s minimum package costs less than buying the same minutes on Flex, at starting prices. The plans documentation instead suggests considering Premium above 10,000 minutes, and Premium also includes features that Flex does not, so the price comparison is only one part of the decision."),
      ],
    },
    {
      id: "ibm-metering",
      heading: "What you actually pay for: how IBM measures processor time",
      blocks: [
        p("A price per minute is only useful if you know how many minutes your work uses. IBM’s documentation is specific about this."),
        ul(
          "All plans count usage in resource units. For standard processor workloads, one resource unit equals one minute of processor time.",
          "Processor time means the time the processor is locked to run your work. In a session, the whole time the session is active counts, including the classical processing in between, because the processor is reserved for you. In batch mode and for single jobs, classical pre-processing does not count.",
          "Jobs that fail because of a system error report zero usage. Jobs that you cancel, or that fail because of your own mistake, are charged for the time used up to that point.",
          "On the Flex, Premium and On-Prem plans, a ‘dry run’ reports the resource units a job would use on a real processor, without charging for it.",
          "The Open plan’s allowance is the equivalent of up to 10 minutes per rolling 28-day window, and Open plan instances can only be created in IBM’s us-east region."
        ),
        p("One small difference between IBM’s two pages is worth noting. The pricing page says the Open plan gives up to 10 minutes ‘per month’; the plans documentation says per rolling 28-day window. The documentation is more precise, so I use it for the arithmetic below."),
        h3("Estimating a job’s time from its shots"),
        p("A ‘shot’ is one run of a circuit followed by one measurement. Because quantum results are random, you repeat a circuit many times and count the outcomes. IBM’s page on estimating job run time gives a quick formula for jobs without advanced error mitigation and with the default settings."),
        math(
          ["processor time in seconds ≈ 2 + 0.00035 × (number of executions)"],
          "IBM’s quick estimate. The 2 seconds is a fixed overhead per sub-job; the number of executions is circuits × shots."
        ),
        p("The page explains the parts. The fixed overhead of about 2 seconds covers steps such as loading the job into the control electronics. Each execution then takes the repetition delay (250 microseconds by default on most machines) plus the length of the circuit itself, which the page says is likely between 50 and 100 microseconds for a typical circuit. That is how 0.00035 seconds, or 350 microseconds, per execution arises."),
        table(
          ["Job", "Executions", "Estimated time", "Pay-As-You-Go cost at USD 1.60 per second"],
          [
            ["1 circuit, 1,000 shots", "1,000", "2 + 0.35 = 2.35 s", "2.35 × 1.60 = USD 3.76"],
            ["3 circuits, 3,000 shots each", "9,000", "2 + 3.15 = 5.15 s", "5.15 × 1.60 = USD 8.24"],
            ["10 circuits, 2,000 shots each", "20,000", "2 + 7 = 9 s", "9 × 1.60 = USD 14.40"],
            ["50 circuits, 1,000 shots each", "50,000", "2 + 17.5 = 19.5 s", "19.5 × 1.60 = USD 31.20"],
          ],
          "Estimated with IBM’s quick formula and the listed Pay-As-You-Go starting price. Real usage can differ; the dry run or the usage reported after a job is the true figure."
        ),
        p("Two things stand out. First, small jobs are dominated by the fixed overhead. The shot term equals the 2-second overhead only when 0.00035 × N = 2, that is N = 2 ÷ 0.00035 = about 5,714 executions; below that, more than half the time is overhead. Second, the free allowance goes further than it sounds. Ten minutes is 600 seconds, and 600 ÷ 2.35 = about 255 single-circuit jobs of 1,000 shots each, in every 28-day window."),
        h3("How much does the free plan give in a year?"),
        p("A year has 365 ÷ 28 = about 13.04 windows of 28 days, so the Open plan gives about 13.04 × 10 = 130 minutes of processor time a year. Valued at the Pay-As-You-Go starting price, that is 130 × 96 = USD 12,480 of list-price time. The plans documentation adds that, as of 16 March 2026, active Open plan users could opt in to the equivalent of 180 more minutes over the following 12 months, which would take a year’s total to about 130 + 180 = 310 minutes. For the deeper version of this arithmetic, with a real circuit compiled for a real device, see From Simulator to Real Hardware."),
      ],
    },
    {
      id: "braket",
      heading: "Renting time another way: per task and per shot",
      blocks: [
        p("Amazon Braket, Amazon’s quantum cloud service, prices processor access differently. Instead of a price per minute, its pricing page lists a fee per task (one submitted job) plus a fee per shot, and the per-shot fee depends on the machine. The page lists these on-demand prices."),
        table(
          ["Provider and device (in the page’s order)", "Per task", "Per shot", "One task of 2,000 shots (my arithmetic)"],
          [
            ["AQT IBEX-Q1", "USD 0.30", "USD 0.02350", "0.30 + 2,000 × 0.0235 = USD 47.30"],
            ["IonQ Forte", "USD 0.30", "USD 0.08000", "0.30 + 2,000 × 0.08 = USD 160.30"],
            ["IQM Emerald", "USD 0.30", "USD 0.00160", "0.30 + 2,000 × 0.0016 = USD 3.50"],
            ["IQM Garnet", "USD 0.30", "USD 0.00145", "0.30 + 2,000 × 0.00145 = USD 3.20"],
            ["QuEra Aquila", "USD 0.30", "USD 0.01000", "0.30 + 2,000 × 0.01 = USD 20.30"],
            ["Rigetti Cepheus", "USD 0.30", "USD 0.000425", "0.30 + 2,000 × 0.000425 = USD 1.15"],
          ],
          "Prices from Amazon Braket’s pricing page as opened on 23 December 2026. The 2,000-shot column is my arithmetic, checked in NumPy."
        ),
        callout("Not a ranking", "A lower per-shot price does not make a machine better value. These devices use different technologies and can have different numbers of qubits and different error rates, so they may need different numbers of shots for the same accuracy. Compare on what your experiment needs, not on the last column."),
        p("The pricing page gives its own worked example, which makes a useful self-check: one task of 10,000 shots on Rigetti Cepheus costs 0.30 + 10,000 × 0.000425 = 0.30 + 4.25 = USD 4.55. My calculation gives the same figure. A second example on the page notes that IonQ tasks using error mitigation need at least 2,500 shots, so the smallest such task costs 0.30 + 2,500 × 0.08 = USD 200.30."),
        h3("Why splitting shots costs more"),
        example(
          "Fifty small tasks or one large one?",
          "Suppose you need 5,000 shots on IQM Garnet in total.",
          "As 50 tasks of 100 shots: 50 × 0.30 = USD 15.00 in task fees, plus 5,000 × 0.00145 = USD 7.25 in shot fees. Total USD 22.25.",
          "As 1 task of 5,000 shots: USD 0.30 in task fees, plus the same USD 7.25 in shot fees. Total USD 7.55.",
          "The shots cost the same either way. The difference, USD 14.70, is entirely task fees. If your experiment allows it, send fewer, larger tasks."
        ),
        p("IBM’s formula teaches the same lesson for a different reason: there the fixed cost is the 2-second overhead per sub-job, here the 30-cent fee per task."),
        h3("Reserved time and simulators"),
        p("Braket also lists reserved access, billed by the hour, for example USD 3,000 an hour for IQM Garnet and USD 2,500 an hour for QuEra Aquila. Dividing by 60 gives USD 50 and about USD 41.67 per minute of reservation. These are not directly comparable with IBM’s per-minute prices, because a reservation is a block of time on the whole device, used or not, while IBM charges for the time the processor is locked to your job."),
        p("For practice, the same page lists a classical simulator, SV1, at USD 0.075 per minute, with a free tier of one hour of simulation a month for the first twelve months. Four minutes of simulation therefore costs 4 × 0.075 = USD 0.30 once the free tier is used up, and a full hour would cost 60 × 0.075 = USD 4.50."),
      ],
    },
    {
      id: "quality",
      heading: "Why price alone tells you little: quality matters",
      blocks: [
        p("Two machines with the same price and the same number of qubits can be worth very different amounts, because their qubits make different numbers of mistakes. The key quality number is the error rate per gate: the chance that one operation goes wrong. A simple model shows why it matters so much. If each gate fails independently with probability ε (the Greek letter epsilon), then a circuit of n gates runs without any error with probability"),
        math(["P(no error) = (1 − ε)ⁿ"], "A simplified model: real errors are not always independent, and some errors do not spoil the answer. It shows the shape, not exact figures."),
        table(
          ["Gates in the circuit", "Error-free chance at ε = 0.1%", "Error-free chance at ε = 1%"],
          [
            ["10", "0.990", "0.904"],
            ["100", "0.905", "0.366"],
            ["1,000", "0.368", "0.00004"],
            ["10,000", "0.00005", "about 2 × 10⁻⁴⁴, effectively zero"],
          ],
          "Computed from (1 − ε)ⁿ in NumPy. The two error rates are illustrations chosen for this page, not figures for any named machine."
        ),
        p("Read across the 1,000-gate row. At an error rate of 0.1%, the circuit runs cleanly about 37% of the time. At 1%, it almost never does: 4 times in 100,000. Another way to put it: the error-free chance falls to one half after about 693 gates at 0.1%, but after only about 69 gates at 1%. A tenfold change in error rate means a tenfold change in how big a circuit the machine can usefully run."),
        p("For buyers, this means a price per qubit says nothing about how much useful computation the qubits can do. For cloud users, it means a minute or a shot on one machine is not worth the same as on another. Before comparing prices, ask what error rates the provider reports for the device and how large a circuit your experiment needs. The site’s lessons on noise and error correction go further into what limits circuit size."),
      ],
    },
    {
      id: "own-or-rent",
      heading: "Buy or rent? An ownership sketch",
      blocks: [
        p("To compare owning with renting, you need the cost of owning per minute you actually use. The purchase price alone is not enough, for two reasons: a machine costs money to run every year, and it is not busy every minute. Here is a sketch built from one official figure and two assumptions of my own."),
        ul(
          "Purchase price: EUR 12.28 million, the total acquisition cost of EuroQCS-Poland from the EuroHPC page.",
          "Running cost: my illustration, tried at EUR 0.5 million, 1 million and 2 million a year. No page I opened gives a running cost, so these are not sourced figures; they are there to show how the answer moves.",
          "Lifetime: my illustration of five years.",
          "Utilisation: the share of all minutes in which the machine runs useful work, tried at 100%, 25% and 10%."
        ),
        p("Five years hold 5 × 525,600 = 2,628,000 minutes (ignoring leap days). The cost per used minute is the five-year total divided by the minutes actually used."),
        math(
          [
            "five-year total = purchase + 5 × running cost per year",
            "cost per used minute = five-year total ÷ (utilisation × 2,628,000)",
          ],
          "The ownership sketch. All inputs except the purchase price are illustrations."
        ),
        table(
          ["Running cost per year (illustration)", "Five-year total", "Per minute at 100% use", "At 25% use", "At 10% use"],
          [
            ["EUR 0.5 million", "EUR 14.78 million", "EUR 5.62", "EUR 22.50", "EUR 56.24"],
            ["EUR 1 million", "EUR 17.28 million", "EUR 6.58", "EUR 26.30", "EUR 65.75"],
            ["EUR 2 million", "EUR 22.28 million", "EUR 8.48", "EUR 33.91", "EUR 84.78"],
          ],
          "Computed in NumPy from the EuroHPC purchase figure and my illustrative running costs and utilisation."
        ),
        p("Two lessons come out of the table. First, utilisation moves the answer far more than the running cost does. Going from 100% to 10% use multiplies the cost per used minute by ten; doubling the running cost from 1 to 2 million euros a year raises it by only about 29% (8.48 ÷ 6.58 = 1.29). Second, even the worst case in the table is a cost per minute of tens of euros, not thousands. That sounds cheap next to a cloud price of USD 96 per minute, but the comparison is shaky: the currencies differ, the machines differ, my running costs are guesses, and a shared public machine has costs such as integration and support that the sketch leaves out."),
        h3("Turning a purchase price into cloud minutes"),
        example(
          "How much IBM Pay-As-You-Go time equals the IonQ–EPB deal?",
          "IonQ’s release headlines a USD 22 million deal. IBM’s Pay-As-You-Go starts at USD 96 per minute. Both are in US dollars, so they can be divided directly.",
          "22,000,000 ÷ 96 = about 229,167 minutes.",
          "229,167 ÷ 60 = about 3,819 hours, and 3,819 ÷ 24 = about 159 days.",
          "So the deal’s headline figure equals about 159 days, or 0.44 years, of round-the-clock processor time at IBM’s starting Pay-As-You-Go price.",
          "Caveats: the deal covers an office, training and joint research as well as a machine, and gives no breakdown; IBM’s processors and IonQ’s machine are different technologies; and almost nobody needs a processor running non-stop. The division shows scale, not value."
        ),
        example(
          "And the Novera kit?",
          "Rigetti’s Novera started at USD 900,000.",
          "900,000 ÷ 96 = 9,375 minutes, which is 9,375 ÷ 60 = about 156 hours, or about 6.5 days of continuous processor time at IBM’s starting price.",
          "But the kit still needs a refrigerator, control electronics, a room and people before it can run a single circuit, none of which is in that figure."
        ),
        p("The pattern is clear even with all the caveats. For anyone who wants to learn or run occasional experiments, renting is far cheaper than owning, because rented time is paid for only when used. Owning can make sense for an organisation that will keep a machine busy, has staff to run it, or has reasons that are not about price per minute: control of its own data, training local experts, research on the hardware itself, or sharing one machine across many users, as the European centres do."),
      ],
    },
    {
      id: "scenarios",
      heading: "Four people, four budgets",
      blocks: [
        p("To make the figures concrete, here are four situations and the cheapest sensible route for each. The prices come from the sources above; the choice of route is my reading of them."),
        table(
          ["Who", "What they want", "Sensible route", "Cost from the sources"],
          [
            ["A student", "Learn the ideas and run small circuits", "A simulator on a laptop, then IBM’s Open plan for real hardware", "Free; up to 10 minutes per 28-day window on IBM"],
            ["A developer testing an idea", "A handful of real jobs a month", "Pay-As-You-Go on IBM, or on-demand tasks on Braket", "About USD 3.76 for a 1,000-shot IBM job by the quick formula; USD 1.15 to 160.30 for a 2,000-shot Braket task, depending on device"],
            ["A research group", "Steady use, several hundred minutes a year", "A prepaid block such as IBM Flex", "From USD 28,800 for 400 minutes (starting price, contract required)"],
            ["A national computing centre", "A machine shared by many users", "Buy a system through public procurement", "EUR 8.5 million to EUR 25 million in the four EuroHPC procurements, plus running costs not stated on those pages"],
          ],
          "A summary built from the official pages in the references. None of these is a quotation."
        ),
        p("Nearly every reader of this site is in the first two rows. A classical simulator stores 2ⁿ complex numbers for n qubits, at 16 bytes each in the usual double-precision format, so 30 qubits need 16 × 2³⁰ = about 17.2 gigabytes of memory. That is within reach of a well-equipped workstation, and most learning circuits use far fewer qubits. The lesson Quantum Computers Versus GPUs works through this memory rule in detail."),
        callout("A rule of thumb for beginners", "Do the maths and the circuits on a simulator first: it is free and has no noise, so you can check you understand the ideal answer. Move to real hardware when you want to see noise for yourself, using a free allowance. Pay for processor time only when you have a specific experiment that needs it, and estimate its cost first with the formulas above."),
      ],
    },
    {
      id: "claims",
      heading: "How to read a price claim, and common questions",
      blocks: [
        p("When you meet a headline about what a quantum computer costs, six questions will tell you how much it means."),
        ol(
          "Is it a system, a part, or cloud time? A processor kit, a complete machine and a minute of processor time differ by many orders of magnitude: USD 900,000, EUR 8.5 million and up, and USD 1.60 a second in this lesson’s examples.",
          "Who published it? A figure on a procurement page, a company filing or a provider’s own price list is firmer than an estimate repeated by others.",
          "Is it one machine or several? Euro-Q-Exa’s EUR 25 million is for two systems.",
          "What is bundled in? Installation, integration, maintenance, an office or joint research can all sit inside one headline number.",
          "Is it a starting price? IBM’s Flex and Premium and Rigetti’s Novera were all given as ‘starting’ prices.",
          "What quality does it buy? As the quality section showed, the error rate can matter more than the number of qubits."
        ),
        h3("Can I buy a quantum computer?"),
        p("Organisations do, through contracts. The public examples on this page are a processor kit from USD 900,000 that still needs a refrigerator and electronics, and complete machines for computing centres at EUR 8.5 million to EUR 25 million. IBM also lists an on-premises plan, priced only on request."),
        h3("Is cloud access really free?"),
        p("IBM lists a free Open plan with up to 10 minutes of processor time per 28-day window, according to its documentation. Amazon Braket lists a free tier for its simulators, not its processors, for the first twelve months. Terms change, so check the pages when you sign up."),
        h3("Why does one minute cost USD 96?"),
        p("IBM’s page lists the price but does not explain how it is set, and I found no official breakdown, so I cannot say. What the arithmetic does show is that a minute of processor time covers many runs: by IBM’s quick formula, one minute is enough for about 60 ÷ 2.35 = 25 single-circuit jobs of 1,000 shots each."),
        h3("Will it get cheaper?"),
        p("I do not predict prices. The sources describe prices at their own dates, and none of them gives a forecast."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        p("Each answer shows the arithmetic in words. All results were checked in NumPy."),
        check(
          ["1. IBM’s Pay-As-You-Go starts at USD 96 per minute. What is that per second, and what does a job using 45 seconds of processor time cost?", "Per second: 96 ÷ 60 = USD 1.60. For 45 seconds: 45 × 1.60 = USD 72."],
          ["2. Below how many minutes a year is Pay-As-You-Go cheaper than buying the minimum Flex block?", "The Flex minimum costs 400 × 72 = USD 28,800. Pay-As-You-Go reaches that at 28,800 ÷ 96 = 300 minutes, so below 300 minutes Pay-As-You-Go is cheaper."],
          ["3. What does IBM’s Premium minimum cost at its starting price, and how many Flex minutes would the same money buy?", "Premium: 5,200 × 48 = USD 249,600. At the Flex starting price, 249,600 ÷ 72 = about 3,467 minutes."],
          ["4. By IBM’s quick formula, how long does a job of 3 circuits with 3,000 shots each take, and what does it cost on Pay-As-You-Go?", "Executions: 3 × 3,000 = 9,000. Time: 2 + 0.00035 × 9,000 = 2 + 3.15 = 5.15 seconds. Cost: 5.15 × 1.60 = USD 8.24."],
          ["5. On Amazon Braket, what does one task of 3,000 shots on IQM Garnet cost?", "Task fee USD 0.30 plus 3,000 × 0.00145 = USD 4.35 in shot fees, so USD 4.65 in total."],
          ["6. On Rigetti Cepheus through Braket, compare 10 tasks of 300 shots with 1 task of 3,000 shots.", "Shot fees are the same: 3,000 × 0.000425 = USD 1.275. Ten tasks add 10 × 0.30 = USD 3.00 in task fees, total USD 4.275 (about USD 4.28). One task adds USD 0.30, total USD 1.575 (about USD 1.58). Splitting costs USD 2.70 more, all in task fees."],
          ["7. EuroQCS-Poland’s total acquisition cost is EUR 12.28 million, half from the EuroHPC JU. How much does each side pay?", "12.28 ÷ 2 = EUR 6.14 million each."],
          ["8. Euro-Q-Exa costs EUR 25 million for a 54-qubit and a 150-qubit system. Why is 25,000,000 ÷ 204 a poor ‘price per qubit’?", "The 204 qubits never exist in one computer, since the two systems are delivered at different times; the total includes integration with a supercomputer; and qubits of different machines differ in quality. The division (about EUR 122,549) is arithmetic, not a meaningful unit price."],
          ["9. Using illustrative figures, a machine costs EUR 8.5 million and EUR 0.8 million a year to run for five years, and is busy 20% of the time. What is its cost per used minute?", "Five-year total: 8.5 + 5 × 0.8 = EUR 12.5 million. Used minutes: 0.2 × 2,628,000 = 525,600. Cost per used minute: 12,500,000 ÷ 525,600 = about EUR 23.78."],
          ["10. In the simple error model, what is the chance that a 200-gate circuit runs without error if each gate fails with probability 0.5%?", "(1 − 0.005)²⁰⁰ = 0.995²⁰⁰ = about 0.367, so roughly 37%."],
          ["11. About how many minutes of free processor time does IBM’s Open plan give in a year, and what would they cost at the Pay-As-You-Go starting price?", "365 ÷ 28 = about 13.04 windows, times 10 minutes = about 130 minutes. At USD 96 a minute: 130 × 96 = USD 12,480."],
          ["12. How many 2,000-shot tasks on Braket’s Rigetti Cepheus could you run for the same money as one 2,000-shot task on IonQ Forte, and why is this not a fair comparison of the machines?", "One Forte task costs USD 160.30 and one Cepheus task costs USD 1.15, so 160.30 ÷ 1.15 = about 139 tasks. It is not a fair comparison because the machines use different technologies, have different error rates and connectivity, and may need different numbers of shots for the same accuracy."],
        ),
      ],
    },
  ],
  refs: [
    { title: "IBM Quantum pricing", url: "https://www.ibm.com/quantum/pricing", publisher: "IBM", note: "Opened 23 December 2026. Checked the plan table: Open free with up to 10 minutes of runtime per month; Pay-As-You-Go starts at USD 96 per minute, 1-second minimum, billed per second; Flex starts at USD 72 per minute with a 400-minute minimum and requires a contract; Premium starts at USD 48 per minute with a 5,200-minute minimum; On-Prem is contact for quote and described as serviced and maintained by IBM Quantum." },
    { title: "Plans overview", url: "https://quantum.cloud.ibm.com/docs/guides/plans-overview", publisher: "IBM Quantum documentation", note: "Opened 23 December 2026. Checked that 1 resource unit equals 1 minute of processor time for standard workloads; usage is the time the processor is locked for the workload; the Open plan allowance of up to 10 minutes per 28-day rolling window and its us-east restriction; the opt-in of 180 extra minutes over 12 months as of 16 March 2026; Flex at 400 or more minutes used within a year; the suggestions of Pay-As-You-Go below 400 minutes and Premium above 10,000; dry runs on Flex, Premium and On-Prem." },
    { title: "Estimate job run time", url: "https://quantum.cloud.ibm.com/docs/guides/estimate-job-run-time", publisher: "IBM Quantum documentation", note: "Opened 23 December 2026. Checked the quick formula 2 + 0.00035 × executions, the roughly 2-second overhead per sub-job, the default repetition delay of 250 microseconds, a typical circuit length of 50 to 100 microseconds, how usage is counted in session, batch and single-job modes, and the treatment of failed and cancelled jobs." },
    { title: "Amazon Braket pricing", url: "https://aws.amazon.com/braket/pricing/", publisher: "Amazon Web Services", note: "Opened 23 December 2026. Checked the USD 0.30 per-task fee and the per-shot prices for AQT IBEX-Q1, IonQ Forte, IQM Emerald and Garnet, QuEra Aquila and Rigetti Cepheus; the hourly reservation prices for Garnet (USD 3,000) and Aquila (USD 2,500); the SV1 simulator at USD 0.075 per minute and the one-hour monthly free tier for 12 months; the worked example of USD 4.55 for 10,000 shots on Cepheus; and the 2,500-shot minimum for IonQ error-mitigated tasks." },
    { title: "IonQ Announces $22M Deal with EPB Establishing Chattanooga, Tennessee as the First Quantum Computing & Networking Hub in the U.S.", url: "https://investors.ionq.com/news/news-details/2025/IonQ-Announces-22M-Deal-with-EPB-Establishing-Chattanooga-Tennessee-as-the-First-Quantum-Computing--Networking-Hub-in-the-U-S-/default.aspx", publisher: "IonQ investor relations, April 25, 2025", note: "Opened 23 December 2026. Checked the USD 22 million figure in the headline (the body gives no breakdown), the IonQ Forte Enterprise machine to be shared by IonQ and EPB, the new Chattanooga office for support and training, and the joint work on energy-grid algorithms." },
    { title: "Rigetti Launches the Novera QPU, the Company’s First Commercially Available QPU", url: "https://investors.rigetti.com/news-releases/news-release-details/rigetti-launches-novera-qpu-companys-first-commercially", publisher: "Rigetti Computing investor relations, December 6, 2023", note: "Opened 23 December 2026. Checked the price ‘starting at $900,000’, the 9-qubit chip in a 3 × 3 grid and the separate 5-qubit test chip, the list of hardware below the mixing chamber plate that is included, and the statement that it is designed to be integrated with commercially available dilution refrigerators and control systems." },
    { title: "Signature of the procurement contract for the EuroHPC quantum computer located in Germany", url: "https://eurohpc-ju.europa.eu/signature-procurement-contract-eurohpc-quantum-computer-located-germany-2024-10-15_en", publisher: "EuroHPC Joint Undertaking, 15 October 2024", note: "Opened 23 December 2026. Checked Euro-Q-Exa from IQM at the Leibniz Supercomputing Centre: a 54-qubit system in the second half of 2025 and a 150-qubit system by the end of 2026, a total cost of EUR 25 million for the two systems, co-funding by the EuroHPC JU, Germany’s federal research ministry and the Bavarian science ministry, and integration with SuperMUC-NG." },
    { title: "Signature of the procurement contract for Lucy, the new EuroHPC quantum computer located in France", url: "https://www.eurohpc-ju.europa.eu/signature-procurement-contract-lucy-new-eurohpc-quantum-computer-located-france-2024-09-26_en", publisher: "EuroHPC Joint Undertaking, 26 September 2024", note: "Opened 23 December 2026. Checked Lucy, a photonic machine with 12 physical qubits from a Quandela-led consortium with attocube, installed at TGCC, with a total cost of around EUR 8.5 million co-funded 50% by the EuroHPC JU and 50% by France, and installation from 2025." },
    { title: "Signature of the procurement contract for the EuroHPC quantum computer located in Spain", url: "https://eurohpc-ju.europa.eu/signature-procurement-contract-eurohpc-quantum-computer-located-spain-2025-01-28_en", publisher: "EuroHPC Joint Undertaking, 28 January 2025", note: "Opened 23 December 2026. Checked MareNostrum Ona, a quantum annealer from Qilimanjaro with at least 10 physical qubits in its first generation, hosted at the Barcelona Supercomputing Center, a total acquisition cost of EUR 8.5 million funded 50% by the EuroHPC JU and 50% by Spain’s Ministry for Digital Transformation and the Civil Service, and EuroHPC JU ownership." },
    { title: "Advancing European quantum computing: signature of the procurement contract for EuroQCS-Poland", url: "https://eurohpc-ju.europa.eu/advancing-european-quantum-computing-signature-procurement-contract-euroqcs-poland-2024-07-10_en", publisher: "EuroHPC Joint Undertaking, 10 July 2024", note: "Opened 23 December 2026. Checked EuroQCS-Poland, a trapped-ion system from AQT with 20-plus physical qubits hosted at PSNC, a total acquisition cost of EUR 12.28 million co-funded 50% by the EuroHPC JU and 50% by Poland’s Ministry of Digital Affairs, EuroHPC JU ownership, and installation from mid-2025." },
  ],
};
