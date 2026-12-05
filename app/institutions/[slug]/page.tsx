import { notFound } from "next/navigation";
import type { Metadata } from "next";
import InstitutionPage from "@/components/InstitutionPage";
import { institutions, getInstitutionBySlug } from "@/lib/content/institutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return institutions.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getInstitutionBySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} | QuantumAtlas`,
    description: p.metaDescription,
    alternates: { canonical: `/institutions/${p.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const inst = getInstitutionBySlug(params.slug);
  if (!inst) return notFound();
  return <InstitutionPage programme={inst} />;
}
