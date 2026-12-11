import { MetadataRoute } from "next";
import { isNoindexPath } from "@/lib/seo/noindex";
import { dictionaryTerms } from "@/lib/content/dictionary";
import { algorithms } from "@/lib/content/algorithms";
import { processors } from "@/lib/content/hardware";
import { companies } from "@/lib/content/companies";
import { industries } from "@/lib/content/industries";
import { researchPapers } from "@/lib/content/research";
import { learningLevels } from "@/lib/content/learning";
import { courses } from "@/lib/content/courses";
import { people } from "@/lib/content/people";
import { hypeItems } from "@/lib/content/hypeCycle";
import { readiness } from "@/lib/content/industryReadiness";
import { gates } from "@/lib/content/gates";
import { guides as groverGuides } from "@/lib/content/groverGuides";
import { guides as entangleGuides } from "@/lib/content/entangleGuides";
import { guides as blochGuides } from "@/lib/content/blochGuides";
import { guides as shorGuides } from "@/lib/content/shorGuides";
import { guides as bb84Guides } from "@/lib/content/bb84Guides";
import { guides as ecGuides } from "@/lib/content/errorCorrectionGuides";
import { guides as teleportGuides } from "@/lib/content/teleportGuides";
import { guides as converterGuides } from "@/lib/content/converterGuides";
import { guides as noiseGuides } from "@/lib/content/noiseGuides";
import { guides as variationalGuides } from "@/lib/content/variationalGuides";
import { guides as oracleGuides } from "@/lib/content/oracleGuides";
import { guides as qftGuides } from "@/lib/content/qftGuides";
import { guides as walkGuides } from "@/lib/content/walkGuides";
import { entries as popEntries } from "@/lib/content/popCulture";
import { examples as circuitExamples } from "@/lib/content/circuitLibrary";
import { mythTopics } from "@/lib/content/myths";
import { futureTopics } from "@/lib/content/future";
import { calculators } from "@/lib/content/calculators";
import { jobCountries } from "@/lib/content/jobCountries";
import { roleDetails } from "@/lib/content/jobRoleDetails";
import { tracks } from "@/lib/content/tracks";
import { learningPaths } from "@/lib/content/learningPaths";
import { newsTopics, newsCountries } from "@/lib/content/newsTopics";
import { programmes } from "@/lib/content/programmes";
import { institutions } from "@/lib/content/institutions";

import { allLabs } from "@/lib/content/labsRegistry";
import { guides as lab_amplitudeGuides } from "@/lib/content/amplitudeGuides";
import { guides as lab_annealingGuides } from "@/lib/content/annealingGuides";
import { guides as lab_bb84Guides } from "@/lib/content/bb84Guides";
import { guides as lab_bellGuides } from "@/lib/content/bellGuides";
import { guides as lab_blochGuides } from "@/lib/content/blochGuides";
import { guides as lab_bosonGuides } from "@/lib/content/bosonGuides";
import { guides as lab_channelsGuides } from "@/lib/content/channelsGuides";
import { guides as lab_chemGuides } from "@/lib/content/chemGuides";
import { guides as lab_compilerGuides } from "@/lib/content/compilerGuides";
import { guides as lab_converterGuides } from "@/lib/content/converterGuides";
import { guides as lab_decoherenceGuides } from "@/lib/content/decoherenceGuides";
import { guides as lab_densityGuides } from "@/lib/content/densityGuides";
import { guides as lab_e91Guides } from "@/lib/content/e91Guides";
import { guides as lab_entangleGuides } from "@/lib/content/entangleGuides";
import { guides as lab_entanglementGuides } from "@/lib/content/entanglementGuides";
import { guides as lab_errorCorrectionGuides } from "@/lib/content/errorCorrectionGuides";
import { guides as lab_gameGuides } from "@/lib/content/gameGuides";
import { guides as lab_groverAttackGuides } from "@/lib/content/groverAttackGuides";
import { guides as lab_groverGuides } from "@/lib/content/groverGuides";
import { guides as lab_hhlGuides } from "@/lib/content/hhlGuides";
import { guides as lab_isingGuides } from "@/lib/content/isingGuides";
import { guides as lab_latticeGuides } from "@/lib/content/latticeGuides";
import { guides as lab_maxcutGuides } from "@/lib/content/maxcutGuides";
import { guides as lab_metrologyGuides } from "@/lib/content/metrologyGuides";
import { guides as lab_migrationGuides } from "@/lib/content/migrationGuides";
import { guides as lab_neutralAtomGuides } from "@/lib/content/neutralAtomGuides";
import { guides as lab_noiseGuides } from "@/lib/content/noiseGuides";
import { guides as lab_oracleGuides } from "@/lib/content/oracleGuides";
import { guides as lab_photonicGuides } from "@/lib/content/photonicGuides";
import { guides as lab_portfolioGuides } from "@/lib/content/portfolioGuides";
import { guides as lab_pqGuides } from "@/lib/content/pqGuides";
import { guides as lab_pulseGuides } from "@/lib/content/pulseGuides";
import { guides as lab_qftGuides } from "@/lib/content/qftGuides";
import { guides as lab_qkernelGuides } from "@/lib/content/qkernelGuides";
import { guides as lab_qrngGuides } from "@/lib/content/qrngGuides";
import { guides as lab_qvGuides } from "@/lib/content/qvGuides";
import { guides as lab_rbGuides } from "@/lib/content/rbGuides";
import { guides as lab_rcsGuides } from "@/lib/content/rcsGuides";
import { guides as lab_shorGuides } from "@/lib/content/shorGuides";
import { guides as lab_shorResourceGuides } from "@/lib/content/shorResourceGuides";
import { guides as lab_spinGuides } from "@/lib/content/spinGuides";
import { guides as lab_stabilizerGuides } from "@/lib/content/stabilizerGuides";
import { guides as lab_surfaceGuides } from "@/lib/content/surfaceGuides";
import { guides as lab_teleportGuides } from "@/lib/content/teleportGuides";
import { guides as lab_tomoGuides } from "@/lib/content/tomoGuides";
import { guides as lab_transmonGuides } from "@/lib/content/transmonGuides";
import { guides as lab_trappedIonGuides } from "@/lib/content/trappedIonGuides";
import { guides as lab_trotterGuides } from "@/lib/content/trotterGuides";
import { guides as lab_variationalGuides } from "@/lib/content/variationalGuides";
import { guides as lab_walkGuides } from "@/lib/content/walkGuides";

