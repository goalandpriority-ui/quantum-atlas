import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("why-quantum-computers-must-be-so-cold");

export default function Page() {
  const lesson = lessons["why-quantum-computers-must-be-so-cold"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
