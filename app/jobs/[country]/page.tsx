import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JobCountryView from "@/components/JobCountryView";
import { jobCountries, getJobCountry } from "@/lib/content/jobCountries";
import { fetchLiveJobs } from "@/lib/adzuna";
import { noindexRobots } from "@/lib/seo/noindex";

export const revalidate = 86400; // rebuild once a day
export const dynamicParams = false;

export function generateStaticParams() {
  return jobCountries.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: { params: { country: string } }): Metadata {
  const c = getJobCountry(params.country);
  if (!c) return {};
  return {
    robots: noindexRobots,
    title: `Quantum Computing Jobs in ${c.name}: Live Openings and Guide`,
    description: c.metaDescription,
  };
}

export default async function Page({ params }: { params: { country: string } }) {
  const c = getJobCountry(params.country);
  if (!c) return notFound();
  const live = await fetchLiveJobs(c.adzuna);
  return <JobCountryView country={c} live={live} />;
}
