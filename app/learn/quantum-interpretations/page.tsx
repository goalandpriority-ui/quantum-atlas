import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-interpretations");

export default function Page() {
  const lesson = lessons["quantum-interpretations"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
