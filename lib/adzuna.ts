export type JobCategory = "research" | "software" | "hardware" | "internship";

export type LiveJob = {
  id: string;
  title: string;
  company: string;
  location: string;
  snippet: string;
  category: JobCategory;
  contractType: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryPredicted: boolean;
  created: string;
  url: string;
};

export type LiveResult = {
  configured: boolean;
  ok: boolean;
  jobs: LiveJob[];
  total: number;
  fetchedAt: string;
  error?: string;
};

type AdzunaRaw = {
  id: string | number;
  title?: string;
  description?: string;
  company?: { display_name?: string };
  location?: { display_name?: string };
  redirect_url?: string;
  created?: string;
  salary_min?: number;
  salary_max?: number;
  salary_is_predicted?: string | number;
  contract_type?: string;
  contract_time?: string;
};

const TITLE_HIT = /quantum|qubit|post-quantum/i;
const DESC_HIT =
  /quantum (computing|computer|software|algorithm|hardware|error|physic|information|cryptograph|machine learning|sensing|technolog|processor|circuit|chemistry|engineer|research|network)|qubit|post-quantum|\bqiskit\b|\bcirq\b|pennylane/i;
const RELEVANT_TEST = (title: string, desc: string) => TITLE_HIT.test(title) || DESC_HIT.test(desc);

export function categorize(title: string, description: string): JobCategory {
  const t = `${title} ${description}`.toLowerCase();
  if (/\bintern(ship)?\b|graduate program|co-op|working student|werkstudent|stagiaire|stage\b/.test(t)) return "internship";
  if (/hardware|fabrication|cryogenic|photonic|ion trap|chip design|rf engineer|cleanroom|laser|electronics|control system/.test(t)) return "hardware";
  if (/research scientist|research fellow|postdoc|phd|researcher|research associate|professor|lecturer/.test(t)) return "research";
  return "software";
}

function clean(s: string) {
  return s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

const QUERIES = ["quantum computing", "quantum engineer"];

export async function fetchLiveJobs(country: string, perQuery = 30): Promise<LiveResult> {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  const fetchedAt = new Date().toISOString();
  if (!appId || !appKey) {
    return { configured: false, ok: false, jobs: [], total: 0, fetchedAt, error: "not configured" };
  }
  try {
    const responses = await Promise.all(
      QUERIES.map(async (q) => {
        const url =
          `https://api.adzuna.com/v1/api/jobs/${country}/search/1` +
          `?app_id=${encodeURIComponent(appId)}&app_key=${encodeURIComponent(appKey)}` +
          `&results_per_page=${perQuery}&what=${encodeURIComponent(q)}&sort_by=date&content-type=application/json`;
        const res = await fetch(url, { next: { revalidate: 21600 } });
        if (!res.ok) throw new Error(`status ${res.status}`);
        return (await res.json()) as { count?: number; results?: AdzunaRaw[] };
      })
    );
    const seen = new Set<string>();
    const jobs: LiveJob[] = [];
    let total = 0;
    responses.forEach((r, idx) => {
      if (idx === 0 && typeof r.count === "number") total = r.count;
      for (const j of r.results ?? []) {
        const title = clean(j.title ?? "");
        const desc = clean(j.description ?? "");
        if (!title || !j.redirect_url) continue;
        if (!RELEVANT_TEST(title, desc)) continue;
        const id = String(j.id);
        if (seen.has(id)) continue;
        seen.add(id);
        jobs.push({
          id,
          title,
          company: j.company?.display_name || "Company not listed",
          location: j.location?.display_name || "Location not listed",
          snippet: desc.length > 240 ? desc.slice(0, 237) + "..." : desc,
          category: categorize(title, desc),
          contractType: j.contract_time || j.contract_type || null,
          salaryMin: j.salary_min ? Math.round(j.salary_min) : null,
          salaryMax: j.salary_max ? Math.round(j.salary_max) : null,
          salaryPredicted: String(j.salary_is_predicted ?? "0") === "1",
          created: j.created ?? "",
          url: j.redirect_url,
        });
      }
    });
    jobs.sort((a, b) => (b.created > a.created ? 1 : -1));
    return { configured: true, ok: true, jobs: jobs.slice(0, 60), total, fetchedAt };
  } catch (e) {
    return { configured: true, ok: false, jobs: [], total: 0, fetchedAt, error: "request failed" };
  }
}

export function summarize(jobs: LiveJob[]) {
  const count = <T extends string>(arr: T[]) => {
    const m = new Map<T, number>();
    arr.forEach((x) => m.set(x, (m.get(x) ?? 0) + 1));
    return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
  };
  const companies = count(jobs.map((j) => j.company).filter((c) => c !== "Company not listed")).slice(0, 8);
  const locations = count(jobs.map((j) => j.location.split(",")[0].trim()).filter((l) => l !== "Location not listed")).slice(0, 8);
  const cats = count(jobs.map((j) => j.category));
  const real = jobs.filter((j) => !j.salaryPredicted && j.salaryMin && j.salaryMax).map((j) => ((j.salaryMin as number) + (j.salaryMax as number)) / 2).sort((a, b) => a - b);
  const median = real.length >= 3 ? real[Math.floor(real.length / 2)] : null;
  return { companies, locations, cats, medianSalary: median, salaryN: real.length };
}

export function formatMoney(n: number, currency: string) {
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  } catch {
    return `${Math.round(n)} ${currency}`;
  }
}
