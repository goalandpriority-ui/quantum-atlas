import type { DeepProfile } from "../deepTypes";

export const deviceIndependentQkd: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Security without trusting the devices",
      body: [
        "Ordinary QKD proofs assume you know how your devices work, for example that a source really emits single photons. Acin, Brunner, Gisin, Massar, Pironio and Scarani's 'Device-independent security of quantum cryptography against collective attacks' (arXiv quant-ph/0702152) proves security of a QKD protocol in the device-independent setting, where the devices are treated as black boxes and nothing is assumed about how they work or what quantum system they use.",
        "The analysis covers collective attacks, where the eavesdropper acts on each signal in the same way and then processes everything jointly. The main result is a tight bound on the Holevo information between an authorised party and the eavesdropper, as a function of how strongly the observed statistics violate a Bell-type inequality. In other words, the measured Bell violation tells you how much an eavesdropper could know.",
      ],
    },
    {
      heading: "What this does and does not cover",
      body: [
        "The abstract does not name the specific Bell inequality, give protocol details or discuss finite-key effects, so those points need to be checked in the full paper. Collective attacks are not the most general attacks, so this result is a step towards full device-independent security, not the last step. The experiments needed are demanding: to violate a Bell inequality convincingly you must close detection loopholes, which is why practical device-independent QKD remains a research topic and not a commercial product.",
        "This idea grows out of Ekert's entanglement-based protocol, covered on the E91 page, where a Bell-inequality violation certifies security.",
      ],
      bullets: [
        "Trust model: devices are black boxes; only the observed statistics matter.",
        "Attack model proved: collective attacks.",
        "Security knob: the size of the Bell-inequality violation.",
        "Practical hurdle: high-efficiency detection to close loopholes.",
      ],
    },
  ],
  refs: [
    { title: "Device-independent security of quantum cryptography against collective attacks", url: "https://arxiv.org/abs/quant-ph/0702152", publisher: "arXiv (Acin, Brunner, Gisin, Massar, Pironio, Scarani)", note: "Opened. Source for the black-box setting, the collective-attack scope and the Holevo-bound statement." },
    { title: "How Albert Einstein and John Bell inspired Artur Ekert's breakthrough in quantum cryptography", url: "https://physicsworld.com/a/how-albert-einstein-and-john-bell-inspired-artur-ekerts-breakthrough-in-quantum-cryptography/", publisher: "Physics World", note: "Opened. Background on Bell tests and security." },
  ],
};
