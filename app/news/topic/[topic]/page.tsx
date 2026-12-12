import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NewsList from "@/components/NewsList";
import { getNews } from "@/lib/newsFeeds";
import { newsTopics, getTopic } from "@/lib/content/newsTopics";
import { noindexRobots } from "@/lib/seo/noindex";

export const revalidate = 86400; // rebuild once a day
export const dynamicParams = false;

export function generateStaticParams() {
  return newsTopics.map((t) => ({ topic: t.slug }));
}

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const t = getTopic(params.topic);
  if (!t) return {};
  return {
    robots: noindexRobots,
    title: `${t.title}: Latest Headlines and Background`,
    description: `${t.short}. Daily updated headlines plus a plain-language guide to what matters and how to judge the claims.`,
  };
}

export default async function Page({ params }: { params: { topic: string } }) {
  const t = getTopic(params.topic);
  if (!t) return notFound();
  const data = await getNews();
  const items = data.items.filter((i) => i.topics.includes(t.slug));
  const others = newsTopics.filter((x) => x.slug !== t.slug);

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">News topic</p>
      <h1 className="font-serif text-4xl font-semibold text-ink mb-3">{t.title}</h1>
      <p className="text-lg text-ink-muted max-w-2xl mb-10">{t.short}.</p>

      <div className="prose-quantum max-w-2xl mb-12">
        <h2>What this topic covers</h2>
        {t.intro.map((p, i) => <p key={i}>{p}</p>)}
        <h2>What to watch for</h2>
        <ul>{t.watch.map((w) => <li key={w}>{w}</li>)}</ul>
        <h2>How to judge a headline in this area</h2>
        <ul>{t.judge.map((w) => <li key={w}>{w}</li>)}</ul>
        <h2>Key terms</h2>
        <ul>{t.terms.map((x) => <li key={x.term}><strong>{x.term}:</strong> {x.def}</li>)}</ul>
        <h2>Learn more on QuantumAtlas</h2>
        <ul>{t.learn.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
      </div>

      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Latest stories on this topic</h2>
        {items.length > 0 ? (
          <NewsList items={items} showFilters={false} />
        ) : (
          <p className="text-ink-muted text-sm">No recent stories matched at the last refresh. The page updates automatically.</p>
        )}
      </section>

      <div className="prose-quantum max-w-2xl">
        <h2>Other topics</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}><Link href={`/news/topic/${o.slug}`}>{o.title}</Link></li>
          ))}
          <li><Link href="/news">All quantum news</Link></li>
        </ul>
        <blockquote>
          Headlines link to the original publishers. Background text on this page is written by QuantumAtlas for education.
        </blockquote>
      </div>
    </article>
  );
}
