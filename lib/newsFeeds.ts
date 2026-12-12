import { newsTopics, newsCountries } from "@/lib/content/newsTopics";

export type NewsKind = "publisher" | "preprint" | "edition";
export type NewsCategory = "hardware" | "research" | "industry" | "policy" | "security";

export type NewsEntry = {
  id: string;
  title: string;
  snippet: string;
  source: string;
  url: string;
  published: string; // ISO
  kind: NewsKind;
  category: NewsCategory;
  topics: string[];
  companies: { name: string; slug?: string }[];
};

export type FeedStatus = { name: string; ok: boolean; count: number };

export type NewsResult = {
  items: NewsEntry[];
  statuses: FeedStatus[];
  fetchedAt: string;
};

type FeedDef = {
  id: string;
  name: string;
  url: string;
  kind: NewsKind;
  requireQuantum: boolean;
  maxAgeDays: number;
};

const REVALIDATE = 86400; // once a day: each refresh re-downloads every feed, which uses Vercel transfer
const UA = "QuantumAtlasBot/1.0 (+https://quantumatlas.in)";

export const publisherFeeds: FeedDef[] = [
  { id: "tqi", name: "The Quantum Insider", url: "https://thequantuminsider.com/feed/", kind: "publisher", requireQuantum: false, maxAgeDays: 30 },
  { id: "qcr", name: "Quantum Computing Report", url: "https://quantumcomputingreport.com/feed/", kind: "publisher", requireQuantum: false, maxAgeDays: 30 },
  { id: "qz", name: "Quantum Zeitgeist", url: "https://quantumzeitgeist.com/feed/", kind: "publisher", requireQuantum: false, maxAgeDays: 30 },
  { id: "physorg", name: "Phys.org (quantum physics)", url: "https://phys.org/rss-feed/physics-news/quantum-physics/", kind: "publisher", requireQuantum: true, maxAgeDays: 30 },
  { id: "sd", name: "ScienceDaily (quantum computers)", url: "https://www.sciencedaily.com/rss/computers_math/quantum_computers.xml", kind: "publisher", requireQuantum: true, maxAgeDays: 45 },
  { id: "gn-global", name: "Google News: quantum computing", url: "https://news.google.com/rss/search?q=%22quantum+computing%22+when:7d&hl=en-US&gl=US&ceid=US:en", kind: "edition", requireQuantum: true, maxAgeDays: 10 },
  { id: "arxiv", name: "arXiv quant-ph (preprints)", url: "https://export.arxiv.org/api/query?search_query=cat:quant-ph&sortBy=submittedDate&sortOrder=descending&max_results=40", kind: "preprint", requireQuantum: false, maxAgeDays: 14 },
];

/* ---------------- parsing ---------------- */

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function strip(s: string) {
  return decode(decode(s).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function tag(block: string, name: string) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return m ? m[1] : "";
}

type Raw = { title: string; link: string; date: string; desc: string; source: string };

function parseFeed(xml: string): Raw[] {
  const out: Raw[] = [];
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
  for (const b of items) {
    out.push({
      title: strip(tag(b, "title")),
      link: strip(tag(b, "link")) || (b.match(/<link[^>]*href="([^"]+)"/i)?.[1] ?? ""),
      date: strip(tag(b, "pubDate")) || strip(tag(b, "dc:date")),
      desc: strip(tag(b, "description") || tag(b, "content:encoded")),
      source: strip(tag(b, "source")),
    });
  }
  const entries = xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  for (const b of entries) {
    const alt = b.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/i)?.[1] ?? b.match(/<link[^>]*href="([^"]+)"/i)?.[1] ?? strip(tag(b, "id"));
    out.push({
      title: strip(tag(b, "title")),
      link: decode(alt),
      date: strip(tag(b, "published")) || strip(tag(b, "updated")),
      desc: strip(tag(b, "summary") || tag(b, "content")),
      source: "",
    });
  }
  return out;
}

/* ---------------- tagging ---------------- */

