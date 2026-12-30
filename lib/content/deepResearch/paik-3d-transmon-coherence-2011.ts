import type { DeepProfile } from "../deepTypes";

export const paik3dTransmonCoherence2011Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Five measured statements behind the phrase “high coherence”",
      body: [
        "Later articles often shorten the result to “Yale made qubits ten times better by putting them in a box”. The paper makes five narrower statements, each tied to a table or figure in the arXiv full text, which was read for this page.",
      ],
      bullets: [
        "Relaxation: four transmon-type qubits in 8 GHz aluminium cavities had T1 between 20 and 60 µs in six cool-downs; the text calls 25 to 50 µs reproducible.",
        "Phase coherence: Ramsey T2 between 6 and 20 µs without echo, and echo times between 8 and 25 µs, all fitted by exponential decays.",
        "Stability: the frequency of qubit J1 stayed within about 600 Hz for about a day, which bounds slow fluctuations of the junction critical current below about one part per million.",
        "Thermal behaviour: T1 is flat up to about 130 mK, then falls as the theory of thermally excited quasiparticles predicts with a single fitted gap of 194 µeV; the quasiparticle density at base temperature is below about 5 × 10⁻⁷.",
        "Inference: the Josephson junction has an intrinsic quality factor above about one million, so with 10 ns gates the error per gate could be a few times 10⁻⁴.",
      ],
      after: [
        "The first four are measurements. The fifth is an argument built on them. The paper does not claim to know which loss channel sets the 20 to 60 µs, and it does not measure a gate fidelity.",
      ],
    },
    {
      heading: "Inside the box: how the aluminium cavity and the antenna qubit fit together",
      body: [
        "The design has two parts that play against each other. The qubit is deliberately large: two pads about 0.5 mm across form a dipole about 1 mm long with a total capacitance near 70 fF. The authors estimate that such a dipole in free space would lose its energy by radiation in about 100 ns. Placed in the centre of a closed aluminium box, it can only give energy to the box’s modes, and those are far detuned and store energy for tens of microseconds. The measured 60 µs is about 600 times the free-space figure (ratio computed for this page), which is the whole point of the enclosure.",
        "A few consistency checks, done for this page from numbers printed in the paper, show that the reported parameters hang together. A charging energy E_C = e²/2C with C = 70 fF gives E_C/h ≈ 277 MHz, close to the 292 to 304 MHz listed for the single-junction qubits. The usual transmon estimate f01 ≈ √(8E_J E_C) − E_C gives 6.827 GHz for J1 from its listed E_J = 21.1 GHz and E_C = 0.301 GHz, against the measured 6.808 GHz. A cavity quality factor of 2 to 5 million at 8 GHz corresponds to an energy storage time Q/ω of 40 to 99 µs, in line with the authors’ remark that photon storage times exceeded 50 µs.",
        "One number in the text is looser. The paper describes the 3 cm³ mode volume as one tenth of a cubic wavelength. At 8 GHz the free-space wavelength is about 3.75 cm, so λ³ ≈ 52.6 cm³ and 3 cm³ is about 0.057 λ³, nearer one twentieth (computed for this page). The comparison with planar resonators at about 10⁻⁶ λ³ survives either way.",
      ],
      table: {
        caption: "Device parameters from Table I of Paik et al. (2011), arXiv full text. E_J/E_C and the detuning δ = f01 − fc are computed for this page from the listed values. J1a and Sa are J1 and S measured again after warming to room temperature.",
        headers: ["Qubit (cavity)", "f01 (GHz)", "E_J/E_C", "g/2π (MHz)", "δ (MHz)", "Cavity fc (GHz)", "Cavity Q with qubit"],
        rows: [
          ["J1 (D)", "6.808", "70", "138", "−1196", "8.0035", "340,000"],
          ["J1a (D)", "6.769", "70", "140", "−1235", "8.00375", "340,000"],
          ["J2 (C)", "7.772", "98", "152", "−230", "8.0020", "360,000"],
          ["J3 (B)", "7.058", "74", "141", "−926", "7.9835", "320,000"],
          ["S (D), SQUID", "7.625", "152", "136", "−386", "8.01065", "340,000"],
          ["Sa (A), SQUID", "7.43", "143", "123", "−632", "8.06169", "100,000"],
        ],
      },
      after: [
        "Two things stand out. Every E_J/E_C is about 70 or more, well inside the charge-insensitive regime that Koch and colleagues described in 2007, which matches the paper’s statement that charge dispersion is below 1 kHz. And the cavity Q with the qubit inside is 100,000 to 360,000, ten times lower than the 2 to 5 million of the empty box: the qubit and its chip load the cavity.",
      ],
    },
    {
      heading: "Worked example: turning qubit J1’s three times into a noise budget",
      body: [
        "Table I gives three times per qubit. With two standard relations they can be turned into a breakdown of where coherence is lost. The example below follows qubit J1, measured at f01 = 6.808 GHz with T1 = 60 µs, T2 = 18 µs and T_echo = 25 µs. All arithmetic was checked in Python for this page.",
        "Step 1, quality factors. Q1 = 2π f01 T1 = 2π × 6.808 × 10⁹ × 60 × 10⁻⁶ ≈ 2.57 × 10⁶. In words, the qubit oscillates about 2.6 million radians before its energy falls by a factor e. The same formula with T2 gives Q2 ≈ 7.7 × 10⁵. The paper rounds these to about 2 × 10⁶ and 7 × 10⁵ across devices.",
        "Step 2, separate relaxation from pure dephasing. The decay rate of a superposition is 1/T2 = 1/(2T1) + 1/Tφ, where Tφ is the time scale of pure dephasing, random phase kicks that do not change the energy. For J1, 1/T2 = 1/18 µs⁻¹ ≈ 0.0556 µs⁻¹ and 1/(2T1) = 1/120 µs⁻¹ ≈ 0.0083 µs⁻¹. The difference, 0.0472 µs⁻¹, gives Tφ ≈ 21.2 µs. So about 85% of the phase decay rate of the best qubit came from dephasing, not from energy loss.",
        "Step 3, see what the echo removes. Repeating step 2 with T_echo = 25 µs gives Tφ,echo ≈ 31.6 µs. The single π pulse lengthened the dephasing time by a factor of 1.5, so part of the dephasing comes from slow frequency wander that an echo refocuses, and part comes from faster noise that it does not. Even with echo, T_echo is only 21% of the 2T1 = 120 µs ceiling.",
        "Step 4, connect the frequency record to the phase. J1’s frequency stayed within about 600 Hz. A 600 Hz error held for 20 µs adds a phase of 2π × 600 × 20 × 10⁻⁶ ≈ 0.075 rad, about 4°, a small but visible shift on a Ramsey fringe. The measured drift alone is therefore too slow and too small to explain an 18 µs T2, which fits the authors’ conclusion that slow critical-current noise was not the limit.",
        "Step 5, the error estimate. A 10 ns gate divided by T2 = 18 µs gives about 5.6 × 10⁻⁴; with the authors’ round 20 µs it is 5 × 10⁻⁴, assuming decoherence is the only error.",
      ],
      table: {
        caption: "Noise budget for every row of Table I, computed for this page from the reported f01, T1, T2 and T_echo. Tφ is the pure-dephasing time from 1/T2 = 1/(2T1) + 1/Tφ, using the Ramsey or the echo time.",
        headers: ["Qubit", "Q1 = ωT1", "Q2 = ωT2", "Tφ Ramsey (µs)", "Tφ echo (µs)", "T2 / 2T1"],
        rows: [
          ["J1", "2.57 × 10⁶", "7.7 × 10⁵", "21.2", "31.6", "0.15"],
          ["J1a", "2.13 × 10⁶", "8.5 × 10⁵", "25.0", "31.6", "0.20"],
          ["J2", "1.22 × 10⁶", "7.3 × 10⁵", "21.4", "36.2", "0.30"],
          ["J3", "1.86 × 10⁶", "5.3 × 10⁵", "14.0", "14.0", "0.14"],
          ["S", "1.68 × 10⁶", "3.5 × 10⁵", "8.1", "13.1", "0.10"],
          ["Sa", "9.3 × 10⁵", "2.8 × 10⁵", "7.1", "10.0", "0.11"],
        ],
      },
      after: [
        "Read across the table and a pattern appears that the abstract hides. Every qubit is dephasing-limited, with T2 between 10% and 30% of its 2T1 ceiling. The two SQUID rows have the shortest dephasing times. A tunable qubit is exposed to magnetic-flux noise that a single junction does not feel, which is one plausible reading; the paper reports the numbers without assigning a cause. J3 gains nothing from the echo, which suggests that its dephasing noise is fast compared with the 12 µs wait. The headline T1 values were the advance; the dephasing problem was handed on to later work.",
      ],
    },
    {
      heading: "Why bigger electrodes lose less: surface participation in numbers",
      body: [
        "Paik and colleagues suggest that their large electrodes reduce sensitivity to surface dielectric loss, and Steffen’s Viewpoint spells out the reason: the lossy interface layer has a thickness that does not grow with the device, so a bigger device stores a smaller share of its field energy there. The paper gives no numbers for this. Wang and colleagues at Yale supplied them in 2015 with a model that is easy to compute.",
        "Their equation writes the relaxation rate as 1/T1 = ω Σ pᵢ tan δᵢ + Γ₀. Each pᵢ is the participation ratio of one region, the fraction of the qubit’s electric-field energy stored there; tan δᵢ is that region’s loss tangent, the fraction of stored energy it loses per radian; Γ₀ collects everything that is not dielectric loss. Fitting 3D transmons of several geometries, Wang and colleagues found a weighted surface loss tangent of about 2.6 × 10⁻³, applied to the metal–substrate participation, and a residual rate Γ₀ of about 3 per millisecond.",
        "The table below plugs their reported participations into that model at an illustrative qubit frequency of 6 GHz (the paper puts its qubits near 6 GHz) and sets the result beside the T1 values they measured. Narrowing a gap from 30 µm to 1.5 µm raises the surface participation about six times and cuts T1 from about 30 µs to about 5 µs.",
      ],
      table: {
        caption: "Surface participation p_MS (from Wang et al. 2015, Table S1) and T1 predicted for this page from their fitted model 1/T1 = ω·p·tan δ + Γ₀ with tan δ = 2.6 × 10⁻³, Γ₀ = 3 ms⁻¹ and an illustrative f = 6 GHz, next to the T1 values Wang et al. report.",
        headers: ["Design (Wang et al.)", "p_MS (× 10⁻⁴)", "Predicted T1 (µs)", "Measured T1 (µs)"],
        rows: [
          ["A (lowest participation)", "0.99", "79", "75, 66, 95"],
          ["B", "1.64", "52", "34, 45, 43"],
          ["D", "2.40", "38", "39"],
          ["C, gap 30 µm", "3.41", "28", "31"],
          ["C, gap 15 µm", "4.59", "21", "25, 16, 18"],
          ["C, gap 6 µm", "7.67", "13", "11"],
          ["C, gap 1.5 µm", "21.4", "4.7", "5"],
        ],
      },
      after: [
        "Now turn the model around as an illustration for Paik’s best qubit. If J1 at 6.808 GHz obeyed the same loss tangent and residual rate, a T1 of 60 µs would need a surface participation of about 1.2 × 10⁻⁴, in the range of Wang’s two largest designs. That is only a consistency argument, not a measurement of J1, but it shows why the authors were right to suspect surfaces rather than the junction.",
        "The same arithmetic also shows the limit of the idea. For design A the dielectric term alone corresponds to a quality factor 1/(p tan δ) ≈ 3.9 million, so even the largest electrodes leave surface loss as a major term. Wang and colleagues say directly that millimetre-scale 3D transmons do not make dielectric loss irrelevant.",
      ],
    },
    {
      heading: "The Purcell question, checked device by device",
      body: [
        "A qubit coupled to a cavity can lose energy through it, because the qubit state contains a small admixture of a cavity photon, and the cavity leaks. Houck and colleagues (2008), in a paper with several of the same authors, quote the single-mode estimate γ = κ(g/Δ)², where κ is the cavity decay rate, g the coupling and Δ the detuning. They also show its limit: for detunings above the cavity frequency the measured T1 departed strongly from this formula, because higher cavity modes, which couple more strongly and decay faster, add their own decay. Paik and colleagues say that multimode estimates in that spirit predict only a small contribution to T1 for most devices, and that qubits with smaller detuning tend to have shorter lifetimes.",
        "The paper gives no per-device Purcell numbers, so the short program below computes the single-mode estimate for four rows of Table I. It takes κ from the listed cavity frequency and the quality factor with the qubit in place, which is an assumption made for this page, since the paper defines that Q only as the quality factor of the shifted resonance at single-photon power.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: J1 Q1=2.57e+06 Tphi= 21.2 us g/delta=0.12 T_Purcell= 507.4 us; J2 Q1=1.22e+06 Tphi= 21.4 us g/delta=0.66 T_Purcell= 16.4 us; J3 Q1=1.86e+06 Tphi= 14.0 us g/delta=0.15 T_Purcell= 274.8 us; S Q1=1.68e+06 Tphi= 8.1 us g/delta=0.35 T_Purcell= 54.3 us.",
        lines: [
          "import numpy as np",
          "# name, f01 (GHz), g/2π (MHz), fc (GHz), Qc, T1, T2, Techo (µs): Paik et al. Table I",
          "rows = [(\"J1\", 6.808, 138, 8.0035, 340e3, 60, 18, 25),",
          "        (\"J2\", 7.772, 152, 8.0020, 360e3, 25, 15, 21),",
          "        (\"J3\", 7.058, 141, 7.9835, 320e3, 42, 12, 12),",
          "        (\"S\",  7.625, 136, 8.01065, 340e3, 35, 7.3, 11)]",
          "for name, f, g, fc, Qc, T1, T2, Te in rows:",
          "    Q1 = 2 * np.pi * f * 1e3 * T1            # ω·T1 (f in GHz, T in µs)",
          "    Tphi = 1 / (1 / T2 - 1 / (2 * T1))         # pure dephasing, Ramsey",
          "    kappa = 2 * np.pi * fc * 1e9 / Qc          # cavity decay rate, 1/s",
          "    delta = (f - fc) * 1e3                     # detuning, MHz",
          "    TP = 1e6 / (kappa * (g / delta) ** 2)      # single-mode Purcell, µs",
          "    print(f\"{name:3s} Q1={Q1:.2e} Tphi={Tphi:5.1f} us \"",
          "          f\"g/delta={abs(g/delta):.2f} T_Purcell={TP:6.1f} us\")",
        ],
      },
      after: [
        "For J1 and J3 the single-mode limit is 275 to 510 µs, five to nine times the measured T1, so the cavity is not what limited them, in line with the authors. For S the limit of 54 µs is only 1.6 times the measured 35 µs, so Purcell decay could be a noticeable share. J2 is the instructive case. Its formula limit of 16 µs is shorter than its measured T1 of 25 µs, which cannot be right: one decay channel cannot be faster than the total decay.",
        "The reason is that J2 is outside the formula’s range. Its g/Δ is 0.66, while the dispersive expansion behind γ = κ(g/Δ)² assumes g/Δ is small. A second check, computed for this page, confirms it: in a two-level model the dressed qubit and cavity frequencies can never be closer than 2g, yet J2’s listed frequencies are 230 MHz apart while 2g is 304 MHz. The transmon’s higher levels and the cavity’s other modes must be included, as Houck and colleagues argued, and that is what the authors’ multimode estimates did. The trend they report, shorter T1 at smaller detuning, is still visible: J2 has both the smallest detuning and the shortest single-junction T1.",
      ],
    },
    {
      heading: "Temperature sweeps and what the quasiparticle bound does and does not exclude",
      body: [
        "In a superconductor at zero temperature all electrons are bound in Cooper pairs. Breaking a pair costs the gap energy Δ, about 194 µeV in the authors’ fit for their aluminium, and the resulting quasiparticles can tunnel across the junction and absorb the qubit’s energy. Paik and colleagues heated the refrigerator and found T1 flat up to about 130 mK and then falling fast. With one fitted parameter, Δ, the theory of Catelani and colleagues described both the fall of T1 and the shift of the qubit frequency with temperature.",
        "How many quasiparticles does heat alone produce? A standard thermal-equilibrium estimate for a BCS superconductor gives the density per Cooper pair as x ≈ √(2π kT/Δ) e^(−Δ/kT). The table evaluates it with Δ = 194 µeV, as an illustration computed for this page rather than a figure from the paper.",
      ],
      table: {
        caption: "Thermal-equilibrium quasiparticle density x(T) = √(2π kT/Δ)·e^(−Δ/kT) with Δ = 194 µeV, computed for this page. The paper’s upper bound at base temperature is x < 5 × 10⁻⁷.",
        headers: ["Temperature (mK)", "Δ/kT", "x (per Cooper pair)"],
        rows: [
          ["10 (base)", "225", "about 10⁻⁹⁹"],
          ["50", "45", "1.0 × 10⁻²⁰"],
          ["100", "22.5", "8.8 × 10⁻¹¹"],
          ["130 (T1 starts to fall)", "17.3", "1.8 × 10⁻⁸"],
          ["150", "15.0", "2.0 × 10⁻⁷"],
          ["160", "14.1", "5 × 10⁻⁷"],
          ["200", "11.3", "9.7 × 10⁻⁶"],
        ],
      },
      after: [
        "The numbers explain both halves of the result. At 10 mK thermal quasiparticles are absent for all practical purposes, so the saturated T1 cannot be thermal. But the measured bound, 5 × 10⁻⁷, equals the equilibrium density near 160 mK. Quasiparticles left over from stray radiation or other heating, out of equilibrium with the 10 mK bath, could therefore sit just below the bound and still matter. That is why the authors keep non-equilibrium quasiparticles on their list of possible limits instead of ruling them out.",
        "The temperature sweep also tested the junction-noise question from another side. The authors note that the slow decline of T2 and T_echo with temperature is inconsistent with earlier predictions for critical-current noise. It adds to the frequency record and the exponential decays as evidence of a quiet junction.",
      ],
    },
    {
      heading: "From 60 µs to beyond a millisecond: the record trail",
      body: [
        "The table collects coherence numbers from papers and pages opened for this summary, with the ratio to J1’s 60 µs computed for this page. The rows mix best devices with averages and qubits with cavities, as marked; each value is the authors’ reported figure.",
      ],
      table: {
        caption: "Selected coherence figures before and after Paik et al. (2011). Ratios to 60 µs are computed for this page.",
        headers: ["Year", "Group and device", "Reported figure", "Ratio to 60 µs", "Source"],
        rows: [
          ["1999", "First superconducting qubit", "Coherence about 1 ns", "1/60,000", "Steffen, Physics Viewpoint (2011)"],
          ["2008", "Yale planar transmons in transmission-line cavities", "T1 observed up to about 4 µs", "1/15", "Houck et al., PRL 101, 080502"],
          ["2011", "Yale 3D transmon in aluminium cavity (qubit J1)", "T1 = 60 µs, T2 = 18 µs, T_echo = 25 µs", "1", "Paik et al., PRL 107, 240501"],
          ["2012", "Transmon in copper waveguide cavity", "T1 = 70 µs, T2* = 95 µs", "1.2 (T1)", "Rigetti et al., PRB 86, 100506(R)"],
          ["2013", "Yale 3D transmon used for Kerr experiment", "T1 = 10 µs, T2* = 8 µs", "0.17", "Kirchmair et al. (arXiv 1211.2228)"],
          ["2015", "Yale 3D transmons of varied geometry", "T1 up to 95 µs (lowest surface participation)", "1.6", "Wang et al. (arXiv 1509.01854)"],
          ["2016", "Yale 3D cavity memory with transmon", "Near-millisecond storage coherence (cavity, not qubit)", "not comparable", "Reagor et al., PRB 94, 014506"],
          ["2021", "Princeton planar tantalum transmons", "T1 and decoupled T2 above 0.3 ms, 17 devices", "above 5", "Place et al. (arXiv 2003.00024)"],
          ["2025", "Princeton tantalum on silicon (preprint)", "T1 up to 1.68 ms; mean Q above 1.5 × 10⁷", "28", "Bland et al. (arXiv 2503.14798)"],
        ],
      },
      after: [
        "Two lessons sit in this table. First, the 3D result was reproduced by another group, with a different cavity metal, in less than a year. Second, the very long figures after 2020 are planar devices. The box was a way to learn what mattered, not the only way to get there. The Kirchmair row shows that a 3D transmon is not automatically long-lived; there the qubit served the cavity physics.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what it says",
      body: [
        "Because the 3D transmon became famous, several shorthand versions of the result circulate. Each is checked here against the full text.",
      ],
      bullets: [
        "“The cavity made the qubit coherent.” The paper credits the large mode volume and the large electrodes together, and says it is still not clear what limits coherence. Steffen’s Viewpoint adds that it is unclear which loss mechanism the 3D design reduced most.",
        "“T2 was 60 µs.” T1 reached 60 µs. The best Ramsey T2 was 20 µs, on qubit J1 after a warm-up, and the best echo time 25 µs.",
        "“They measured 99.95% gates.” No gate was benchmarked. The 5 × 10⁻⁴ is an estimate, gate time over T2.",
        "“The junction has no noise.” The statement is a bound: critical-current fluctuations below about one part per million, and an intrinsic junction quality factor above about one million.",
        "“Quasiparticles were ruled out.” Thermal quasiparticles at base temperature were; non-equilibrium ones below 5 × 10⁻⁷ per Cooper pair were not, and the authors list them as a candidate limit.",
        "“3D transmons replaced planar chips.” Large processors kept planar transmons. The ideas that carried over were low surface participation and careful control of the electromagnetic environment.",
      ],
    },
    {
      heading: "Open questions in 2011 and how far they have been answered",
      body: [
        "What limited T1 at 20 to 60 µs? The authors offered three candidates. Later Yale work answered a large part of it: Wang and colleagues’ geometry study in 2015 showed that T1 in 3D transmons follows surface participation, so surface dielectric loss was a leading term in devices like these. The materials work of Place and colleagues in 2021 and Bland and colleagues in 2025 pushed the same loss down by changing films and substrates, which would not have helped if the junction had been the limit.",
        "Why was T2 so far below 2T1? The paper leaves dephasing unexplained. Rigetti and colleagues later credited part of their gain to reducing dephasing from residual cavity photons; neither that nor flux noise is tested here.",
        "Could such qubits be wired into a processor? A machined box per qubit is bulky, and a single cavity mode is a shared bus for anything placed inside it. The authors mention that several qubits could share one cavity, but the paper measures only single qubits. Large processors returned to chips, while 3D cavities became memories, as Reagor and colleagues’ 2016 device shows.",
        "Was the error-correction estimate right? Single-qubit errors well below that estimate have since been reported: Bland and colleagues give a single-qubit gate fidelity of 99.994%, an error of about 6 × 10⁻⁵, in their 2025 preprint. Those figures came with better materials, control and readout, not with coherence times alone. The paper’s estimate is best read as showing that coherence was no longer the obvious obstacle, not as a forecast of gate performance.",
      ],
    },
  ],
  refs: [
    {
      title: "Observation of high coherence in Josephson junction qubits measured in a three-dimensional circuit QED architecture (arXiv:1105.4652)",
      url: "https://arxiv.org/abs/1105.4652",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Confirmed the title, the 13 authors from Hanhee Paik to R. J. Schoelkopf, submission on 23 May 2011 with version 4 of 2 November 2011, the DOI 10.1103/PhysRevLett.107.240501, and the abstract’s coherence figure of about 10 to 20 µs without spin echo.",
    },
    {
      title: "Observation of high coherence in Josephson junction qubits (full text, arXiv version 4)",
      url: "https://arxiv.org/pdf/1105.4652",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Read the full text: affiliations, the aluminium 6061-T6 cavity with its TE101 mode near 8 GHz and 3 cm³ mode volume, the 1 mm antenna and 70 fF capacitance, Table I (frequencies, E_J, E_C, g, cavity Q, T1, T2, T_echo for six rows), the 600 Hz frequency record, the 130 mK onset and Δ = 194 µeV fit, the 5 × 10⁻⁷ quasiparticle bound, readout above 70%, and the 5 × 10⁻⁴ error estimate.",
    },
    {
      title: "Superconducting Qubits Are Getting Serious (Physics 4, 103)",
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.4.103",
      publisher: "American Physical Society, Physics",
      note: "Opened 30 December 2026. Matthias Steffen’s Viewpoint of 5 December 2011 on this paper: checked the 1 ns figure for the first qubit, the 1 to 5 µs range of the following decade, the 20 to 60 times improvement, the explanation via a 10 to 100 times larger shunt capacitor, and the caveat that it is unclear which loss channel was reduced.",
    },
    {
      title: "Controlling the spontaneous emission of a superconducting transmon qubit",
      url: "https://www.arxiv.org/pdf/0803.4490",
      publisher: "arXiv (Phys. Rev. Lett. 101, 080502, 2008)",
      note: "Opened 30 December 2026. Read the full text: the single-mode Purcell rate (g/Δ)²κ, the circuit-model rate from the real part of the admittance, the statement that the single-mode model fails above the cavity frequency because of higher modes, and relaxation times observed up to about 4 µs.",
    },
    {
      title: "High-Fidelity Readout in Circuit Quantum Electrodynamics Using the Jaynes-Cummings Nonlinearity",
      url: "https://www.arxiv.org/abs/1004.4323",
      publisher: "arXiv (Phys. Rev. Lett. 105, 173601, 2010)",
      note: "Opened 30 December 2026. Checked authors (Reed, DiCarlo, Johnson, Sun, Schuster, Frunzio, Schoelkopf), the journal reference, and the abstract’s single-shot fidelity of about 87%; this is the readout method Paik and colleagues used.",
    },
    {
      title: "Superconducting qubit in waveguide cavity with coherence time approaching 0.1 ms",
      url: "https://www.arxiv.org/abs/1202.5533",
      publisher: "arXiv (Phys. Rev. B 86, 100506(R), 2012)",
      note: "Opened 30 December 2026. Checked authors from Chad Rigetti to M. Steffen, submission on 24 February 2012, the copper waveguide cavity, T1 = 70 µs and T2* = 95 µs, and the credit to reduced dephasing from residual cavity photons.",
    },
    {
      title: "Observation of quantum state collapse and revival due to the single-photon Kerr effect",
      url: "https://arxiv.org/pdf/1211.2228",
      publisher: "arXiv (Nature, 2013)",
      note: "Opened 30 December 2026. Read the full text: the statement that the design is based on the 3D circuit QED architecture of Paik et al., Hanhee Paik among the authors, Kerr K/2π = 325 kHz, χ/2π = 9.4 MHz, cavity κ/2π = 10 kHz, transmon T1 = 10 µs and T2* = 8 µs.",
    },
    {
      title: "Surface participation and dielectric loss in superconducting qubits",
      url: "https://arxiv.org/pdf/1509.01854",
      publisher: "arXiv (Yale University, 2015)",
      note: "Opened 30 December 2026. Read the full text and supplement: authors C. Wang to R. J. Schoelkopf, the model 1/T1 = ω Σ pᵢ/Qᵢ + Γ₀, Table S1 participations and T1 values for designs A to D, the weighted loss tangent of 2.6 × 10⁻³, the residual 3 ms⁻¹, qubits near 6 GHz, and the conclusion that 3D transmons do not make dielectric loss irrelevant.",
    },
    {
      title: "A quantum memory with near-millisecond coherence in circuit QED",
      url: "https://arxiv.org/abs/1508.05882",
      publisher: "arXiv (Phys. Rev. B 94, 014506, 2016)",
      note: "Opened 30 December 2026. Checked authors from Matthew Reagor to R. J. Schoelkopf, the DOI, and the abstract’s near-millisecond storage in a superconducting cavity with a strongly coupled transmon for control and readout.",
    },
    {
      title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds",
      url: "https://arxiv.org/abs/2003.00024",
      publisher: "arXiv (Nature Communications, 2021)",
      note: "Opened 30 December 2026. Checked authors from Alex P. M. Place to Andrew A. Houck, the DOI 10.1038/s41467-021-22030-5, and the abstract’s planar transmons with lifetimes and dynamically decoupled coherence times above 0.3 ms over seventeen devices.",
    },
    {
      title: "2D transmons with lifetimes and coherence times exceeding 1 millisecond",
      url: "https://arxiv.org/abs/2503.14798",
      publisher: "arXiv (preprint, 2025)",
      note: "Opened 30 December 2026. Checked the 17 authors from Matthew P. Bland to Andrew A. Houck, submission on 19 March 2025, tantalum on high-resistivity silicon, T1 up to 1.68 ms, time-averaged Q above 1.5 × 10⁷ and single-qubit gate fidelity of 99.994% as reported in the abstract.",
    },
    {
      title: "Superconducting Qubits: Current State of Play",
      url: "https://arxiv.org/pdf/1905.13641",
      publisher: "arXiv (Annual Review of Condensed Matter Physics 11, 369–395, 2020)",
      note: "Opened 30 December 2026. Read the full text: authors Kjaergaard to Oliver, Fig. 2(c) on the evolution of T1 and T2 with entries marked 3D, Paik et al. among the cited junction-based qubits, and the statement that transmons reached coherence times of 50 to 100 µs with improved reproducibility.",
    },
  ],
};
