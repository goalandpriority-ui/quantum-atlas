import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("error-mitigation-methods");

export default function Page() {
  const lesson = lessons["error-mitigation-methods"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
