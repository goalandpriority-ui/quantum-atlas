import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("gate-decomposition");

export default function Page() {
  const lesson = lessons["gate-decomposition"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
