import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const stocksLesson: Lesson = {
  slug: "quantum-computing-stocks-explained",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Quantum Computing Stocks Explained: How to Read the Companies",
  seoTitle: "Quantum Computing Stocks Explained: IonQ, Rigetti and D-Wave Q3 2026 Results, Cash Runway and How to Read an Earnings Report",
  description:
    "An educational guide to quantum computing companies, not investment advice: what IonQ, Rigetti and D-Wave reported for Q3 2026 (revenue, losses, cash, backlog), why net income can mislead, how to estimate cash runway, and a checklist for reading any quantum company’s numbers.",
  intro: [
    "This page is education, not investment advice. I am not a financial adviser, I do not say whether any share is cheap or dear, and I give no share prices, targets or recommendations. What it offers is the part that is useful whatever you decide: how to read what quantum computing companies actually report, with real figures from their latest results, and how to ask better questions about them.",
    "Quantum computing companies are unusual. Most are young, spend far more than they earn, and are betting on a technology whose large machines do not yet exist. That makes their financial statements harder to interpret than those of an established business. A single quarter can show a huge profit that is an accounting entry, or a rapid revenue gain that comes from buying another company.",
    "The figures below come from the companies’ own results announcements for the quarter ended September 30, 2026, which I opened (two of them from the filing or release itself, and one through a news report). Where a source was inconsistent, I say so. The ‘cash runway’ and ratio calculations are mine, and are crude by design.",
  ],
  youWillLearn: [
    "What each of three listed quantum companies reported for Q3 2026.",
    "Why IonQ’s quarter shows a net profit of $564.0 million alongside an operating loss of $433.1 million.",
    "How to estimate a rough cash runway, and why the estimate can mislead.",
    "The difference between revenue, bookings and backlog.",
    "What government funding and new share sales mean for a company and its owners.",
    "A checklist of questions to apply to any quantum company, and where to find the primary documents.",
  ],
  prerequisites: [{ slug: "cost-of-a-quantum-computer", title: "How Much Does a Quantum Computer Cost?" }],
  next: [
    { slug: "why-we-need-quantum-computers", title: "Why We Need Quantum Computers" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "IonQ’s figures are from its Form 8-K exhibit (the Q3 2026 earnings release filed with the SEC), which I opened. D-Wave’s figures are from its Form 8-K exhibit for the same quarter, which I opened. Rigetti’s figures are from The Quantum Insider’s report on its Q3 2026 results, because the company’s own release could not be fetched; that report’s per-share figures do not match its dollar figures, which I flag. All ratios and runway estimates are my own arithmetic. I give no stock prices, valuations or forecasts, and nothing here is a recommendation to buy or sell anything.",
  sections: [
    {
      id: "disclaimer",
      heading: "What this page is and is not",
      blocks: [
        callout("Not investment advice", "Shares of young technology companies can lose most of their value. This page explains how to read company reports. It does not tell you what to buy, sell or hold, and it contains no prices or forecasts. If you are considering investing, consider the rules in your country and speak to a qualified adviser."),
        p("There are two reasons to learn to read these reports even if you never buy a share. First, they are a source of hard numbers about the industry: how much revenue the field really generates, how much it spends, and what customers are paying for. Second, they show how big the gap is between the headline claims and the financial reality, which is a useful corrective to hype."),
        p("The three companies below are among the best-known listed pure-play quantum computing companies. I chose them because I could open their Q3 2026 results. There are other listed and private companies, and large technology firms with quantum programmes, which I do not cover here."),
      ],
    },
    {
      id: "snapshot",
      heading: "Three companies, one quarter",
      blocks: [
        p("The table gives the main figures for the quarter ended September 30, 2026. All amounts are in US dollars, and all come from the sources I opened."),
        table(
          ["Item", "IonQ", "D-Wave", "Rigetti"],
          [
            ["Q3 2026 revenue", "$173.8 million", "$4.5 million", "$1.4 million"],
            ["Revenue a year earlier", "$39.9 million", "$3.7 million", "Not given in the source"],
            ["Revenue growth", "up 336%", "up 21%", "Nine-month revenue $10.9 million vs $5.2 million (about 110% up)"],
            ["Operating loss", "$433.1 million", "Not stated in what I opened", "$33.2 million"],
            ["Adjusted EBITDA (company’s own measure)", "loss of $133.6 million", "loss of $37.7 million", "Not stated"],
            ["GAAP net result", "profit of $564.0 million", "loss of $48.2 million", "loss of $3.1 million (see the caution below)"],
            ["Cash and investments", "$1.7 billion ($3.7 billion pro forma for a $2.0 billion share sale closed October 16, 2026)", "$503.4 million", "$497.1 million, no debt"],
            ["Backlog or remaining performance obligations", "$1.2 billion", "$38.3 million", "Not given in the source"],
            ["2026 revenue outlook", "$505 million to $515 million", "Not stated in what I opened", "About $20 million, assuming a customer acceptance in Q4"],
          ],
          "From IonQ’s and D-Wave’s Form 8-K earnings releases and The Quantum Insider’s report on Rigetti. Different companies report different measures, so blank cells mean I did not find the figure in what I opened."
        ),
        p("The first thing to notice is scale. IonQ’s quarterly revenue is nearly 40 times D-Wave’s and about 124 times Rigetti’s (173.8 ÷ 4.5 and 173.8 ÷ 1.4; my arithmetic). The second is that all three lose money from operations. The third is that all three hold a lot of cash relative to what they earn, which the runway section explores."),
        callout("A caution about Rigetti’s net loss", "The report I used gives a GAAP net loss of $3.1 million ($0.08 per share) alongside a non-GAAP net loss of $20.5 million ($0.06 per share). A smaller loss cannot carry the larger per-share figure, so those numbers do not fit together. Alongside a $33.2 million operating loss, a $3.1 million net loss would also imply a large gain elsewhere, which the report does not explain. I treat the net-loss figures as unreliable and rely on the operating loss and cash instead. Check the company’s own release."),
      ],
    },
    {
      id: "ionq",
      heading: "Reading IonQ’s quarter: how a profit can hide a loss",
      blocks: [
        p("IonQ’s headline for the quarter was a net profit of $564.0 million, against a net loss of $1,055.0 million a year earlier. A reader who sees only that would conclude the company had become hugely profitable. The release tells a different story, and it is a good lesson in why you should always look beneath the net income line."),
        table(
          ["Line in IonQ’s Q3 2026 release", "Amount"],
          [
            ["Revenue", "$173.8 million"],
            ["Operating loss", "$433.1 million"],
            ["Gain on change in fair value of warrant liabilities (non-cash)", "$896.2 million"],
            ["Income tax benefit", "$141.7 million"],
            ["Acquisition transaction and integration costs", "$42.7 million"],
            ["Adjusted EBITDA (non-GAAP)", "loss of $133.6 million"],
            ["Net income attributable to IonQ", "$564.0 million"],
          ],
          "From the earnings release. The warrant gain is described by the company as the non-cash mark-to-market impact of warrants, and the year-earlier quarter had a warrant loss of $881.8 million."),
        p("The profit comes from a $896.2 million gain on warrants. Warrants are rights to buy shares at a fixed price, and when a company’s share price moves, the accounting value of those rights changes, and the change flows through the profit and loss statement even though no cash moves. The year-earlier quarter had a warrant loss of $881.8 million that produced the large loss in the other direction. Neither is a measure of how the business is performing."),
        example(
          "Stripping out the accounting items",
          "Operating loss: $433.1 million on revenue of $173.8 million. That is a loss of about $2.49 for every dollar of revenue (433.1 ÷ 173.8).",
          "Adjusted EBITDA loss: $133.6 million, about 77 cents lost per dollar of revenue (133.6 ÷ 173.8). The company’s adjusted figure leaves out items such as the acquisition costs.",
          "Net income of $564.0 million exceeds the warrant gain’s effect: the gain was $896.2 million, which is 159% of net income, so without it the quarter would have been a loss.",
          "So, on every measure that excludes the warrant gain, the company lost money in the quarter, and the ‘profit’ reflects accounting for warrants."
        ),
        p("Neither the GAAP nor the adjusted figures are ‘wrong’. GAAP (generally accepted accounting principles) includes everything, and adjusted measures leave out items the company considers unusual, which can be fair or flattering. The skill is to look at both and ask what each hides."),
        callout("Growth that includes acquisitions", "The release lists $42.7 million of acquisition transaction and integration costs in the quarter, which indicates the company has been buying other businesses. I did not open the detail, so I cannot say how much of the 336% revenue growth came from acquisitions. Whenever growth is large, ask how much is organic."),
      ],
    },
    {
      id: "dwave",
      heading: "Reading D-Wave’s quarter: bookings, backlog and revenue",
      blocks: [
        p("D-Wave’s revenue was $4.5 million, up 21% from $3.7 million. Its GAAP net loss fell to $48.2 million ($0.13 per share) from $140.0 million ($0.41 per share) a year earlier, which looks like a big improvement. But its adjusted EBITDA loss widened, from $20.6 million to $37.7 million (a rise of about 83%, my arithmetic). Two measures moved in opposite directions, so ask why. The release I opened does not explain it in the part I read, and large year-on-year swings in GAAP losses at companies like these are often caused by changes in the value of financial instruments (as with IonQ’s warrants), which is a possibility I cannot confirm here."),
        h3("Three words that sound alike"),
        table(
          ["Term", "Meaning", "D-Wave’s figure"],
          [
            ["Revenue", "Money recognised as earned in the period", "$4.5 million in Q3 2026"],
            ["Bookings", "New contracts signed in the period, whether or not yet delivered", "$1.9 million in Q3 2026, down about 19% year on year; $37.4 million over nine months, up 611%"],
            ["Remaining performance obligations (RPO)", "Contracted work not yet recognised as revenue", "$38.3 million, up 1,221% from $2.9 million a year earlier"],
          ],
          "From D-Wave’s Q3 2026 release. IonQ calls its equivalent of RPO a backlog of $1.2 billion."),
        p("Notice how the three tell different stories. Bookings in the quarter fell, but the nine-month total is far above last year’s, and RPO is large relative to revenue. The ratio of RPO to a quarter’s revenue is 38.3 ÷ 4.5 = 8.5, so the signed-but-undelivered work is worth about eight and a half quarters of the current revenue (my arithmetic). That is only meaningful if the work is delivered on schedule and the customers pay."),
        p("A final item: D-Wave executed a definitive agreement with the US Department of Commerce giving access to up to $100 million of CHIPS and Science Act funding, paid in instalments as milestones are met. Funding that depends on milestones is not cash in hand, and the company must meet the conditions to receive it."),
      ],
    },
    {
      id: "rigetti",
      heading: "Reading Rigetti’s quarter: technology milestones and a revenue target",
      blocks: [
        p("Rigetti reported $1.4 million of revenue for the quarter and $10.9 million for nine months, against $5.2 million a year earlier. Its outlook for 2026 is about $20 million, and that depends on customer acceptance and revenue recognition in the fourth quarter. The arithmetic is that $20 million minus $10.9 million is $9.1 million, so the whole of the remaining target has to be recognised in a single quarter, which makes the year’s outcome depend on one event (my arithmetic)."),
        p("Rigetti also reported a technical milestone: a 108-qubit system built from 12 interconnected 9-qubit chiplets, with a median two-qubit gate fidelity of 99.5%, and 99.6% on an 80-qubit sublattice and 99.7% on a 50-qubit sublattice. The company’s stated targets are a system of more than 300 qubits at about 99.7% fidelity in mid-2028, and about 1,000 qubits at about 99.9% in roughly three years. These are company statements of plan, not results."),
        example(
          "What does 99.5% fidelity mean for a real circuit?",
          "A median two-qubit fidelity of 99.5% means an error of about 0.5% per gate. Using the simple model from the cost page, a circuit of n gates succeeds with probability (1 − 0.005)ⁿ.",
          "For 100 gates: 0.995¹⁰⁰ = 0.61. For 1,000 gates: 0.995¹⁰⁰⁰ = 0.0067.",
          "The 2025 factoring estimate quoted earlier on this site assumes a uniform gate error of 0.1%, which is one-fifth of 0.5%. At 0.1%, 100 gates succeed 0.90 of the time and 1,000 gates 0.37.",
          "So a 99.5% result is real progress, but still five times the error rate that estimate assumed, and error correction would need to bridge the remaining gap (an observation from combining two sources, and a simplification)."
        ),
        p("The point of the example is not to judge Rigetti. It is that a technical headline (99.5%) should be translated into what it means for useful computation. The same translation applies to any company’s fidelity or qubit-count claims."),
      ],
    },
    {
      id: "runway",
      heading: "A crude estimate of cash runway",
      blocks: [
        p("Companies that lose money survive on their cash pile, so one natural question is how long it would last. A rough estimate divides cash by the size of the quarterly loss. I use the adjusted EBITDA loss where I have it, since it is closest to cash spent on operations. It is not the same as cash burn (it leaves out capital spending and acquisitions, among other things), so this is only an order of magnitude."),
        table(
          ["Company", "Cash and investments", "Quarterly loss used", "Quarters of cover"],
          [
            ["IonQ (before the October share sale)", "$1.7 billion", "$133.6 million (adjusted EBITDA)", "12.7"],
            ["IonQ (pro forma, including the $2.0 billion sale)", "$3.7 billion", "$133.6 million", "27.7"],
            ["D-Wave", "$503.4 million", "$37.7 million (adjusted EBITDA)", "13.4"],
            ["Rigetti", "$497.1 million", "$20.5 million (non-GAAP net loss, as reported)", "24.2"],
          ],
          "My arithmetic. Rigetti’s loss figure is the one from the report I used, which has the inconsistencies noted above, so treat that row with extra care."
        ),
        p("These numbers say a company with 13 quarters of cover has about three years if its losses stay flat. They do not say it will be fine. If a company plans to grow, it will spend more, so the runway shortens. If it wins contracts or funding, the runway lengthens. Either way, you can see why quantum companies raise money regularly: the IonQ share sale of $2.0 billion roughly doubled its pro forma cash."),
        h3("Cash compared with revenue"),
        table(
          ["Company", "Cash ÷ revenue (rough)", "How I calculated it"],
          [
            ["IonQ", "about 3.3 times", "$1.7 billion ÷ mid-point of the $505 million to $515 million guidance"],
            ["D-Wave", "about 28 times", "$503.4 million ÷ (Q3 revenue of $4.5 million × 4, an annualisation that assumes every quarter equals Q3)"],
            ["Rigetti", "about 25 times", "$497.1 million ÷ the $20 million outlook"],
          ],
          "My arithmetic. This shows how little of each company’s value, in cash terms, is supported by current sales."),
        p("A cash balance 25 times annual revenue means the company is funded to pursue the technology, and that the revenue today is small compared with the resources. Whether that is a sound bet depends on whether the technology matures, which is the question the rest of this site examines."),
      ],
    },
    {
      id: "glossary",
      heading: "Glossary of terms you will meet in earnings releases",
      blocks: [
        table(
          ["Term", "Plain meaning"],
          [
            ["GAAP", "Generally accepted accounting principles: the standard rules. Includes all items, including non-cash ones."],
            ["Non-GAAP / adjusted", "The company’s own version, leaving out items it calls one-off or non-cash. Useful but chosen by the company."],
            ["EBITDA", "Earnings before interest, tax, depreciation and amortisation. A rough proxy for operating performance, not cash."],
            ["Operating loss", "Revenue minus the costs of running the business, before interest, tax and financial-instrument gains."],
            ["Warrant", "A right to buy shares at a set price. Its accounting value moves with the share price."],
            ["Fair-value gain or loss", "A change in the recorded value of an asset or liability. Non-cash."],
            ["RPO / backlog", "Contracted work not yet recognised as revenue."],
            ["Bookings", "New contracts signed in a period."],
            ["Pro forma", "Figures restated as if an event (such as a share sale) had already happened."],
            ["Dilution", "Each existing share becoming a smaller slice because new shares were issued."],
            ["Runway", "How long cash lasts at the current loss rate."],
            ["Non-controlling equity stake", "An ownership share too small to give control."],
          ],
          "Short definitions. The company’s own release defines its adjusted measures exactly; read that note."
        ),
      ],
    },
    {
      id: "walkthrough",
      heading: "A worked walkthrough: reading a release in five minutes",
      blocks: [
        p("Here is a routine you can apply to the three releases above, or to any later quarter. It takes the order in which I read IonQ’s release, with the numbers from it."),
        ol(
          "Find the revenue line and the year-earlier figure. IonQ: $173.8 million against $39.9 million. Growth = 173.8 ÷ 39.9 − 1 = 3.36, so 336%.",
          "Find the operating loss. IonQ: $433.1 million. Divide by revenue: 2.49. The company spent about $3.49 for every $1.00 it earned at the operating level (revenue plus the loss, my arithmetic: 173.8 + 433.1 = 606.9 of costs, and 606.9 ÷ 173.8 = 3.49).",
          "Find the bottom line, then list the non-operating items between them. IonQ: warrant gain $896.2 million, tax benefit $141.7 million. Operating loss −433.1 plus 896.2 plus 141.7 is +604.8, which is close to, but not exactly, the $564.0 million net income. The difference of about $40.8 million is other items (interest, other income and expense, and so on) that I did not itemise. Always expect a remainder.",
          "Find the cash and compare it with the loss. See the runway table.",
          "Find the guidance. IonQ’s $505 million to $515 million for the year against nine months reported: I did not open the nine-month figure in a form I could add up reliably, so I do not compute the implied Q4.",
          "Read the footnotes on adjusted measures: what exactly was excluded?"
        ),
        callout("Why the check in step 3 matters", "If your own addition lands far from the reported net income, something is missing, and that gap is where to read. Here the leftover of about $40.8 million is small compared with the $896.2 million gain, but it is still unexplained by me, and I flag it rather than invent a label for it."),
      ],
    },
    {
      id: "dilution",
      heading: "New shares and government stakes: what they do to existing owners",
      blocks: [
        p("When a company sells new shares to raise cash, as IonQ did with a $2.0 billion offering closed on October 16, 2026, the cash rises, but each existing share represents a smaller slice of the company. This is called dilution. It is not automatically bad: if the money is used well the whole company may become more valuable. But the arithmetic is worth seeing."),
        example(
          "A toy example of dilution (made-up numbers)",
          "A company has 100 million shares. You own 1 million, which is 1% of it.",
          "It sells 25 million new shares. There are now 125 million shares.",
          "Your 1 million shares are now 1 ÷ 125 = 0.8% of the company, a 20% reduction in your slice (1 − 100 ÷ 125).",
          "For your holding to be worth the same as before, the company’s total value would need to rise by 25%, and the cash raised contributes to that only if it is worth its face value to the market."
        ),
        p("Government funding can also come with strings. In the Rigetti report I used, the US Department of Commerce award of up to $100 million came with a minority, non-controlling equity stake for the Department. I did not see equivalent terms for D-Wave’s CHIPS Act agreement in what I opened, so I do not say what, if any, equity comes with it. Funding agreements often come with milestones and conditions, so the headline amount is a ceiling, not cash received."),
      ],
    },
    {
      id: "checklist",
      heading: "A checklist for reading any quantum company",
      blocks: [
        ol(
          "Start with the primary documents. Quarterly results are filed as Form 8-K exhibits and quarterly reports as Form 10-Q on the SEC’s EDGAR database for US-listed companies. The company’s investor-relations page links to them.",
          "Look at revenue and its source. Who are the customers? Is it government, research, cloud access, or hardware sales? Is one customer a large part of it?",
          "Separate organic growth from acquisitions. A 336% jump (as at IonQ) deserves the question: how much was bought?",
          "Read the operating loss, not only the net result. IonQ’s $564.0 million profit and $433.1 million operating loss show why.",
          "Compare GAAP and adjusted figures and read what was excluded.",
          "Check cash and the likely runway, then ask how the company plans to fund itself and whether new shares are likely.",
          "Distinguish bookings, backlog (RPO) and revenue, and ask when the backlog converts.",
          "Translate technical claims into consequences, as with the 99.5% fidelity example.",
          "Check whether funding is received or conditional on milestones.",
          "Read the risk factors section of the annual report. Companies are required to list what could go wrong, and the lists for quantum firms are long."
        ),
        p("None of these steps tells you whether a share is a good investment. They tell you what the company is, what it has, and what it is claiming, which is the foundation for any judgment."),
      ],
    },
    {
      id: "arithmetic",
      heading: "Four calculations to practise, with made-up numbers",
      blocks: [
        p("Reading a company release is easier after you have done the arithmetic on a simple example. The company below is invented, and so are all its numbers. Nothing here describes a real firm or suggests that any share is a good or bad purchase. The aim is only to practise the calculations that the walkthrough above used on real releases."),
        h3("Calculation 1: market value and the price-to-sales ratio"),
        p("Suppose 'Example Quantum Inc.' has 200 million shares, a share price of $10 and annual revenue of $50 million. Its market value (market capitalisation) is 200 million × $10 = $2.0 billion. The price-to-sales ratio is $2,000 million ÷ $50 million = 40. That means investors are paying $40 for every $1 of yearly sales. For comparison, a mature profitable company might have a ratio of 1 to 5. A high ratio is not an error. It says that the price already assumes large future growth, and if the growth is slower, the price may fall."),
        h3("Calculation 2: runway"),
        p("The company has $400 million in cash and lost $100 million over the last year at the operating level. If the loss stays the same, the cash lasts 400 ÷ 100 = 4 years. If the loss doubles because the company is building a new factory, the runway is 2 years. If it also raises $300 million by selling shares, the cash becomes $700 million and the runway at the doubled loss is 3.5 years. Runway depends on three things: the cash, the loss and the new money, and a change in any of them changes the answer."),
        h3("Calculation 3: dilution across two rounds"),
        p("The company starts with 200 million shares. In round one it sells 40 million new shares, and in round two it sells another 50 million. After both rounds it has 290 million shares. A holder of 2 million shares began with 1.0% (2 ÷ 200). After round one the stake is 2 ÷ 240 = 0.833%, and after round two it is 2 ÷ 290 = 0.690%. The total dilution is 1 − 200 ÷ 290 = 31.0% of the original slice. Note that the two rounds cut the slice by 16.7% (1 − 200 ÷ 240) and 17.2% (1 − 240 ÷ 290), and these compound to 31.0%, not to the 33.9% you would get by adding the two percentages."),
        h3("Calculation 4: why a fall is harder to recover from than it looks"),
        p("A share that falls 50% needs to rise 100% to get back to where it started, because the base is smaller after the fall. The general rule is that a fall of d percent needs a rise of 1 ÷ (1 − d/100) − 1 to recover."),
        table(
          ["Fall", "Rise needed to recover"],
          [
            ["10%", "11.1%"],
            ["20%", "25.0%"],
            ["30%", "42.9%"],
            ["50%", "100.0%"],
            ["70%", "233.3%"],
            ["90%", "900.0%"],
          ],
          "The recovery arithmetic for a price fall. My own calculation, applying 1 ÷ (1 − fall) − 1."),
        p("Shares of young technology companies have fallen by 50% or more more than once in their histories, so these figures are not hypothetical for the sector. I did not collect price histories for this lesson, so I make no claim about any specific company or its past falls. The point of the table is the asymmetry. Large falls need much larger rises, which is one reason position size and risk limits matter more than forecasts."),
        callout("Not advice", "These exercises teach arithmetic. They do not tell you what to buy, hold or sell. If you consider investing, speak to a qualified adviser about your situation, and never invest money you cannot afford to lose."),
      ],
    },
    {
      id: "claims-to-numbers",
      heading: "Turning technical claims into numbers",
      blocks: [
        p("The checklist asked you to translate technical claims into consequences. Here is the method with an example in the style of the hardware lessons. Suppose a release says a processor has 'two-qubit gate fidelity of 99.9%'. What does that mean for a circuit?"),
        ol(
          "Convert fidelity to error: 99.9% fidelity is an error of 0.1% per two-qubit gate, or 0.001.",
          "Pick a circuit size. A circuit with 100 two-qubit gates has a chance of no gate error of 0.999¹⁰⁰ = 0.905, about 90%.",
          "A circuit with 1,000 gates has 0.999¹⁰⁰⁰ = 0.368, about 37%.",
          "A circuit with 10,000 gates has 0.999¹⁰⁰⁰⁰ = 0.000045, effectively zero.",
          "Compare with what the algorithm needs. Algorithms that matter commercially are usually estimated to need very large gate counts, so even 99.9% is far from enough without error correction.",
        ),
        p("This is the same arithmetic as in the error-budget example of the hardware practice set. It shows why a company's progress from 99% to 99.9% matters (the 100-gate success rate rises from 37% to 90%), and also why a single headline fidelity number does not mean the machine can run useful algorithms. A reader who can do this conversion can read a technical claim critically without needing a physics degree."),
        h3("Three more translations"),
        ul(
          "'We doubled our qubit count.' Ask what happened to the error rate and connectivity. More qubits with worse gates can reduce the size of the circuits you can run.",
          "'We achieved quantum advantage.' Ask: on what task, compared with which classical method, and was the result checked? The real-or-hype lesson lists these questions.",
          "'Our roadmap reaches a million qubits by year X.' A roadmap is a plan, not a result. Compare earlier roadmap dates with what was delivered, if the company has a history to check.",
        ),
        p("None of these questions needs a stock price. They are the same questions a scientist would ask, and they are the best protection against being swayed by a confident announcement."),
      ],
    },
    {
      id: "risks",
      heading: "The main risks, stated plainly",
      blocks: [
        table(
          ["Risk", "What it means here"],
          [
            ["Technology risk", "The machines that would deliver large benefits (error-corrected, with many logical qubits) do not yet exist. Estimates, such as under a million noisy qubits for factoring RSA-2048, show how far off they are."],
            ["Timing risk", "Even if the technology works, it may arrive later than expected. Companies burn cash while waiting."],
            ["Funding risk", "Losses must be financed by cash, share sales or government money. The runway table shows the scale."],
            ["Concentration risk", "A few contracts can make up most of a small company’s revenue, so one delay changes a year, as Rigetti’s Q4 dependence shows."],
            ["Accounting complexity", "Warrants and other instruments can swing reported profit by hundreds of millions of dollars without cash moving, as at IonQ."],
            ["Competition", "Different hardware approaches compete, and large technology companies run programmes of their own."],
            ["Hype", "Headlines can run ahead of results. The site’s hype-cycle page tracks this."],
          ],
          "A plain statement of the main risks, drawn from the figures above and the earlier pages."
        ),
        p("I give no view on how any of these should be weighed, nor on whether the shares of any company are fairly priced. Investors differ in how much risk they can bear, and prices move for many reasons unrelated to the technology."),
      ],
    },
    {
      id: "quantum-lens",
      heading: "Using what you learned about the technology",
      blocks: [
        p("The earlier pages in this learning centre give you tools that a financial summary does not. Here is how they connect."),
        ul(
          "Qubit counts are not the whole story. The error rate decides how long a circuit can run, as the fidelity example shows. When a company announces more qubits, ask about error rates.",
          "Different hardware types have different strengths. D-Wave’s annealing machines are not general gate-based computers, so their qubit counts cannot be compared directly, as the cost page explained.",
          "Cost and price. The cost page shows what systems sell for and what cloud time costs, which is a check on revenue claims.",
          "Advantage claims. The ‘why we need quantum computers’ page gives a checklist for judging whether a claimed speed-up is meaningful."
        ),
        p("A reader who combines the financial reading skills above with these technical ones is in a far better position to separate a sound claim from a loose one."),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        table(
          ["Lesson", "Example from the Q3 2026 results"],
          [
            ["Look beneath net income", "IonQ: net income $564.0M, operating loss $433.1M, non-cash warrant gain $896.2M"],
            ["Scale differs enormously", "IonQ $173.8M revenue, D-Wave $4.5M, Rigetti $1.4M"],
            ["Runway is a rough estimate", "About 13 quarters of cover for D-Wave on adjusted EBITDA; 12.7 for IonQ before its share sale"],
            ["Bookings, backlog and revenue differ", "D-Wave: bookings $1.9M, RPO $38.3M, revenue $4.5M"],
            ["Targets can hinge on one quarter", "Rigetti needs $9.1M of the $20M outlook in Q4"],
            ["Translate technical claims", "99.5% fidelity means 61% success over 100 gates and 0.7% over 1,000"],
            ["Check the primary source", "SEC filings and the company’s own releases"],
          ],
          "The page in one table."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Which quantum stock should I buy?"),
        p("I do not make recommendations. This page is meant to help you read the numbers. A decision about buying depends on your finances, risk tolerance and rules in your country, which a qualified adviser can help with."),
        h3("Why does IonQ show a profit if it loses money?"),
        p("Because the quarter included a non-cash gain of $896.2 million from changes in the accounting value of warrants. The operating loss was $433.1 million."),
        h3("Is a big cash balance a good sign?"),
        p("It gives the company time. Whether the time is used well is a separate question, and cash raised by selling shares dilutes existing owners."),
        h3("Where can I find the numbers myself?"),
        p("For US-listed companies, the SEC’s EDGAR database holds the filings, and the company’s investor-relations page has the earnings releases. Both are free."),
        h3("Do these figures change?"),
        p("Yes. They are for the quarter ended September 30, 2026. Later quarters will differ, so check the latest filings."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["IonQ’s Q3 2026 revenue was $173.8 million and a year earlier $39.9 million. What is the percentage growth?", "(173.8 − 39.9) ÷ 39.9 = 3.36, or 336%."],
          ["A company has $600 million in cash and an adjusted EBITDA loss of $40 million a quarter. How many quarters of cover is that, crudely?", "600 ÷ 40 = 15 quarters."],
          ["A company has 200 million shares and sells 50 million new ones. By what percentage does an existing holder’s ownership fall?", "1 − 200 ÷ 250 = 20%."],
          ["A company reports a $300 million profit that includes a $500 million non-cash gain. Was the underlying business profitable?", "Excluding the gain, the result would be a $200 million loss, so on that basis no."],
          ["What is the difference between bookings and revenue?", "Bookings are new contracts signed. Revenue is the part recognised as earned in the period."],
          ["A 99.0% gate fidelity means what success chance for a 200-gate circuit, using (1 − error)ⁿ?", "0.99²⁰⁰ = 0.134, about 13%."],
          ["Why is an annualised single-quarter figure unreliable for a lumpy business?", "Because a few contracts can make one quarter unrepresentative of the rest."],
        ),
      ],
    },
  ],
  refs: [
    { title: "IonQ Q3 2026 earnings release (Form 8-K, Exhibit 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0001824920/000119312526449779/ionq-ex99_1.htm", publisher: "IonQ, via the US Securities and Exchange Commission", note: "Opened. Revenue $173.8M, operating loss $433.1M, warrant gain $896.2M, net income $564.0M, adjusted EBITDA loss $133.6M, cash $1.7B ($3.7B pro forma), backlog $1.2B, FY2026 guidance $505M–$515M." },
    { title: "D-Wave Q3 2026 earnings release (Form 8-K, Exhibit 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0001907982/000190798226000180/qbts-20261110xexx991.htm", publisher: "D-Wave Quantum, via the US Securities and Exchange Commission", note: "Opened. Revenue $4.5M, GAAP net loss $48.2M, adjusted EBITDA loss $37.7M, cash $503.4M, bookings $1.9M, RPO $38.3M, CHIPS Act agreement of up to $100M." },
    { title: "Rigetti Reports Q3 2026 Results and Updates Quantum Computing Roadmap", url: "https://thequantuminsider.com/2026/11/11/rigetti-q3-2026-results-quantum-computing-roadmap/", publisher: "The Quantum Insider, November 11, 2026", note: "Opened. Revenue $1.4M, nine-month revenue $10.9M, operating loss $33.2M, cash $497.1M, 108-qubit system at 99.5% median two-qubit fidelity, roadmap targets. Its per-share figures do not match its dollar net-loss figures, and the company’s own release could not be fetched." },
  ],
};
