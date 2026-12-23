import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const stocksLesson: Lesson = {
  slug: "quantum-computing-stocks-explained",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Quantum Computing Stocks Explained: How to Read the Companies",
  seoTitle: "Quantum Computing Stocks Explained: IonQ, Rigetti and D-Wave Q3 2026 Results, Cash Runway and How to Read an Earnings Report",
  description:
    "An educational guide to quantum computing companies, not investment advice: what IonQ, Rigetti and D-Wave filed for the quarter ended September 30, 2026 (revenue, losses, cash, backlog), why net income can mislead, how warrants and share sales work, how to estimate cash runway two ways, and a checklist for reading any quantum company’s filings.",
  intro: [
    "This page is education, not investment advice. I am not a financial adviser. I do not say whether any share is cheap or dear, and I give no share prices, targets or recommendations. What it offers is the part that is useful whatever you decide: how to read what quantum computing companies actually report, using real figures from their latest filed results, and how to ask better questions about them.",
    "Listed quantum computing companies are unusual businesses. They are young, most of them spend far more than they earn, and they are building a technology whose large error-corrected machines do not exist yet. That makes their results harder to read than those of an established firm. One quarter can show a huge profit that is an accounting entry. Another can show fast revenue growth that comes largely from buying another company.",
    "Every company figure below comes from the earnings releases that IonQ, D-Wave and Rigetti filed with the US Securities and Exchange Commission (SEC) for the quarter ended September 30, 2026, or from the companies’ own investor-relations pages. I opened each of them on 23 December 2026. All amounts are in US dollars, as the filings state them. The ratios, runway estimates and reconciliations are my own arithmetic, checked in NumPy, and they are labelled as such.",
  ],
  youWillLearn: [
    "Where US-listed companies publish their results, and what Forms 8-K, 10-Q and 10-K are.",
    "What IonQ, D-Wave and Rigetti reported for the quarter ended September 30, 2026.",
    "Why IonQ’s quarter shows a net profit of $564.0 million alongside an operating loss of $433.1 million, line by line.",
    "Why Rigetti’s loss per share is $0.01 on one measure and $0.08 on another, and what that teaches about warrants.",
    "The difference between revenue, bookings and backlog, and how much of a backlog a company expects to deliver soon.",
    "How to estimate cash runway in two ways, and why the two answers differ.",
    "What a share sale with attached warrants does to existing owners, with IonQ’s October 2026 offering as the example.",
    "How to turn a gate-fidelity headline into a number you can reason with.",
  ],
  prerequisites: [{ slug: "cost-of-a-quantum-computer", title: "How Much Does a Quantum Computer Cost?" }],
  next: [
    { slug: "quantum-startups-explained", title: "Quantum Startups Explained" },
    { slug: "is-quantum-computing-real-or-hype", title: "Is Quantum Computing Real or Hype?" },
    { slug: "judging-quantum-advantage-claims", title: "Judging Quantum Advantage Claims" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "Explanations, examples and numbers on this page were written and computed for this site (NumPy 2.5.3); the page has no circuit widgets. Each reference was opened on 23 December 2026, and its note says what was checked there. Company figures are the companies’ own reported values for the quarter ended September 30, 2026, taken from their SEC filings and investor-relations pages; hardware figures are the companies’ or authors’ reported values at the date of the source. All ratios, runway estimates and reconciliations are my arithmetic. The page gives no share prices, valuations or forecasts, and nothing here is a recommendation to buy, sell or hold anything.",
  sections: [
    {
      id: "disclaimer",
      heading: "What this page is and is not",
      blocks: [
        callout("Not investment advice", "This page explains how to read company reports. It does not tell you what to buy, sell or hold, and it contains no share prices or forecasts. Shares in young technology companies can lose much of their value. If you are thinking about investing, check the rules in your country and speak to a qualified adviser."),
        p("There are two reasons to learn to read these reports even if you never own a share. First, they are a source of hard, audited or legally filed numbers about the industry: how much revenue the field really earns, how much it spends, and what customers pay for. Second, they show the gap between headline claims and financial reality, which is a useful check on hype."),
        p("I cover three US-listed companies, IonQ, D-Wave and Rigetti, because each filed results for the same quarter and I could open all three filings. There are other listed companies, many private ones, and large technology firms with quantum teams. The startups lesson covers the private side, and nothing here ranks one company against another."),
      ],
    },
    {
      id: "where-numbers-live",
      heading: "Where the numbers come from",
      blocks: [
        p("A US-listed company does not choose freely where to publish its results. The SEC’s investor-education site, Investor.gov, explains the main forms. A Form 8-K is a ‘current report’ about a significant event, such as an earnings release, and it generally has to be filed within four business days of the event. Earnings results are filed under Item 2.02, ‘Results of Operations and Financial Condition’, and the press release itself is usually attached as an exhibit under Item 9.01."),
        p("The 8-K earnings release is the fastest source, but it is the company’s own summary. Investor.gov describes the Form 10-Q as the quarterly report and the Form 10-K as the annual report. The 10-K holds the audited financial statements (Item 8), the company’s own discussion of results (Item 7, ‘Management’s Discussion and Analysis’, or MD&A) and the risk factors (Item 1A), which list the most significant risks the company sees. All of these filings are free on the SEC’s EDGAR database."),
        table(
          ["Filing", "What it is", "When you see it", "Best use"],
          [
            ["Form 8-K, Item 2.02 with Exhibit 99.1", "The earnings press release", "On results day", "Headline figures and the company’s adjusted measures"],
            ["Form 10-Q", "Quarterly report", "After quarters one, two and three", "Fuller statements and notes for the quarter"],
            ["Form 10-K", "Annual report", "Once a year", "Audited statements, MD&A, risk factors"],
            ["Investor-relations news page", "Company announcements, such as orders or share sales", "Any time", "Details of a deal, in the company’s words"],
          ],
          "Summarised from Investor.gov’s pages ‘How to Read an 8-K’ and ‘How to Read a 10-K/10-Q’."
        ),
        p("The SEC’s Beginners’ Guide to Financial Statements adds the idea that matters most on this page. An income statement shows whether a company made a profit or a loss over a period. A cash flow statement shows whether it generated or used cash, split into operating, investing and financing activities. For loss-making quantum companies those two answers can be far apart, and the rest of this page is mostly about why."),
      ],
    },
    {
      id: "snapshot",
      heading: "Three companies, one quarter",
      blocks: [
        p("The table gives the main figures for the quarter ended September 30, 2026 (often written Q3 2026). All amounts are US dollars, rounded to one decimal place in millions, and all come from the three companies’ 8-K earnings releases."),
        table(
          ["Item", "IonQ", "D-Wave", "Rigetti"],
          [
            ["Q3 2026 revenue", "$173.8 million", "$4.5 million", "$1.4 million"],
            ["Q3 2025 revenue", "$39.9 million", "$3.7 million", "$1.9 million"],
            ["Nine-month revenue, 2026 vs 2025", "$318.5M vs $68.1M", "$10.4M vs $21.8M", "$10.9M vs $5.2M"],
            ["Loss from operations", "$433.1 million", "$53.5 million", "$33.2 million"],
            ["Adjusted EBITDA or non-GAAP loss (company’s own measure)", "Adjusted EBITDA loss $133.6 million", "Adjusted EBITDA loss $37.7 million", "Non-GAAP net loss $20.5 million"],
            ["GAAP net result", "Profit of $564.0 million", "Loss of $48.2 million", "Loss of $3.1 million"],
            ["Cash and investments at September 30, 2026", "$1.7 billion ($3.7 billion pro forma)", "$503.4 million", "$497.1 million, no debt"],
            ["Backlog or remaining performance obligations", "$1.2 billion", "$38.3 million", "Not given in the release"],
            ["2026 revenue outlook", "$505 million to $515 million", "None given", "About $20 million"],
          ],
          "From the Form 8-K earnings releases (Exhibit 99.1) of IonQ, D-Wave and Rigetti for the quarter ended September 30, 2026. Each company chooses its own adjusted measure, so the adjusted row compares unlike things."
        ),
        p("Three things stand out. The first is scale. IonQ’s quarterly revenue is about 39 times D-Wave’s and about 124 times Rigetti’s (173.8 ÷ 4.5 = 38.6 and 173.8 ÷ 1.4 = 124.1; my arithmetic). The second is that all three lost money from operations. The third is that revenue is lumpy. D-Wave’s nine-month revenue fell by about 52% from a year earlier, and Rigetti’s third-quarter revenue fell by about 28% even though its nine-month revenue roughly doubled. In small companies a single system sale can move a whole year."),
        callout("What these numbers do not mean", "A larger revenue figure is not a verdict on whose technology is better, and a smaller loss is not a verdict on who will succeed. The three companies sell different things, and as the next section shows, a large part of IonQ’s revenue in this quarter came from a chip-manufacturing business it bought."),
      ],
    },
    {
      id: "ionq",
      heading: "Reading IonQ’s quarter: how a profit can sit on top of a loss",
      blocks: [
        p("IonQ’s net income attributable to the company was $564.0 million for the quarter, against a net loss of $1,055.0 million a year earlier. A reader who sees only that line would think the company had become very profitable. The statement of operations in the same release tells a different story, and following it line by line is the most useful habit this page can teach."),
        table(
          ["Line in IonQ’s statement of operations, Q3 2026", "Amount (US$ thousands)"],
          [
            ["Revenue", "173,831"],
            ["Total operating costs and expenses", "606,906"],
            ["Loss from operations", "(433,075)"],
            ["Gain on change in fair value of warrant liabilities", "896,156"],
            ["Interest income, net", "19,844"],
            ["Interest expense", "(2,315)"],
            ["Other income (expense), net", "(59,198)"],
            ["Income before income tax", "421,412"],
            ["Income tax benefit", "141,702"],
            ["Net income", "563,114"],
            ["Net loss attributable to noncontrolling interests", "(843)"],
            ["Net income attributable to IonQ, Inc.", "563,957"],
          ],
          "From IonQ’s Q3 2026 earnings release (Form 8-K, Exhibit 99.1). Brackets mean a negative number."
        ),
        example(
          "Adding the lines up yourself",
          "Start from the operating loss: −433,075.",
          "Add the warrant gain, net interest income, interest expense and other items: −433,075 + 896,156 + 19,844 − 2,315 − 59,198 = 421,412. That matches the release’s income before tax.",
          "Add the tax benefit: 421,412 + 141,702 = 563,114, the release’s net income.",
          "The noncontrolling-interest line is a loss of 843 that belongs to outside owners of a part of the group, so it is added back: 563,114 + 843 = 563,957, the figure attributable to IonQ.",
          "Remove the warrant gain from the pre-tax figure: 421,412 − 896,156 = −474,744. Without that one line the quarter was a pre-tax loss of about $474.7 million (my arithmetic)."
        ),
        p("The release itself says the net income reflects ‘the non-cash mark-to-market impact of warrants’. A warrant is a right to buy shares at a set price. When a company has to record certain warrants as liabilities, it must revalue them each quarter, and the change runs through the income statement even though no cash moves. The year-earlier quarter had a warrant loss of $881.8 million, which is why that quarter showed a loss of over a billion dollars. Neither swing tells you how the business performed."),
        h3("How much of the growth was bought?"),
        p("Revenue grew from $39.9 million to $173.8 million, which is 173.8 ÷ 39.9 = 4.36 times, or growth of 336%. The release splits the quarter into two segments: the IonQ Platform segment at $90.3 million, described as up 127%, and the SkyWater Foundry Services segment at $83.5 million. SkyWater is a chip manufacturer whose acquisition IonQ closed during the quarter, according to the finance chief’s quote in the release. So about 48% of the quarter’s revenue (83.5 ÷ 173.8) came from the newly bought foundry business (my arithmetic). The release does not give a full split between acquired and organic growth, and it lists $42.7 million of acquisition transaction and integration costs for the quarter."),
        example(
          "What the full-year guidance implies for the last quarter",
          "IonQ guided to 2026 revenue of $505 million to $515 million. The mid-point is $510 million.",
          "Nine-month revenue was $318.5 million (318,549 thousand).",
          "So the guidance implies fourth-quarter revenue of 510.0 − 318.5 = $191.5 million at the mid-point, or $186.5 million to $196.5 million across the range.",
          "That is about 1.10 times the third quarter’s $173.8 million (191.5 ÷ 173.8). This is arithmetic on the company’s own guidance, not a forecast of mine."
        ),
        p("Neither the GAAP figure nor the adjusted figure is ‘wrong’. GAAP (generally accepted accounting principles) includes everything. IonQ’s adjusted EBITDA, as the release defines it, removes items including interest, tax, depreciation and amortisation, stock-based compensation, changes in fair value such as the warrant revaluation, and acquisition costs. On that measure the quarter was a loss of $133.6 million, about 77 cents for every dollar of revenue (133.6 ÷ 173.8). The skill is to read both and ask what each leaves out."),
      ],
    },
    {
      id: "dwave",
      heading: "Reading D-Wave’s quarter: bookings, backlog and revenue",
      blocks: [
        p("D-Wave’s revenue was $4.5 million, up 21% from $3.7 million. Its GAAP net loss fell to $48.2 million ($0.13 per share) from $140.0 million ($0.41 per share) a year earlier. But its adjusted EBITDA loss widened from $20.6 million to $37.7 million, a rise of about 83% (37.66 ÷ 20.62 − 1; my arithmetic). When two measures move in opposite directions, look for the line that separates them."),
        p("Here the release names it. The fall in net loss ‘was primarily due to a $121.9 million decrease’ in non-cash charges from remeasuring the company’s warrant liability. In the year-earlier quarter D-Wave recorded a warrant charge of $121.9 million; in Q3 2026 it recorded none, and the release adds that the remaining public warrants were redeemed in November 2025. Meanwhile the loss from operations nearly doubled, from $27.7 million to $53.5 million. So the ‘improvement’ in the bottom line comes from a charge that stopped, while the operating business spent more. The same warrant effect that flattered IonQ’s quarter had hurt D-Wave’s quarter a year earlier."),
        h3("Three words that sound alike"),
        table(
          ["Term", "Meaning", "D-Wave’s figure"],
          [
            ["Revenue", "Money recognised as earned in the period", "$4.5 million in Q3 2026"],
            ["Bookings", "New contracts signed in the period, whether or not yet delivered", "$1.9 million in Q3 2026, down about 19% year on year; $37.4 million over nine months, up 611%"],
            ["Remaining performance obligations (RPO)", "Contracted work not yet recognised as revenue", "$38.3 million at September 30, 2026, up 1,221% from $2.9 million"],
          ],
          "From D-Wave’s Q3 2026 earnings release (Form 8-K, Exhibit 99.1). IonQ reports its RPO as a backlog of $1.2 billion."
        ),
        p("The three tell different stories. Quarterly bookings fell, the nine-month total is far above last year’s, and the RPO is large compared with revenue. The ratio of RPO to one quarter’s revenue is 38.3 ÷ 4.5 = 8.5, so the signed-but-undelivered work equals about eight and a half quarters of current revenue (my arithmetic). The release also says when D-Wave expects that work to turn into revenue: about 59% within 12 months and about 71% within 24 months. In dollars that is about 0.59 × 38.3 = $22.6 million in the next year and 0.71 × 38.3 = $27.2 million within two years (my arithmetic). An RPO figure is only as good as that timing, and as the customers paying."),
        h3("Margins and a purchase"),
        p("Gross profit is revenue minus the direct cost of delivering it. D-Wave’s gross margin fell from 71.4% to 52.9% (2,386 ÷ 4,513 and 2,669 ÷ 3,739). The release also shows that D-Wave completed its acquisition of Quantum Circuits in January 2026, with $252.8 million of cash paid for businesses, net of cash acquired, in the nine-month cash flow statement. Acquisitions change what a company is, so year-on-year comparisons after a purchase compare two different businesses."),
        p("Finally, D-Wave says it executed a definitive agreement with the US Department of Commerce giving it access to up to $100 million of CHIPS and Science Act funding, paid in instalments when specified milestones and conditions are met. ‘Up to’ is a ceiling, not cash received."),
        callout("Two platforms, two meanings of ‘qubit’", "D-Wave’s release describes two lines of technology: annealing systems, such as a 4,400-plus-qubit Advantage2 system, and a gate-model programme that plans a 10,000-qubit machine designed to give 100 logical qubits. A qubit count means something different in each line, so the numbers cannot simply be compared with each other or with another company’s. The common myths lesson explains what an annealer is."),
      ],
    },
    {
      id: "rigetti",
      heading: "Reading Rigetti’s quarter: one order, one quarter, two kinds of loss per share",
      blocks: [
        p("Rigetti’s revenue was $1.4 million for the quarter (down from $1.9 million) and $10.9 million for the nine months (up from $5.2 million). Its 2026 outlook is ‘approximately $20 million’, and the release says this assumes customer acceptance of the C-DAC system, and the related revenue recognition, in the fourth quarter. The arithmetic is 20.0 − 10.9 = $9.1 million that would have to be recognised in the last quarter alone (my arithmetic)."),
        p("There is an India link here. In a release on its investor-relations site dated January 20, 2026, Rigetti announced an $8.4 million purchase order (the release shows a dollar sign without naming the currency) for a 108-qubit quantum computer from India’s Centre for Development of Advanced Computing (C-DAC), which the release describes as an R&D organisation of the Ministry of Electronics and Information Technology. The system was to be installed at C-DAC’s Bengaluru centre and deployed in the second half of 2026. That order is close in size to the $9.1 million gap, which shows how one customer acceptance can decide whether a small company meets its year. The releases do not say how the order will be recognised as revenue, so I do not equate the two."),
        h3("Why the loss per share is $0.01 and also $0.08"),
        p("An earlier version of this page relied on a news report that gave a $3.1 million net loss beside a ‘$0.08 per share’ figure, which looked inconsistent. Rigetti’s own filed release resolves it. It reports basic net loss per share of $0.01 and diluted net loss per share of $0.08. The SEC’s beginners’ guide describes earnings per share as net income divided by the number of shares. Basic uses the shares that exist. Diluted asks what the figure would be if instruments such as warrants were turned into shares."),
        example(
          "Rebuilding Rigetti’s two per-share figures",
          "Basic: GAAP net loss of $3,137 thousand ÷ 336,411 thousand weighted shares = $0.0093, which rounds to $0.01.",
          "The quarter included a gain of $25,291 thousand from the change in fair value of derivative warrant liabilities. Without it, the operating loss of $33,186 thousand plus interest income of $4,758 thousand gives −33,186 + 4,758 = −$28,428 thousand.",
          "The release’s diluted calculation uses a numerator of −$28,428 thousand, exactly the loss without the warrant gain, and 338,913 thousand shares.",
          "Diluted: 28,428 ÷ 338,913 = $0.0839, which rounds to $0.08.",
          "So the diluted figure treats the warrants as if they had become shares, which removes the paper gain they produced. The release shows the numbers but does not explain them; the match is my arithmetic."
        ),
        p("The release also gives a non-GAAP net loss of $20.5 million ($0.06 per share), which it defines as GAAP net loss excluding stock-based compensation and the changes in fair value of warrant and earn-out liabilities. Three honest numbers, three different questions."),
        h3("A technical milestone, translated"),
        p("Rigetti reports that its Cepheus-1-108Q system ‘achieved 99.5% median two-qubit gate fidelity’, with 99.6% on an 80-qubit sublattice and 99.7% on a 50-qubit sublattice. Its stated targets are a 300-plus-qubit system at about 99.7% median two-qubit fidelity by mid-2028, and a path toward systems of about 1,000 qubits at about 99.9% within roughly three years. These are company targets, not results. The section on technical claims below turns such fidelity figures into success chances."),
      ],
    },
    {
      id: "runway",
      heading: "Cash runway, estimated two ways",
      blocks: [
        p("Companies that lose money live on their cash, so a natural question is how long it would last. A rough runway is cash divided by the amount lost or spent per quarter. The answer depends a lot on which ‘amount’ you choose, so I compute two."),
        math(["runway (quarters) ≈ cash and investments ÷ cash used per quarter", "cash used per quarter ≈ nine-month operating cash outflow ÷ 3"], "The crude runway estimate used below. It assumes spending stays flat and ignores new money, capital spending and acquisitions."),
        table(
          ["Company", "Cash and investments", "Method A: adjusted loss per quarter", "Runway A", "Method B: operating cash used per quarter", "Runway B"],
          [
            ["IonQ (September 30)", "$1.7 billion", "$133.6M (adjusted EBITDA)", "12.7", "$190.1M (570.3 ÷ 3)", "8.9"],
            ["IonQ (pro forma, after the $2.0B sale)", "$3.7 billion", "$133.6M", "27.7", "$190.1M", "19.5"],
            ["D-Wave", "$503.4 million", "$37.7M (adjusted EBITDA)", "13.4", "$36.3M (109.0 ÷ 3)", "13.9"],
            ["Rigetti", "$497.1 million", "$20.5M (non-GAAP net loss)", "24.3", "$16.4M (49.1 ÷ 3)", "30.4"],
          ],
          "My arithmetic from the three releases. Method B uses ‘net cash used in operating activities’ for the nine months to September 30, 2026, divided by three."
        ),
        p("For D-Wave the two methods agree. For IonQ they do not: actual operating cash used (about $190 million a quarter) is well above the adjusted EBITDA loss ($133.6 million), so the cash-based runway is about four quarters shorter. That gap is a reason to read the cash flow statement and not only the company’s adjusted measure. For Rigetti the cash method gives a longer runway than the non-GAAP loss, because some costs in the loss were not paid in cash during the period."),
        p("A runway of 13 quarters means about three years if spending stays flat. It does not mean the company is safe for three years. Growth plans raise spending; acquisitions use cash (IonQ spent $34.9 million on property and equipment in the nine months, outside operating cash flow); new contracts or share sales add cash. You can see why quantum companies raise money regularly: IonQ’s $2.0 billion sale roughly doubled its pro forma cash."),
        h3("Cash compared with revenue"),
        table(
          ["Company", "Cash ÷ yearly revenue (rough)", "How I calculated it"],
          [
            ["IonQ", "about 3.3", "$1.7 billion ÷ $510 million, the mid-point of its 2026 guidance"],
            ["D-Wave", "about 28", "$503.4 million ÷ (Q3 revenue of $4.5 million × 4), an annualisation that assumes every quarter equals Q3"],
            ["Rigetti", "about 25", "$497.1 million ÷ its outlook of about $20 million"],
          ],
          "My arithmetic. D-Wave gave no 2026 revenue outlook, so its row uses a crude annualisation."
        ),
        p("A cash balance 25 times yearly revenue means the company is funded mainly to develop the technology, and that today’s sales are small next to its resources. Whether that bet pays off depends on whether the technology matures, which is what the rest of this site examines."),
      ],
    },
    {
      id: "dilution",
      heading: "New shares and warrants: what a share sale does to existing owners",
      blocks: [
        p("When a company sells new shares, its cash rises but each existing share becomes a smaller slice of the company. This is called dilution. It is not automatically bad: if the money is used well, the whole company can become more valuable. The startups lesson works through dilution across private funding rounds with made-up numbers. Here is the same idea with a real, filed deal."),
        p("IonQ’s investor-relations release of October 14, 2026 describes a $2.0 billion equity offering to an entity managed by Heights Capital Management. It consisted of 20,500,000 shares of common stock, 29,500,000 pre-funded warrants, and a further 100,000,000 seven-year warrants. IonQ’s Q3 release says the offering closed on October 16, 2026."),
        example(
          "How big is the slice change? (rough)",
          "Take IonQ’s weighted-average basic share count for Q3 2026, 388.6 million, as a stand-in for shares outstanding. The release does not give the period-end count, so this is an approximation.",
          "Add the 20.5 million shares and 29.5 million pre-funded warrants, treating the latter as shares: 388.6 + 50.0 = 438.6 million.",
          "An existing holder’s slice becomes 388.6 ÷ 438.6 = 0.886 of what it was, an 11.4% reduction.",
          "If the 100 million seven-year warrants were also exercised one day, the count would be 538.6 million and the slice 388.6 ÷ 538.6 = 0.722 of the original, a 27.9% reduction. Whether they are ever exercised depends on future events, so this is the outer bound, not a prediction (my arithmetic)."
        ),
        p("Dilution across several sales compounds rather than adds. If one sale cuts your slice by 16.7% and a second by 17.2%, the total cut is 1 − (1 − 0.167) × (1 − 0.172) = 31.0%, not 33.9%. Warrants matter twice: once as possible future shares, and again in the accounting, where revaluing them can swing reported profit by hundreds of millions of dollars, as the IonQ and D-Wave quarters showed."),
        p("Government money can also come with strings. Rigetti’s release says that its agreement with the US Department of Commerce for an award of up to $100 million gave the Department ‘a minority, non-controlling equity stake’ in Rigetti, so that award also changes who owns the company. D-Wave’s release describes its own agreement as milestone-based funding and does not mention an equity stake."),
      ],
    },
    {
      id: "glossary",
      heading: "Glossary of terms in earnings releases",
      blocks: [
        table(
          ["Term", "Plain meaning"],
          [
            ["GAAP", "Generally accepted accounting principles: the standard rules. Includes every item, cash or not."],
            ["Non-GAAP or adjusted", "The company’s own version, leaving out items it chooses. Each release defines its measure; read that definition."],
            ["EBITDA", "Earnings before interest, tax, depreciation and amortisation. Adjusted EBITDA removes further items the company lists."],
            ["Loss from operations", "Revenue minus the costs of running the business, before interest, tax and financial-instrument gains or losses."],
            ["Warrant", "A right to buy shares at a set price. Some must be revalued every quarter, with the change shown as a gain or loss."],
            ["Fair-value gain or loss", "A change in the recorded value of an asset or liability. Non-cash."],
            ["Basic and diluted EPS", "Earnings (or loss) per share using existing shares, and as if warrants and similar instruments had become shares."],
            ["Bookings", "New contracts signed in a period."],
            ["RPO or backlog", "Contracted work not yet recognised as revenue."],
            ["Segment", "A part of the business reported separately, such as IonQ’s Platform and Foundry Services segments."],
            ["Noncontrolling interest", "The share of a subsidiary’s result that belongs to outside owners."],
            ["Pro forma", "Figures restated as if an event, such as a share sale, had already happened."],
            ["Dilution", "Each existing share becoming a smaller slice because new shares were issued."],
            ["Runway", "How long cash lasts at the current rate of spending."],
          ],
          "Short definitions in plain words, matched to how the three releases use each term."
        ),
      ],
    },
    {
      id: "walkthrough",
      heading: "A worked walkthrough: reading a release in ten minutes",
      blocks: [
        p("Here is a routine you can apply to any quarter. I follow the order in which I read IonQ’s release, with its numbers."),
        ol(
          "Find revenue and the year-earlier figure. IonQ: $173.8 million against $39.9 million. Growth = 173.8 ÷ 39.9 − 1 = 3.36, so 336%.",
          "Look for segments or acquisitions behind the growth. IonQ: $83.5 million of the $173.8 million came from the SkyWater Foundry Services segment, bought during the quarter.",
          "Find the loss from operations. IonQ: $433.1 million. Costs were 173.8 + 433.1 = $606.9 million, so the company spent about $3.49 for each $1.00 of revenue (606.9 ÷ 173.8).",
          "List every line between the operating loss and the bottom line and add them up. IonQ’s lines reconcile exactly, as the example above shows. If your sum lands far from the reported figure, you have missed a line, and that is where to read.",
          "Read the cash flow statement. IonQ used $570.3 million in operating activities over nine months, which is $190.1 million a quarter. Its nine-month adjusted EBITDA loss of $350.6 million is only $116.9 million a quarter, so cash spending ran about 1.6 times the adjusted loss (190.1 ÷ 116.9).",
          "Compare cash with that spending, as in the runway table, and note any share sale after the quarter.",
          "Find the guidance and work out what it implies for the remaining quarter.",
          "Read the definition of each adjusted measure: what exactly was excluded?"
        ),
        callout("Why adding it up matters", "An earlier version of this page added only three lines of IonQ’s statement and was left with an unexplained gap of about $40.8 million. Opening the full statement showed the missing lines: net interest income of $19.8 million, interest expense of $2.3 million and other expense of $59.2 million, which together come to −$41.7 million, plus the noncontrolling-interest adjustment of $0.8 million. Once every line is in, the sum is exact. A gap is a reading task, not something to explain away."),
      ],
    },
    {
      id: "claims-to-numbers",
      heading: "Turning technical claims into numbers",
      blocks: [
        p("Earnings releases mix money with technical claims. A fidelity is the chance that a gate does what it should, so 99.5% fidelity means an error of about 0.5% per gate. A simple model, which ignores the details of how errors combine, says a circuit of n two-qubit gates runs without any gate error with probability (1 − error)ⁿ."),
        table(
          ["Two-qubit fidelity", "Who reports it", "100 gates", "1,000 gates", "10,000 gates"],
          [
            ["99.0%", "Illustration", "0.366", "about 0.00004", "about 0"],
            ["99.5%", "Rigetti, median on its 108-qubit system", "0.606", "0.0067", "about 0"],
            ["99.9%", "The error rate assumed by Gidney’s 2025 estimate, and Rigetti’s longer-term target", "0.905", "0.368", "0.000045"],
            ["99.99%", "IonQ’s release says it achieved this in 2025", "0.990", "0.905", "0.368"],
          ],
          "Chance of a circuit with no gate error, (fidelity)ⁿ, computed in NumPy. The fidelity figures are the companies’ or authors’ stated values; the simple model is mine and leaves out error correction."
        ),
        p("Craig Gidney’s 2025 paper estimates that a 2048-bit RSA number could be factored in less than a week by a machine with fewer than a million noisy qubits, assuming a uniform gate error rate of 0.1%, a surface-code cycle time of one microsecond and a control reaction time of ten microseconds. Two lessons follow from the table. First, every tenfold cut in error rate multiplies the length of circuit you can run by about ten. Second, even at 0.1% error, factoring needs far longer computations than any raw circuit can survive, which is why the estimate relies on error correction (combining many noisy qubits into fewer, more reliable logical qubits) and why the qubit count is so large."),
        callout("Read the qualifier", "Rigetti’s figure is a median over a 108-qubit system; IonQ’s 99.99% is a record claim in a company boilerplate, without the qubit count or test details in the release. A median, a best pair and a sublattice are different things. Ask which one a headline uses before comparing two companies."),
        h3("Three more translations"),
        ul(
          "‘We doubled our qubit count.’ Ask what happened to the error rate and the connections between qubits. More qubits with worse gates can shrink the circuits you can run.",
          "‘We achieved quantum advantage.’ Ask: on what task, compared with which classical method, and was the result checked? The lesson on judging advantage claims gives the full list of questions.",
          "‘Our roadmap reaches 1,000 qubits in about three years.’ A roadmap is a plan, not a result. Later, compare the dates with what was delivered."
        ),
        p("None of these questions needs a share price. They are the questions a careful scientist would ask, and they are good protection against a confident announcement."),
      ],
    },
    {
      id: "arithmetic",
      heading: "Two calculations to practise, with made-up numbers",
      blocks: [
        p("The company below is invented, and so are its numbers. Nothing here describes a real firm or suggests that any share is a good or bad purchase. The aim is only to practise arithmetic that the sections above used on real filings."),
        h3("Calculation 1: a warrant swing"),
        p("‘Example Quantum Inc.’ has revenue of $20 million and a loss from operations of $60 million. Its warrants are revalued, producing a non-cash gain of $90 million. Interest income is $5 million and there is no tax. Net income is −60 + 90 + 5 = $35 million, a profit. Without the warrant gain the result is −60 + 5 = −$55 million. With 100 million shares, basic earnings per share are 35 ÷ 100 = $0.35. If the diluted calculation removes the warrant gain and adds 10 million shares for the warrants, diluted EPS is −55 ÷ 110 = −$0.50: a profit on one line and a loss on the next, from the same quarter."),
        h3("Calculation 2: why a fall is harder to recover from than it looks"),
        p("Any quantity that falls 50% must rise 100% to get back to where it started, because the base is smaller after the fall. In general a fall of d percent needs a rise of 1 ÷ (1 − d/100) − 1. This is pure arithmetic about percentages; it applies to revenue, cash balances or anything else."),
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
          "My calculation, applying 1 ÷ (1 − fall) − 1."
        ),
        p("D-Wave’s nine-month revenue fell by about 52% year on year, from $21.8 million to $10.4 million. To get back to the earlier level, it would have to rise by 21,835 ÷ 10,447 − 1 = 109% (my arithmetic, using the release’s figures in thousands). The asymmetry is the point: a big fall needs a much bigger rise."),
      ],
    },
    {
      id: "risks",
      heading: "The main risks, stated plainly",
      blocks: [
        p("Investor.gov notes that the risk factors in a 10-K list the most significant risks the company sees, generally in order of importance. The table below is not a substitute for reading them. It sums up what the figures on this page show."),
        table(
          ["Risk", "What it means here"],
          [
            ["Technology risk", "Large error-corrected machines do not exist yet. Gidney’s estimate of fewer than a million noisy qubits at 0.1% error for RSA-2048 shows the scale still to be built."],
            ["Timing risk", "Even if the technology works, it may arrive later than planned, and companies spend cash while waiting."],
            ["Funding risk", "Losses are paid for with cash, share sales or government money. The runway table shows the scale."],
            ["Concentration risk", "One customer can decide a small company’s year, as Rigetti’s outlook depending on one acceptance shows."],
            ["Accounting complexity", "Warrant revaluations swung IonQ’s result by $896.2 million this quarter and D-Wave’s by $121.9 million a year earlier, with no cash moving."],
            ["Acquisition effects", "About 48% of IonQ’s quarterly revenue came from a business bought in the quarter; D-Wave also bought a company this year. Growth figures then mix old and new businesses."],
            ["Hype", "Headlines can run ahead of results. The real-or-hype lesson tracks this."],
          ],
          "A plain summary drawn from the filings opened for this page."
        ),
        p("I give no view on how these risks should be weighed, nor on whether any company’s shares are fairly priced. People differ in how much risk they can bear, and prices move for many reasons that have nothing to do with the technology."),
      ],
    },
    {
      id: "summary",
      heading: "Summary and common questions",
      blocks: [
        table(
          ["Lesson", "Example from the Q3 2026 filings"],
          [
            ["Look beneath net income", "IonQ: net income $564.0M, operating loss $433.1M, non-cash warrant gain $896.2M"],
            ["Add up every line", "IonQ’s statement reconciles exactly once interest, other expense and noncontrolling interest are included"],
            ["Ask how much growth was bought", "IonQ: $83.5M of $173.8M from the SkyWater segment"],
            ["Basic and diluted can differ a lot", "Rigetti: $0.01 and $0.08 loss per share in the same quarter"],
            ["Bookings, backlog and revenue differ", "D-Wave: bookings $1.9M, RPO $38.3M (59% expected within 12 months), revenue $4.5M"],
            ["Runway depends on the measure", "IonQ: 12.7 quarters on adjusted EBITDA, 8.9 on operating cash used"],
            ["Targets can hinge on one event", "Rigetti needs about $9.1M in Q4, with its outlook tied to one customer acceptance"],
            ["Translate technical claims", "99.5% fidelity gives about 61% no-error chance over 100 gates and 0.7% over 1,000"],
          ],
          "The page in one table."
        ),
        h3("Which quantum stock should I buy?"),
        p("I do not make recommendations. This page is meant to help you read the numbers. A decision about buying depends on your finances, your tolerance for risk and the rules in your country, which a qualified adviser can help with."),
        h3("Why does IonQ show a profit if it loses money?"),
        p("Because the quarter included a non-cash gain of $896.2 million from revaluing warrants and a tax benefit of $141.7 million. The loss from operations was $433.1 million."),
        h3("Is a big cash balance a good sign?"),
        p("It gives a company time. Whether the time is used well is a separate question, and cash raised by selling shares dilutes existing owners."),
        h3("Where can I find the numbers myself?"),
        p("On the SEC’s EDGAR database (search for the company, then look for Form 8-K Item 2.02 filings and Forms 10-Q and 10-K), and on each company’s investor-relations page. Both are free."),
        h3("Will these figures change?"),
        p("Yes. They are for the quarter ended September 30, 2026. Later quarters will differ, so always check the latest filing date."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["IonQ’s Q3 2026 revenue was $173.8 million and a year earlier $39.9 million. What is the percentage growth?", "Growth is (173.8 − 39.9) ÷ 39.9 = 133.9 ÷ 39.9 = 3.36, so revenue rose by 336%. Put another way, it was 4.36 times the earlier figure."],
          ["Of IonQ’s $173.8 million, $83.5 million came from the SkyWater Foundry Services segment. What share of revenue is that, and what is left for the IonQ Platform segment?", "83.5 ÷ 173.8 = 0.480, about 48%. The rest is 173.8 − 83.5 = $90.3 million, which matches the Platform segment figure in the release."],
          ["IonQ’s operating loss was $433,075 thousand, the warrant gain $896,156 thousand, net interest income $19,844 thousand, interest expense $2,315 thousand and other expense $59,198 thousand. What is income before tax?", "−433,075 + 896,156 + 19,844 − 2,315 − 59,198 = 421,412 thousand, or $421.4 million, exactly the release’s figure."],
          ["A company has $600 million in cash and used $120 million in operating activities over nine months. Crudely, how many quarters of cover is that?", "Per quarter it used 120 ÷ 3 = $40 million. Cover is 600 ÷ 40 = 15 quarters, about three and three-quarter years if spending stays flat and no new money arrives."],
          ["D-Wave reported RPO of $38.3 million and expects about 59% to become revenue within 12 months. How many dollars is that, and how does it compare with four quarters at Q3’s revenue of $4.5 million?", "0.59 × 38.3 = $22.6 million. Four quarters at $4.5 million is 4 × 4.5 = $18.0 million. So the backlog expected in the next year alone is larger than a year of revenue at the Q3 rate, if it is delivered and paid for on time."],
          ["Rigetti’s GAAP net loss was $3,137 thousand and it had a $25,291 thousand warrant gain. Its diluted share count was 338,913 thousand. Rebuild its diluted loss per share.", "Remove the warrant gain: −3,137 − 25,291 = −28,428 thousand. Divide: 28,428 ÷ 338,913 = 0.0839, so a diluted loss of $0.08 per share, matching the release."],
          ["Rigetti’s nine-month revenue was $10.9 million and its 2026 outlook about $20 million. How much must the fourth quarter bring, and how does it compare with the $8.4 million C-DAC order?", "20.0 − 10.9 = $9.1 million. That is about 1.08 times the $8.4 million order (9.05 ÷ 8.4), so the year depends heavily on one system. The releases do not say how the order is recognised, so this is a comparison of sizes only."],
          ["A company has 388.6 million shares and issues 50 million more. By what fraction does an existing holder’s slice shrink?", "The new slice is 388.6 ÷ 438.6 = 0.886 of the old one, so it shrinks by 1 − 0.886 = 11.4%."],
          ["A company reports a $300 million profit that includes a $500 million non-cash warrant gain. Was the business profitable before that gain?", "Without the gain the result is 300 − 500 = −$200 million, a loss. The profit came from revaluing warrants, not from operations."],
          ["A two-qubit gate fidelity of 99.0% gives what no-error chance for a 200-gate circuit, using (fidelity)ⁿ? And at 99.9%?", "0.99²⁰⁰ = 0.134, about 13%. At 99.9%, 0.999²⁰⁰ = 0.819, about 82%. A tenfold cut in error changes a mostly failing circuit into a mostly working one."],
          ["Why is an annualised single-quarter revenue figure unreliable for these companies?", "Because one system sale or one contract can make a quarter unrepresentative. D-Wave’s nine-month revenue fell 52% while its quarterly revenue rose 21%; multiplying one quarter by four hides that."],
        ),
      ],
    },
  ],
  refs: [
    { title: "IonQ Q3 2026 earnings release (Form 8-K, Exhibit 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0001824920/000119312526449779/ionq-ex99_1.htm", publisher: "IonQ, filed with the US Securities and Exchange Commission", note: "Opened 23 December 2026. Checked the statement of operations for the quarter ended September 30, 2026: revenue $173,831K (prior year $39,866K), total operating costs $606,906K, loss from operations $(433,075)K, warrant gain $896,156K (prior year loss $881,847K), interest income $19,844K, interest expense $(2,315)K, other expense $(59,198)K, income before tax $421,412K, tax benefit $141,702K, net income $563,114K, attributable to IonQ $563,957K; adjusted EBITDA $(133,608)K and its definition; segment figures ($90.3M Platform, $83.5M SkyWater Foundry Services); nine-month revenue $318,549K and operating cash used $(570,318)K; capital spending $(34,924)K; cash and investments $1.7B, $3.7B pro forma after the $2.0B offering closed October 16, 2026; backlog $1.2B; 2026 guidance $505M–$515M; acquisition costs $42,732K; weighted shares; the 99.99% fidelity statement in the company description." },
    { title: "D-Wave Q3 2026 earnings release (Form 8-K, Exhibit 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0001907982/000190798226000180/qbts-20261110xexx991.htm", publisher: "D-Wave Quantum, filed with the US Securities and Exchange Commission", note: "Opened 23 December 2026. Checked revenue $4,513K (prior $3,739K), gross profit $2,386K and $2,669K, loss from operations $(53,482)K and $(27,736)K, prior-year warrant charge $(121,859)K and the release’s sentence attributing the lower net loss to it, net loss $(48,197)K ($0.13 per share) and $(139,986)K ($0.41), adjusted EBITDA loss $(37,660)K and $(20,615)K with its definition, cash and securities $503.4M, bookings $1.9M and nine-month $37.4M, RPO $38.3M with about 59% expected within 12 months and 71% within 24, nine-month revenue $10.4M vs $21.8M, operating cash used $(109,025)K, the Quantum Circuits acquisition, the CHIPS Act agreement of up to $100M, and the annealing and gate-model descriptions." },
    { title: "Rigetti Computing Q3 2026 earnings release (Form 8-K, Exhibit 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0001838359/000110465926125152/rgti-ex99d1.htm", publisher: "Rigetti Computing, filed with the US Securities and Exchange Commission", note: "Opened 23 December 2026. Checked revenue $1,411K (prior $1,947K), nine-month revenue $10,949K vs $5,220K, operating loss $(33,186)K, interest income $4,758K, warrant gain $25,291K, net loss $(3,137)K, basic and diluted loss per share $(0.01) and $(0.08) with the diluted numerator $(28,428)K and 338,913K shares, non-GAAP net loss $(20,468)K and its definition, cash and investments $497.1M with no debt, operating cash used $(49,061)K, the outlook of about $20M tied to C-DAC acceptance in Q4, the 99.5%, 99.6% and 99.7% median fidelity statements, roadmap targets, and the Department of Commerce award with a minority equity stake." },
    { title: "Rigetti Announces Order for a 108-Qubit Quantum Computer from India’s Centre for Development of Advanced Computing (C-DAC)", url: "https://investors.rigetti.com/news-releases/news-release-details/rigetti-announces-order-108-qubit-quantum-computer-indias-centre", publisher: "Rigetti Computing investor relations, January 20, 2026", note: "Opened 23 December 2026. Checked the $8.4 million purchase order for a 108-qubit system, installation at C-DAC’s Bengaluru centre, deployment scheduled for the second half of 2026, and the description of C-DAC as an R&D organisation of the Ministry of Electronics and Information Technology. The release gives no revenue-recognition terms." },
    { title: "IonQ Announces Pricing of $2.0 Billion Equity Offering", url: "https://investors.ionq.com/news/news-details/2026/IonQ-Announces-Pricing-of-2-0-Billion-Equity-Offering/default.aspx", publisher: "IonQ investor relations, October 14, 2026", note: "Opened 23 December 2026. Checked the structure of the offering: 20,500,000 shares of common stock, 29,500,000 pre-funded warrants and 100,000,000 seven-year warrants, sold to an entity managed by Heights Capital Management. Share-price details on the page are deliberately not repeated here." },
    { title: "How to Read an 8-K", url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/how-read-8", publisher: "Investor.gov, SEC Office of Investor Education and Advocacy", note: "Opened 23 December 2026. Checked that Form 8-K is a current report on significant events, generally due within four business days, that Item 2.02 covers results of operations and financial condition, Item 9.01 financial statements and exhibits, and that filings are on EDGAR." },
    { title: "How to Read a 10-K/10-Q", url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/how-read", publisher: "Investor.gov, SEC Office of Investor Education and Advocacy", note: "Opened 23 December 2026. Checked the descriptions of the 10-K (annual) and 10-Q (quarterly), Item 1A risk factors listed in order of importance, Item 7 MD&A, and Item 8 audited financial statements with explanatory notes." },
    { title: "Beginners’ Guide to Financial Statements", url: "https://www.sec.gov/files/investor/pubs/begfinstmtguide.htm", publisher: "US Securities and Exchange Commission", note: "Opened 23 December 2026. Checked the descriptions of the income statement (profit or loss over a period, the bottom line), the cash flow statement (operating, investing and financing activities, and the point that profit and cash generation differ), the notes, and earnings per share as net income divided by shares." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits (arXiv:2505.15917)", url: "https://arxiv.org/abs/2505.15917", publisher: "Craig Gidney, arXiv, May 2025", note: "Opened 23 December 2026 (abstract page). Checked the abstract’s estimate of factoring a 2048-bit RSA integer in less than a week with fewer than a million noisy qubits, and its assumptions: a square grid with nearest-neighbour connections, a uniform gate error rate of 0.1%, a surface-code cycle time of 1 microsecond and a control reaction time of 10 microseconds." },
  ],
};
