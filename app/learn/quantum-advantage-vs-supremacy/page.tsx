import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-advantage-vs-supremacy");

export default function Page() {
  const lesson = lessons["quantum-advantage-vs-supremacy"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
