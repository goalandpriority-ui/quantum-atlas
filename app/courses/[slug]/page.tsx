import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CoursePage from "@/components/CoursePage";
import { courses, getCourseBySlug } from "@/lib/content/courses";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCourseBySlug(params.slug);
  if (!c) return {};
  return {
    title: `${c.title} (${c.provider}): What It Covers, Cost and How to Study It`,
    description: c.description.slice(0, 155),
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const c = getCourseBySlug(params.slug);
  if (!c) return notFound();
  return <CoursePage course={c} />;
}