const COMPANIES: { name: string; re: RegExp; slug?: string }[] = [
  { name: "IBM", re: /\bIBM\b/, slug: "ibm" },
  { name: "Google", re: /\bGoogle\b/, slug: "google" },
  { name: "Microsoft", re: /\bMicrosoft\b/, slug: "microsoft" },
  { name: "IonQ", re: /\bIonQ\b/, slug: "ionq" },
  { name: "Rigetti", re: /\bRigetti\b/, slug: "rigetti" },
  { name: "Quantinuum", re: /\bQuantinuum\b/, slug: "quantinuum" },
  { name: "D-Wave", re: /\bD-Wave\b/i, slug: "d-wave" },
  { name: "Xanadu", re: /\bXanadu\b/, slug: "xanadu" },
  { name: "Pasqal", re: /\bPasqal\b/, slug: "pasqal" },
  { name: "IQM", re: /\bIQM\b/, slug: "iqm" },
  { name: "QuEra", re: /\bQuEra\b/, slug: "quera" },
  { name: "Alice & Bob", re: /Alice (&|and) Bob/, slug: "alice-bob" },
  { name: "Classiq", re: /\bClassiq\b/, slug: "classiq" },
  { name: "Q-CTRL", re: /\bQ-CTRL\b/i, slug: "q-ctrl" },
  { name: "Phasecraft", re: /\bPhasecraft\b/, slug: "phasecraft" },
  { name: "PsiQuantum", re: /\bPsiQuantum\b/ },
  { name: "Infleqtion", re: /\bInfleqtion\b/ },
  { name: "Atom Computing", re: /\bAtom Computing\b/ },
  { name: "Quandela", re: /\bQuandela\b/ },
  { name: "Riverlane", re: /\bRiverlane\b/ },
  { name: "Amazon", re: /\b(Amazon|AWS)\b/ },
  { name: "NVIDIA", re: /\bNVIDIA\b/i },
  { name: "NIST", re: /\bNIST\b/ },
];

const topicRegexes = newsTopics.map((t) => ({ slug: t.slug, re: new RegExp(t.pattern, "i") }));

function categoryFor(topics: string[], kind: NewsKind): NewsCategory {
  if (kind === "preprint") return "research";
  if (topics.includes("security")) return "security";
  if (topics.includes("policy")) return "policy";
  if (topics.includes("industry")) return "industry";
  if (topics.includes("hardware") || topics.includes("error-correction")) return "hardware";
  if (topics.includes("research")) return "research";
  return "industry";
}

function toEntry(r: Raw, def: FeedDef, nameOverride?: string): NewsEntry | null {
  let title = r.title;
  let source = nameOverride ?? def.name;
  if (def.kind === "edition") {
    if (r.source) {
      source = r.source;
      const suffix = ` - ${r.source}`;
      if (title.endsWith(suffix)) title = title.slice(0, -suffix.length);
    } else {
      const i = title.lastIndexOf(" - ");
      if (i > 20) {
        source = title.slice(i + 3);
        title = title.slice(0, i);
      }
    }
  }
  if (!title || !r.link) return null;
  const ts = Date.parse(r.date);
  if (!ts) return null;
  const age = (Date.now() - ts) / 86400000;
  if (age > def.maxAgeDays || age < -1) return null;
  const text = `${title} ${r.desc}`;
  if (def.requireQuantum && !/quantum|qubit/i.test(text)) return null;
  const snippet = def.kind === "edition" ? "" : r.desc.length > 230 ? r.desc.slice(0, 227).replace(/\s+\S*$/, "") + "..." : r.desc;
  const topics = topicRegexes.filter((t) => t.re.test(text)).map((t) => t.slug);
  const companies = COMPANIES.filter((c) => c.re.test(title)).map((c) => ({ name: c.name, slug: c.slug }));
  return {
    id: r.link,
    title,
    snippet,
    source,
    url: r.link,
    published: new Date(ts).toISOString(),
    kind: def.kind,
    category: categoryFor(topics, def.kind),
    topics,
    companies,
  };
}

