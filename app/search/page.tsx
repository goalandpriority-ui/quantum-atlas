import Link from "next/link";
import { jobCountries } from "@/lib/content/jobCountries";
import { fetchLiveJobs, formatMoney, type LiveJob } from "@/lib/adzuna";

export const revalidate = 21600;

export const metadata = {
  title: "Quantum Computing Salaries: Live Data from Job Postings | QuantumAtlas",
  description:
    "Salary figures taken from real, current quantum computing job postings in nine countries, with sample sizes shown, plus a guide to what drives pay and where to verify it.",
};

type Stat = {
  slug: string;
  name: string;
  flag: string;
  currency: string;
  fetched: number;
  n: number;
  median: number | null;
  low: number | null;
  high: number | null;
  byCat: { cat: string; n: number; median: number }[];
  configured: boolean;
  ok: boolean;
};

function midpoint(j: LiveJob) {
  if (j.salaryPredicted || !j.salaryMin || !j.salaryMax) return null;
  const m = (j.salaryMin + j.salaryMax) / 2;
  return m >= 5000 ? m : null; // drops hourly or monthly figures mistaken for annual
}

function median(xs: number[]) {
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

const catLabel: Record<string, string> = { software: "Software and applications", research: "Research", hardware: "Hardware and engineering", internship: "Internships" };

const drivers = [
  { t: "Education level", d: "Research scientist and algorithm roles usually ask for a PhD. Software and applications roles are more open to bachelor’s and master’s graduates with strong engineering skills." },
  { t: "Hardware or software", d: "Hardware roles need rare skills such as cryogenics, microwave engineering, lasers or photonics, but the employer pool is small. Software roles have more openings and compete with the wider software market." },
  { t: "Type of employer", d: "Large technology companies, well-funded start-ups, national laboratories, universities and government agencies pay in different ways. Start-ups often offer equity, laboratories and universities often offer stability and lower base pay." },
  { t: "Location", d: "Pay differs widely between countries and between cities in the same country. Compare in local terms: tax, housing and living costs change what a salary buys." },
  { t: "Specialisation", d: "Error correction, control systems, compilers and cryptography migration are specialist areas. Post-quantum security roles tend to follow the wider security market rather than the quantum research market." },
  { t: "Seniority and track record", d: "Publications, open-source contributions and shipped systems matter more than a title in this young field." },
];

const verify = [
  { label: "US Bureau of Labor Statistics: occupational data", url: "https://www.bls.gov/ooh/" },
  { label: "Levels.fyi: self-reported compensation at technology companies", url: "https://www.levels.fyi/" },
  { label: "Glassdoor: employee-reported salaries", url: "https://www.glassdoor.com/" },
  { label: "AmbitionBox: salary reports for India", url: "https://www.ambitionbox.com/" },
  { label: "MyCareersFuture: Singapore job postings with salary ranges", url: "https://www.mycareersfuture.gov.sg/" },
  { label: "UK Office for National Statistics: earnings data", url: "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours" },
];

const negotiation = [
  "Ask for the full package: base pay, bonus, equity, relocation, visa support, and conference or learning budget.",
  "Compare offers in the same currency and on the same basis (annual, before tax).",
  "For equity, ask about the vesting schedule, the strike price, the latest valuation and what happens if you leave.",
  "For university and laboratory roles, check the pay scale and grade, since the posted range may be fixed by a scale.",
  "Use at least two independent sources before naming a number. One site, including this one, is not enough.",
  "For visa-dependent roles, confirm sponsorship and salary thresholds with the official immigration site for that country.",
];

const faq = [
  { q: "How much does a quantum computing engineer earn?", a: "It depends heavily on country, employer and role. The table on this page shows figures taken from current job postings that disclose a salary, along with how many postings each figure is based on. Treat small samples with caution and check other sources." },
  { q: "Where does the salary data on this page come from?", a: "From live job postings supplied by the Adzuna API. We only use postings where the employer listed a salary range, and we exclude figures Adzuna estimated itself. The page refreshes about every six hours." },
  { q: "Why do some countries show no figure?", a: "Salary disclosure varies. Where fewer than three relevant postings list a salary, we show no figure instead of guessing." },
  { q: "Is the median the same as what I will be offered?", a: "No. The figure is the median of the midpoints of advertised ranges. Offers can land anywhere in or outside a range, and many roles are never advertised with a salary." },
  { q: "Do quantum jobs pay more than regular software jobs?", a: "Not automatically. Specialist hardware and research roles can pay well, but many positions are at start-ups, universities and laboratories with their own pay structures. Compare against software roles in the same city and company type." },
  { q: "Do I need a PhD to get a quantum job?", a: "For research scientist roles, usually yes. For software, applications, security and many engineering roles, strong skills and a relevant degree can be enough. See the role guides for details." },
];

export default async function SalaryPage() {
  const results = await Promise.all(
    jobCountries.map(async (c) => {
      const r = await fetchLiveJobs(c.adzuna);
      const withPay = r.jobs.map((j) => ({ j, m: midpoint(j) })).filter((x): x is { j: LiveJob; m: number } => x.m !== null);
      const mids = withPay.map((x) => x.m);
      const cats = new Map<string, number[]>();
      withPay.forEach(({ j, m }) => cats.set(j.category, [...(cats.get(j.category) ?? []), m]));
      const stat: Stat = {
        slug: c.slug,
        name: c.name,
        flag: c.flag,
        currency: c.currency,
        fetched: r.jobs.length,
        n: mids.length,
        median: mids.length >= 3 ? median(mids) : null,
        low: mids.length >= 3 ? Math.min(...mids) : null,
        high: mids.length >= 3 ? Math.max(...mids) : null,
        byCat: Array.from(cats.entries()).filter(([, v]) => v.length >= 3).map(([cat, v]) => ({ cat, n: v.length, median: median(v) })),
        configured: r.configured,
        ok: r.ok,
      };
      return stat;
    })
  );

  const configured = results.some((r) => r.configured);
  const anyData = results.some((r) => r.n > 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Career data</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing Salaries: Live Data from Job Postings</h1>
      <p className="text-ink-muted max-w-2xl mb-3">
        Most salary pages for new fields quote numbers with no source. This page does the opposite. Every figure below is
        calculated from real job postings that were live when the page last refreshed, and each figure shows how many
        postings it rests on. Where there is not enough data, we say so and show nothing.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Refreshed about every six hours. Postings come from Adzuna. Figures are annual, before tax, in each country’s
        currency, and use the midpoint of the range the employer advertised. Estimated salaries are excluded.
      </p>

      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Advertised pay by country</h2>
        {!configured && (
          <p className="rounded-lg border border-line bg-paper p-4 text-sm text-ink-muted mb-4">
            The live salary feed is not available right now, so no figures are shown. Please check back later, and see the guides below for how to verify pay yourself.
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-quantum-50">
                <th className="text-left p-3 border border-line font-semibold text-ink">Country</th>
                <th className="text-left p-3 border border-line font-semibold text-ink">Median advertised pay</th>
                <th className="text-left p-3 border border-line font-semibold text-ink">Range of midpoints</th>
                <th className="text-left p-3 border border-line font-semibold text-ink">Postings used</th>
                <th className="text-left p-3 border border-line font-semibold text-ink">More</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={r.slug} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                  <td className="p-3 border border-line font-semibold text-ink"><span aria-hidden="true">{r.flag}</span> {r.name}</td>
                  <td className="p-3 border border-line text-ink">{r.median ? `${formatMoney(r.median, r.currency)} per year` : <span className="text-ink-soft">Not enough data</span>}</td>
                  <td className="p-3 border border-line text-ink-muted">{r.low && r.high ? `${formatMoney(r.low, r.currency)} to ${formatMoney(r.high, r.currency)}` : "n/a"}</td>
                  <td className="p-3 border border-line text-ink-muted">{r.n} of {r.fetched} retrieved</td>
                  <td className="p-3 border border-line"><Link href={`/jobs/${r.slug}`} className="text-quantum hover:underline">Live jobs</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-soft mt-3">
          A figure appears only when at least three postings list a salary. Midpoints under 5,000 in local currency are dropped as likely hourly or monthly figures.
          Job data from <a className="underline" href="https://www.adzuna.com" target="_blank" rel="noopener noreferrer nofollow">Adzuna</a>.
        </p>
      </section>

      {anyData && results.some((r) => r.byCat.length > 0) && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-1">By type of role</h2>
          <p className="text-sm text-ink-soft mb-4">Shown only where at least three postings with listed pay exist in that group. Categories are assigned automatically from the posting text, so some roles may be misfiled.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {results.filter((r) => r.byCat.length > 0).map((r) => (
              <div key={r.slug} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-serif text-lg font-semibold text-ink mb-2"><span aria-hidden="true">{r.flag}</span> {r.name}</h3>
                <ul className="space-y-1.5 text-sm">
                  {r.byCat.map((c) => (
                    <li key={c.cat} className="flex justify-between gap-3">
                      <span className="text-ink-muted">{catLabel[c.cat] ?? c.cat} <span className="text-ink-soft">({c.n})</span></span>
                      <span className="text-ink font-medium">{formatMoney(c.median, r.currency)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="prose-quantum max-w-2xl">
        <h2>How to read these numbers</h2>
        <ul>
          <li><strong>Only some postings show pay.</strong> The figures describe jobs that advertise a salary, which are not a random sample. Rules requiring pay disclosure in some places make the picture uneven across countries.</li>
          <li><strong>Small samples are noisy.</strong> One high-paying posting can move a median when only a handful exist. Always check the number of postings.</li>
          <li><strong>Advertised is not offered.</strong> The midpoint of a range is a guide. Real offers depend on experience and negotiation.</li>
          <li><strong>Base pay only, mostly.</strong> Bonuses, equity and benefits are usually missing from advertised ranges.</li>
          <li><strong>Currencies differ.</strong> Do not compare figures across countries without adjusting for tax, housing costs and purchasing power.</li>
          <li><strong>It is a snapshot.</strong> The market changes, and the figures change with it every few hours.</li>
        </ul>

        <h2>What drives pay in quantum roles</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-4 my-6 max-w-4xl">
        {drivers.map((d) => (
          <div key={d.t} className="rounded-xl border border-line bg-surface p-4">
            <h3 className="font-serif text-base font-semibold text-ink mb-1">{d.t}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{d.d}</p>
          </div>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2>Role guides</h2>
        <p>Each guide explains what the job involves, the skills it needs and how to apply, without made-up pay figures.</p>
        <ul>
          <li><Link href="/jobs/roles/quantum-research-scientist">Quantum research scientist</Link></li>
          <li><Link href="/jobs/roles/quantum-software-engineer">Quantum software engineer</Link></li>
          <li><Link href="/jobs/roles/quantum-applications-developer">Quantum applications developer</Link></li>
          <li><Link href="/jobs/roles/quantum-error-correction-engineer">Quantum error correction engineer</Link></li>
          <li><Link href="/jobs/roles/quantum-hardware-engineer">Quantum hardware engineer</Link></li>
          <li><Link href="/jobs/roles/cryogenic-systems-engineer">Cryogenic systems engineer</Link></li>
          <li><Link href="/jobs/roles/quantum-control-systems-engineer">Quantum control systems engineer</Link></li>
          <li><Link href="/jobs">All country job pages and live openings</Link></li>
        </ul>

        <h2>Where to verify pay yourself</h2>
        <p>Use several independent sources before relying on any number.</p>
        <ul>
          {verify.map((v) => (<li key={v.url}><a href={v.url} target="_blank" rel="noopener noreferrer nofollow">{v.label}</a></li>))}
        </ul>

        <h2>Negotiation checklist</h2>
        <ul>{negotiation.map((n) => (<li key={n}>{n}</li>))}</ul>

        <h2>Why we removed the old salary heatmap</h2>
        <p>
          An earlier version of this page showed fixed salary ranges and skill premiums that we could not trace to a published
          source. We replaced them with live posting data and plain explanations, because a number you cannot check is worse than no number.
          See our <Link href="/editorial-policy">editorial policy</Link> and <Link href="/data-sources">data sources</Link>.
        </p>

        <h2>Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <blockquote>
          This page is educational and is not career, tax or financial advice. Verify any figure with the employer and official sources before making decisions.
        </blockquote>
      </div>
    </div>
  );
                                                                                  }
