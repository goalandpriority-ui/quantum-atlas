import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumImaging: DictionaryTerm = {
  slug: "quantum-imaging",
  term: "Quantum Imaging",
  shortDefinition: "Imaging methods that use quantum correlations between photons to do something classical light cannot: see a weak absorber with less noise than shot noise allows, or form an image with photons that never touched the object. Brida et al. (2010) imaged with noise 0.452 of the shot-noise level using twin beams; Lemos et al. (2014) imaged objects at 1550 nm using only detected 810 nm photons.",
  category: "Applications",
  definition: "An ordinary camera image is limited by the randomness of photon arrival: with N photons per pixel, the brightness fluctuates by about √N. For faint, delicate samples that cannot take much light, that shot noise sets how weak an absorber you can see. Quantum imaging uses pairs of photons born together in spontaneous parametric down-conversion, whose positions and numbers are correlated more tightly than any classical light allows. Two strategies stand out. In sub-shot-noise imaging, one beam of a twin-beam pair passes through the object and the other does not; subtracting the second beam's noise pattern from the first removes much of the shot noise, because the two beams fluctuate together pixel by pixel. In imaging with undetected photons, the object is placed in the path of one photon, which is never detected; the image appears in the interference of its partner photon, which can be at a completely different wavelength. That lets you probe a sample at a wavelength where cameras are poor, and record the picture at a wavelength where cameras are good. Both rely on the same principle: quantum correlations carry information between photons, so measuring one tells you about the other.",
  technicalDefinition: "In twin-beam sub-shot-noise imaging (Brida, Genovese and Ruo Berchera, arXiv:1004.1274), the noise-reduction factor σ = ⟨δ²(N_s − N_i)⟩ / ⟨N_s + N_i⟩ compares the fluctuation of the photon-number difference between signal and idler pixels with the shot-noise level; σ = 1 for coherent beams and σ < 1 requires quantum correlations. For an object of absorption α and negligible excess noise, the SNR ratio to a differential classical scheme is R = √[(2 − α)/(α²E + 2σ(1 − α) + α)], and to an ideal direct classical measurement R = √[(1 − α)/(α²E + 2σ(1 − α) + α)], favourable when σ < 0.5. In imaging with undetected photons (Lemos et al., arXiv:1401.4318), two down-conversion crystals pumped coherently each produce a signal–idler pair; the idler from the first crystal passes the object and is aligned into the second, so the idler carries no information about which crystal emitted the pair, and the two signal beams interfere with a visibility set by the object's transmission in the idler path.",
  analogy: "Two dancers trained to move in perfect mirror image. If you can see only one of them, but you know a pillar is blocking the other one in some places, the gaps in the mirror routine tell you where the pillar is. In sub-shot-noise imaging you watch both dancers and subtract their shared wobble; in imaging with undetected photons you watch only one and still see the pillar.",
  useCases: [
    "Imaging weakly absorbing or light-sensitive samples at low illumination with less noise",
    "Imaging at mid-infrared or telecom wavelengths using cheap visible-light cameras (undetected-photon imaging)",
    "Phase imaging of objects transparent to the detected light, as in the etched silica plate of Lemos et al.",
    "A testbed for the role of which-path information in quantum interference",
  ],
  relatedTerms: [
    { slug: "shot-noise", term: "Shot Noise" },
    { slug: "quantum-illumination", term: "Quantum Illumination" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "quantum-interference", term: "Quantum Interference" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "standard-quantum-limit", term: "Standard Quantum Limit" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
  ],
  misconceptions: [
    "Quantum imaging does not need coincidence counting in every scheme. In Lemos et al. the fringes appear in the single-photon counts of the detected beam; no coincidence detection is required.",
    "Beating shot noise is not automatic with entangled light. Brida et al. stress that losses and excess noise reduce the gain; their result relied on detecting many transverse modes per pixel and reducing losses and background.",
    "Twin beams do not beat every classical method for every object. By Brida et al.'s formula, with σ = 0.452 the advantage over an ideal direct classical measurement disappears for absorption α near 0.1; our calculation gives R = 0.993 there.",
    "Undetected-photon imaging is not 'seeing without light'. The object is illuminated by real 1550 nm photons; the novelty is that those photons are never detected, and the picture is formed by their 810 nm partners.",
  ],
  comparison: [
    "Sub-shot-noise imaging vs ghost imaging: Brida et al. note that twin beams, and even coherent beams, have an advantage over thermal light in their scheme, unlike in ghost imaging.",
    "Twin beams vs differential classical imaging: with σ = 0.452 and a weak object, the SNR gain over a split coherent beam is about √(1/σ) ≈ 1.49 by our calculation.",
    "Undetected-photon imaging vs conventional infrared imaging: an infrared camera must detect the probe wavelength; Lemos et al. probe at 1550 nm and detect at 810 nm, where their EMCCD camera has single-photon sensitivity but negligible 1550 nm response.",
    "Quantum imaging vs quantum illumination: imaging uses correlations to reduce noise or move wavelengths in a controlled setup; illumination uses them to detect a target in heavy background noise and loss.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Sub-shot-noise imaging", value: "Brida, Genovese and Ruo Berchera, arXiv:1004.1274 (2010)" },
    { label: "Measured noise reduction", value: "σ = 0.452 (0.005) over 400 frames, about 12,000 photons per pixel" },
    { label: "Imaging with undetected photons", value: "Lemos et al., arXiv:1401.4318 (2014)" },
    { label: "Wavelengths (Lemos)", value: "Pump 532 nm, detected signal 810 nm, object probed at 1550 nm" },
    { label: "Interference visibility (Lemos)", value: "(77 ± 1)%, against about 30% in an earlier experiment by Zou et al." },
  ],
  article: [
    {
      h: "Subtracting the noise you share",
      p: [
        "Spontaneous parametric down-conversion creates photons in pairs that leave the crystal at correlated angles. Image the far field of the crystal onto a camera and each signal photon on one side has its idler partner at a matching pixel on the other side. Over many photons, the numbers counted in matching pixels fluctuate together.",
        "Brida et al. put a weakly absorbing object in the signal beam and recorded both beams on a CCD. Subtracting the idler image pixel by pixel removes the shared fluctuations, leaving the object's absorption profile with less noise than either beam alone. The figure of merit σ is the noise of the difference divided by the shot-noise level. Classical coherent beams give σ = 1; any σ < 1 is a quantum effect.",
        "They measured σ = 0.452 (0.005) averaged over 400 frames, with about 12,000 photons per pixel, so that electronic noise, room light and pump residuals were negligible. They attribute the improvement over earlier work to detecting many more transverse modes per pixel, reducing losses and background, and compensating intensity gradients from filters and CCD efficiency.",
      ],
      formula: [
        "σ = ⟨δ²(N_s − N_i)⟩ / ⟨N_s + N_i⟩   (σ = 1: shot noise)",
        "R_dcl = √[(2 − α) / (α²E + 2σ(1 − α) + α)]",
        "R_cl = √[(1 − α) / (α²E + 2σ(1 − α) + α)]",
      ],
      table: {
        head: ["Absorption α", "R vs differential classical", "R vs ideal direct classical"],
        rows: [
          ["0.01", "1.483", "1.046"],
          ["0.05", "1.465", "1.022"],
          ["0.10", "1.442", "0.993"],
          ["0.20", "1.396", "0.931"],
          ["0.50", "1.255", "0.725"],
        ],
        caption: "QuantumAtlas calculation from Brida et al.'s Eqs. (1) and (2) with σ = 0.452 and excess noise E = 0. R > 1 means the quantum scheme has higher SNR.",
      },
    },
    {
      h: "Seeing with photons that never touched the object",
      p: [
        "Lemos, Borish, Cole, Ramelow, Lapkiewicz and Zeilinger built a nonlinear interferometer from two down-conversion crystals, NL1 and NL2, pumped by the same 532 nm laser. Each crystal can emit a signal photon at 810 nm and an idler at 1550 nm. The idler from NL1 passes through the object and is then sent through NL2, aligned with NL2's own idler mode. The two signal beams are combined on a 50:50 beam splitter and imaged on an EMCCD camera.",
        "If the object transmits the idler, a detected 810 nm photon could have come from either crystal, and nothing anywhere records which; the signal paths interfere. Where the object blocks the idler, the idler path would reveal the source, and interference disappears. The authors write that the mere possibility of obtaining distinguishing information inhibits interference. Because idler and signal positions are correlated, the interference pattern on the camera is a picture of the object.",
        "They imaged a cardboard cut-out, an etched silicon plate that is opaque at 810 nm but transparent at 1550 nm, and an etched fused-silica plate that is invisible to the detected light but shows up through the phase it gives the undetected light. The 1550 nm light never reached the camera, which has negligible response at that wavelength.",
      ],
    },
    {
      h: "What limits quantum imaging",
      p: [
        "Loss is the main enemy of sub-shot-noise imaging. Every photon lost from one beam but not the other breaks the pair correlation and pushes σ toward 1. Brida et al. give the theoretical value σ = 1 − η for balanced channel transmission η, including detector efficiency; QuantumAtlas reading: their σ = 0.452 corresponds to an effective η of about 0.55. Brida et al. name pump stability shot by shot and reduction of losses as the key points for higher performance.",
        "Brightness is the second. Down-conversion is weak, so quantum-imaging sources give far fewer photons than a lamp or laser. The quantum advantage matters most when the photon budget is limited by the sample, not by the source.",
        "For undetected-photon imaging, the visibility of the interference sets the contrast. Lemos et al. measured (77 ± 1)%, much higher than the roughly 30% they cite for an earlier experiment by Zou et al. Their setup builds on the induced-coherence effect of Zou, Wang and Mandel (1991), which is in their reference list.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How much does σ = 0.452 buy?",
      setup: "QuantumAtlas calculation with Brida et al.'s Eq. (1), negligible excess noise (E = 0), very weak object (α → 0).",
      steps: [
        "R_dcl → √(2 / 2σ) = √(1/σ).",
        "With σ = 0.452: √(1/0.452) = 1.487.",
        "A 1.49× higher SNR means the same image quality with 1/1.487² ≈ 45% of the photons.",
        "Against an ideal direct classical measurement (Eq. 2), R → √(1/2σ) = 1.052: a 5% gain, which vanishes once α reaches about 0.1.",
      ],
      result: "Twin beams with σ = 0.452 cut the photon dose by about half compared with a split coherent beam. QuantumAtlas calculation.",
    },
    {
      title: "Checking the wavelengths in Lemos et al.",
      setup: "QuantumAtlas calculation. Energy conservation in down-conversion: 1/λ_pump = 1/λ_signal + 1/λ_idler.",
      steps: [
        "1/532 − 1/810 = 1/λ_idler.",
        "λ_idler = 1,550.1 nm.",
        "Matches the paper's 1550 nm idler.",
        "So imaging at 1550 nm is decided by the pump and signal choice; changing the crystal or pump would move the probe wavelength while keeping the detected wavelength where cameras work well.",
      ],
      result: "The 810/1550 nm pair follows from the 532 nm pump. QuantumAtlas calculation.",
    },
    {
      title: "Shot noise per pixel at 12,000 photons",
      setup: "QuantumAtlas calculation for Brida et al.'s photon level.",
      steps: [
        "Shot noise: √12,000 ≈ 110 photons, a relative fluctuation of 0.91%.",
        "With σ = 0.452, the difference image's noise variance is 0.452 of the shot-noise variance; in standard-deviation terms, √0.452 ≈ 0.67 of the shot-noise level.",
        "A 1% absorber changes the signal by 120 photons, roughly at the single-frame shot-noise level; the quantum subtraction raises its SNR by about 1.49 relative to differential classical imaging.",
        "Averaging frames improves both schemes as √(frames); the ratio stays.",
      ],
      result: "Quantum correlations matter when the object's signal is comparable to the shot noise. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "What value of σ marks the shot-noise level in twin-beam imaging?",
      a: "σ = 1; values below 1 require quantum correlations.",
    },
    {
      q: "Using Eq. (2), below what σ does the quantum scheme beat an ideal direct classical measurement for α → 0?",
      a: "σ < 0.5.",
    },
    {
      q: "In Lemos et al., why does blocking the idler destroy the signal interference?",
      a: "A blocked idler would reveal which crystal produced the pair, so the two signal paths become distinguishable and stop interfering.",
    },
    {
      q: "Why could Lemos et al. image a silicon plate that is opaque to 810 nm light?",
      a: "The plate was placed in the 1550 nm idler path, where silicon is transparent; only the 810 nm partners were detected.",
    },
    {
      q: "If a pump at 405 nm produced a detected signal at 600 nm, what idler wavelength would probe the object?",
      a: "1/405 − 1/600 → λ ≈ 1,246 nm. QuantumAtlas calculation.",
    },
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Dictionary: quantum interference", href: "/dictionary/quantum-interference" },
  ],
  sources: [
    {
      label: "Brida, Genovese and Ruo Berchera, Experimental realization of sub-shot-noise quantum imaging, arXiv:1004.1274",
      note: "arXiv abstract page and PDF opened 9 December 2026. σ definition, Eqs. (1) and (2), σ = 0.452 over 400 frames, 12,000 photons per pixel, thermal vs twin beams, limiting factors.",
      href: "https://arxiv.org/abs/1004.1274",
    },
    {
      label: "Lemos et al., Quantum imaging with undetected photons, arXiv:1401.4318",
      note: "arXiv abstract page and PDF opened 9 December 2026. Two-crystal setup, 532/810/1550 nm, no coincidence detection, cardboard, silicon and fused-silica objects, 77% visibility vs ~30% in Zou et al.",
      href: "https://arxiv.org/abs/1401.4318",
    },
    {
      label: "QuantumAtlas calculation",
      note: "SNR ratios R at several absorptions, photon-dose saving, wavelength checks and per-pixel shot noise, computed with NumPy on 9 December 2026.",
    },
  ],
};
