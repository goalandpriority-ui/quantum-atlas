import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("complex-numbers-and-the-unit-circle");

export default function Page() {
  const lesson = lessons["complex-numbers-and-the-unit-circle"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
