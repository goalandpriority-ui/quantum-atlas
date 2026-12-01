import type { DeepProfile } from "../deepTypes";

export const pasqal: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "From start-up to Nasdaq listing",
      body: [
        "Pasqal's September 2026 prospectus supplement, which attaches its first-half 2026 results, describes a business combination between the special-purpose acquisition company Bleichroeder Acquisition Corp. II and Pasqal that closed on August 27, 2026. The surviving entity was renamed Pasqal Holding SA and trades on Nasdaq under the symbol PSQL, with public warrants under PSQLW. On September 23, 2026 the filing records a closing price of $7.47 for the shares and $1.35 for the warrants.",
        "The filing also describes a concurrent March 2026 financing that raised $250.0 million in gross subscription proceeds through convertible bonds, with $27.7 million received from the SPAC's trust account. Cash was €110.8 million on June 30, 2026 and about €312.9 million at August 27, 2026. A SPAC listing is a faster but less scrutinised route to public markets than a traditional IPO, so the risk-factor section of the full prospectus deserves a careful read. This page describes the company and is not investment advice.",
      ],
    },
    {
      heading: "The technology and the systems delivered",
      body: [
        "Pasqal builds neutral-atom quantum processors, deployable in standard data centres, both on premises and through the cloud. The filing lists two delivered systems: a 200-qubit system launched for Saudi Aramco in Dhahran, inaugurated on May 18, 2026, and a 140-qubit system delivered to CINECA in Italy, designed for integration with the Leonardo supercomputer.",
        "Research results listed in the filing include defect-free registers of 1,024 atoms, up from 506, atom lifetimes extended about 40-fold, a simulation of the material TmMgGaO4 using up to 256 atoms on Orion Beta processors, and a photonic chip that trapped four rubidium atoms with lifetimes of about 27.5 seconds. The accompanying press release also cites a demonstration of more than 1,000 physical qubits. Defect-free registers matter because neutral-atom arrays are loaded randomly and then sorted, so building large, perfect arrays is a precondition for scaling.",
      ],
    },
    {
      heading: "The numbers behind the business",
      body: [
        "For the first half of 2026 the filing reports revenue of €4.872 million, up 14 percent from €4.286 million, of which QPU-related services were €3.944 million and cryostat sales €927 thousand. The operating loss was €59.161 million against €19.773 million a year earlier, and the net loss was €53.236 million. Share-based payments were €27.3 million and one-time transaction expenses €10.2 million, which explains a large part of the increase in the loss. The accumulated deficit was €124.9 million.",
        "Named customers include Saudi Arabian Oil Company, Crédit Agricole CIB, LG Electronics, CINECA, Forschungszentrum Jülich and GENCI, and named partners include NVIDIA (CUDA-Q integration), Google, IBM through the IBM Quantum Network, and Microsoft. The filing notes several memoranda and research collaborations that carry no definitive commercial commitment, which is a reminder to separate announced partnerships from signed contracts.",
      ],
    },
    {
      heading: "Roadmap and risks",
      body: [
        "The filing states a goal of tens of thousands of physical qubits and hundreds of logical qubits by the end of the decade, and mentions the French defence ministry's PROQCIMA programme, with two quantum computers of 128 logical qubits targeted by 2032. Results of the XPRIZE Quantum Applications competition are expected in 2027. No other year-by-year targets appear in the excerpt I read.",
        "The risk-factor headlines include the need for significant additional capital, technology still under development with roadmap timing that may slip, competition and obsolescence, dependence on suppliers, reliance on government funding that may be reduced or require repayment, French state and Bpifrance governance restrictions, exposure to Middle East project risks, and the possibility of a volatile share price. These are the company's own words and give a more sober picture than marketing materials.",
      ],
      bullets: [
        "Does Pasqal turn its 1,000-plus-atom demonstrations into error-corrected logical-qubit results?",
        "Do the Aramco and CINECA systems produce published application results?",
        "Does revenue grow beyond the current few million euros per half-year, and does the cash position hold?",
        "Does the PROQCIMA 128-logical-qubit target for 2032 stay on schedule?",
      ],
    },
  ],
  refs: [
    { title: "Pasqal Holding SA, prospectus supplement (Form 424B3), September 24, 2026", url: "https://www.sec.gov/Archives/edgar/data/0002119292/000121390026102836/ea0306469-424b3_pasqal.htm", publisher: "U.S. Securities and Exchange Commission", note: "Source for the transaction, systems, results, financials, customers and risk headlines. I read the first part of the document." },
    { title: "Pasqal releases 2025 roadmap", url: "https://www.pasqal.com/newsroom/pasqal-releases-2025-roadmap/", publisher: "Pasqal", note: "Listed in search results; I did not open it." },
  ],
};
