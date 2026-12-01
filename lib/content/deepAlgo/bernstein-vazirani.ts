import type { DeepProfile } from "../deepTypes";

export const bernsteinVazirani: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The hidden-string problem",
      body: [
        "In the Bernstein-Vazirani problem a black box computes f(x) = s . x mod 2, the bitwise dot product of the input with a hidden n-bit string s. The goal is to find s. Classically you need n queries: ask for each unit vector (1000..., 0100..., and so on) and read off one bit of s at a time, and no classical method, even randomized, can do fundamentally better in the worst case. The quantum algorithm finds s with one query.",
        "This is a stronger statement than the Deutsch-Jozsa result in one respect, because the classical lower bound of n queries holds against randomized algorithms as well, so the gap between 1 and n is not removed by randomness. The separation is only linear in n, which is why the problem is viewed as a proof of concept and not a practical speedup.",
      ],
    },
    {
      heading: "Why one query reveals every bit",
      body: [
        "Apply Hadamard gates to n qubits to create an equal superposition, query the oracle with the phase-kickback setup, then apply Hadamard gates again. The oracle multiplies each basis state by (-1)^(s . x). A Hadamard transform of a state whose phases are (-1)^(s . x) is exactly the basis state |s>, so measurement returns s directly. All n bits come out of one interference pattern.",
        "This is the Fourier-transform view of the problem: the function is a character of the group of n-bit strings, and the Hadamard transform is the Fourier transform over that group. Kitaev's paper (arXiv quant-ph/9511026) discusses Fourier transforms over finite Abelian groups as a general tool, and the Bernstein-Vazirani circuit is the simplest case of the pattern.",
      ],
      bullets: [
        "Quantum queries: 1.",
        "Classical queries (worst case, including randomized): n.",
        "Core step: Hadamard transform converts phase pattern (-1)^(s . x) into the basis state |s>.",
      ],
    },
    {
      heading: "Place in the chain of early algorithms",
      body: [
        "The usual teaching order is Deutsch-Jozsa, then Bernstein-Vazirani, then Simon's problem, then Shor's algorithm. Each step shows a bigger gap against classical methods, from a deterministic-only separation to a linear gap to an exponential gap against randomized algorithms. Seeing them side by side makes it clear that the underlying machine is the same: superposition, an oracle that writes information into phases, and a Fourier transform that converts that information into a readable outcome.",
        "Because the circuit is tiny, it is also used as a first test of a new device. As with Deutsch-Jozsa, treat the result as a sanity check on gate quality, not as evidence of advantage.",
      ],
    },
  ],
  refs: [
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Source for Fourier transforms over finite Abelian groups." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve, Ekert, Macchiavello, Mosca)", note: "Opened. Source for the interference view of these algorithms." },
  ],
};
