import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("binary-numbers-and-boolean-logic");

export default function Page() {
  const lesson = lessons["binary-numbers-and-boolean-logic"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
