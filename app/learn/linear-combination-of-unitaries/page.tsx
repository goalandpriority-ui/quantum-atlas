import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("linear-combination-of-unitaries");

export default function Page() {
  const lesson = lessons["linear-combination-of-unitaries"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
