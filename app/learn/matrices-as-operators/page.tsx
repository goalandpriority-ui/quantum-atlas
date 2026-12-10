import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("matrices-as-operators");

export default function Page() {
  const lesson = lessons["matrices-as-operators"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