async function loadFeed(def: FeedDef, nameOverride?: string): Promise<{ status: FeedStatus; items: NewsEntry[] }> {
  try {
    const res = await fetch(def.url, {
      headers: { "User-Agent": UA, Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" },
      signal: AbortSignal.timeout(9000),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return { status: { name: def.name, ok: false, count: 0 }, items: [] };
    const xml = await res.text();
    const items = parseFeed(xml)
      .map((r) => toEntry(r, def, nameOverride))
      .filter((x): x is NewsEntry => Boolean(x));
    return { status: { name: def.name, ok: items.length > 0, count: items.length }, items };
  } catch {
    return { status: { name: def.name, ok: false, count: 0 }, items: [] };
  }
}

function dedupe(items: NewsEntry[]) {
  const seenUrl = new Set<string>();
  const seenTitle = new Set<string>();
  const out: NewsEntry[] = [];
  for (const it of items) {
    const key = it.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seenUrl.has(it.url) || seenTitle.has(key)) continue;
    seenUrl.add(it.url);
    seenTitle.add(key);
    out.push(it);
  }
  return out;
}

export async function getNews(): Promise<NewsResult> {
  const results = await Promise.all(publisherFeeds.map((d) => loadFeed(d)));
  const items = dedupe(results.flatMap((r) => r.items)).sort((a, b) => (a.published < b.published ? 1 : -1));
  return { items, statuses: results.map((r) => r.status), fetchedAt: new Date().toISOString() };
}

export async function getEdition(slug: string): Promise<NewsResult> {
  const c = newsCountries.find((x) => x.slug === slug);
  const fetchedAt = new Date().toISOString();
  if (!c) return { items: [], statuses: [], fetchedAt };
  const q = encodeURIComponent(`"quantum computing" (${c.terms}) when:14d`);
  const def: FeedDef = {
    id: `gn-${slug}`,
    name: `Google News: ${c.name}`,
    url: `https://news.google.com/rss/search?q=${q}&hl=${c.hl}&gl=${c.gl}&ceid=${c.ceid}`,
    kind: "edition",
    requireQuantum: true,
    maxAgeDays: 21,
  };
  const r = await loadFeed(def);
  const items = dedupe(r.items).sort((a, b) => (a.published < b.published ? 1 : -1));
  return { items, statuses: [r.status], fetchedAt };
}

/* ---------------- analysis ---------------- */

const STOP = new Set("the a an of to in on for and or with by from at as is are be this that its it new says say after over into how why what will could may more than about up out".split(" "));

function tokens(t: string) {
  return new Set(
    t
      .toLowerCase()
      .replace(/[^a-z0-9 ]+/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w))
  );
}

function jaccard(a: Set<string>, b: Set<string>) {
  let inter = 0;
  a.forEach((x) => { if (b.has(x)) inter++; });
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

export type Story = { lead: NewsEntry; sources: string[]; count: number };

export function clusterStories(items: NewsEntry[], sinceHours = 96): Story[] {
  const cutoff = Date.now() - sinceHours * 3600 * 1000;
  const recent = items.filter((i) => i.kind !== "preprint" && Date.parse(i.published) >= cutoff);
  const clusters: { toks: Set<string>; members: NewsEntry[] }[] = [];
  for (const it of recent) {
    const t = tokens(it.title);
    const hit = clusters.find((c) => jaccard(c.toks, t) >= 0.45);
    if (hit) hit.members.push(it);
    else clusters.push({ toks: t, members: [it] });
  }
  return clusters
    .map((c) => {
      const sources = Array.from(new Set(c.members.map((m) => m.source)));
      const lead = c.members.find((m) => m.kind === "publisher") ?? c.members[0];
      return { lead, sources, count: sources.length } as Story;
    })
    .sort((a, b) => b.count - a.count || (a.lead.published < b.lead.published ? 1 : -1));
}

export function topicCounts(items: NewsEntry[], days = 7) {
  const cutoff = Date.now() - days * 86400000;
  const m = new Map<string, number>();
  items.filter((i) => i.kind !== "preprint" && Date.parse(i.published) >= cutoff).forEach((i) => i.topics.forEach((t) => m.set(t, (m.get(t) ?? 0) + 1)));
  return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
}

export function companyCounts(items: NewsEntry[], days = 7) {
  const cutoff = Date.now() - days * 86400000;
  const m = new Map<string, { count: number; slug?: string }>();
  items.filter((i) => i.kind !== "preprint" && Date.parse(i.published) >= cutoff).forEach((i) =>
    i.companies.forEach((c) => {
      const cur = m.get(c.name) ?? { count: 0, slug: c.slug };
      cur.count++;
      m.set(c.name, cur);
    })
  );
  return Array.from(m.entries()).map(([name, v]) => ({ name, ...v })).sort((a, b) => b.count - a.count);
}
