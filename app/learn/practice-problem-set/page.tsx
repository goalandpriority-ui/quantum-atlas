import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("practice-problem-set");

export default function Page() {
  const lesson = lessons["practice-problem-set"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
