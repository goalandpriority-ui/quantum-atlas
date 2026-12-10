import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("what-quantum-computers-are-bad-at");

export default function Page() {
  const lesson = lessons["what-quantum-computers-are-bad-at"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
