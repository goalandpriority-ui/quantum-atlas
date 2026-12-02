import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-math-of-a-qubit");

export default function Page() {
  const lesson = lessons["the-math-of-a-qubit"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
