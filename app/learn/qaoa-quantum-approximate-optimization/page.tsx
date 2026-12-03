import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qaoa-quantum-approximate-optimization");

export default function Page() {
  const lesson = lessons["qaoa-quantum-approximate-optimization"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
