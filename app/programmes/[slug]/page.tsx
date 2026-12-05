import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProgrammePage from "@/components/ProgrammePage";
import { programmes, getProgrammeBySlug } from "@/lib/content/programmes";

export const dynamicParams = false;

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProgrammeBySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} | QuantumAtlas`,
    description: p.metaDescription,
    alternates: { canonical: `/programmes/${p.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const programme = getProgrammeBySlug(params.slug);
  if (!programme) return notFound();
  return <ProgrammePage programme={programme} />;
}
