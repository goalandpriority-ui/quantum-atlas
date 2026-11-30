export const INVESTMENT_REVIEWED = "November 2026";

export type Programme = {
  id: string;
  country: string;
  name: string;
  announced: string;
  localAmount: string;
  /** Approximate USD billions at the time of announcement, rounded. */
  approxUsdB: number;
  /** Programme length in years, if the announcement states one. */
  years: number | null;
  period: string;
  note: string;
  source: string;
  /** "check" means we wrote this from memory and want the reader to verify it against the source. */
  confidence: "high" | "check";
};

export const programmes: Programme[] = [
  {
    id: "uk",
    country: "United Kingdom",
    name: "National Quantum Strategy",
    announced: "March 2023",
    localAmount: "£2.5 billion",
    approxUsdB: 3.1,
    years: 10,
    period: "2024 to 2034",
    note: "Builds on the National Quantum Technologies Programme that began in 2014. Includes funding for hubs, a national quantum computing centre and skills.",
    source: "UK Government, National Quantum Strategy (2023)",
    confidence: "high",
  },
  {
    id: "germany",
    country: "Germany",
    name: "Quantum technologies programme",
    announced: "June 2020",
    localAmount: "€2 billion",
    approxUsdB: 2.2,
    years: null,
    period: "Announced as part of a 2020 economic stimulus package",
    note: "Funding for research and for building quantum computers in Germany. Check the federal ministry’s current programme documents for the timing.",
    source: "German federal government announcements (2020)",
    confidence: "check",
  },
  {
    id: "france",
    country: "France",
    name: "National quantum strategy",
    announced: "January 2021",
    localAmount: "€1.8 billion",
    approxUsdB: 2.2,
    years: 5,
    period: "Announced for roughly five years from 2021",
    note: "Combines public funding with expected private co-investment. Check how the total is split.",
    source: "French government announcement (2021)",
    confidence: "check",
  },
  {
    id: "us",
    country: "United States",
    name: "National Quantum Initiative Act",
    announced: "December 2018",
    localAmount: "About $1.2 billion authorised",
    approxUsdB: 1.2,
    years: 5,
    period: "Fiscal years 2019 to 2023 as first authorised",
    note: "An authorisation sets a ceiling, and the amounts appropriated each year are decided separately. The Act has been the subject of reauthorisation discussion, so check its current status. Agencies such as the Department of Energy and NSF also fund quantum research outside this Act.",
    source: "Public Law 115-368; Congress.gov",
    confidence: "high",
  },
  {
    id: "eu",
    country: "European Union",
    name: "Quantum Technologies Flagship",
    announced: "2018",
    localAmount: "€1 billion",
    approxUsdB: 1.1,
    years: 10,
    period: "Ten years from 2018",
    note: "A long-running research and innovation programme. Member states run their own programmes in addition.",
    source: "European Commission, Quantum Flagship",
    confidence: "high",
  },
  {
    id: "india",
    country: "India",
    name: "National Quantum Mission",
    announced: "April 2023 (Union Cabinet approval)",
    localAmount: "₹6,003.65 crore",
    approxUsdB: 0.73,
    years: 8,
    period: "2023–24 to 2030–31",
    note: "Targets include intermediate-scale quantum computers of 50 to 1,000 physical qubits, secure communication links and sensing. Thematic hubs were set up at leading institutes; check the Department of Science and Technology for the current list.",
    source: "Press Information Bureau and Department of Science and Technology, India",
    confidence: "high",
  },
  {
    id: "canada",
    country: "Canada",
    name: "National Quantum Strategy",
    announced: "January 2023",
    localAmount: "C$360 million",
    approxUsdB: 0.27,
    years: 7,
    period: "Announced over seven years",
    note: "Focuses on research, talent and commercialisation. Check the federal budget documents for how the amount is phased.",
    source: "Government of Canada, National Quantum Strategy",
    confidence: "check",
  },
  {
    id: "singapore",
    country: "Singapore",
    name: "National Quantum Strategy",
    announced: "May 2024",
    localAmount: "About S$300 million",
    approxUsdB: 0.22,
    years: 5,
    period: "Announced for about five years",
    note: "Includes support for a national quantum computing effort and for talent. The Centre for Quantum Technologies at NUS is the long-standing research base.",
    source: "National Research Foundation Singapore, announcement (2024)",
    confidence: "check",
  },
];

