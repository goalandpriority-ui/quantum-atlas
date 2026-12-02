import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-books-and-resources");

export default function Page() {
  const lesson = lessons["quantum-books-and-resources"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
