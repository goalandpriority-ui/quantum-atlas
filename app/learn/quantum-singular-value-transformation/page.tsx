import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-singular-value-transformation");

export default function Page() {
  const lesson = lessons["quantum-singular-value-transformation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
