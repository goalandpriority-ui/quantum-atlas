import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("discrete-logarithms-on-a-quantum-computer");

export default function Page() {
  const lesson = lessons["discrete-logarithms-on-a-quantum-computer"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
