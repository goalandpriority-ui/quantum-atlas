import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-sensing-explained-simply");

export default function Page() {
  const lesson = lessons["quantum-sensing-explained-simply"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
