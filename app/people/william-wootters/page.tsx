import PersonPage from "@/components/PersonPage";
import { getPersonBySlug } from "@/lib/content/people";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const p = getPersonBySlug("william-wootters");
  if (!p) return {};
  return {
    title: `${p.name}: Biography and Contributions | QuantumAtlas`,
    description: p.shortBio,
    alternates: { canonical: "/people/william-wootters" },
  };
}

export default function Page() {
  const person = getPersonBySlug("william-wootters");
  if (!person) return notFound();
  return <PersonPage person={person} />;
}
