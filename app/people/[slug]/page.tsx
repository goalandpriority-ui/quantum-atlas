import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PersonPage from "@/components/PersonPage";
import { people, getPersonBySlug } from "@/lib/content/people";

export const dynamicParams = false;

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPersonBySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.name}: Biography and Contributions | QuantumAtlas`,
    description: p.shortBio,
    alternates: { canonical: `/people/${p.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const person = getPersonBySlug(params.slug);
  if (!person) return notFound();
  return <PersonPage person={person} />;
}
