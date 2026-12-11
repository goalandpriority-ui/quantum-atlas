import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("reading-a-quantum-computing-paper-abstract");

export default function Page() {
  const lesson = lessons["reading-a-quantum-computing-paper-abstract"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
