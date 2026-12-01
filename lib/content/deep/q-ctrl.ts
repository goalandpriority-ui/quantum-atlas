import type { DeepProfile } from "../deepTypes";

export const qCtrl: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Making noisy hardware behave, and sensing with quantum effects",
      body: [
        "Q-CTRL is an Australian company with two linked businesses: software that improves the performance of quantum hardware, and quantum sensors. Its November 2026 funding report in SiliconANGLE describes three products. Boulder Opal helps researchers calibrate qubits to optimise their performance. Fire Opal makes quantum algorithms less prone to errors. Ironstone Opal is a quantum navigation system positioned as a more reliable alternative to GPS.",
        "The common thread is control engineering: using careful design of the signals that drive a quantum system to reduce errors. For computing, that means better pulses and error suppression before any heavy error correction is needed. For sensing, it means extracting a usable signal from extremely sensitive instruments in noisy, moving environments such as aircraft.",
      ],
    },
    {
      heading: "Quantum navigation",
      body: [
        "The report says Ironstone Opal uses quantum magnetometers and gravimeters that sense small variations in the Earth's magnetic field and gravity. Its software filters erroneous measurements, combines sensor data and compares the result with preloaded maps. The principle is the same as matching a landscape to a map: if you know what the field should look like at each location, measuring it tells you where you are, without needing satellite signals that can be jammed or spoofed.",
        "Q-CTRL says the system can withstand GPS jamming, adverse weather and other conditions that disrupt GPS signals. An investor quoted in the report, Robert Keith of Salesforce Ventures, calls Ironstone Opal the first quantum navigation system qualified for safety of flight. Both are statements by the company and an investor, and the report does not independently verify them. It also names no specific customers or defence contracts. Navigation is one of the clearest near-term commercial uses of quantum sensing, which makes independent trial results especially valuable.",
      ],
    },
    {
      heading: "The Series C",
      body: [
        "Q-CTRL raised $290 million in a Series C led by Salesforce Ventures, described as oversubscribed, with more than a dozen other investors including Bullhound Capital, Affinity Partners and AMD Ventures. The report says the company is now valued at more than $1 billion; it does not state total funding to date. The proceeds are to enhance the software and grow the company's international presence.",
        "The mix of products is notable. Quantum sensing has a nearer path to revenue than fault-tolerant computing, so a company that combines control software with sensors can fund long-term computing work from nearer-term sensing and software sales. That is a pattern to watch across the industry.",
      ],
      bullets: [
        "Do independent flight or field trials publish navigation accuracy and jamming resistance for Ironstone Opal?",
        "Do Fire Opal results on multiple hardware platforms show consistent error reduction against standard compilation?",
        "Which commercial or defence customers sign production contracts, and for what scale of deployment?",
      ],
    },
  ],
  refs: [
    { title: "Quantum sensor and software maker Q-CTRL raises $290M in funding (SiliconANGLE, November 12, 2026)", url: "https://siliconangle.com/2026/11/12/quantum-sensor-and-software-maker-q-ctrl-raises-290m-in-funding/", publisher: "SiliconANGLE", note: "Source for the Series C, valuation, products and the performance claims, which the article does not verify." },
    { title: "Q-CTRL raises $290 million in Series C funding led by Salesforce Ventures", url: "https://quantumcomputingreport.com/q-ctrl-raises-290-million-in-series-c-funding-led-by-salesforce-ventures-to-scale-quantum-infrastructure-software/amp/", publisher: "Quantum Computing Report", note: "Listed in search results; I did not open it." },
  ],
};