export type FundingEvent = {
  date: string;
  who: string;
  what: string;
  kind: "listing" | "funding" | "merger" | "programme";
  confidence: "high" | "check";
  source: string;
};

export const events: FundingEvent[] = [
  { date: "2018", who: "United States, European Union", what: "National Quantum Initiative Act signed in the US, and the EU Quantum Flagship launched.", kind: "programme", confidence: "high", source: "Public Law 115-368; European Commission" },
  { date: "Oct 2021", who: "IonQ", what: "Became the first publicly listed pure-play quantum computing company through a merger with the special purpose acquisition company dMY Technology (NYSE: IONQ).", kind: "listing", confidence: "high", source: "IonQ and SEC filings" },
  { date: "Nov 2021", who: "Honeywell and Cambridge Quantum", what: "Honeywell Quantum Solutions and Cambridge Quantum combined to form Quantinuum.", kind: "merger", confidence: "high", source: "Company announcements" },
  { date: "Mar 2022", who: "Rigetti Computing", what: "Listed on Nasdaq (RGTI) after a merger with Supernova Partners Acquisition Company II.", kind: "listing", confidence: "high", source: "Rigetti and SEC filings" },
  { date: "Aug 2022", who: "D-Wave Quantum", what: "Listed on the NYSE (QBTS) after a merger with DPCM Capital.", kind: "listing", confidence: "high", source: "D-Wave and SEC filings" },
  { date: "Mar 2023", who: "United Kingdom", what: "Published a ten-year National Quantum Strategy with £2.5 billion of announced funding.", kind: "programme", confidence: "high", source: "UK Government" },
  { date: "Apr 2023", who: "India", what: "Union Cabinet approved the National Quantum Mission with an outlay of ₹6,003.65 crore.", kind: "programme", confidence: "high", source: "Press Information Bureau, India" },
  { date: "Jan 2024", who: "Quantinuum", what: "Reported a funding round of about $300 million, led by JPMorgan Chase, at a valuation of about $5 billion before the new money.", kind: "funding", confidence: "check", source: "Company announcement; verify the figures" },
  { date: "Sep 2025", who: "Quantinuum", what: "Reported a further round of about $600 million at a valuation of about $10 billion before the new money.", kind: "funding", confidence: "check", source: "Company announcement; verify the figures" },
  { date: "Sep 2025", who: "PsiQuantum", what: "Reported a raise of about $1 billion at a valuation of about $7 billion. It had earlier raised $450 million in 2021 and received Australian federal and Queensland support in 2024.", kind: "funding", confidence: "check", source: "Company announcements; verify the figures" },
  { date: "Mar 2026", who: "Xanadu", what: "Began trading on Nasdaq and the Toronto Stock Exchange (XNDU) on 27 March 2026 after a merger with a special purpose acquisition company.", kind: "listing", confidence: "check", source: "QuantumAtlas company profile (updated Sept 2026); confirm in company filings" },
  { date: "Mar 2026", who: "Pasqal", what: "Announced a SPAC merger valuing the company at about $2 billion before the deal. Its September 2026 results release identifies it as listed on Nasdaq (PSQL).", kind: "listing", confidence: "check", source: "QuantumAtlas company profile (updated Sept 2026); confirm in company filings" },
  { date: "Jun 2026", who: "Quantinuum", what: "Priced an upsized initial public offering at $60 a share on 3 June 2026 and began trading on Nasdaq (QNT) the next day.", kind: "listing", confidence: "check", source: "QuantumAtlas company profile (updated Sept 2026); confirm in company filings" },
  { date: "Jul 2026", who: "IQM", what: "Began trading on Nasdaq (IQMX) on 2 July 2026 after a SPAC merger announced in February 2026 at about $1.8 billion before the deal, with a Helsinki listing the next day.", kind: "listing", confidence: "check", source: "QuantumAtlas company profile (updated Sept 2026); confirm in company filings" },
  { date: "Jul 2026", who: "IonQ", what: "Completed its roughly $1.8 billion acquisition of the semiconductor foundry SkyWater Technology.", kind: "merger", confidence: "check", source: "QuantumAtlas company profile (updated Sept 2026); confirm in company filings" },
];

