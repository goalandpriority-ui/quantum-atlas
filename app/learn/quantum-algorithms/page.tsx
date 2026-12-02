import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-algorithms");

export default function Page() {
  const lesson = lessons["quantum-algorithms"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
