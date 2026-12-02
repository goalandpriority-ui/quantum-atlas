import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-teleportation-lesson");

export default function Page() {
  const lesson = lessons["quantum-teleportation-lesson"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
