import type { DeepProfile } from "../deepTypes";

export const zapataAi: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A software company that went through a restructuring",
      body: [
        "Zapata emerged from Harvard's Quantum Computing Lab in 2017 and has always been a software and algorithms company rather than a hardware builder. It trades over the counter under the symbol ZPTA as Zapata Quantum. An April 2026 announcement reported by The Quantum Insider says the company closed an oversubscribed $15 million financing led by Triatomic Capital, with participation from other strategic investors that were not named, and calls it the final milestone of a year-long restructuring. Sumit Kapur is Chief Executive Officer.",
        "The announcement gives no details of the restructuring itself. Other headlines in search results, including a September 2025 article titled 'Viva Zapata: Zapata Quantum reemerges after bankruptcy filing with restructuring and new financing', describe an earlier period of difficulty, but I did not open them, so read them before drawing conclusions about the company's history. For a reader, the broader lesson is that early commercial quantum software businesses have faced real financial risk.",
      ],
    },
    {
      heading: "Strategy: the application layer",
      body: [
        "The announcement describes an AI-driven software platform and the goal of becoming a hardware-agnostic quantum software platform, focused on the application layer, meaning the gap between hardware progress and validated enterprise applications. It positions the company as AI-native, using AI-driven development and partnerships, and mentions a partnership with the University of Maryland on formal validation of quantum algorithms. Funds are to be used for scaling the platform and team across science, engineering, product and commercial functions and extending runway.",
        "The same announcement points to a scientific result: a drug-discovery study targeting KRAS in cancer that the company says was named one of Nature Biotechnology's top 10 scientific papers of 2025 and featured on the journal's December 2025 cover, with co-authors including Dana-Farber Cancer Institute, the University of Toronto and Insilico Medicine. The announcement does not describe how much of the study's work ran on quantum hardware, so read the paper to see the role quantum methods played compared with classical machine learning.",
      ],
    },
    {
      heading: "How to evaluate a company in this position",
      body: [
        "A company that has gone through restructuring and now raises modest funding is worth following but should be evaluated on evidence. Ask whether its platform is in use by paying customers, whether its published results include fair classical baselines, and how much of its revenue comes from quantum work versus classical AI services. Treat claims about validation partnerships as intentions until results are published.",
      ],
      bullets: [
        "Does Zapata publish customer deployments and validated benchmark results?",
        "How much of the KRAS study's pipeline used quantum hardware, and what did the classical comparison show?",
        "What does the University of Maryland collaboration produce in published validation work?",
        "Does the company's financial position stay stable after the $15 million financing?",
      ],
    },
  ],
  refs: [
    { title: "Zapata Quantum completes oversubscribed $15 million strategic financing, capping successful restructuring (April 23, 2026)", url: "https://thequantuminsider.com/2026/04/23/zapata-quantum-completes-oversubscribed-15-million-strategic-financing-capping-successful-restructuring/", publisher: "The Quantum Insider", note: "Source for the financing, leadership, strategy and the KRAS paper statement." },
    { title: "Viva Zapata: Zapata Quantum reemerges after bankruptcy filing with restructuring and new financing", url: "https://thequantuminsider.com/2025/09/03/viva-zapata-zapata-quantum-reemerges-after-bankruptcy-filing-with-restructuring-and-new-financing/", publisher: "The Quantum Insider", note: "Referenced by its headline; I did not open it." },
  ],
};
