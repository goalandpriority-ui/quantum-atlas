import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("bells-theorem");

export default function Page() {
  const lesson = lessons["bells-theorem"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
