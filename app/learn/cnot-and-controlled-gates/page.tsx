import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("cnot-and-controlled-gates");

export default function Page() {
  const lesson = lessons["cnot-and-controlled-gates"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
