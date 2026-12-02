import type { DeepProfile } from "../deepTypes";

export const nttPhotonic: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A 100,512-pulse Ising machine",
      body: [
        "NTT's press release on its coherent Ising machine describes about 100,000 spins, specifically 100,512 degenerate optical parametric oscillator pulses with roughly 10 billion pairwise couplings, which NTT calls the largest machine of its kind. The pulses circulate in a 5-kilometre fibre ring cavity and are amplified by a phase-sensitive amplifier built around a periodically poled lithium niobate waveguide. Each round trip, part of the pulse energy is measured and fed to a custom fast matrix-multiplier circuit that applies the problem's coupling matrix, and the feedback is injected back into the pulses, giving all-to-all coupling through an optical-electrical hybrid approach. Spin states are read from the pulse phases, 0 or pi.",
        "The result was published in Science Advances (volume 7, issue 40, eabh0952, September 29, 2021) by Honjo et al.",
      ],
    },
    {
      heading: "The benchmark and its limits",
      body: [
        "The benchmark was a maximum-cut problem on a 100,000-node complete graph. NTT reports that the machine reached a greedy-algorithm reference score in about 600 microseconds versus about 0.7 seconds for simulated annealing on a CPU, roughly 1,000 times faster. Running for 22 milliseconds it produced a broad spread of solutions, including some very good ones.",
        "The caveats are real. The speedup is measured against one baseline, simulated annealing on a CPU, at one target solution quality, so it is not a general claim about solving optimisation problems. The machine finds approximate solutions only, the authors attribute the broad solution distribution to noise effects they assume rather than fully establish, and applications such as lead optimisation and machine learning are described as future work. The source I opened is NTT's own release, so the performance claims are the company's. This is an Ising solver, not a gate-model quantum computer, and it is not clear how much of its behaviour is quantum.",
      ],
      bullets: [
        "Scale: 100,512 pulses, about 10 billion couplings.",
        "Benchmark: max-cut on a 100,000-node complete graph.",
        "Claimed: about 600 microseconds to a greedy reference score, versus about 0.7 s for CPU simulated annealing.",
        "Caveat: one baseline, one quality target, company-reported.",
      ],
    },
  ],
  refs: [
    { title: "NTT press release: 100,000-spin coherent Ising machine", url: "https://group.ntt/en/newsrelease/2021/09/30/210930a.html", publisher: "NTT (September 30, 2021)", note: "Opened. Source for every figure above; the performance claims are the company's." },
  ],
};
