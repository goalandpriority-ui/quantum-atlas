import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NewsList from "@/components/NewsList";
import { getEdition } from "@/lib/newsFeeds";
import { newsCountries, getNewsCountry } from "@/lib/content/newsTopics";
import { noindexRobots } from "@/lib/seo/noindex";

export const revalidate = 86400; // rebuild once a day
export const dynamicParams = false;

export function generateStaticParams() {
  return newsCountries.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: { params: { country: string } }): Metadata {
  const c = getNewsCountry(params.country);
  if (!c) return {};
  return {
    robots: noindexRobots,
    title: `Quantum Computing News in ${c.name}: Latest Headlines`,
    description: `Daily updated quantum computing headlines related to ${c.name}, with links to jobs, learning tracks and national programme guides.`,
  };
}

export default async function Page({ params }: { params: { country: string } }) {
  const c = getNewsCountry(params.country);
  if (!c) return notFound();
  const data = await getEdition(c.slug);
  const others = newsCountries.filter((x) => x.slug !== c.slug);

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">News by country</p>
      <h1 className="font-serif text-4xl font-semibold text-ink mb-3">
        Quantum Computing News: {c.name}
      </h1>
      <p className="text-lg text-ink-muted max-w-2xl mb-3">
        Recent headlines mentioning quantum computing in connection with {c.name}, refreshed about once a day.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Headlines come from a news search and link to the original publishers. Matching is automatic, so a few
        stories may be only loosely related to {c.name}.
      </p>

      <section className="mb-12">
        {data.items.length > 0 ? (
          <NewsList items={data.items} showFilters={false} />
        ) : (
          <p className="text-ink-muted text-sm">No headlines could be loaded at the last refresh. The page retries automatically. See the <Link href="/news" className="text-quantum hover:underline">main news page</Link>.</p>
        )}
      </section>

      <div className="prose-quantum max-w-2xl">
        <h2>More about {c.name}</h2>
        <ul>
          <li><Link href={c.jobs}>Quantum jobs in {c.name}</Link></li>
          {c.track && <li><Link href={c.track}>Learning track for {c.name}</Link></li>}
          <li><Link href="/countries">Global comparison of national quantum programmes</Link></li>
        </ul>
        <h2>Other countries</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}><Link href={`/news/country/${o.slug}`}>{o.name}</Link></li>
          ))}
        </ul>
        <blockquote>Headlines belong to their publishers. Inclusion is not endorsement.</blockquote>
      </div>
    </article>
  );
}
