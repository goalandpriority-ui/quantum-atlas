import type { DeepProfile } from "../deepTypes";

export const telecommunications: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What the GSMA says telecom use cases look like",
      body: [
        "GSMA's February 25, 2026 document IG.19 lists telecom use cases across quantum computing, communication and sensing. Computing use cases include antenna placement, cell-identifier planning, optical spectrum optimisation, routing, RAN antenna tilting, fibre placement and 6G optimisation. Communication items include quantum key distribution, quantum networking and distributed quantum computing. It also lists quantum random-number generation and quantum positioning, navigation and timing. Only about the first third of this long document was readable here, so later sections are known from the contents list only.",
        "The document is cautious. It says quantum computing is still at a lower technology readiness level, that classical methods still outperform quantum approaches on the telecom use cases it discusses, and that fault-tolerant machines are potentially a decade away. It expects a useful advantage within two to three years in general and says a telecom-specific advantage might appear in three to five. One Ericsson quantum neural network for antenna tilt matched classical accuracy with about ten times fewer trainable parameters but had slower inference.",
      ],
    },
    {
      heading: "The security side applies to operators too",
      body: [
        "Telecom networks depend on public-key cryptography like every other sector. The NCSC migration timeline (plan by 2028, priority migration by 2031, complete by 2035) is written for all organisations and therefore applies to operators, though it does not mention telecoms specifically.",
      ],
    },
  ],
  refs: [
    {"title": "Quantum Technologies: Telecom Use Cases (IG.19 v1.0)", "url": "https://www.gsma.com/solutions-and-impact/technologies/quantum-technologies/wp-content/uploads/2026/02/IG.19-Quantum-Technologies-Telcom-Use-Cases.pdf", "publisher": "GSMA (February 25, 2026)", "note": "Opened (first part only). Source for use cases and maturity statements."},
    {"title": "Timelines for migration to post-quantum cryptography", "url": "https://ncsc.gov.uk/guidance/pqc-migration-timelines", "publisher": "UK NCSC", "note": "Opened. General migration timeline."},
  ],
};
