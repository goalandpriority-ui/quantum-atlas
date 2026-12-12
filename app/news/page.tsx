import Link from "next/link";
import NewsList from "@/components/NewsList";
import { getNews, clusterStories, topicCounts, companyCounts } from "@/lib/newsFeeds";
import { newsTopics, newsCountries } from "@/lib/content/newsTopics";
import { newsItems as archive } from "@/lib/content/news";
import { noindexRobots } from "@/lib/seo/noindex";

export const revalidate = 86400; // rebuild once a day

export const metadata = {
  robots: noindexRobots,
  title: "Quantum Computing News Today: Daily Updated Headlines and Context",
  description:
    "Daily updated quantum computing news from many sources: top stories, trending topics, company mentions, new research preprints, country editions and a guide to reading the hype.",
};

function ago(iso: string) {
  const h = Math.floor((Date.now() - Date.parse(iso)) / 3600000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default async function NewsPage() {
  const data = await getNews();
  const live = data.items.length > 0;
  const stories = clusterStories(data.items).slice(0, 6);
  const topics = topicCounts(data.items).slice(0, 8);
  const companies = companyCounts(data.items).slice(0, 8);
  const papers = data.items.filter((i) => i.kind === "preprint").slice(0, 8);
  const articles = data.items.filter((i) => i.kind !== "preprint");
  const last24 = articles.filter((i) => Date.now() - Date.parse(i.published) < 86400000).length;
  const updated = new Date(data.fetchedAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <div className="flex items-center gap-3 mb-2 flex-wrap">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum">Daily quantum news</p>
        {live && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-collapse bg-collapse-50 rounded-full px-2 py-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-collapse" /> Auto-updated
          </span>
        )}
      </div>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing News</h1>
      <p className="text-ink-muted max-w-2xl mb-3">
        Headlines from quantum news outlets, science publishers and research preprints, collected automatically
        and refreshed about once a day. We link to the original reports, group stories that several sources
        cover, and add background so you can judge what a headline really means.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        {live
          ? `Last refreshed ${updated} UTC. ${last24} stories in the last 24 hours.`
          : "Live feeds could not be reached right now. Showing our archive below. The page retries automatically."}{" "}
        We do not copy articles: each card shows a short excerpt and a link to the publisher. Read{" "}
        <Link href="/news/how-to-read-quantum-news" className="text-quantum hover:underline">how to read quantum news</Link>.
      </p>

      {live && stories.length > 0 && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-1">Top stories right now</h2>
          <p className="text-sm text-ink-soft mb-4">Stories covered by the most sources in the last four days.</p>
          <ol className="space-y-3">
            {stories.map((s, i) => (
              <li key={s.lead.id} className="rounded-xl border border-line bg-surface p-4 flex gap-4">
                <span className="font-serif text-2xl text-quantum w-6 shrink-0">{i + 1}</span>
                <div>
                  <a href={s.lead.url} target="_blank" rel="nofollow noopener noreferrer" className="font-serif text-lg font-semibold text-ink leading-snug hover:text-quantum">
                    {s.lead.title}
                  </a>
                  <p className="text-xs text-ink-soft mt-1">
                    {s.count > 1 ? `Covered by ${s.count} sources: ${s.sources.slice(0, 4).join(", ")}` : s.lead.source} · {ago(s.lead.published)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {live && (
        <section className="grid md:grid-cols-2 gap-5 mb-12">
          <div className="rounded-xl border border-line bg-surface p-5">
            <h2 className="font-serif text-lg font-semibold text-ink mb-3">Trending topics this week</h2>
            <ul className="space-y-2">
              {topics.map(([slug, n]) => {
                const t = newsTopics.find((x) => x.slug === slug);
                if (!t) return null;
                return (
                  <li key={slug} className="flex justify-between gap-3 text-sm">
                    <Link href={`/news/topic/${slug}`} className="text-quantum hover:underline">{t.title.replace(" news", "")}</Link>
                    <span className="text-ink-soft">{n} stories</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <h2 className="font-serif text-lg font-semibold text-ink mb-3">Companies in the headlines</h2>
            <ul className="space-y-2">
              {companies.map((c) => (
                <li key={c.name} className="flex justify-between gap-3 text-sm">
                  {c.slug ? <Link href={`/companies/${c.slug}`} className="text-quantum hover:underline">{c.name}</Link> : <span className="text-ink">{c.name}</span>}
                  <span className="text-ink-soft">{c.count} mentions</span>
                </li>
              ))}
              {companies.length === 0 && <li className="text-sm text-ink-soft">No company mentions detected yet.</li>}
            </ul>
          </div>
        </section>
      )}

      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Latest headlines</h2>
        {live ? (
          <NewsList items={articles} />
        ) : (
          <ul className="space-y-3">
            {archive.map((n) => (
              <li key={n.slug} className="rounded-xl border border-line bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{n.category} · {n.source}</p>
                <h3 className="font-serif text-lg font-semibold text-ink mb-1">{n.title}</h3>
                <p className="text-sm text-ink-muted">{n.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {papers.length > 0 && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-1">New on arXiv this week</h2>
          <p className="text-sm text-ink-soft mb-4">
            Preprints in quantum physics from arXiv. Preprints are not peer-reviewed, so treat them as claims to be checked.
            For plain-language explanations of selected papers, see <Link href="/research" className="text-quantum hover:underline">Research Explained</Link>.
          </p>
          <NewsList items={papers} showFilters={false} pageSize={8} />
        </section>
      )}

      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Follow by topic</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newsTopics.map((t) => (
            <Link key={t.slug} href={`/news/topic/${t.slug}`} className="block rounded-xl border border-line bg-surface p-4 hover:border-quantum transition-colors">
              <p className="font-serif text-base font-semibold text-ink mb-1">{t.title.replace(" news", "")}</p>
              <p className="text-xs text-ink-muted leading-relaxed">{t.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">News by country</h2>
        <div className="flex flex-wrap gap-2">
          {newsCountries.map((c) => (
            <Link key={c.slug} href={`/news/country/${c.slug}`} className="text-sm text-quantum border border-line rounded-full px-3 py-1.5 hover:border-quantum">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-line bg-paper p-5 max-w-3xl">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Sources we monitor</h2>
        <ul className="text-sm text-ink-muted space-y-1">
          {data.statuses.map((s) => (
            <li key={s.name}>
              {s.name}: {s.ok ? `${s.count} recent items` : "not reachable at the last refresh"}
            </li>
          ))}
        </ul>
        <p className="text-xs text-ink-soft mt-3">
          Headlines and short excerpts belong to their publishers and link to the originals. Inclusion is not
          endorsement, and we cannot verify every claim. See our{" "}
          <Link href="/disclaimer" className="underline">disclaimer</Link>. Publishers can ask us to remove an
          item through the <Link href="/contact" className="underline">contact page</Link>.
        </p>
      </section>
    </div>
  );
}
