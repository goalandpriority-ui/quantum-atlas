import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("what-is-quantum-mechanics");

export default function Page() {
  const lesson = lessons["what-is-quantum-mechanics"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
