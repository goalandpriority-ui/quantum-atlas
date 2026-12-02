import type { DeepProfile } from "../deepTypes";

export const retailConsumerGoods: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What the evidence does and does not cover",
      body: [
        "This is the thinnest industry on the site. McKinsey's 2026 Quantum Technology Monitor names chemicals and life sciences, travel, transport and logistics, and financial services as the industries where quantum computing is taking off. Retail is not among them, and the report does not quantify value per industry. No retail-specific pilot with published results was opened for this page.",
        "The closest sourced evidence is in neighbouring fields: vehicle-sequencing in Ford Otosan's plant (30 minutes to under five minutes for 1,000 vehicles, vendor-reported) and fleet routing in the ExxonMobil and IBM case study, which reports no benchmarks. These are optimisation problems of the same family as store replenishment or delivery routing, but that parallel is this site's reasoning, not a published retail result.",
      ],
    },
    {
      heading: "The security angle",
      body: [
        "Any business that stores customer data for years faces the harvest-now-decrypt-later concern described in KPMG's insurance paper, and the NCSC timeline (plan by 2028, priority migration by 2031, complete by 2035) applies to every organisation. Neither source discusses retailers specifically.",
      ],
    },
  ],
  refs: [
    {"title": "McKinsey Quantum Technology Monitor 2026: A commercial tipping point", "url": "https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point", "publisher": "McKinsey & Company", "note": "Opened. Source for the list of industries."},
    {"title": "In Production: Ford Otosan deploys vehicle manufacturing application built with D-Wave technology", "url": "https://businesswire.com/news/home/20250331687778/en/In-Production-Ford-Otosan-Deploys-Vehicle-Manufacturing-Application-Built-with-D-Wave-Technology", "publisher": "Business Wire press release (D-Wave and Ford Otosan)", "note": "Opened. Vendor-written."},
    {"title": "ExxonMobil and IBM: global LNG routing case study", "url": "https://www.ibm.com/case-studies/exxonmobil", "publisher": "IBM", "note": "Opened."},
    {"title": "Timelines for migration to post-quantum cryptography", "url": "https://ncsc.gov.uk/guidance/pqc-migration-timelines", "publisher": "UK NCSC", "note": "Opened."},
  ],
};
