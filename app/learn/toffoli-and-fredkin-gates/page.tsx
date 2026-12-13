import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("toffoli-and-fredkin-gates");

export default function Page() {
  const lesson = lessons["toffoli-and-fredkin-gates"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
