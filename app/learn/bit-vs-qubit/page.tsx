import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("bit-vs-qubit");

export default function Page() {
  const lesson = lessons["bit-vs-qubit"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
