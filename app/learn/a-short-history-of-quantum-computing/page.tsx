import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("a-short-history-of-quantum-computing");

export default function Page() {
  const lesson = lessons["a-short-history-of-quantum-computing"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