// Guide pages for every lab in the registry. A new lab with guides needs one line here.
const labGuideSlugs: Record<string, { slug: string }[]> = {
  "/amplitude-estimation-lab": lab_amplitudeGuides,
  "/bb84-quantum-key-lab": lab_bb84Guides,
  "/bell-inequality-lab": lab_bellGuides,
  "/bloch-sphere": lab_blochGuides,
  "/boson-sampling-lab": lab_bosonGuides,
  "/compiler-lab": lab_compilerGuides,
  "/decoherence-t1-t2-lab": lab_decoherenceGuides,
  "/density-matrix-lab": lab_densityGuides,
  "/e91-qkd-lab": lab_e91Guides,
  "/entanglement-measures-lab": lab_entanglementGuides,
  "/entanglement-visualizer": lab_entangleGuides,
  "/grover-attack-lab": lab_groverAttackGuides,
  "/grovers-builder": lab_groverGuides,
  "/hamiltonian-simulation-lab": lab_trotterGuides,
  "/hhl-linear-systems-lab": lab_hhlGuides,
  "/ising-qubo-lab": lab_isingGuides,
  "/lattice-problems-lab": lab_latticeGuides,
  "/max-cut-lab": lab_maxcutGuides,
  "/migration-timeline-lab": lab_migrationGuides,
  "/neutral-atom-lab": lab_neutralAtomGuides,
  "/oracle-algorithms-lab": lab_oracleGuides,
  "/photonic-lab": lab_photonicGuides,
  "/portfolio-optimization-lab": lab_portfolioGuides,
  "/post-quantum-crypto-lab": lab_pqGuides,
  "/pulse-calibration-lab": lab_pulseGuides,
  "/qft-phase-estimation-lab": lab_qftGuides,
  "/quantum-annealing-lab": lab_annealingGuides,
  "/quantum-channels-lab": lab_channelsGuides,
  "/quantum-chemistry-lab": lab_chemGuides,
  "/quantum-circuit-converter": lab_converterGuides,
  "/quantum-error-correction-lab": lab_errorCorrectionGuides,
  "/quantum-game-theory-lab": lab_gameGuides,
  "/quantum-kernel-lab": lab_qkernelGuides,
  "/quantum-metrology-lab": lab_metrologyGuides,
  "/quantum-noise-lab": lab_noiseGuides,
  "/quantum-random-number-lab": lab_qrngGuides,
  "/quantum-teleportation-lab": lab_teleportGuides,
  "/quantum-volume-lab": lab_qvGuides,
  "/quantum-walk-lab": lab_walkGuides,
  "/random-circuit-sampling-lab": lab_rcsGuides,
  "/randomized-benchmarking-lab": lab_rbGuides,
  "/shor-resource-lab": lab_shorResourceGuides,
  "/shors-algorithm-lab": lab_shorGuides,
  "/spin-qubit-lab": lab_spinGuides,
  "/stabilizer-formalism-lab": lab_stabilizerGuides,
  "/surface-code-lab": lab_surfaceGuides,
  "/tomography-lab": lab_tomoGuides,
  "/transmon-lab": lab_transmonGuides,
  "/trapped-ion-lab": lab_trappedIonGuides,
  "/vqe-qaoa-playground": lab_variationalGuides,
};

