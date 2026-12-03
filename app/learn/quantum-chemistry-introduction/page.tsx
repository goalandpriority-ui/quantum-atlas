import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-chemistry-introduction");

export default function Page() {
  const lesson = lessons["quantum-chemistry-introduction"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
