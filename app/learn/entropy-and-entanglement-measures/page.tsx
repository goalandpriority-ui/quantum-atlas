import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("entropy-and-entanglement-measures");

export default function Page() {
  const lesson = lessons["entropy-and-entanglement-measures"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