export const publicCompanies = [
  { name: "IonQ", ticker: "IONQ", exchange: "NYSE", listed: "2021", tech: "Trapped ions", route: "Merger with a special purpose acquisition company" },
  { name: "Rigetti Computing", ticker: "RGTI", exchange: "Nasdaq", listed: "2022", tech: "Superconducting qubits", route: "Merger with a special purpose acquisition company" },
  { name: "D-Wave Quantum", ticker: "QBTS", exchange: "NYSE", listed: "2022", tech: "Quantum annealing and gate-model research", route: "Merger with a special purpose acquisition company" },
  { name: "Xanadu", ticker: "XNDU", exchange: "Nasdaq and TSX", listed: "2026", tech: "Photonic qubits", route: "Merger with a special purpose acquisition company" },
  { name: "Quantinuum", ticker: "QNT", exchange: "Nasdaq", listed: "2026", tech: "Trapped ions", route: "Initial public offering" },
  { name: "IQM", ticker: "IQMX", exchange: "Nasdaq", listed: "2026", tech: "Superconducting qubits", route: "Merger with a special purpose acquisition company" },
  { name: "Pasqal", ticker: "PSQL", exchange: "Nasdaq", listed: "2026", tech: "Neutral atoms", route: "Merger with a special purpose acquisition company" },
];

export const bigTech = ["IBM", "Google (Alphabet)", "Microsoft", "Amazon", "Intel", "Honeywell (investor in Quantinuum)"];

export const dataSources = [
  { name: "McKinsey Quantum Technology Monitor", what: "Annual report on funding, start-up activity and market size, published free.", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/quantum-technology-monitor" },
  { name: "The Quantum Insider", what: "Industry news and funding trackers, with a paid data platform.", url: "https://thequantuminsider.com" },
  { name: "SEC EDGAR", what: "Annual reports (10-K) and quarterly reports (10-Q) for listed companies: revenue, cash, risks.", url: "https://www.sec.gov/edgar" },
  { name: "Government budget documents", what: "The primary source for programme amounts. Look for the ministry or science agency page." },
  { name: "Company investor-relations pages", what: "Earnings releases and presentations. Read the filings as well as the slides." },
];

export const readingRules = [
  { title: "Announced is not spent", text: "A national programme figure is usually a ceiling or a multi-year plan. Money is released in stages, and some of it may be existing funding repackaged." },
  { title: "Raised is not valuation", text: "A company that raises $300 million at a $5 billion valuation has received $300 million. The valuation is what investors agreed the whole company is worth." },
  { title: "Check the currency and the period", text: "£2.5 billion over ten years is about £250 million a year. Comparing it with a one-year figure in another currency misleads." },
  { title: "Watch for double counting", text: "Government grants to a company can also appear in that company’s funding total. Different trackers count different things." },
  { title: "Venture capital is only part of it", text: "Large companies such as IBM, Google and Microsoft fund quantum work from their own budgets, and those figures are rarely disclosed." },
  { title: "Look at revenue", text: "A quantum company’s revenue and customers show demand more reliably than its share price or its funding round." },
];

export const stockChecklist = [
  "How much revenue did the company report in its last annual filing, and how much came from a few customers or government contracts?",
  "How much cash does it have, and how long does that last at its current spending?",
  "Has it issued many new shares, which dilutes existing holders?",
  "Which published results back up its technical claims, and have others checked them?",
  "What does the company’s own risk-factors section say?",
  "Which claims in the press release are about the future, and which are about results?",
];
