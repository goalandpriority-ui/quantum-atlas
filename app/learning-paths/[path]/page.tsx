import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LearningPathPage from "@/components/LearningPathPage";
import { getLearningPath, learningPaths } from "@/lib/content/learningPaths";

export const dynamicParams = false;

export function generateStaticParams() {
  return learningPaths.map((p) => ({ path: p.id }));
}

// The root layout adds " | QuantumAtlas" through its title template, so titles here must not.
export function generateMetadata({ params }: { params: { path: string } }): Metadata {
  const p = getLearningPath(params.path);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: `/learning-paths/${p.id}` },
  };
}

export default function Page({ params }: { params: { path: string } }) {
  const p = getLearningPath(params.path);
  if (!p) return notFound();
  return <LearningPathPage path={p} />;
}
