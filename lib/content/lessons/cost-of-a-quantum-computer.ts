import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const costQcLesson: Lesson = {
  slug: "cost-of-a-quantum-computer",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "How Much Does a Quantum Computer Cost?",
  seoTitle: "How Much Does a Quantum Computer Cost? System Prices, Cloud Pricing per Minute, and Where the Money Goes",
  description:
    "What a quantum computer costs, with sourced figures: median and quartile system prices from a tracked dataset of 175 deals, average price by hardware type, IBM’s published cloud plans (free, $96, $72 and $48 per minute), what drives the cost, and a buy-versus-rent calculation.",
  intro: [
    "There is no single price for a quantum computer, because there is no single kind. A two-qubit teaching unit for a classroom and a flagship machine installed in a national computing centre are as different as a pocket calculator and a supercomputer. This page gives the figures I could find from sources I opened, says how reliable each is, and explains where the money goes.",
    "It has two halves. The first covers buying or installing a machine, using a dataset of tracked deals. The second covers renting time on one through the cloud, using IBM’s published plans. Between them there is a short calculation that compares the two, with all its caveats.",
    "I quote prices as the sources state them. Prices change, many of these are estimates, and a quoted ‘starting’ price is not what everyone pays. Check the source pages before relying on a number.",
  ],
  youWillLearn: [
    "The median, quartile and top-end prices of tracked quantum computer deals.",
    "How average prices differ between hardware types, and why those averages are fragile.",
    "What IBM lists for cloud access: the free plan and three paid tiers, with the arithmetic of what they imply per year.",
    "What actually costs money inside the machine.",
    "How to compare buying with renting, and what the comparison leaves out.",
    "What a hobbyist or student can do for nothing.",
  ],
  prerequisites: [{ slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" }],
  next: [
    { slug: "why-we-need-quantum-computers", title: "Why We Need Quantum Computers" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "System-price figures are from The Quantum Insider’s ‘How much does a quantum computer cost?’ guide, which I opened; it reports its own dataset (as of Q3 2026, published September 15 and updated September 30, 2026) and says many prices are estimates. Cloud prices are from IBM’s Quantum pricing page and its plans documentation, which I opened. The cost stack (components, staffing, downtime, national programmes) is from an article on PostQuantum.com by Marin Ivezic, which I opened, and which gives list-price estimates and has a few internal inconsistencies that I note. All arithmetic (per-year totals, per-qubit averages, the buy-versus-rent comparison) is mine. The two sources are not independent audits, and the caveats the first page gives about small samples are repeated below.",
  sections: [
    {
      id: "range",
      heading: "The short answer: from tens of thousands to over a hundred million dollars",
      blocks: [
        p("The Quantum Insider’s market-intelligence team tracks priced quantum computer deals. In its guide, updated as of the third quarter of 2026, the dataset covers 175 deals, and the figures it gives are these."),
        table(
          ["Measure", "Price"],
          [
            ["Median of 175 tracked deals", "$10.1 million"],
            ["Lower quartile (a quarter of deals were cheaper)", "$4.95 million"],
            ["Upper quartile (a quarter were dearer)", "$26 million"],
            ["Top decile starts at", "$43.6 million"],
            ["Largest single tracked deal", "$145.7 million"],
            ["Two-qubit desktop teaching units", "‘tens of thousands of dollars’"],
          ],
          "From the guide I opened (TQI Market Intelligence, as of Q3 2026). The page itself says many prices are estimates and that bundled extras make published prices hard to compare."
        ),
        p("The spread is wide: the middle half of the deals falls between about $5 million and $26 million, and the top few are an order of magnitude above the median. The page frames flagship installations in national computing centres as costing between $10 million and $100 million, and elsewhere says ‘more than $100 million’ for the largest. I would treat the figures as ‘order of magnitude’ guidance, not quotations."),
      ],
    },
    {
      id: "types",
      heading: "Average price by hardware type",
      blocks: [
        p("The same guide breaks the dataset down by the physical technology, with the number of priced systems, the average price and the average qubit count."),
        table(
          ["Hardware type", "Systems priced", "Average price", "Average qubits"],
          [
            ["Superconducting", "11", "$26.1 million", "74"],
            ["Trapped ion", "8", "$19.2 million", "74"],
            ["Quantum annealing", "5", "$14.6 million", "1,088"],
            ["Neutral atom", "4", "$17.7 million", "147"],
            ["Photonics", "2", "$11.5 million", "12"],
            ["NV diamond, room temperature", "2", "$1.0 million", "‘small’ (no number given)"],
            ["NMR, room temperature", "3", "$0.04 million (about $40,000)", "2"],
          ],
          "From the same guide. The page says five more rows exist in its dataset but does not show them."
        ),
        callout("Read the sample sizes", "Photonics rests on 2 priced systems, NV diamond on 2 and NMR on 3. The page itself calls these modality averages fragile. An average of two deals says very little about what the next buyer will pay."),
        p("It is tempting to divide price by qubits to find the cost per qubit. I did that arithmetic, and I want to be clear about how weak it is."),
        table(
          ["Hardware type", "Average price ÷ average qubits (my arithmetic)"],
          [
            ["Quantum annealing", "about $13,000 per qubit"],
            ["NMR (2 qubits)", "about $20,000 per qubit"],
            ["Neutral atom", "about $120,000 per qubit"],
            ["Trapped ion", "about $259,000 per qubit"],
            ["Superconducting", "about $353,000 per qubit"],
            ["Photonics", "about $958,000 per qubit"],
          ],
          "Computed from the table above. Treat these as a curiosity. Averages of different small samples do not divide cleanly, and the page itself states that photonic and trapped-ion systems are the most expensive per qubit, while my division puts superconducting above trapped ion. The disagreement is a sign of how fragile this calculation is."
        ),
        p("The more important caution is that a ‘qubit’ is not the same unit across technologies. An annealer’s thousand-plus qubits are used in a different way from the qubits of a gate-based machine, so a low price per annealing qubit does not mean a cheap route to the same computation."),
      ],
    },
    {
      id: "where",
      heading: "Where the money goes",
      blocks: [
        p("The guide names the main cost components, and they depend on the technology."),
        table(
          ["Technology", "Main cost drivers named in the source"],
          [
            ["Superconducting", "Dilution refrigerator, control electronics, shielding. The guide says these are ‘close to fixed regardless of processor size’."],
            ["Trapped ion and neutral atom", "Laser systems and vacuum infrastructure, in place of cryogenics"],
            ["Often bundled into headline prices", "Integration with high-performance computing systems, on-site support, software licences"],
          ],
          "Cost components as listed in the guide I opened."
        ),
        p("The first row has an interesting consequence. If the refrigerator and control electronics cost about the same whether the chip has 50 qubits or 150, then a machine with more qubits spreads that fixed cost over more qubits, and the cost per qubit falls as the chip gets bigger. That is a reasoning from the source’s statement, not a number the source gives, and it may not hold if larger chips need bigger refrigerators or more wiring."),
        p("Another cost is not in the table at all: the people. A machine needs a team to calibrate it, keep it cold or aligned, and develop software for it. The guide mentions on-site support and software licences as bundled items, but I could not find a figure for the staffing cost, so I give none."),
      ],
    },
    {
      id: "stack",
      heading: "The cost stack: what a lab actually pays for",
      blocks: [
        p("The dataset above gives headline prices. To see what is inside them I opened a second source: an article by Marin Ivezic on PostQuantum.com (May 23, 2026) that tries to price the whole stack of building and operating a machine. It says its figures are list-price estimates from vendor disclosures and the author’s field experience, and that negotiated prices vary by 20–40%. It is one author’s estimate, not an audit, and I found a few inconsistencies in it, which I list at the end of this section."),
        table(
          ["Tier (as the article defines it)", "System cost", "Annual operations", "Five-year total cost of ownership"],
          [
            ["Educational / desktop", "$5K–$50K", "$20K–$100K", "–"],
            ["Entry research (5–9 qubits)", "$1M–$3M", "$200K–$400K", "about $5 million"],
            ["Mid-range research (17–64 qubits)", "$3M–$15M", "$400K–$800K", "about $10 million (ten-year about $17 million)"],
            ["Industrial (100–1,000+ qubits)", "$15M–$500M+", "$2M–$30M", "$30M–$80M (ten-year $50M–$150M)"],
          ],
          "From the article. The only named educational example was a roughly 2-qubit desktop unit at about $5,000. A named large example was the Euro-Q-Exa machine at the LRZ computing centre (54 qubits, with a 150-qubit upgrade), with a total acquisition cost of €25 million."
        ),
        p("The annual-operations column is the part people forget. For the entry tier, the article’s model has about $1.96 million spent up front and about $610,000 each year afterwards. Adding five years of operations gives 1.96 + 5 × 0.61 = $5.0 million, which matches its five-year total. The running costs, in other words, are about as large as the purchase price over five years."),
        h3("The components, at list price"),
        table(
          ["Component", "Price as listed in the article"],
          [
            ["Small QPU chip (QuantWare Soprano-D5)", "about €60K"],
            ["Larger QPU chip (QuantWare Contralto-D21)", "about €300K"],
            ["Rigetti Novera, QPU only (9 qubits)", "about $900K"],
            ["Rigetti Novera, complete system with upgrades", "about $2.85M (from a September 2025 purchase order, per the article)"],
            ["Dilution refrigerator, Bluefors LD450sl", "$700K–$1M"],
            ["Larger dilution refrigerators", "$1.5M–$2.5M (XLD1000sl class); $5M–$10M (KIDE class)"],
            ["Control electronics (one rack-scale unit)", "$200K–$500K each, with 8–16 week lead times"],
            ["Cryogenic wiring", "$50K–$200K for mid-range; about $30K for conventional coax for 5 qubits"],
            ["Helium-3 for the refrigerator (about 40 L at $2,500/L, plus recovery system and a spare charge)", "about $280K in total"],
            ["Calibration software", "$50K–$80K to start, then $30K–$50K a year"],
            ["Facility retrofit", "$200K–$400K"],
            ["Integration services", "$200K–$400K for a mid-range build, plus $50K–$100K a year of support"],
          ],
          "List prices from the article. Currencies are as the article gives them, and are not converted here."
        ),
        p("Two comparisons fall out of this table, both my own arithmetic and both rough because of the mixed currencies. First, the Novera QPU alone ($900K) is about 32% of the complete system price ($2.85M): the chip is not the main cost. Second, a single refrigerator ($700K to $1M) costs on the order of 10 times a small QPU chip (about €60K), which is consistent with the earlier source’s statement that cryogenic costs are ‘close to fixed regardless of processor size’."),
        callout("A check on the helium-3 figure", "40 litres at $2,500 per litre is $100,000. Adding the roughly $80,000 recovery system and a roughly $100,000 spare charge gives $280,000, which matches the article’s total."),
      ],
    },
    {
      id: "people",
      heading: "People, downtime and the cost of things going wrong",
      blocks: [
        p("The article’s staffing model is simple: about $150,000 per person per year, fully loaded. For an entry-level machine it assumes 3 full-time staff, which is $450,000 a year, or $2.25 million over five years. That is 2.25 ÷ 5 = 45% of the roughly $5 million five-year total (the article says 44%). For a mid-range machine it assumes 5 staff, which is $3.75 million over five years, about 37% of a $10 million total."),
        table(
          ["Operating cost item", "Figure in the article"],
          [
            ["Helium-3 handling per warm-up", "$15K–$30K"],
            ["Annual helium-3 operating cost", "$15K–$50K"],
            ["Unplanned downtime", "$10K–$50K per day, over 5 to 10 days of recovery"],
            ["Spare parts inventory", "$80K–$150K"],
            ["QPU upgrade", "€60K–€300K+ per chip, plus 5 to 10 days of downtime"],
            ["Software licence renewals", "$30K–$80K a year"],
          ],
          "From the article. Its own caveat applies: negotiated prices vary."
        ),
        p("Multiplying out the downtime line gives a feel for the risk: 5 to 10 days at $10K to $50K a day is between $50,000 and $500,000 for one serious outage. That is my arithmetic from the article’s ranges. It means that for a research lab, the reliability of the machine is a major part of the cost, not only the purchase price."),
        h3("What the article says about other technologies"),
        p("For neutral-atom machines, the article lists costs that are avoided compared with a superconducting system: a cryogenic engineer at about $150K a year, the helium-3 purchase of $180K–$280K, and chilled water and vibration and shielding items in the range of $50K–$150K each (the vibration and shielding items are reduced, not eliminated). It states that the system price of one named neutral-atom vendor’s machine is not publicly disclosed, so I give no figure for it."),
        h3("Where the article is inconsistent"),
        ul(
          "The entry-model annual costs it lists add up to $620K, not the stated $610K.",
          "It mixes euros and dollars (one chip is about €60K in one section and $70K in the cost model).",
          "It labels a ‘20-qubit’ mid-range model, which is inside its 17–64 qubit tier, so the label is only an example.",
          "A $4.4 million mid-range purchase figure is quoted without a breakdown."
        ),
        p("None of these changes the broad picture, but they are a reminder that this is a worked estimate, not a price list. I use it for the shape of the cost stack, which is what the two sources agree on: a machine is mostly infrastructure, people and upkeep, with the chip a minor part."),
      ],
    },
    {
      id: "plans-detail",
      heading: "How IBM measures usage, in more detail",
      blocks: [
        p("I also opened IBM’s documentation page on its plans. It adds details that matter for anyone planning to use the cloud service."),
        ul(
          "All plans measure usage in resource units (RUs). For standard quantum processor workloads, one RU equals one minute of processor time.",
          "‘Processor time’ means the time the processor is locked to run your workload. It depends on whether you run single jobs, sessions or batches.",
          "The Open plan gives the RU equivalent of 10 minutes in each rolling 28-day window, and instances can only be created in the us-east region, according to the page. It adds that, as of March 16, 2026, active Open users can opt in to an extra 180 minutes’ worth over 12 months.",
          "Flex means pre-purchasing at least 400 minutes’ worth of RUs, usable within a year. The page suggests Pay-As-You-Go for needs below 400 minutes and Premium above 10,000 minutes.",
          "Classical computing time used by the service is metered per second at other rates, and ‘dry-run’ jobs, which only check a job, use no RUs on the plans that offer them (Flex, Premium and On-Prem).",
          "The page does not describe queue or priority differences between plans."
        ),
        p("One difference to note: the pricing page says the Open plan is 10 minutes ‘per month’, while the documentation says 10 minutes per rolling 28-day window. The documentation is more specific, so use that, and check both pages when you sign up."),
        p("The practical meaning is that your cost depends on how long the processor is busy with your job, not how long your program is. Small circuits with a few thousand shots may use only seconds of processor time, so the 10 free minutes can cover many experiments. I have no figure for how many seconds a typical job takes, so I do not claim one."),
        table(
          ["Plan", "Good for (as the documentation suggests)"],
          [
            ["Open", "Learning quantum computing"],
            ["Pay-As-You-Go", "Utility research and flexible access, under 400 minutes a year"],
            ["Flex", "At least 400 minutes in the next year"],
            ["Premium", "Needs above 10,000 minutes; enterprise features"],
            ["On-Prem", "A dedicated machine serviced by IBM, for high control over resources and data"],
          ],
          "From IBM’s plans documentation."
        ),
        p("The article above also lists another cloud route: AWS Braket at $0.30 to $0.75 per task, plus per-shot charges, and ‘initial cloud access’ budgets of $20K to $100K for organisations. I did not check Braket’s own pricing page, so treat those as the article’s figures."),
      ],
    },
    {
      id: "nations",
      heading: "Who pays: national programmes",
      blocks: [
        p("Much of the money behind machines in the millions comes from governments. The PostQuantum.com article lists national programme totals (not the price of any one machine). I did not check these against official announcements, so I give them as the article reports them."),
        table(
          ["Country or region", "Programme total, as reported in the article"],
          [
            ["India (National Quantum Mission, 2023–2031)", "₹6,003 crore (about $700M)"],
            ["South Korea (announced 2024)", "₩3 trillion (about $2.2B)"],
            ["Germany", "€3 billion action plan"],
            ["France (2021–2025)", "€1.8 billion strategy"],
            ["Canada", "C$360M National Quantum Strategy"],
            ["Netherlands (Quantum Delta NL)", "€615 million"],
            ["Australia", "AU$940M for a PsiQuantum facility in Brisbane"],
            ["UK (March 2026)", "£2 billion for procurement and scaling, within a £2.5 billion ten-year programme"],
          ],
          "Reported in the article. These are programme budgets, covering research, people and infrastructure, and are not machine prices."
        ),
        p("For a reader in India, the National Quantum Mission figure is the relevant one: ₹6,003 crore is 60,030,000,000 rupees (my arithmetic, since 1 crore is 10 million), and the article’s dollar equivalent is about $700 million. It also shows why a single machine at $10 million is a small item inside such a programme."),
      ],
    },
    {
      id: "cloud",
      heading: "Renting time: what IBM lists",
      blocks: [
        p("Most people never buy a quantum computer. They rent time on one through the cloud. IBM’s Quantum pricing page, which I opened, lists four plans."),
        table(
          ["Plan", "Listed price", "Time included or minimum", "Conditions"],
          [
            ["Open", "Free", "Up to 10 minutes of runtime per month", "‘Active users may be eligible to request additional time’"],
            ["Pay-As-You-Go", "Starts at $96 per minute", "1-second minimum purchase", "Billed per second of usage"],
            ["Flex", "Starts at $72 per minute", "400 minutes per year", "Pre-purchased time; requires a contract and contacting IBM"],
            ["Premium", "Starts at $48 per minute", "5,200 minutes per year", "Annual subscription; requires a contract and contacting IBM"],
          ],
          "From IBM’s pricing page as I opened it. The page gives no exact per-second rate, and Flex and Premium are ‘starting’ prices, so the final cost is not stated. An on-premises plan exists but has no listed price and requires a quote."
        ),
        p("The quoted prices are per minute of quantum processor runtime, not per minute of your own time. A program that runs for a few seconds on the processor uses only those seconds. The arithmetic below turns the listed figures into amounts, and it is mine, not IBM’s."),
        table(
          ["Calculation", "Result"],
          [
            ["Pay-As-You-Go per second ($96 ÷ 60)", "$1.60 per second"],
            ["Minimum purchase (1 second)", "$1.60"],
            ["A job that uses 10 seconds of runtime", "$16"],
            ["A job that uses 5 minutes of runtime", "$480"],
            ["The free monthly allowance (10 min) valued at the Pay-As-You-Go rate", "$960"],
            ["Flex plan: 400 minutes × $72", "$28,800 per year (starting)"],
            ["Premium plan: 5,200 minutes × $48", "$249,600 per year (starting)"],
          ],
          "Computed from the listed starting prices. Real contracts may differ."
        ),
        p("Notice the structure: a bigger commitment brings a lower price per minute (from $96 to $72 to $48) but means committing to hundreds or thousands of minutes. Premium works out to 13 times the minutes of Flex (5,200 against 400) at two-thirds the unit price."),
        callout("For a student or hobbyist", "The Open plan is free, with up to 10 minutes of runtime a month. A typical learning circuit uses a few seconds, so ten minutes goes a long way. Check the current terms on IBM’s site, since plans change."),
      ],
    },
    {
      id: "quality",
      heading: "Why price alone tells you little: quality matters more than quantity",
      blocks: [
        p("Two machines with the same number of qubits and the same price can be very different in value, because their qubits differ in quality. The most important quality number is the error rate per gate: the chance that a gate does something wrong. If each gate fails independently with probability ε, a circuit with n gates works with probability (1 − ε)ⁿ. This is a simplified model (real errors are not always independent), but it shows the shape."),
        table(
          ["Gates in the circuit", "Success chance at 0.1% error per gate", "Success chance at 1% error per gate"],
          [
            ["10", "0.990", "0.904"],
            ["100", "0.905", "0.366"],
            ["1,000", "0.368", "0.00004"],
            ["10,000", "0.00005", "essentially 0"],
          ],
          "Computed from (1 − ε)ⁿ. The 0.1% error rate is the one used in the 2025 factoring estimate quoted on the previous page; I use 1% as a contrast."
        ),
        p("A tenfold difference in error rate is a difference between a circuit of 1,000 gates working about a third of the time and almost never. A buyer who looked only at price per qubit would miss this. The error-correction methods that fix the problem need many physical qubits for each reliable one, which is why the factoring estimate runs to hundreds of thousands of qubits."),
        p("The same point applies to cloud time. A minute of processor time on a machine with low error rates is worth more than a minute on a noisier one, and the price lists I opened do not say how the two compare. When comparing providers, ask about error rates and circuit sizes, not only price per minute."),
      ],
    },
    {
      id: "scenarios",
      heading: "Four people, four budgets",
      blocks: [
        p("To make the numbers concrete, here are four situations, with the cheapest sensible route in each. The amounts come from the sources above, and the choices are my reading of them."),
        table(
          ["Who", "What they want", "Sensible route", "Cost from the sources"],
          [
            ["A student or hobbyist", "Learn, run small circuits", "A simulator on a laptop, plus IBM’s Open plan on real hardware", "Free (10 minutes per 28-day window, per IBM’s documentation)"],
            ["A developer testing an idea", "Run a few real jobs, occasionally", "Pay-As-You-Go, billed per second", "From $1.60 per second of processor time; 10 seconds is $16"],
            ["A research group with steady needs", "Hundreds of minutes a year", "Flex plan", "From $28,800 for 400 minutes (starting price)"],
            ["A university or national centre", "Own a machine and a programme", "Buy or lease a system", "Mid-range tier $3M–$15M plus $400K–$800K a year, per the PostQuantum article"],
          ],
          "A summary built from the sources above. All starting prices, and none of these is a quotation."
        ),
        p("The first two rows are where nearly all readers of this site will be. A classical simulator costs nothing to run for small circuits: as the earlier explainer showed, 30 qubits need about 17 gigabytes of memory in the naive method, which is within reach of a well-equipped laptop or a rented classical server. So the cost of learning quantum computing is, for most people, the cost of time and curiosity."),
        callout("A rule of thumb for beginners", "Do the maths and the circuits on a simulator first, since it is free and deterministic. Move to real hardware when you want to see noise for yourself, using the free plan. Only pay for processor time when you have a specific experiment that needs it."),
      ],
    },
    {
      id: "claims",
      heading: "How to read a price claim",
      blocks: [
        ol(
          "Is it a system price, a chip price or a cloud price? The numbers differ by orders of magnitude: about €60K for a small chip, millions for a system, and $1.60 a second for cloud access.",
          "Is it a list price, an estimate or a contract value? The PostQuantum article says negotiated prices vary 20–40% from list, and the Quantum Insider guide says many prices are estimates.",
          "What is bundled in? Both sources say headline prices often include integration, support and software.",
          "What does the sample look like? An average of two deals, as for photonics in the dataset above, is not a market price.",
          "Is the running cost included? In the entry-tier model, five years of operations cost about as much as the machine.",
          "What quality of qubit does the price buy? As the table above shows, error rate can matter more than count."
        ),
        p("With those six questions you can sanity-check most headlines about what quantum computers cost, including the ones on this page."),
      ],
    },
    {
      id: "cloud-arithmetic",
      heading: "Cloud pricing arithmetic: when does each plan win?",
      blocks: [
        p("The sources above give three cloud price points: IBM's free Open plan (10 minutes per 28-day window), Pay-As-You-Go at $1.60 per second of processor time, and the Flex plan starting at $28,800 for 400 minutes. All three are starting prices from the documentation I opened, and they may change. With them you can do some useful arithmetic. The calculations below are my own."),
        table(
          ["Plan", "Price per second", "Price per minute", "Notes"],
          [
            ["Pay-As-You-Go", "$1.60", "$96.00", "Billed per second used"],
            ["Flex (starting price)", "$1.20", "$72.00", "$28,800 ÷ 400 minutes = $72 per minute"],
            ["Open plan", "free", "free", "10 minutes per 28-day window"],
          ],
          "Effective prices from the starting prices quoted in the sources. My own division."),
        p("Flex costs 25% less per minute than pay-as-you-go ($72 against $96), but you pay the full $28,800 up front for 400 minutes. Break-even is at 28,800 ÷ 96 = 300 minutes: if you expect to use fewer than 300 minutes, pay-as-you-go is cheaper, and above 300 minutes Flex is cheaper (assuming you really use them). At the full 400 minutes, pay-as-you-go would cost 400 × $96 = $38,400, so Flex saves $9,600."),
        h3("How much does the free plan give?"),
        p("Ten minutes per 28-day window is about 13 windows a year (365 ÷ 28 = 13.0), so roughly 130 minutes of free processor time a year. At the pay-as-you-go rate, that has a list value of about 130 × $96 = $12,480. That puts the free plan in perspective for a student: it provides a significant amount of real-hardware time, as long as jobs are short."),
        h3("How many circuit runs is that?"),
        p("Processor time depends on the circuit and shots, so I cannot give a general figure without an assumption. If one job of 1,000 shots took 5 seconds of processor time (an illustrative guess, not a measured value), then 10 free minutes (600 seconds) would give 120 such jobs. At the pay-as-you-go rate each such job would cost 5 × $1.60 = $8. Check the actual time reported for your own jobs to calibrate."),
        callout("A caution about the numbers", "These prices come from documentation on the dates I opened it. Providers change plans. Always read the current page before budgeting."),
      ],
    },
    {
      id: "ownership-arithmetic",
      heading: "Buying a machine: a five-year cost sketch",
      blocks: [
        p("The ownership figures in the sources include a mid-range tier of $3 million to $15 million for the system, plus running costs of $400,000 to $800,000 a year (per the PostQuantum article I used). The total cost over five years then ranges from the low end, $3 million + 5 × $0.4 million = $5.0 million, to the high end, $15 million + 5 × $0.8 million = $19.0 million. These ranges are my addition of the quoted figures, and they leave out staff, building work and upgrades."),
        table(
          ["Case", "Purchase", "Running cost per year", "Five-year total"],
          [
            ["Low end of the mid-range tier", "$3.0M", "$0.4M", "$5.0M"],
            ["High end of the mid-range tier", "$15.0M", "$0.8M", "$19.0M"],
          ],
          "Five-year cost from the quoted ranges. My own addition. The sources give the ranges; the totals are mine."),
        p("To compare with the cloud, convert the total into cost per available minute. A year has 525,600 minutes. If a machine ran 24 hours a day for five years it would offer 2.63 million minutes, and the low-end total of $5.0 million would be about $1.90 per minute and the high-end total of $19.0 million about $7.22 per minute. These figures look tiny next to $96 a minute for cloud processor time. They are not comparable: real utilisation is much lower than 100%, maintenance and calibration take time, and the machines in the cloud price are not necessarily of the same kind. If utilisation were 10%, the cost per used minute would be ten times larger: $19 to $72."),
        p("The comparison shows why the decision between buying and renting depends on utilisation. A group that will keep a machine busy most of the time, and has the staff to run it, can find ownership cheaper. A group with occasional needs pays far less per useful minute by renting. A university or national centre may also buy for reasons other than cost per minute, such as training, control of the data or building local capability, which the nations section discusses."),
        h3("A rule for your own sums"),
        ol(
          "Write the total cost over the whole period, not the headline price.",
          "Divide by the minutes you will actually use, not the minutes available.",
          "Add the cost of the people needed to run and use the machine.",
          "Compare with the cheapest option that meets your need, usually a simulator or the free plan.",
        ),
      ],
    },
    {
      id: "buy-rent",
      heading: "Buy or rent? A calculation, with caveats",
      blocks: [
        p("It is natural to ask how much renting time would cost compared with buying a machine. I can do the arithmetic, but the two things being compared are not the same, so read the result as an illustration of scale."),
        example(
          "How much Pay-As-You-Go time equals the median system price?",
          "The median tracked system price is $10.1 million. IBM’s Pay-As-You-Go price starts at $96 per minute.",
          "$10,100,000 ÷ $96 = 105,208 minutes.",
          "105,208 minutes is 1,753 hours, or about 73 days of continuous use (0.20 years).",
          "So, at the starting Pay-As-You-Go rate, the purchase price of the median system would buy about 73 days of round-the-clock access to an IBM processor.",
          "Caveats: a purchased machine has running costs and staff, which I have no figures for. IBM’s processor is a particular machine, not a median one. A buyer may value the privacy, the control and the local access. Most users do not need continuous use. None of this is captured in a single division."
        ),
        p("What the calculation does show is that for almost anyone who wants to run experiments or learn, renting time is vastly cheaper than owning. Buying a machine makes sense for institutions with a sustained programme, national-security or data-sovereignty reasons, or a need to modify the hardware itself."),
      ],
    },
    {
      id: "future",
      heading: "What might change the price",
      blocks: [
        p("I can only say what the sources and the physics suggest, and I do not predict prices."),
        ul(
          "Fixed costs shared over more qubits. If the guide is right that cryogenic and control costs are close to fixed for a superconducting chip, bigger chips lower the cost per qubit.",
          "The size of a useful machine. The factoring estimate on the previous page, under a million noisy qubits, is a reminder that machines for large problems need far more qubits than today’s, and so far more hardware. Nothing in my sources gives the cost of such a machine, so I give none.",
          "Competition between hardware types. The table of averages shows a spread of nearly three orders of magnitude between the cheapest and dearest types, mostly reflecting different goals, not a race to the bottom."
        ),
        p("In short: the cost of access is falling as a practical matter for learners, since a free plan exists, while the cost of the machines a data centre would want to own remains in the millions of dollars."),
      ],
    },
    {
      id: "price-checklist",
      heading: "A worksheet for pricing your own quantum plan",
      blocks: [
        p("Use this worksheet to turn the numbers in the lesson into a plan for your own situation. Fill in the blanks with your needs, then compare."),
        table(
          ["Question", "Example answer", "Your answer"],
          [
            ["What do I want to do?", "Learn circuits and run a few real jobs", ""],
            ["How many processor minutes per year do I need?", "About 20", ""],
            ["Free plan covers (about 130 min a year)?", "Yes, with margin", ""],
            ["If not, pay-as-you-go cost at $96 per minute", "20 × $96 = $1,920", ""],
            ["Would Flex be cheaper (break-even 300 minutes)?", "No, below break-even", ""],
            ["Do I need to own hardware?", "No", ""],
          ],
          "A worksheet using the plan prices from this lesson. The example column is an illustration."),
        p("For a learner the answer is nearly always the free plan and a simulator. The cost question becomes serious only for groups with steady, large needs, where the break-even arithmetic and the ownership sketch in this lesson apply. If your needs fall between those cases, ask the provider for a current quote, because prices in documentation are starting prices that change."),
        h3("Three hidden costs"),
        ul(
          "Time to learn the tools, which is often larger than the machine time you pay for.",
          "Queue time, which can turn a ten-minute job into a day's wait on busy devices.",
          "Staff, which dominates ownership costs and is easy to forget.",
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        table(
          ["Item", "Figure", "Source status"],
          [
            ["Median tracked system", "$10.1 million", "Opened; dataset of 175 deals, many estimates"],
            ["Middle half of deals", "$4.95 million to $26 million", "Opened"],
            ["Largest tracked deal", "$145.7 million", "Opened"],
            ["Teaching units", "Tens of thousands of dollars", "Opened"],
            ["IBM Open plan", "Free, up to 10 minutes a month", "Opened"],
            ["IBM Pay-As-You-Go", "From $96 per minute, billed per second", "Opened"],
            ["IBM Flex / Premium", "From $72 / $48 per minute, with minute commitments", "Opened; contracts required"],
          ],
          "The page in one table."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Can I buy a quantum computer?"),
        p("Small teaching units cost tens of thousands of dollars, according to the guide. Machines with tens of qubits cost millions. I would check with vendors for current quotations."),
        h3("Is cloud access really free?"),
        p("IBM lists a free Open plan with up to 10 minutes of runtime per month. Terms can change, so check their page."),
        h3("Why is the price per minute so high?"),
        p("The listed price covers access to an expensive machine that is scarce and heavily used. I did not find a breakdown of how IBM sets it, so I cannot explain it further."),
        h3("Why do prices differ so much between types of machine?"),
        p("They use different physical systems, with different infrastructure (cryogenics, lasers, vacuum) and a different number and quality of qubits. The guide notes that bundled items make comparisons hard."),
        h3("Will it get cheaper?"),
        p("I do not know. The sources describe today’s prices, not forecasts."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["What is IBM’s Pay-As-You-Go starting price per second?", "$96 ÷ 60 = $1.60."],
          ["A job uses 25 seconds of runtime at the starting Pay-As-You-Go price. What does it cost?", "25 × $1.60 = $40."],
          ["What does the Flex plan’s listed minimum commitment cost per year at its starting price?", "400 × $72 = $28,800."],
          ["How many minutes of Pay-As-You-Go time would $1 million buy at $96 per minute?", "1,000,000 ÷ 96 = 10,417 minutes, about 174 hours."],
          ["Why is dividing average price by average qubits an unreliable measure of cost per qubit?", "The averages come from small, different samples, and qubits are not comparable units across technologies."],
          ["The median system price is $10.1 million and the lower quartile is $4.95 million. Roughly what fraction of the median is the lower quartile?", "4.95 ÷ 10.1 = 0.49, about half."],
        ),
      ],
    },
  ],
  refs: [
    { title: "How much does a quantum computer cost?", url: "https://thequantuminsider.com/how-much-does-a-quantum-computer-cost/", publisher: "The Quantum Insider (TQI Market Intelligence, as of Q3 2026)", note: "Opened. Median $10.1M of 175 tracked deals, quartiles, price by hardware type, cost components and the page’s own caveats about estimates and small samples." },
    { title: "What a Quantum Computer Actually Costs to Build and Operate", url: "https://postquantum.com/building-quantum-computers/quantum-computer-cost-procurement/", publisher: "Marin Ivezic, PostQuantum.com, May 23, 2026", note: "Opened. List-price estimates for tiers, components, staffing, downtime and national programmes. The article itself says negotiated prices vary by 20–40%, and I list inconsistencies I found in it." },
    { title: "IBM Quantum Platform: plans overview", url: "https://quantum.cloud.ibm.com/docs/guides/plans-overview", publisher: "IBM documentation", note: "Opened. Resource units, the Open plan’s 10 minutes per 28-day window, Flex of 400 or more minutes, and what the page does not state." },
    { title: "IBM Quantum pricing", url: "https://www.ibm.com/quantum/pricing", publisher: "IBM", note: "Opened. Open (free, up to 10 minutes per month), Pay-As-You-Go (from $96 per minute), Flex (from $72, 400 minutes per year) and Premium (from $48, 5,200 minutes per year)." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "Craig Gidney (arXiv:2505.15917, 2025)", note: "Abstract opened. Used only for the scale of qubit numbers mentioned in ‘What might change the price’." },
  ],
};
