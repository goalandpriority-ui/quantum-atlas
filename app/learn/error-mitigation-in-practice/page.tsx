import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("error-mitigation-in-practice");

export default function Page() {
  const lesson = lessons["error-mitigation-in-practice"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
