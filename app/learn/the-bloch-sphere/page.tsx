import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-bloch-sphere");

export default function Page() {
  const lesson = lessons["the-bloch-sphere"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