const BASE_URL = "https://quantumatlas.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static top-level pages
  const staticPages = [
    { url: "", priority: 1.0, changeFrequency: "daily" as const },
    { url: "/learn", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/dictionary", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/algorithms", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/hardware", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/companies", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/industries", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/research", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/myths", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/timeline", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/quantum-vs-classical", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quantum-vs-ai", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/future", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/news", priority: 0.9, changeFrequency: "hourly" as const },
    { url: "/courses", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/jobs", priority: 0.9, changeFrequency: "hourly" as const },
    { url: "/tools", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/programmes", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/institutions", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/compare", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/search", priority: 0.5, changeFrequency: "monthly" as const },
    { url: "/glossary", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/pop-culture", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/hype-cycle", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/quantum-vs-supercomputers", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/quantum-vs-blockchain", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/investment-tracker", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/patents", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/industry-readiness", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/race", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/grovers-builder", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/entanglement-visualizer", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/vendor-comparison", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/daily-challenge", priority: 0.9, changeFrequency: "daily" as const },
    { url: "/badges", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/qubit-defender", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/learning-paths", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/learn/quiz-hub", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/learn/superposition-visual", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/learn/entanglement-visual", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/learn/interference-visual", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/interview-questions", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/roadmap", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/frameworks", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/certification", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/certification/exam", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/people", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/countries", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quiz", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/salary", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/circuit-builder", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/bloch-sphere", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/shors-algorithm-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/bb84-quantum-key-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quantum-error-correction-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quantum-teleportation-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quantum-circuit-converter", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quantum-noise-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/vqe-qaoa-playground", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/oracle-algorithms-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/qft-phase-estimation-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/quantum-walk-lab", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/circuit-builder/gates", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/circuit-builder/examples", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/guide/quantum-computing-complete-guide", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/tracks", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/calculators", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/news/how-to-read-quantum-news", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/editorial-policy", priority: 0.5, changeFrequency: "yearly" as const },
    { url: "/data-sources", priority: 0.5, changeFrequency: "yearly" as const },
    { url: "/about", priority: 0.5, changeFrequency: "yearly" as const },
    { url: "/contact", priority: 0.4, changeFrequency: "yearly" as const },
    { url: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { url: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
    { url: "/disclaimer", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((page) => ({
    url: `${BASE_URL}${page.url}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  // Dynamic content pages
  const dictionaryPages = dictionaryTerms.map((t) => ({
    url: `${BASE_URL}/dictionary/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const algorithmPages = algorithms.map((a) => ({
    url: `${BASE_URL}/algorithms/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const hardwarePages = processors.map((p) => ({
    url: `${BASE_URL}/hardware/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const companyPages = companies.map((c) => ({
    url: `${BASE_URL}/companies/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const industryPages = industries.map((i) => ({
    url: `${BASE_URL}/industries/${i.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const researchPages = researchPapers.map((r) => ({
    url: `${BASE_URL}/research/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const learnPages = learningLevels.flatMap((level) =>
    level.articles.map((article) => ({
      url: `${BASE_URL}/learn/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  const coursePages = courses.map((c) => ({
    url: `${BASE_URL}/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const hypePages = hypeItems.map((h) => ({
    url: `${BASE_URL}/hype-cycle/${h.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const gatePages = gates.map((g) => ({
    url: `${BASE_URL}/circuit-builder/gates/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  const circuitExamplePages = circuitExamples.map((e) => ({
    url: `${BASE_URL}/circuit-builder/examples/${e.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  const groverPages = groverGuides.map((g) => ({
    url: `${BASE_URL}/grovers-builder/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const entanglePages = entangleGuides.map((g) => ({
    url: `${BASE_URL}/entanglement-visualizer/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blochPages = blochGuides.map((g) => ({
    url: `${BASE_URL}/bloch-sphere/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const shorPages = shorGuides.map((g) => ({
    url: `${BASE_URL}/shors-algorithm-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const bb84Pages = bb84Guides.map((g) => ({
    url: `${BASE_URL}/bb84-quantum-key-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const ecPages = ecGuides.map((g) => ({
    url: `${BASE_URL}/quantum-error-correction-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const teleportPages = teleportGuides.map((g) => ({
    url: `${BASE_URL}/quantum-teleportation-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const converterPages = converterGuides.map((g) => ({
    url: `${BASE_URL}/quantum-circuit-converter/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const noisePages = noiseGuides.map((g) => ({
    url: `${BASE_URL}/quantum-noise-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const walkPages = walkGuides.map((g) => ({
    url: `${BASE_URL}/quantum-walk-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const qftPages = qftGuides.map((g) => ({
    url: `${BASE_URL}/qft-phase-estimation-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const oraclePages = oracleGuides.map((g) => ({
    url: `${BASE_URL}/oracle-algorithms-lab/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const variationalPages = variationalGuides.map((g) => ({
    url: `${BASE_URL}/vqe-qaoa-playground/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const popPages = popEntries.map((e) => ({
    url: `${BASE_URL}/pop-culture/${e.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const readinessPages = readiness.map((r) => ({
    url: `${BASE_URL}/industry-readiness/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const peoplePages = people.map((p) => ({
    url: `${BASE_URL}/people/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const mythPages = mythTopics.map((m) => ({
    url: `${BASE_URL}/myths/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const futurePages = futureTopics.map((f) => ({
    url: `${BASE_URL}/future/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const calculatorPages = calculators.map((c) => ({
    url: `${BASE_URL}/calculators/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const programmePages = programmes.map((p) => ({
    url: `${BASE_URL}/programmes/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const institutionPages = institutions.map((p) => ({
    url: `${BASE_URL}/institutions/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const jobCountryPages = jobCountries.map((c) => ({
    url: `${BASE_URL}/jobs/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const jobRolePages = roleDetails.map((r) => ({
    url: `${BASE_URL}/jobs/roles/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const trackPages = tracks.map((t) => ({
    url: `${BASE_URL}/tracks/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const learningPathPages = learningPaths.map((p) => ({
    url: `${BASE_URL}/learning-paths/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const newsTopicPages = newsTopics.map((t) => ({
    url: `${BASE_URL}/news/topic/${t.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  const newsCountryPages = newsCountries.map((c) => ({
    url: `${BASE_URL}/news/country/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  const labPages = [{ url: "/labs", priority: 0.9 }, ...allLabs.map((l) => ({ url: l.route, priority: 0.8 }))].map((l) => ({
    url: `${BASE_URL}${l.url}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: l.priority,
  }));

  const labGuidePages = allLabs.flatMap((l) =>
    (labGuideSlugs[l.route] ?? []).map((g) => ({
      url: `${BASE_URL}${l.route}/${g.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  const all = [
    ...staticPages,
    ...mythPages,
    ...futurePages,
    ...calculatorPages,
    ...programmePages,
    ...institutionPages,
    ...jobCountryPages,
    ...jobRolePages,
    ...trackPages,
    ...learningPathPages,
    ...newsTopicPages,
    ...newsCountryPages,
    ...dictionaryPages,
    ...algorithmPages,
    ...hardwarePages,
    ...companyPages,
    ...industryPages,
    ...researchPages,
    ...learnPages,
    ...coursePages,
    ...peoplePages,
    ...hypePages,
    ...readinessPages,
    ...gatePages,
    ...groverPages,
    ...entanglePages,
    ...blochPages,
    ...shorPages,
    ...bb84Pages,
    ...ecPages,
    ...teleportPages,
    ...converterPages,
    ...noisePages,
    ...variationalPages,
    ...oraclePages,
    ...qftPages,
    ...walkPages,
    ...popPages,
    ...circuitExamplePages,
    ...labPages,
    ...labGuidePages,
  ];

  // Keep the first entry for each URL, so labs listed both above and in the registry appear once.
  // Pages marked noindex (lib/seo/noindex.ts) are left out of the sitemap.
  const seen = new Set<string>();
  return all.filter((e) => {
    if (seen.has(e.url)) return false;
    seen.add(e.url);
    return !isNoindexPath(e.url.slice(BASE_URL.length) || "/");
  });
}
